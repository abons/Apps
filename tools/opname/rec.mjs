// Gedeelde opnemer voor de web-demo's: telefoonformaat Chrome (390x844), video naar out/<naam>/raw.webm,
// en in marks.json de seconde waarop de app klaarstond ("start" = de -ss voor ffmpeg).
//
//   npm i                                  (alleen playwright-core; Chrome is die van de pc, zie CHROME)
//   node kinder.mjs                        Kinderwoordjes
//   node vb.mjs  |  node vb.mjs shots      Volleybal: video | screenshots op 2x
//   node wg.mjs dry                        Word Guesser: verliest expres en meldt het woord van vandaag
//   node wg.mjs STOEL KAMER ... <woord>    en neemt daarna die beurten op
//   node wf.mjs dry  |  node wf.mjs tang teen ...   Woord Swiper: level uitlezen | die woorden vegen
//   node wp.mjs dry  |  node wp.mjs 1A 2D ...       Woord Puzzel: oplossing uitlezen | die woorden invullen
//
// De proefruns van wf/wp serveren een app.js met één regel erbij die het level prijsgeeft; de opname
// zelf draait op de onaangepaste site (zelfde dag = zelfde puzzel). Daarna:
//   ffmpeg -ss <start> -i out/<naam>/raw.webm -vf "scale=390:-2,fps=25" -an -c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart media/<naam>/demo.mp4
// en de webm- en posterregel uit TODO.md.
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

export const CHROME = "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// A soft dot where the finger lands, so a viewer sees the taps.
const TOUCH_DOT = () => {
  const show = (x, y) => {
    const d = document.createElement("div");
    d.style.cssText = `position:fixed;left:${x - 18}px;top:${y - 18}px;width:36px;height:36px;border-radius:50%;background:rgba(40,40,40,.28);box-shadow:0 0 0 2px rgba(255,255,255,.6);pointer-events:none;z-index:2147483647;transition:opacity .35s,transform .35s;`;
    document.documentElement.appendChild(d);
    requestAnimationFrame(() => { d.style.opacity = "0"; d.style.transform = "scale(1.6)"; });
    setTimeout(() => d.remove(), 400);
  };
  addEventListener("pointerdown", (e) => show(e.clientX, e.clientY), true);
};

// Windows 10 heeft geen glyph voor het muntje (U+1FA99): één-glyph Noto Color Emoji erbij, alleen
// op de elementen die het teken dragen, zodat de rest van de tekst zijn eigen lettertype houdt.
const COIN_FIX = (b64) => {
  const st = document.createElement("style");
  st.textContent = `@font-face{font-family:"CoinFix";src:url(data:font/woff2;base64,${b64}) format("woff2");unicode-range:U+1FA99}`;
  const fix = (root) => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const el = n.parentElement;
      if (!el || !n.nodeValue.includes("\u{1FA99}") || el.dataset.coin) continue;
      el.dataset.coin = "1";
      el.style.fontFamily = "CoinFix, " + getComputedStyle(el).fontFamily;
    }
  };
  const go = () => {
    document.head.appendChild(st);
    fix(document.body);
    new MutationObserver((ms) => { for (const m of ms) fix(m.target.nodeType === 1 ? m.target : m.target.parentElement ?? document.body); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) go(); else addEventListener("DOMContentLoaded", go);
};
const COIN_B64 = existsSync("coin.font") ? readFileSync("coin.font").toString("base64") : null;

export async function record(name, url, play, { video = true, dot = true, extra = {}, before } = {}) {
  mkdirSync(`out/${name}`, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: video ? 1 : 2,
    isMobile: true,
    hasTouch: true,
    locale: "nl-NL",
    timezoneId: "Europe/Amsterdam",
    ...(video ? { recordVideo: { dir: `out/${name}/raw`, size: { width: 390, height: 844 } } } : {}),
    ...extra,
  });
  const t0 = Date.now();
  if (dot && video) await ctx.addInitScript(TOUCH_DOT);
  if (COIN_B64) await ctx.addInitScript(COIN_FIX, COIN_B64);
  const page = await ctx.newPage();
  if (before) await before(page, ctx);
  await page.goto(url, { waitUntil: "networkidle" });
  const marks = {};
  const mark = (k) => { marks[k] = (Date.now() - t0) / 1000; };
  const shot = (file) => page.screenshot({ path: `out/${name}/${file}.png` });
  let result;
  try {
    result = await play(page, { mark, shot, ctx });
  } finally {
    mark("end");
    const v = page.video();
    await ctx.close();
    if (v) renameSync(await v.path(), `out/${name}/raw.webm`);
    await browser.close();
  }
  writeFileSync(`out/${name}/marks.json`, JSON.stringify(marks));
  console.log(name, JSON.stringify(marks));
  return result;
}

export async function tap(page, x, y) {
  await page.touchscreen.tap(x, y);
}

export async function tapEl(page, selector) {
  const el = typeof selector === "string" ? page.locator(selector).first() : selector;
  await el.scrollIntoViewIfNeeded();
  const b = await el.boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}
