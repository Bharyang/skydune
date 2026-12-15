const { WhisperGateway } = require("./chat-completions");
const { tool } = require("./commands");

function inputBlock(part) {
  if (part.type === "text") return { type: "text", text: part.text };
  const match =
    /^data:(image\/(?:jpeg|png|gif|webp));base64,([A-Za-z0-9+/]+=*)$/.exec(
      part.image_url?.url || "",
    );
  if (!match) throw Error("Claude needs a valid screenshot for this request.");
  return {
    type: "image",
    source: { type: "base64", media_type: match[1], data: match[2] },
  };
}

function messagesForClaude(messages) {
  const result = [];
  for (const message of messages) {
    const role = message.role === "tool" ? "user" : message.role;
    const content =
      message.role === "tool"
        ? [
            {
              type: "tool_result",
              tool_use_id: message.tool_call_id,
              content: message.content,
            },
          ]
        : (message.claudeContent ??
          (Array.isArray(message.content)
            ? message.content.map(inputBlock)
            : [{ type: "text", text: message.content }]));
    const previous = result.at(-1);
    if (previous?.role === role) previous.content.push(...content);
    else result.push({ role, content: [...content] });
  }
  return result;
}

class Claude extends WhisperGateway {
  static label = "Claude";

  async complete([system, ...messages], signal) {
    const response = await this.request(
      "https://api.anthropic.com/v1/messages",
      {
        method: "POST",
        redirect: "error",
        signal,
        headers: {
          "x-api-key": this.key,
          "anthropic-version": "2026-10-21",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: this.model,
          max_tokens: 4096,
          system: system.content,
          messages: messagesForClaude(messages),
          tools: [
            {
              name: tool.name,
              description: tool.description,
              input_schema: tool.parameters,
            },
          ],
        }),
      },
    );
    if (!response.ok)
      throw Error(
        {
          401: "Check your Claude API key.",
          402: "Claude needs more credits.",
          429: "Claude rate limit reached. Try again shortly.",
        }[response.status] ||
          "Claude returned " +
            response.status +
            ". Check API credits and model access.",
      );

    const { content, stop_reason: reason } = (await response.json()) ?? {};
    if (!Array.isArray(content) || !["end_turn", "tool_use"].includes(reason))
      throw Error("Claude returned an incomplete response.");
    const calls = content.filter((block) => block?.type === "tool_use");
    if (calls.length !== (reason === "tool_use" ? 1 : 0))
      throw Error("Unsupported tool request.");
    return {
      role: "assistant",
      content: content
        .filter((block) => block?.type === "text")
        .map(({ text }) => text)
        .join("\n"),
      claudeContent: content,
      tool_calls: calls.map(({ id, name, input }) => ({
        id,
        function: { name, arguments: JSON.stringify(input) },
      })),
    };
  }
}

module.exports = Claude;
