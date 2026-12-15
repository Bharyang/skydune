const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");

const dataUrl = (png) => "data:image/png;base64," + png.toString("base64");
const iconSvg = (png) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><image width="256" height="256" href="' +
  dataUrl(png) +
  '"/></svg>';
const render = (source, width) =>
  new Resvg(source, {
    fitTo: { mode: "width", value: width },
    font: { defaultFontFamily: "Arial" },
  })
    .render()
    .asPng();

const sourceIcon = iconSvg(fs.readFileSync("assets/icon.png"));
const webIcon = render(sourceIcon, 256);
for (const file of [
  "assets/icon.svg",
  "docs/icon.svg",
  "docs/wallpapers/icon.svg",
]) {
  fs.writeFileSync(file, iconSvg(webIcon) + "\n");
}
fs.writeFileSync("assets/tray.png", render(sourceIcon, 36));

for (const [source, target, width] of [
  ["docs/banner.svg", "docs/banner.png", 1800],
  ["docs/social.svg", "docs/social.png", 1280],
]) {
  const svg = fs
    .readFileSync(source, "utf8")
    .replace('href="icon.svg"', 'href="' + dataUrl(webIcon) + '"');
  fs.writeFileSync(target, render(svg, width));
}
