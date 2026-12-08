import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { verifyChibiSite } from "../verify-chibi-site.mjs";
import { hash } from "../export-chibi-workbench.mjs";

function fixture() {
  const read = name => JSON.parse(fs.readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
  const review = read("chibi-review"), uid = review.baseline.uid;
  review.entries = [];
  const dataset = read("chibi-workbench"); dataset.entries = dataset.entries.filter(entry => entry.uid === uid);
  const published = read("chibi-published"); published.units = published.units.filter(entry => entry.uid === uid);
  const png = Buffer.from("fixture bytes served over HTTP"); published.units[0].atlasSha256 = hash(png);
  const expected = structuredClone(published);
  const responses = {
    "/api/chibi/state": { dataset }, "/data/cards.json": { cards: [{ uid, cardType: "Minion" }] },
    "/data/chibi-review.json": review, "/data/chibi-published.json": published,
  };
  const fetch = async url => new Response(responses[url.pathname] ? JSON.stringify(responses[url.pathname]) : png);
  return { uid, dataset, expected, published, responses, fetch };
}

test("running-site check validates actual published configuration and served image bytes", async () => {
  const f = fixture();
  const result = await verifyChibiSite("http://localhost:4328/", f.expected, [f.uid], f.fetch);
  assert.equal(result.workbenchUnits, 1); assert.equal(result.units[0].frames, 9);
  await assert.rejects(verifyChibiSite("http://localhost:4328/", f.expected, [f.uid], async url =>
    url.pathname.startsWith("/assets/") ? new Response("wrong image") : f.fetch(url)), /PNG哈希/);
});

test("running-site check rejects stale editor roots and orphaned identities without rewriting data", async () => {
  const f = fixture(); const before = structuredClone(f.dataset);
  await assert.rejects(verifyChibiSite("http://localhost:4328/", f.expected, ["new-character"], f.fetch), /缺少单位/);
  f.published.units[0].heightInTiles += .1;
  await assert.rejects(verifyChibiSite("http://localhost:4328/", f.expected, [f.uid], f.fetch), /不同的发布版本/);
  f.dataset.entries.push({ ...f.dataset.entries[0], uid: "retired-character" });
  await assert.rejects(verifyChibiSite("http://localhost:4328/", f.expected, [f.uid], f.fetch), /未知或重复UID/);
  assert.deepEqual(f.dataset.entries[0], before.entries[0]);
});
