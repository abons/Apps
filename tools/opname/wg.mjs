// Word Guesser (web, NL, dagpuzzel): eerst een proefrun die het woord prijsgeeft, dan de opname.
import { record, sleep, tapEl } from "./rec.mjs";

const URL = "https://abons.github.io/wordguesser/";
// 14:00 lokale tijd: het decor is dan een dagtafereel in plaats van de nacht waarin dit draait.
const clock = async (page) => {
  const d = new Date(); d.setHours(14, 0, 0, 0);
  await page.clock.install({ time: d });
  await page.clock.resume();
};

async function type(page, word, pause = 130) {
  for (const c of word.toUpperCase()) {
    await tapEl(page, page.locator("button.key", { hasText: new RegExp(`^${c}$`) }));
    await sleep(pause);
  }
  await sleep(250);
  await tapEl(page, page.locator("button.key", { hasText: "ENTER" }));
}

async function toNl(page) {
  await page.selectOption("#lang", { label: "NL" });
  await sleep(1500);
}

const mode = process.argv[2];
if (mode === "dry") {
  const res = await record("wg-dry", URL, async (page) => {
    await toNl(page);
    const junk = ["STOEL", "KRANT", "BLOEM", "PAARD", "WINDE", "FIETS"];
    for (const w of junk) {
      await type(page, w, 20);
      await sleep(300);
      const msg = await page.locator(".message").innerText();
      if (/it was|was het/i.test(msg)) break;
    }
    return { msg: await page.locator(".message").innerText(), status: await page.locator(".status").innerText() };
  }, { video: false, before: clock });
  console.log(JSON.stringify(res));
} else {
  const guesses = process.argv.slice(2);
  await record("wordguesser", URL, async (page, { mark, shot }) => {
    await toNl(page);
    await sleep(500);
    mark("start");
    await sleep(1200);
    for (const w of guesses) {
      await type(page, w);
      await sleep(1300);
    }
    await sleep(1500);
    await shot("eind");
  }, { before: clock });
}
