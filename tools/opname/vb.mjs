// Volleybal: team zoeken, aanwezigheid doorgeven, uitslagen en stand. `node vb.mjs shots` = alleen screenshots (2x).
import { record, sleep, tapEl } from "./rec.mjs";

const shots = process.argv[2] === "shots";
const pause = (ms) => sleep(shots ? Math.min(ms, 500) : ms);

await record(shots ? "volleybal-shots" : "volleybal", "https://abons.github.io/Volleybal/", async (page, { mark, shot }) => {
  await sleep(600);
  mark("start");
  await pause(1000);
  await tapEl(page, "#q");
  await page.keyboard.type("Bernisse", { delay: shots ? 10 : 110 });
  await sleep(1500);
  await tapEl(page, page.locator("li button", { hasText: "Bernisse HS 2" }));
  await sleep(1500);
  await pause(1200);
  await tapEl(page, "#att-mode");
  await pause(1100);
  if (process.argv[3] === "explore") {
    await shot("explore");
    console.log(await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => b.getBoundingClientRect().y < 844).map((b) => `${b.className}|${b.innerText.trim().slice(0, 30)}|${b.getAttribute("aria-label") ?? ""}`).join("\n")));
    return;
  }
  const pick = async (row, label) => {
    await tapEl(page, page.locator(label === "Ja" ? "button.att-yes" : "button.att-maybe").nth(row));
    await pause(900);
  };
  await pick(0, "Ja");
  await pick(1, "Misschien");
  await tapEl(page, "#att-mode");
  await pause(1400);
  if (shots) await shot("programma");
  await tapEl(page, page.locator("button", { hasText: /^Uitslagen$/ }));
  await sleep(800);
  await pause(1400);
  if (shots) await shot("uitslagen");
  if (!shots) { await page.evaluate(() => window.scrollTo({ top: 350, behavior: "smooth" })); await sleep(1400); await page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" })); await sleep(700); }
  await tapEl(page, page.locator("button", { hasText: /^Stand$/ }));
  await sleep(800);
  await pause(2200);
  if (shots) await shot("stand");
}, { video: !shots, extra: { colorScheme: "dark" } });
