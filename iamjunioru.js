#!/usr/bin/env node
const info = require("./juninfo.json");

const c = {
  reset: "\x1b[0m",
  dim: "\x1b[2m",
  bold: "\x1b[1m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  red: "\x1b[31m",
  gray: "\x1b[90m",
};

const link = (url) => `\x1b]8;;${url}\x07${url}\x1b]8;;\x07`;

const colors = {
  github: c.cyan,
  linkedin: c.blue,
  instagram: c.magenta,
  twitter: c.cyan,
  pastebin: c.yellow,
  youtube: c.red,
};

const rows = Object.entries(info).filter(([key]) => key !== "name");
const width = 72;

console.log();
console.log("  " + c.bold + "junior s." + c.reset + c.dim + "  ·  full stack dev  ·  ce, br" + c.reset);
console.log();
for (const [label, url] of rows) {
  const color = colors[label] || c.cyan;
  console.log("  " + color + "▸" + c.reset + " " + c.bold + label.padEnd(11) + c.reset + c.dim + link(url) + c.reset);
}
console.log();
console.log("  " + c.gray + "─".repeat(width) + c.reset);
console.log("  " + c.dim + "npx iamjunioru" + c.reset);
console.log();
