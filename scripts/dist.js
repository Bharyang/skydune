const { dirname } = require("node:path");
const { build } = require("../package.json");

async function main() {
  if (process.platform === "win32" && !process.env.ELECTRON_BUILDER_NSIS_DIR) {
    // Electron Builder 26 runs the bundled NSIS batch shim, which breaks
    // quoted arguments on Windows. Point it at the same bundle's native
    // compiler until the fix in electron-builder#10676 reaches stable.
    const {
      getNsisPluginsPath,
    } = require("app-builder-lib/out/toolsets/windows");
    const plugins = await getNsisPluginsPath(build.toolsets.nsis);
    process.env.ELECTRON_BUILDER_NSIS_DIR = dirname(plugins);
  }
  require("electron-builder/cli.js");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
