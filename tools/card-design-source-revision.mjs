import { createHash } from "node:crypto";

export const SOURCE_REVISION_PATH = "data/card-design-source-revision.json";
// Reviewed identity/policy revisions are allowlisted independently of the source
// being exported. Editing a declaration alone must never authorize a deletion.
const APPROVED_REVISIONS = new Map([
  ["issue179-20261215-factions250", "6ed12896d1c0d4e0b85614ed0ac1fe13595c1f78c8f900366994f2a8f1ef8ccf"],
  ["issue179-20261208-factions248", "e71439cd90be77aec18c8ea6511a653b25248cadaca76417f952b08c120cf41e"],
  ["issue167-20261129-playtest150", "0d9f389f77dceb2536f2eae6bf444e742786ed3d5916f9d48631e20f9ad713fe"],
  ["issue167-20261129-playtest151", "e6c0cf61822bb8e1ff06e731942c95bfbaf448b3a70646f3c0ae3c735949f7cf"],
  ["issue167-20261128-playtest139", "83c9dc1c0de7ff98904b27f571bc7e002a855581ffe22620b8514a60dcfb4177"],
  ["issue167-20261127-overhaul232", "bb05e367185d3f6be0b447f7b8e2aa11164eb2f1cead17396c9842d25e3d22a0"],
  ["issue114-20261001-playtest147", "3eeaf9080506fad007322bba22af0bd675750ca30cefcb507a7de4a1364e73a3"],
  ["issue114-20261001", "ba92779ba5629c0b6877ce548c110f33db06f6bcf4fc1e4e5e3d1c6c264ddf7b"],
  ["issue100-20260930", "8bcae30230c94e544f9b8309c6aac5c0239a5f391758e2879ff51ba3b03d3e96"],
  ["issue78-20260927", "dbe4be3c2b106e0f9ad32f2b9b88bb073fb789ac1cfb978c4cc50cf859af157f"],
]);
const require = (condition, message) => { if (!condition) throw new Error(message); };
const canonical = (value) => Array.isArray(value) ? value.map(canonical)
  : value && typeof value === "object"
    ? Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]))
    : value;
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

export function validateSourceRevision(bytes, bridgeBytes, bridge, dataset, { requireInventory = true, allowSubset = false } = {}) {
  const revision = JSON.parse(bytes);
  require(revision?.schemaVersion === 1 && APPROVED_REVISIONS.has(revision.revisionId), "Unsupported source revision");
  require(hash(JSON.stringify(canonical(revision))) === APPROVED_REVISIONS.get(revision.revisionId), "Source revision differs from the approved identity/policy record");
  require(hash(bridgeBytes) === revision.identityBridgeSha256, "Source revision identity bridge hash mismatch");
  const baseline = new Map(bridge.cards.map((entry) => [entry.uid, entry.baselineDisplayId]));
  const deleted = new Set();
  for (const entry of revision.deletedBaselineCards) {
    require(baseline.get(entry.uid) === entry.baselineDisplayId && !deleted.has(entry.uid), "Source revision deleted identity mismatch");
    deleted.add(entry.uid);
  }
  const admitted = new Set(revision.admittedPreviouslyExcludedUids);
  require([...admitted].every((uid) => bridge.excludedUids.includes(uid)), "Source revision admission identity mismatch");
  const expected = new Set(revision.expectedUids);
  require(expected.size === revision.expectedUids.length, "Duplicate source revision identity");
  require(bridge.cards.every((entry) => expected.has(entry.uid) !== deleted.has(entry.uid)), "Source revision must account for each baseline identity exactly once");
  require([...admitted].every((uid) => expected.has(uid)), "Admitted source revision identity missing");
  if (requireInventory) {
    const actual = new Set(dataset.cards.map((card) => card.uid));
    if (!allowSubset) require([...expected].every((uid) => actual.has(uid)), "Source revision expected UID missing from dataset (undeclared deletion or identity change)");
    require([...actual].every((uid) => expected.has(uid)), "Dataset UID outside approved source revision (undeclared addition or retired identity)");
  }
  return {
    revisionId: revision.revisionId,
    sha256: hash(bytes),
    excludedUids: bridge.excludedUids.filter((uid) => !admitted.has(uid)).sort(),
  };
}
