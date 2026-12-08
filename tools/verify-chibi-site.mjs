import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import contract from "../chibi-workbench-contract.js";
import publishedClient from "../chibi-published-client.js";
import { hash } from "./export-chibi-workbench.mjs";

// A valid checkout does not prove the editor's running server uses that checkout.
// Compare actual HTTP manifests and pixels with the intended publication.
export async function verifyChibiSite(url, expected, uids, fetchImpl = fetch) {
  const base = new URL(url);
  const read = async relative => {
    const response = await fetchImpl(new URL(relative, base), { cache: "no-store" });
    if (!response.ok) throw new Error(`${relative}: HTTP ${response.status}`);
    return response;
  };
  const [state, cards, review, published] = await Promise.all([
    "api/chibi/state", "data/cards.json", "data/chibi-review.json", "data/chibi-published.json",
  ].map(async relative => (await read(relative)).json()));
  contract.validate(state.dataset, review, cards, { allowStale: true });
  const expectedByUid = new Map(expected.units.map(unit => [unit.uid, unit]));
  const observedByUid = new Map(published.units.map(unit => [unit.uid, unit]));
  if (observedByUid.size !== published.units.length) throw new Error("网站发布清单存在重复UID");
  const currentUids = new Set(cards.cards.filter(card => card.cardType === "Minion" && !card.upgradeOfUid).map(card => card.uid));
  for (const uid of observedByUid.keys()) {
    if (!currentUids.has(uid)) throw new Error(`网站发布清单包含已删除单位：${uid}`);
  }
  const units = [];
  for (const uid of uids) {
    const intended = expectedByUid.get(uid), observed = observedByUid.get(uid);
    if (!intended || !observed) throw new Error(`网站或目标快照缺少单位：${uid}`);
    if (contract.stableStringify(observed) !== contract.stableStringify(intended)) {
      throw new Error(`运行网站仍是不同的发布版本：${uid}`);
    }
    const entry = publishedClient.entry(published, uid);
    const bytes = Buffer.from(await (await read(entry.atlasSrc)).arrayBuffer());
    if (hash(bytes) !== entry.atlasSha256) throw new Error(`网站PNG哈希不符：${uid}`);
    units.push({ uid, name: entry.name, atlasSha256: entry.atlasSha256, frames: entry.layout.frames.length });
  }
  return { workbenchUnits: state.dataset.entries.length, publishedUnits: published.units.length, units };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), option = name => {
    const index = args.indexOf(name);
    return index < 0 ? null : args[index + 1];
  };
  try {
    const url = option("--url");
    if (!url) throw new Error("需要 --url http://127.0.0.1:4328/");
    const root = path.resolve(option("--root") || path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
    const expected = JSON.parse(fs.readFileSync(path.join(root, "data/chibi-published.json")));
    const uids = option("--uids")?.split(",") || expected.units.map(unit => unit.uid);
    console.log(JSON.stringify(await verifyChibiSite(url, expected, uids), null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
