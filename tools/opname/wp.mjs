// Woord Puzzel (web, dagpuzzel). Proefrun met een aangepaste app.js die de oplossing prijsgeeft; de
// opname zelf draait op de onaangepaste site (zelfde dag = zelfde puzzel).
import { record, sleep, tapEl } from "./rec.mjs";
import { readFileSync, writeFileSync } from "node:fs";

const URL = "https://abons.github.io/wordpuzzle/";
const RE = /return\{rows:(\w+),cols:(\w+),entries:(\w+),solution:(\w+)\}/;

if (process.argv[2] === "dry") {
  const p = await record("wp-dry", URL, async (page) => {
    await page.waitForFunction(() => globalThis.__p, null, { timeout: 20000 });
    return page.evaluate(() => globalThis.__p ?? null);
  }, {
    video: false, extra: { serviceWorkers: "block" },
    before: (page) => page.route("**/wordpuzzle/app.js", async (route) => {
      const res = await route.fetch();
      const body = await res.text();
      if (!RE.test(body)) console.log("PATCH MISLUKT: patroon niet gevonden");
      await route.fulfill({ response: res, body: body.replace(RE, "return globalThis.__p={rows:$1,cols:$2,entries:$3,solution:$4}") });
    }),
  });
  writeFileSync("out/wp-puzzle.json", JSON.stringify(p));
  console.log(p ? `${p.rows}x${p.cols}\n` + p.entries.map((e) => `${e.number}${e.dir} ${e.word} (${e.row},${e.col}) ${e.clue.slice(0, 50)}`).join("\n") : "geen puzzel");
} else {
  const p = JSON.parse(readFileSync("out/wp-puzzle.json", "utf8"));
  const picks = process.argv.slice(2); // bv. 1A 5D
  await record("wordpuzzle", URL, async (page, { mark, shot }) => {
    await sleep(1200);
    const cells = page.locator("button.cell");
    if ((await cells.count()) !== p.rows * p.cols) throw new Error(`rooster ${await cells.count()} != ${p.rows}x${p.cols}`);
    const cell = (r, c) => cells.nth(r * p.cols + c);
    const state = () => page.evaluate((cols) => {
      const els = [...document.querySelectorAll("button.cell")];
      const at = (i) => [Math.floor(i / cols), i % cols];
      return {
        cursor: at(els.findIndex((e) => e.classList.contains("cursor"))),
        inword: els.map((e, i) => (e.classList.contains("inword") || e.classList.contains("cursor") ? at(i) : null)).filter(Boolean),
      };
    }, p.cols);
    const key = (ch) => tapEl(page, page.locator("button:not(.cell)", { hasText: new RegExp(`^${ch}$`) }));
    const fill = async (e) => {
      const want = [...e.word].map((_, i) => (e.dir === "A" ? [e.row, e.col + i] : [e.row + i, e.col]));
      const same = (s) => s.inword.length === want.length && want.every(([r, c]) => s.inword.some(([a, b]) => a === r && b === c));
      await tapEl(page, cell(e.row, e.col));
      await sleep(450);
      if (!same(await state())) { await tapEl(page, cell(e.row, e.col)); await sleep(450); }
      if (!same(await state())) throw new Error(`woord ${e.number}${e.dir} niet te selecteren`);
      await sleep(700); // de aanwijzing lezen
      for (let n = 0; n < want.length + 2; n++) {
        const [r, c] = (await state()).cursor;
        const i = want.findIndex(([a, b]) => a === r && b === c);
        if (i < 0) break;
        if ((await cell(r, c).innerText()).replace(/\d+/g, "").trim() === e.word[i] && n > 0) break;
        await key(e.word[i]);
        await sleep(230);
      }
    };
    mark("start");
    await sleep(1400);
    for (const pick of picks) {
      const e = p.entries.find((x) => `${x.number}${x.dir}` === pick);
      await fill(e);
      await sleep(900);
    }
    await shot("midden");
    await tapEl(page, page.locator("button", { hasText: /^Aanwijzingen$/ }));
    await sleep(2600);
    await shot("eind");
  });
}
