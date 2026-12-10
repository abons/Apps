import { record, sleep, tapEl, tap } from "./rec.mjs";

await record("kinderwoordjes", "https://abons.github.io/Kinderwoordjes/", async (page, { mark }) => {
  await sleep(600);
  mark("start");
  await sleep(1400);
  await tapEl(page, "button.cat:has-text('Dieren')");
  await sleep(1500);
  // tik op het plaatje: met een stem leest de eerste tik voor en gaat de tweede verder
  for (let i = 0; i < 6; i++) { await tap(page, 195, 430); await sleep(i % 2 ? 1300 : 800); }
  await tapEl(page, "#terug");
  await sleep(900);
  // naar beneden vegen door de categorieën
  await page.evaluate(() => window.scrollTo({ top: 1000, behavior: "smooth" }));
  await sleep(1600);
  await tapEl(page, "button.cat:has-text('Tellen')");
  await sleep(1400);
  for (let i = 0; i < 6; i++) { await tap(page, 195, 430); await sleep(i % 2 ? 1300 : 800); }
  await sleep(500);
});
