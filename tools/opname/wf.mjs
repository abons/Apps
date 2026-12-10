// Woord Swiper (web, daglevel). Proefrun met een aangepaste app.js die het level prijsgeeft; de opname
// zelf draait op de onaangepaste site (zelfde dag = zelfde level).
import { record, sleep } from "./rec.mjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const URL = "https://abons.github.io/wordfinder/";
const RE = /return\{base:(\w+),puzzle:(\w+),gridWords:(\w+),bonusWords:(\w+)\}/;

if (process.argv[2] === "dry") {
  const lvl = await record("wf-dry", URL, async (page) => {
    await page.waitForFunction(() => globalThis.__lvl, null, { timeout: 20000 });
    return page.evaluate(() => {
      const l = globalThis.__lvl;
      return l ? { base: l.base, grid: [...l.gridWords].map((w) => (typeof w === "string" ? w : w.word ?? String(w))), bonus: [...l.bonusWords].slice(0, 400) } : null;
    });
  }, {
    video: false, extra: { serviceWorkers: "block" },
    before: (page) => page.route("**/wordfinder/app.js", async (route) => {
      const res = await route.fetch();
      const body = await res.text();
      if (!RE.test(body)) console.log("PATCH MISLUKT: patroon niet gevonden");
      await route.fulfill({ response: res, body: body.replace(RE, "return globalThis.__lvl={base:$1,puzzle:$2,gridWords:$3,bonusWords:$4}") });
    }),
  });
  writeFileSync("out/wf-level.json", JSON.stringify(lvl));
  console.log(JSON.stringify({ base: lvl?.base, grid: lvl?.grid, bonus: lvl?.bonus.length }));
} else {
  const lvl = JSON.parse(readFileSync("out/wf-level.json", "utf8"));
  const words = process.argv.slice(2);
  await record("wordfinder", URL, async (page, { mark, shot }) => {
    await sleep(1200);
    const letters = lvl.base.toUpperCase().split("");
    const box = await page.locator("#wheel").boundingBox();
    const ring = Math.min(box.width, box.height) * 0.36;
    const pos = letters.map((_, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / letters.length;
      return [box.x + box.width / 2 + ring * Math.cos(a), box.y + box.height / 2 + ring * Math.sin(a)];
    });
    const swipe = async (word) => {
      const used = [];
      const idx = [...word.toUpperCase()].map((ch) => {
        const i = letters.findIndex((l, k) => l === ch && !used.includes(k));
        used.push(i);
        return i;
      });
      if (idx.includes(-1)) throw new Error(`${word} past niet op ${lvl.base}`);
      await page.mouse.move(...pos[idx[0]]);
      await page.mouse.down();
      // Een koorde naar een niet-buur scheert langs de letter ertussen en pakt die mee: dan via het midden.
      const mid = [box.x + box.width / 2, box.y + box.height / 2];
      let prev = idx[0];
      for (const i of idx.slice(1)) {
        const gap = Math.abs(i - prev);
        if (Math.min(gap, letters.length - gap) > 1) await page.mouse.move(...mid, { steps: 9 });
        await page.mouse.move(...pos[i], { steps: 10 });
        await sleep(90);
        prev = i;
      }
      await sleep(200);
      await page.mouse.up();
    };
    mark("start");
    await sleep(1300);
    for (const w of words) { await swipe(w); await sleep(1250); }
    await sleep(900);
    await shot("eind");
  });
}
