const test = require("node:test");
const assert = require("node:assert/strict");
const Claude = require("../app/claude");
const { defaults, readKey, saveConfig } = require("../app/providers");

const image = "data:image/jpeg;base64,AAAA";
const key = "sk-ant-api03-test";
const reply = (stop_reason, content) => Response.json({ stop_reason, content });

test("Claude uses the direct Messages API and returns a tool result before the next screenshot", async () => {
  const calls = [];
  const actions = [];
  let answer;
  const client = new Claude(
    key,
    {
      model: defaults.claude,
      preferences: "",
      frame: async () => image,
      arm() {},
      status() {},
      act: async (steps) => {
        actions.push(steps);
        return "Displayed label";
      },
      done: (text) => {
        answer = text;
      },
      error: (message) => assert.fail(message),
    },
    async (url, request) => {
      assert.equal(url, "https://api.anthropic.com/v1/messages");
      assert.equal(request.headers["x-api-key"], key);
      assert.equal(request.headers["anthropic-version"], "2026-10-21");
      assert.equal(request.redirect, "error");
      calls.push(JSON.parse(request.body));
      return calls.length === 1
        ? reply("tool_use", [
            {
              type: "tool_use",
              id: "toolu_test",
              name: "desktop",
              input: {
                steps: [{ action: "label", x: 500, y: 400, text: "Here" }],
              },
            },
          ])
        : reply("end_turn", [{ type: "text", text: "Marked." }]);
    },
  );

  await client.ask("Point out the setting");
  assert.match(calls[0].system, /Skydune/);
  assert.deepEqual(calls[0].messages[0].content[1], {
    type: "image",
    source: { type: "base64", media_type: "image/jpeg", data: "AAAA" },
  });
  assert.equal(calls[0].tools[0].name, "desktop");
  assert.equal(actions.length, 1);
  assert.equal(calls[1].messages[1].content[0].type, "tool_use");
  assert.deepEqual(calls[1].messages[2].content[0], {
    type: "tool_result",
    tool_use_id: "toolu_test",
    content: "Displayed label",
  });
  assert.equal(answer, "Marked.");
});

test("Anthropic credentials use their own slot and environment variable", () => {
  const storage = {
    isEncryptionAvailable: () => true,
    encryptString: (text) => Buffer.from(text),
    decryptString: (bytes) => bytes.toString(),
  };
  const prefs = {
    provider: "claude",
    model: defaults.claude,
    preferences: "",
    key,
  };
  const config = saveConfig({}, prefs, storage, {});
  assert.equal(readKey("claude", config, storage, {}), key);
  assert.equal(readKey("api", config, storage, {}), "");
  assert.equal(
    readKey("claude", config, storage, { ANTHROPIC_API_KEY: "override" }),
    "override",
  );
  assert.throws(
    () => saveConfig({}, { ...prefs, provider: "api" }, storage, {}),
    /Choose Claude API/,
  );
});
