// debug-static.mjs — diagnóstico del export estático en file://
import { existsSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire("file:///E:/CLAUDE/andres-agency/scripts/");
const puppeteer = require("E:/CLAUDE/andres-agency/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js");

const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].find((p) => existsSync(p));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const page = await browser.newPage();
page.on("pageerror", (err) => console.log(`[pageerror] ${err.message}`));

await page.evaluateOnNewDocument(() => {
  window.__rejections = [];
  window.addEventListener("unhandledrejection", (e) => {
    window.__rejections.push(String(e.reason && e.reason.stack ? e.reason.stack : e.reason).slice(0, 500));
  });
  window.__errors = [];
  window.addEventListener("error", (e) => {
    window.__errors.push(`${e.message} @ ${e.filename}:${e.lineno}`);
  });
});

await page.goto("file:///E:/CLAUDE/estado-fit/out/index.html", {
  waitUntil: "networkidle0",
  timeout: 60000,
});
await new Promise((r) => setTimeout(r, 5000));

const info = await page.evaluate(() => {
  const tag = document.querySelector("h2");
  return {
    rejections: window.__rejections,
    errors: window.__errors,
    turboGlobals: Object.getOwnPropertyNames(window).filter(
      (k) => /turbo|next|chunk|webpack/i.test(k),
    ),
    h2Opacity: tag ? getComputedStyle(tag.parentElement).opacity : "no-h2",
    h2Transform: tag ? getComputedStyle(tag).transform : "no-h2",
  };
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
