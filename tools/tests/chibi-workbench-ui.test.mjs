import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import contract from "../../chibi-workbench-contract.js";
import publishedClient from "../../chibi-published-client.js";

// Execute the actual page controller: validating JSON alone missed an old UI
// that tried to read independent artwork for every upgrade card.
test("workbench initializes all base units, searches the sprite family and resolves upgrade deep links", async () => {
  const read = name => JSON.parse(fs.readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
  const cards = read("cards"), review = read("chibi-review"), dataset = read("chibi-workbench"), published = read("chibi-published");
  const sprite = cards.cards.find(card => card.nameKey === "天庭机灵" && !card.upgradeOfUid);
  const upgrade = cards.cards.find(card => card.upgradeOfUid === sprite.uid);
  assert.ok(upgrade, "test requires a real upgrade with shared base artwork");
  const nodes = new Map();
  function element() {
    return { value: "", children: [], style: {}, dataset: {}, textContent: "", width: 400, height: 300,
      append(...children) { this.children.push(...children); }, replaceChildren() { this.children = []; },
      setAttribute() {}, getContext() { return { clearRect() {} }; } };
  }
  const get = id => { if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id); };
  const responses = { "./data/cards.json": cards, "./data/chibi-review.json": review,
    "./data/chibi-published.json": published, "./api/chibi/state": { dataset, revision: "saved", reviewRevision: "review", projectWrite: true } };
  const context = vm.createContext({ console, structuredClone, URL, Blob, setTimeout, clearTimeout,
    TbhChibiContract: contract, TbhChibiPublished: publishedClient,
    document: { getElementById: get, createElement: element, hidden: false },
    location: { href: `http://localhost/chibi.html?unit=${upgrade.uid}`, pathname: "/chibi.html" },
    history: { replaceState() {} }, localStorage: { getItem() { return null; } },
    fetch: async url => ({ ok: true, json: async () => structuredClone(responses[url]) }),
    Image: class {}, requestAnimationFrame() { return 1; }, cancelAnimationFrame() {}, addEventListener() {},
    TbhPaperStage: class { actors = []; async setActor(index, entry) { this.actors[index] = { entry }; } },
  });
  vm.runInContext(fs.readFileSync(new URL("../../chibi-workbench.js", import.meta.url), "utf8"), context);
  for (let attempt = 0; attempt < 20 && !get("saveStatus").textContent.startsWith("已连接"); attempt++) {
    await new Promise(resolve => setImmediate(resolve));
  }
  assert.ok(!get("coverage").textContent.startsWith("无法载入"), get("coverage").textContent);
  assert.equal(get("unitName").textContent, "天庭机灵");
  const baseCount = cards.cards.filter(card => card.cardType === "Minion" && !card.upgradeOfUid).length;
  assert.equal(get("unitList").children.length, baseCount);
  get("search").value = "天庭机灵"; get("search").oninput();
  const expected = cards.cards.filter(card => card.cardType === "Minion" && !card.upgradeOfUid && card.nameKey.includes("天庭机灵"));
  assert.equal(expected.length, 4);
  assert.equal(get("unitList").children.length, 4);
  assert.match(get("resultCount").textContent, /^显示 4 \/ /);
});
