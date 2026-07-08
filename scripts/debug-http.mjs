// debug-http.mjs — sirve out/ por http y verifica hidratación (baseline)
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire("file:///E:/CLAUDE/andres-agency/scripts/");
const puppeteer = require("E:/CLAUDE/andres-agency/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js");

const OUT = "E:/CLAUDE/estado-fit/out";
const MIME = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
};

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/") p = "/index.html";
  const file = join(OUT, p);
  try {
    res.setHeader("Content-Type", MIME[extname(file)] ?? "application/octet-stream");
    res.end(readFileSync(file));
  } catch {
    res.statusCode = 404;
    res.end("404");
  }
});
await new Promise((r) => server.listen(8788, r));

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find((p) => existsSync(p));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const page = await browser.newPage();
page.on("pageerror", (err) => console.log(`[pageerror] ${err.message}`));
await page.goto("http://localhost:8788/", { waitUntil: "networkidle0", timeout: 60000 });
await new Promise((r) => setTimeout(r, 5000));

const info = await page.evaluate(() => {
  const tag = document.querySelector("h2");
  const anyDiv = document.querySelector("body div");
  return {
    h2Transform: tag ? getComputedStyle(tag).transform : "no-h2",
    reactAttached: anyDiv
      ? Object.keys(anyDiv).some((k) => k.startsWith("__react"))
      : false,
    preloaderGone: !document.querySelector('span.tabular-nums'),
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
server.close();
