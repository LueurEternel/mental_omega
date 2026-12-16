#!/usr/bin/env node
/**
 * InkOS v2.0.0 Deterministic Runtime Harness for Mental Omega 3.3.6 Reader's Edition
 *
 * Implements the exact truth/state contract from:
 *   - inkos/packages/core/src/models/runtime-state.ts
 *   - inkos/packages/core/src/state/state-reducer.ts
 *   - inkos/packages/core/src/state/state-validator.ts
 *   - inkos/packages/core/src/utils/hook-arbiter.ts
 *   - inkos/packages/core/src/state/state-projections.ts
 *
 * Commands:
 *   init-volume <vol> [--reset]
 *   prepare-context <vol> <chNum>
 *   validate-plan <vol> <chNum>
 *   commit-chapter <vol> <chNum> [--reapply]
 *   status [<vol>]
 *   list-chapters [<vol>]
 */

import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");
const WORKSPACE_DIR = path.join(PROJECT_ROOT, "inkos_workspace");
const INKOS_CONFIG_PATH = path.join(WORKSPACE_DIR, "inkos.json");
const CHAPTER_MANIFEST_PATH = path.join(WORKSPACE_DIR, "chapter_manifest.json");
const FOUNDATION_CANON_PATH = path.join(WORKSPACE_DIR, "foundation", "canon_authority.md");

const HOOK_STATUSES = new Set(["open", "progressing", "deferred", "resolved", "superseded"]);
const LANGUAGES = new Set(["zh", "en"]);

const VOLUME_ALIASES = {
  "01_allied": "01_allied",
  allied: "01_allied",
  "1": "01_allied",
  "01": "01_allied",
  "02_soviet": "02_soviet",
  soviet: "02_soviet",
  "2": "02_soviet",
  "02": "02_soviet",
  "03_epsilon": "03_epsilon",
  epsilon: "03_epsilon",
  "3": "03_epsilon",
  "03": "03_epsilon",
  "04_foehn": "04_foehn",
  foehn: "04_foehn",
  "4": "04_foehn",
  "04": "04_foehn",
};

const FACTION_ARSENAL_DIR = {
  "01_allied": "allied",
  "02_soviet": "soviet",
  "03_epsilon": "epsilon",
  "04_foehn": "foehn",
};

// ============================================================================
// Utilities & Atomic File Operations
// ============================================================================

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function readJsonSync(filePath) {
  const raw = stripBom(fs.readFileSync(filePath, "utf8"));
  return JSON.parse(raw);
}

function countCJK(text) {
  const m = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return m ? m.length : 0;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isIntMin(v, min) {
  return Number.isInteger(v) && v >= min;
}

function assertStrictKeys(obj, allowedKeys, label) {
  if (!isPlainObject(obj)) {
    throw new Error(`${label} must be a JSON object.`);
  }
  const allowed = new Set(allowedKeys);
  for (const key of Object.keys(obj)) {
    if (!allowed.has(key)) {
      throw new Error(`${label} contains unrecognized key "${key}" (strict schema).`);
    }
  }
}

async function atomicWriteFiles(writes) {
  const staged = [];
  const backups = [];
  const token = `${process.pid}-${crypto.randomBytes(4).toString("hex")}`;

  try {
    for (const w of writes) {
      await fsp.mkdir(path.dirname(w.path), { recursive: true });
      const tmpPath = `${w.path}.inkos-tmp-${token}`;
      await fsp.writeFile(tmpPath, w.content, "utf8");
      staged.push({ target: w.path, tmp: tmpPath });
    }

    for (const s of staged) {
      if (fs.existsSync(s.target)) {
        const bakPath = `${s.target}.inkos-bak-${token}`;
        await fsp.copyFile(s.target, bakPath);
        backups.push({ target: s.target, bak: bakPath, existed: true });
      } else {
        backups.push({ target: s.target, bak: null, existed: false });
      }
      await fsp.rename(s.tmp, s.target);
    }

    for (const b of backups) {
      if (b.bak && fs.existsSync(b.bak)) {
        await fsp.rm(b.bak, { force: true });
      }
    }
  } catch (err) {
    for (const s of staged) {
      if (fs.existsSync(s.tmp)) {
        await fsp.rm(s.tmp, { force: true }).catch(() => {});
      }
    }
    for (const b of backups) {
      if (b.existed && b.bak && fs.existsSync(b.bak)) {
        await fsp.rename(b.bak, b.target).catch(() => {});
      } else if (!b.existed && fs.existsSync(b.target)) {
        await fsp.rm(b.target, { force: true }).catch(() => {});
      }
    }
    throw err;
  }
}

// ============================================================================
// InkOS v2.0.0 Schema Parsers & Validators
// ============================================================================

function parseInkosConfig() {
  if (!fs.existsSync(INKOS_CONFIG_PATH)) {
    throw new Error(`Missing InkOS config: ${INKOS_CONFIG_PATH}`);
  }
  const cfg = readJsonSync(INKOS_CONFIG_PATH);
  if (!isPlainObject(cfg)) throw new Error("inkos.json must be an object.");
  if (cfg.name !== "mental-omega-readers-edition") {
    throw new Error(`inkos.json invalid name: expected "mental-omega-readers-edition", got ${JSON.stringify(cfg.name)}`);
  }
  if (cfg.language !== "zh") {
    throw new Error(`inkos.json invalid language: expected "zh", got ${JSON.stringify(cfg.language)}`);
  }
  if (cfg.version !== "2.0.0") {
    throw new Error(`inkos.json invalid version: expected "2.0.0", got ${JSON.stringify(cfg.version)}`);
  }
  return cfg;
}

function loadChapterManifest() {
  if (!fs.existsSync(CHAPTER_MANIFEST_PATH)) {
    throw new Error(`Missing chapter manifest: ${CHAPTER_MANIFEST_PATH}`);
  }
  return readJsonSync(CHAPTER_MANIFEST_PATH);
}

function resolveVolume(volArg) {
  if (!volArg) {
    throw new Error("Volume argument <vol> is required (01_allied | 02_soviet | 03_epsilon | 04_foehn).");
  }
  const normalized = VOLUME_ALIASES[String(volArg).trim().toLowerCase()];
  if (!normalized) {
    throw new Error(`Unknown volume "${volArg}". Valid volumes: 01_allied, 02_soviet, 03_epsilon, 04_foehn.`);
  }
  return normalized;
}

function resolveChapterSpec(vol, chArg) {
  const chNum = Number.parseInt(String(chArg), 10);
  if (!Number.isInteger(chNum) || chNum < 1 || String(chNum) !== String(chArg).replace(/^0+(?=\d)/, "")) {
    throw new Error(`Invalid chapter number "${chArg}". Must be a positive integer.`);
  }
  const manifest = loadChapterManifest();
  const list = manifest.volumes?.[vol];
  if (!Array.isArray(list)) {
    throw new Error(`No chapters defined for volume ${vol} in chapter_manifest.json.`);
  }
  const spec = list.find((item) => item.chNum === chNum);
  if (!spec) {
    throw new Error(`Chapter ${chNum} out of range for ${vol} (valid: 1..${list.length}).`);
  }
  return spec;
}

function parseStateManifest(val) {
  assertStrictKeys(val, ["schemaVersion", "language", "lastAppliedChapter", "projectionVersion"], "state_manifest");
  if (val.schemaVersion !== 2) throw new Error("state_manifest.schemaVersion must be 2.");
  if (!LANGUAGES.has(val.language)) throw new Error('state_manifest.language must be "zh" or "en".');
  if (!isIntMin(val.lastAppliedChapter, 0)) throw new Error("state_manifest.lastAppliedChapter must be integer >= 0.");
  if (!isIntMin(val.projectionVersion, 1)) throw new Error("state_manifest.projectionVersion must be integer >= 1.");
  return {
    schemaVersion: 2,
    language: val.language,
    lastAppliedChapter: val.lastAppliedChapter,
    projectionVersion: val.projectionVersion,
  };
}

function parseHookRecord(val, label = "hook") {
  assertStrictKeys(
    val,
    ["hookId", "startChapter", "type", "status", "lastAdvancedChapter", "expectedPayoff", "notes", "dependsOn", "paysOffInArc"],
    label,
  );
  if (!isNonEmptyString(val.hookId)) throw new Error(`${label}.hookId must be a non-empty string.`);
  if (!isIntMin(val.startChapter, 0)) throw new Error(`${label}.startChapter must be integer >= 0.`);
  if (!isNonEmptyString(val.type)) throw new Error(`${label}.type must be a non-empty string.`);
  if (!HOOK_STATUSES.has(val.status)) throw new Error(`${label}.status invalid: ${val.status}`);
  if (!isIntMin(val.lastAdvancedChapter, 0)) throw new Error(`${label}.lastAdvancedChapter must be integer >= 0.`);
  if (typeof val.expectedPayoff !== "string") throw new Error(`${label}.expectedPayoff must be a string.`);
  if (typeof val.notes !== "string") throw new Error(`${label}.notes must be a string.`);
  if (val.dependsOn !== undefined) {
    if (!Array.isArray(val.dependsOn) || val.dependsOn.some((d) => !isNonEmptyString(d))) {
      throw new Error(`${label}.dependsOn must be an array of non-empty strings.`);
    }
  }
  if (val.paysOffInArc !== undefined && typeof val.paysOffInArc !== "string") {
    throw new Error(`${label}.paysOffInArc must be a string.`);
  }
  const out = {
    hookId: val.hookId,
    startChapter: val.startChapter,
    type: val.type,
    status: val.status,
    lastAdvancedChapter: val.lastAdvancedChapter,
    expectedPayoff: val.expectedPayoff,
    notes: val.notes,
  };
  if (val.dependsOn !== undefined) out.dependsOn = [...val.dependsOn];
  if (val.paysOffInArc !== undefined) out.paysOffInArc = val.paysOffInArc;
  return out;
}

function parseHooksState(val) {
  assertStrictKeys(val, ["hooks"], "hooks");
  if (!Array.isArray(val.hooks)) throw new Error("hooks.hooks must be an array.");
  return {
    hooks: val.hooks.map((h, i) => parseHookRecord(h, `hooks.hooks[${i}]`)),
  };
}

function parseChapterSummaryRow(val, label = "chapterSummary") {
  assertStrictKeys(
    val,
    ["chapter", "title", "characters", "events", "stateChanges", "hookActivity", "mood", "chapterType"],
    label,
  );
  if (!isIntMin(val.chapter, 1)) throw new Error(`${label}.chapter must be integer >= 1.`);
  if (!isNonEmptyString(val.title)) throw new Error(`${label}.title must be a non-empty string.`);
  for (const field of ["characters", "events", "stateChanges", "hookActivity", "mood", "chapterType"]) {
    if (typeof val[field] !== "string") throw new Error(`${label}.${field} must be a string.`);
  }
  return {
    chapter: val.chapter,
    title: val.title,
    characters: val.characters,
    events: val.events,
    stateChanges: val.stateChanges,
    hookActivity: val.hookActivity,
    mood: val.mood,
    chapterType: val.chapterType,
  };
}

function parseChapterSummariesState(val) {
  assertStrictKeys(val, ["rows"], "chapter_summaries");
  if (!Array.isArray(val.rows)) throw new Error("chapter_summaries.rows must be an array.");
  return {
    rows: val.rows.map((r, i) => parseChapterSummaryRow(r, `chapter_summaries.rows[${i}]`)),
  };
}

function parseCurrentStateFact(val, label = "fact") {
  assertStrictKeys(
    val,
    ["subject", "predicate", "object", "validFromChapter", "validUntilChapter", "sourceChapter"],
    label,
  );
  if (!isNonEmptyString(val.subject)) throw new Error(`${label}.subject must be non-empty string.`);
  if (!isNonEmptyString(val.predicate)) throw new Error(`${label}.predicate must be non-empty string.`);
  if (!isNonEmptyString(val.object)) throw new Error(`${label}.object must be non-empty string.`);
  if (!isIntMin(val.validFromChapter, 0)) throw new Error(`${label}.validFromChapter must be integer >= 0.`);
  if (val.validUntilChapter !== null && !isIntMin(val.validUntilChapter, 0)) {
    throw new Error(`${label}.validUntilChapter must be null or integer >= 0.`);
  }
  if (!isIntMin(val.sourceChapter, 0)) throw new Error(`${label}.sourceChapter must be integer >= 0.`);
  return {
    subject: val.subject,
    predicate: val.predicate,
    object: val.object,
    validFromChapter: val.validFromChapter,
    validUntilChapter: val.validUntilChapter,
    sourceChapter: val.sourceChapter,
  };
}

function parseCurrentStateState(val) {
  assertStrictKeys(val, ["chapter", "facts"], "current_state");
  if (!isIntMin(val.chapter, 0)) throw new Error("current_state.chapter must be integer >= 0.");
  if (!Array.isArray(val.facts)) throw new Error("current_state.facts must be an array.");
  return {
    chapter: val.chapter,
    facts: val.facts.map((f, i) => parseCurrentStateFact(f, `current_state.facts[${i}]`)),
  };
}

function parseStateFactInput(val, label) {
  assertStrictKeys(val, ["subject", "predicate", "object"], label);
  if (!isNonEmptyString(val.subject)) throw new Error(`${label}.subject must be non-empty string.`);
  if (!isNonEmptyString(val.predicate)) throw new Error(`${label}.predicate must be non-empty string.`);
  if (!isNonEmptyString(val.object)) throw new Error(`${label}.object must be non-empty string.`);
  return { subject: val.subject, predicate: val.predicate, object: val.object };
}

function parseStateFactSelector(val, label) {
  assertStrictKeys(val, ["subject", "predicate", "object"], label);
  if (!isNonEmptyString(val.subject)) throw new Error(`${label}.subject must be non-empty string.`);
  if (!isNonEmptyString(val.predicate)) throw new Error(`${label}.predicate must be non-empty string.`);
  if (val.object !== undefined && !isNonEmptyString(val.object)) {
    throw new Error(`${label}.object if provided must be non-empty string.`);
  }
  const out = { subject: val.subject, predicate: val.predicate };
  if (val.object !== undefined) out.object = val.object;
  return out;
}

function parseRuntimeStateDelta(raw) {
  assertStrictKeys(
    raw,
    ["chapter", "factOps", "stateFactOps", "hookOps", "newHookCandidates", "chapterSummary"],
    "state_delta",
  );
  if (!isIntMin(raw.chapter, 1)) throw new Error("state_delta.chapter must be integer >= 1.");
  if (raw.factOps !== undefined && raw.stateFactOps !== undefined) {
    throw new Error("state_delta must not specify both factOps and stateFactOps.");
  }
  const rawFactOps = raw.factOps ?? raw.stateFactOps;
  if (!isPlainObject(rawFactOps)) {
    throw new Error("state_delta.factOps (or stateFactOps) is required and must be an object.");
  }
  assertStrictKeys(rawFactOps, ["upsert", "expire"], "state_delta.factOps");
  if (!Array.isArray(rawFactOps.upsert)) throw new Error("state_delta.factOps.upsert must be an array.");
  if (!Array.isArray(rawFactOps.expire)) throw new Error("state_delta.factOps.expire must be an array.");

  if (!isPlainObject(raw.hookOps)) throw new Error("state_delta.hookOps is required and must be an object.");
  assertStrictKeys(raw.hookOps, ["upsert", "mention", "resolve", "defer"], "state_delta.hookOps");
  for (const k of ["upsert", "mention", "resolve", "defer"]) {
    if (!Array.isArray(raw.hookOps[k])) throw new Error(`state_delta.hookOps.${k} must be an array.`);
  }
  for (const k of ["mention", "resolve", "defer"]) {
    if (raw.hookOps[k].some((id) => !isNonEmptyString(id))) {
      throw new Error(`state_delta.hookOps.${k} must contain non-empty strings.`);
    }
  }

  const candidates = raw.newHookCandidates ?? [];
  if (!Array.isArray(candidates)) throw new Error("state_delta.newHookCandidates must be an array.");
  const parsedCandidates = candidates.map((c, i) => {
    assertStrictKeys(c, ["type", "expectedPayoff", "notes"], `state_delta.newHookCandidates[${i}]`);
    if (!isNonEmptyString(c.type)) throw new Error(`newHookCandidates[${i}].type must be non-empty.`);
    if (!isNonEmptyString(c.expectedPayoff)) throw new Error(`newHookCandidates[${i}].expectedPayoff must be non-empty.`);
    if (typeof c.notes !== "string") throw new Error(`newHookCandidates[${i}].notes must be a string.`);
    return { type: c.type, expectedPayoff: c.expectedPayoff, notes: c.notes };
  });

  const delta = {
    chapter: raw.chapter,
    factOps: {
      upsert: rawFactOps.upsert.map((u, i) => parseStateFactInput(u, `factOps.upsert[${i}]`)),
      expire: rawFactOps.expire.map((e, i) => parseStateFactSelector(e, `factOps.expire[${i}]`)),
    },
    hookOps: {
      upsert: raw.hookOps.upsert.map((h, i) => parseHookRecord(h, `hookOps.upsert[${i}]`)),
      mention: [...raw.hookOps.mention],
      resolve: [...raw.hookOps.resolve],
      defer: [...raw.hookOps.defer],
    },
    newHookCandidates: parsedCandidates,
  };

  if (raw.chapterSummary !== undefined) {
    delta.chapterSummary = parseChapterSummaryRow(raw.chapterSummary, "state_delta.chapterSummary");
  }
  return delta;
}

function validateRuntimeState(input) {
  const issues = [];
  let manifest;
  let currentState;
  let hooks;
  let chapterSummaries;

  try {
    manifest = parseStateManifest(input.manifest);
  } catch (err) {
    issues.push({ code: "invalid_manifest", message: err.message, path: "manifest" });
  }
  try {
    currentState = parseCurrentStateState(input.currentState);
  } catch (err) {
    issues.push({ code: "invalid_current_state", message: err.message, path: "currentState" });
  }
  try {
    hooks = parseHooksState(input.hooks);
  } catch (err) {
    issues.push({ code: "invalid_hooks_state", message: err.message, path: "hooks" });
  }
  try {
    chapterSummaries = parseChapterSummariesState(input.chapterSummaries);
  } catch (err) {
    issues.push({ code: "invalid_chapter_summaries_state", message: err.message, path: "chapterSummaries" });
  }

  if (hooks) {
    const seen = new Set();
    for (const h of hooks.hooks) {
      if (seen.has(h.hookId)) {
        issues.push({ code: "duplicate_hook_id", message: `duplicate hook id: ${h.hookId}`, path: `hooks.${h.hookId}` });
      }
      seen.add(h.hookId);
    }
  }

  if (chapterSummaries) {
    const seen = new Set();
    for (const row of chapterSummaries.rows) {
      if (seen.has(row.chapter)) {
        issues.push({ code: "duplicate_summary_chapter", message: `duplicate summary chapter: ${row.chapter}`, path: `chapterSummaries.${row.chapter}` });
      }
      seen.add(row.chapter);
    }
  }

  if (manifest && currentState && currentState.chapter > manifest.lastAppliedChapter) {
    issues.push({
      code: "current_state_ahead_of_manifest",
      message: `current state chapter ${currentState.chapter} exceeds manifest ${manifest.lastAppliedChapter}`,
      path: "currentState.chapter",
    });
  }

  return issues;
}

// ============================================================================
// Hook Arbiter & State Reducer (exact match to InkOS v2.0.0)
// ============================================================================

function uniqueHookIds(values, operation) {
  const normalized = values.map((v) => v.trim());
  if (normalized.some((v) => !v)) throw new Error(`Hook ${operation} contains an empty id.`);
  if (new Set(normalized).size !== normalized.length) throw new Error(`Hook ${operation} contains duplicate ids.`);
  return normalized;
}

function sortHooks(left, right) {
  return (
    left.startChapter - right.startChapter ||
    left.lastAdvancedChapter - right.lastAdvancedChapter ||
    left.hookId.localeCompare(right.hookId)
  );
}

function buildCanonicalHookId(existingIds) {
  const base = "hook";
  let next = base;
  let suffix = 2;
  while (existingIds.has(next)) {
    next = `${base}-${suffix}`;
    suffix += 1;
  }
  return next;
}

function arbitrateRuntimeStateDeltaHooks({ hooks, delta, allowNewHooks = true }) {
  const workingHooks = hooks.map((h) => ({ ...h }));
  const knownHookIds = new Set(workingHooks.map((h) => h.hookId));
  const upsertsById = new Map();
  const mentions = uniqueHookIds(delta.hookOps.mention, "mention");
  const resolves = uniqueHookIds(delta.hookOps.resolve, "resolve");
  const defers = uniqueHookIds(delta.hookOps.defer, "defer");
  const decisions = [];

  for (const hook of delta.hookOps.upsert) {
    if (knownHookIds.has(hook.hookId)) {
      const normalized = { ...hook };
      upsertsById.set(normalized.hookId, normalized);
      const idx = workingHooks.findIndex((c) => c.hookId === normalized.hookId);
      if (idx >= 0) workingHooks[idx] = normalized;
      else workingHooks.push(normalized);
      continue;
    }
    throw new Error(`Hook upsert references unknown hook id: ${hook.hookId}. Submit a newHookCandidate instead.`);
  }

  for (const id of mentions) {
    if (!knownHookIds.has(id)) throw new Error(`Hook mention references unknown hook id: ${id}`);
  }
  for (const id of resolves) {
    if (!knownHookIds.has(id)) throw new Error(`Hook resolve references unknown hook id: ${id}`);
  }
  for (const id of defers) {
    if (!knownHookIds.has(id)) throw new Error(`Hook defer references unknown hook id: ${id}`);
  }

  if (allowNewHooks === false && delta.newHookCandidates.length > 0) {
    throw new Error("This settlement forbids new hooks, but newHookCandidates was submitted.");
  }

  for (const candidate of delta.newHookCandidates) {
    if (!candidate.type.trim() || !candidate.expectedPayoff.trim()) {
      throw new Error("New hook candidates require non-empty type and expectedPayoff.");
    }
    const existingIds = new Set([...workingHooks.map((h) => h.hookId), ...upsertsById.keys()]);
    const hookId = buildCanonicalHookId(existingIds);
    const created = {
      hookId,
      startChapter: delta.chapter,
      type: candidate.type.trim(),
      status: "open",
      lastAdvancedChapter: delta.chapter,
      expectedPayoff: candidate.expectedPayoff.trim(),
      notes: candidate.notes.trim(),
    };
    upsertsById.set(created.hookId, created);
    workingHooks.push(created);
    decisions.push({ action: "created", hookId: created.hookId, candidate });
  }

  const resolvedDelta = {
    ...delta,
    hookOps: {
      upsert: [...upsertsById.values()].sort(sortHooks),
      mention: mentions
        .filter((id) => !upsertsById.has(id))
        .filter((id) => !resolves.includes(id))
        .filter((id) => !defers.includes(id))
        .sort(),
      resolve: resolves,
      defer: defers,
    },
    newHookCandidates: [],
  };

  return { resolvedDelta, decisions };
}

function mergeHookRecord(existing, incoming) {
  if (existing.status === "superseded") return existing;
  if (incoming.status === "superseded") {
    if (existing.status === "resolved") {
      throw Object.assign(new Error(`Cannot withdraw resolved history ${existing.hookId}`), {
        code: "HOOK_RESOLVED_HISTORY",
      });
    }
    if (!incoming.notes.trim()) {
      throw Object.assign(new Error(`Withdrawal authority is required for ${existing.hookId}`), {
        code: "HOOK_WITHDRAWAL_REASON_REQUIRED",
      });
    }
    return {
      ...existing,
      status: "superseded",
      notes: `${existing.notes}\n${incoming.notes.trim()}`.trim(),
    };
  }
  const advanced = Math.max(existing.lastAdvancedChapter, incoming.lastAdvancedChapter);
  return {
    ...existing,
    startChapter: Math.min(existing.startChapter, incoming.startChapter),
    type: incoming.type.trim() || existing.type,
    status: existing.status === "resolved" ? "resolved" : incoming.status,
    lastAdvancedChapter: advanced,
    expectedPayoff: incoming.expectedPayoff.trim() || existing.expectedPayoff,
    notes: incoming.notes.trim() || existing.notes,
  };
}

function applyHookOps(hooksState, delta) {
  const hooksById = new Map(hooksState.hooks.map((h) => [h.hookId, { ...h }]));

  for (const hook of delta.hookOps.upsert) {
    const same = hooksById.get(hook.hookId);
    if (same) {
      hooksById.set(same.hookId, mergeHookRecord(same, hook));
    } else {
      hooksById.set(hook.hookId, { ...hook });
    }
  }

  for (const hookId of delta.hookOps.resolve) {
    const existing = hooksById.get(hookId);
    if (!existing) throw new Error(`cannot resolve unknown hook ${hookId}`);
    if (existing.status === "superseded") {
      throw Object.assign(new Error(`Cannot resolve superseded hook ${hookId}`), { code: "HOOK_SUPERSEDED" });
    }
    hooksById.set(hookId, {
      ...existing,
      status: "resolved",
      lastAdvancedChapter: Math.max(existing.lastAdvancedChapter, delta.chapter),
    });
  }

  for (const hookId of delta.hookOps.defer) {
    const existing = hooksById.get(hookId);
    if (!existing) throw new Error(`cannot defer unknown hook ${hookId}`);
    if (existing.status === "superseded") {
      throw Object.assign(new Error(`Cannot defer superseded hook ${hookId}`), { code: "HOOK_SUPERSEDED" });
    }
    hooksById.set(hookId, {
      ...existing,
      status: "deferred",
    });
  }

  return {
    hooks: [...hooksById.values()].sort(sortHooks),
  };
}

function applyFactOps(currentState, delta) {
  const nextFacts = currentState.facts.map((f) => ({ ...f }));
  const active = (f) => f.validUntilChapter === null || f.validUntilChapter >= delta.chapter;
  const sameKey = (f, sel) =>
    f.subject === sel.subject.trim() &&
    f.predicate === sel.predicate.trim() &&
    (sel.object === undefined || f.object === sel.object.trim());

  for (const selector of delta.factOps.expire) {
    for (const fact of nextFacts) {
      if (active(fact) && sameKey(fact, selector)) {
        fact.validUntilChapter = Math.max(0, delta.chapter - 1);
      }
    }
  }

  for (const input of delta.factOps.upsert) {
    const fact = {
      subject: input.subject.trim(),
      predicate: input.predicate.trim(),
      object: input.object.trim(),
    };
    const exact = nextFacts.some((c) => active(c) && sameKey(c, fact));
    if (exact) continue;
    for (const c of nextFacts) {
      if (active(c) && c.subject === fact.subject && c.predicate === fact.predicate) {
        c.validUntilChapter = Math.max(0, delta.chapter - 1);
      }
    }
    nextFacts.push({
      ...fact,
      validFromChapter: delta.chapter,
      validUntilChapter: null,
      sourceChapter: delta.chapter,
    });
  }

  return {
    chapter: delta.chapter,
    facts: nextFacts.sort(
      (left, right) => left.predicate.localeCompare(right.predicate) || left.object.localeCompare(right.object),
    ),
  };
}

function applySummaryDelta(state, delta, allowReapply = false) {
  if (!delta.chapterSummary) {
    return { rows: [...state.rows].sort((l, r) => l.chapter - r.chapter) };
  }
  return {
    rows: [
      ...(allowReapply ? state.rows.filter((r) => r.chapter !== delta.chapterSummary.chapter) : state.rows),
      delta.chapterSummary,
    ].sort((l, r) => l.chapter - r.chapter),
  };
}

function applyRuntimeStateDelta({ snapshot, delta, allowReapply = false }) {
  const preIssues = validateRuntimeState(snapshot);
  if (preIssues.length > 0) {
    throw new Error(`Invalid baseline runtime state: ${preIssues.map((i) => `${i.code}: ${i.message}`).join("; ")}`);
  }

  if (delta.chapter > snapshot.manifest.lastAppliedChapter + 1) {
    throw Object.assign(new Error("The previous chapter has no applied state projection."), {
      code: "STATE_PROJECTION_GAP",
      lastAppliedChapter: snapshot.manifest.lastAppliedChapter,
      requestedChapter: delta.chapter,
      firstPendingChapter: snapshot.manifest.lastAppliedChapter + 1,
    });
  }
  if (
    allowReapply
      ? delta.chapter < snapshot.manifest.lastAppliedChapter
      : delta.chapter <= snapshot.manifest.lastAppliedChapter
  ) {
    throw new Error(`delta chapter ${delta.chapter} goes backwards (lastAppliedChapter=${snapshot.manifest.lastAppliedChapter})`);
  }

  if (delta.chapterSummary && delta.chapterSummary.chapter !== delta.chapter) {
    throw new Error(`chapter summary ${delta.chapterSummary.chapter} does not match delta chapter ${delta.chapter}`);
  }
  if (
    delta.chapterSummary &&
    snapshot.chapterSummaries.rows.some((r) => r.chapter === delta.chapterSummary.chapter) &&
    !allowReapply
  ) {
    throw new Error(`duplicate summary row for chapter ${delta.chapterSummary.chapter}`);
  }

  const hooks = applyHookOps(snapshot.hooks, delta);
  const currentState = applyFactOps(snapshot.currentState, delta);
  const chapterSummaries = applySummaryDelta(snapshot.chapterSummaries, delta, allowReapply);

  const next = {
    manifest: {
      ...snapshot.manifest,
      lastAppliedChapter: delta.chapter,
      projectionVersion: snapshot.manifest.projectionVersion + 1,
    },
    currentState,
    hooks,
    chapterSummaries,
  };

  const issues = validateRuntimeState(next);
  if (issues.length > 0) {
    throw new Error(issues.map((i) => `${i.code}: ${i.message}`).join("; "));
  }
  return next;
}

// ============================================================================
// Projections (matching state-projections.ts)
// ============================================================================

function escapeCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>").trim();
}

function renderHooksProjection(state, language = "zh") {
  const title = language === "en" ? "# Pending Hooks" : "# 伏笔池";
  const headers =
    language === "en"
      ? ["| hook_id | start_chapter | type | status | last_advanced_chapter | expected_payoff | notes |", "| --- | --- | --- | --- | --- | --- | --- |"]
      : ["| hook_id | 起始章节 | 类型 | 状态 | 最近推进 | 预期回收 | 备注 |", "| --- | --- | --- | --- | --- | --- | --- |"];
  const rows = [...state.hooks]
    .sort(sortHooks)
    .map(
      (h) =>
        `| ${[h.hookId, h.startChapter, h.type, h.status, h.lastAdvancedChapter, h.expectedPayoff, h.notes]
          .map(escapeCell)
          .join(" | ")} |`,
    );
  return [title, "", ...headers, ...rows, ""].join("\n");
}

function renderChapterSummariesProjection(state, language = "zh") {
  const title = language === "en" ? "# Chapter Summaries" : "# 章节摘要";
  const headers =
    language === "en"
      ? ["| Chapter | Title | Characters | Key Events | State Changes | Hook Activity | Mood | Chapter Type |", "| --- | --- | --- | --- | --- | --- | --- | --- |"]
      : ["| 章节 | 标题 | 出场人物 | 关键事件 | 状态变化 | 伏笔动态 | 情绪基调 | 章节类型 |", "| --- | --- | --- | --- | --- | --- | --- | --- |"];
  const rows = [...state.rows]
    .sort((l, r) => l.chapter - r.chapter)
    .map(
      (s) =>
        `| ${[s.chapter, s.title, s.characters, s.events, s.stateChanges, s.hookActivity, s.mood, s.chapterType]
          .map(escapeCell)
          .join(" | ")} |`,
    );
  return [title, "", ...headers, ...rows, ""].join("\n");
}

function renderCurrentStateProjection(state, language = "zh") {
  const title = language === "en" ? "# Current State" : "# 当前状态";
  const label = language === "en" ? "Current chapter" : "当前章节";
  const headers =
    language === "en"
      ? ["| Subject | Predicate | Object | Valid from | Source chapter |", "| --- | --- | --- | --- | --- |"]
      : ["| 主体 | 关系 / 属性 | 当前事实 | 生效章节 | 来源章节 |", "| --- | --- | --- | --- | --- |"];
  const facts = state.facts
    .filter((f) => f.validUntilChapter === null || f.validUntilChapter >= state.chapter)
    .sort((l, r) => l.subject.localeCompare(r.subject) || l.predicate.localeCompare(r.predicate) || l.object.localeCompare(r.object))
    .map((f) => `| ${[f.subject, f.predicate, f.object, f.validFromChapter, f.sourceChapter].map(escapeCell).join(" | ")} |`);
  return [title, "", `> ${label}: ${state.chapter}`, "", ...headers, ...facts, ""].join("\n");
}

// ============================================================================
// Runtime Directory Helpers
// ============================================================================

function getVolumeDir(vol) {
  return path.join(WORKSPACE_DIR, "volumes", vol);
}

function getRuntimeDir(vol) {
  return path.join(getVolumeDir(vol), "runtime");
}

function getChapterWorkDir(vol, chNum) {
  return path.join(getVolumeDir(vol), "chapters", `ch${pad2(chNum)}`);
}

function runtimePaths(vol) {
  const dir = getRuntimeDir(vol);
  return {
    dir,
    manifest: path.join(dir, "state_manifest.json"),
    hooks: path.join(dir, "hooks.json"),
    currentState: path.join(dir, "current_state.json"),
    chapterSummaries: path.join(dir, "chapter_summaries.json"),
    currentStateMd: path.join(dir, "current_state.md"),
    hooksMd: path.join(dir, "pending_hooks.md"),
    chapterSummariesMd: path.join(dir, "chapter_summaries.md"),
  };
}

function loadRuntimeSnapshot(vol) {
  const p = runtimePaths(vol);
  for (const [key, filePath] of [
    ["state_manifest.json", p.manifest],
    ["hooks.json", p.hooks],
    ["current_state.json", p.currentState],
    ["chapter_summaries.json", p.chapterSummaries],
  ]) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Missing runtime file ${key} in ${p.dir}. Run: node scripts/inkos_harness.mjs init-volume ${vol}`);
    }
  }
  const snapshot = {
    manifest: readJsonSync(p.manifest),
    hooks: readJsonSync(p.hooks),
    currentState: readJsonSync(p.currentState),
    chapterSummaries: readJsonSync(p.chapterSummaries),
  };
  const issues = validateRuntimeState(snapshot);
  if (issues.length > 0) {
    throw new Error(`Invalid runtime state for ${vol}: ${issues.map((i) => `${i.code}@${i.path}: ${i.message}`).join("; ")}`);
  }
  return snapshot;
}

async function persistRuntimeSnapshot(vol, snapshot, extraWrites = []) {
  const issues = validateRuntimeState(snapshot);
  if (issues.length > 0) {
    throw new Error(`Refusing to persist invalid runtime state: ${issues.map((i) => `${i.code}: ${i.message}`).join("; ")}`);
  }
  const p = runtimePaths(vol);
  const lang = snapshot.manifest.language;
  const writes = [
    { path: p.manifest, content: `${JSON.stringify(snapshot.manifest, null, 2)}\n` },
    { path: p.hooks, content: `${JSON.stringify(snapshot.hooks, null, 2)}\n` },
    { path: p.currentState, content: `${JSON.stringify(snapshot.currentState, null, 2)}\n` },
    { path: p.chapterSummaries, content: `${JSON.stringify(snapshot.chapterSummaries, null, 2)}\n` },
    { path: p.currentStateMd, content: renderCurrentStateProjection(snapshot.currentState, lang) },
    { path: p.hooksMd, content: renderHooksProjection(snapshot.hooks, lang) },
    { path: p.chapterSummariesMd, content: renderChapterSummariesProjection(snapshot.chapterSummaries, lang) },
    ...extraWrites,
  ];
  await atomicWriteFiles(writes);
}

// ============================================================================
// Command 1: init-volume <vol>
// ============================================================================

async function cmdInitVolume(args) {
  const cfg = parseInkosConfig();
  const reset = args.includes("--reset");
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vol = resolveVolume(posArgs[0]);
  const volSpec = cfg.volumes?.[vol];
  const manifest = loadChapterManifest();
  const chapters = manifest.volumes?.[vol] || [];

  const p = runtimePaths(vol);
  const allExist =
    fs.existsSync(p.manifest) &&
    fs.existsSync(p.hooks) &&
    fs.existsSync(p.currentState) &&
    fs.existsSync(p.chapterSummaries);

  if (allExist && !reset) {
    const snap = loadRuntimeSnapshot(vol);
    const lang = snap.manifest.language;
    await atomicWriteFiles([
      { path: p.currentStateMd, content: renderCurrentStateProjection(snap.currentState, lang) },
      { path: p.hooksMd, content: renderHooksProjection(snap.hooks, lang) },
      { path: p.chapterSummariesMd, content: renderChapterSummariesProjection(snap.chapterSummaries, lang) },
    ]);
    console.log(`[init-volume] Volume "${vol}" (${volSpec?.title || vol}) validated & projections synced.`);
    console.log(
      `  lastAppliedChapter=${snap.manifest.lastAppliedChapter}/${chapters.length}, projectionVersion=${snap.manifest.projectionVersion}, activeFacts=${snap.currentState.facts.filter((f) => f.validUntilChapter === null).length}, hooks=${snap.hooks.hooks.length}, summaries=${snap.chapterSummaries.rows.length}`,
    );
    return;
  }

  const initialSnapshot = {
    manifest: {
      schemaVersion: 2,
      language: cfg.language,
      lastAppliedChapter: 0,
      projectionVersion: 1,
    },
    currentState: { chapter: 0, facts: [] },
    hooks: { hooks: [] },
    chapterSummaries: { rows: [] },
  };

  await fsp.mkdir(path.join(getVolumeDir(vol), "chapters"), { recursive: true });
  await fsp.mkdir(path.join(getVolumeDir(vol), "snapshots"), { recursive: true });
  await persistRuntimeSnapshot(vol, initialSnapshot);

  console.log(`[init-volume] Initialized volume "${vol}" (${volSpec?.title || vol}) in ${p.dir}`);
  console.log(
    `  chapters=${chapters.length}, schemaVersion=2, lastAppliedChapter=0, projectionVersion=1`,
  );
}

// ============================================================================
// Command 2: prepare-context <vol> <chNum>
// ============================================================================

function findUnitFxSubset(unitIds, unitFxData) {
  const unitsMap = unitFxData?.units || {};
  const result = [];
  const seen = new Set();

  // Always include key Chapter 1 / iconic laser color guard units if relevant or present
  for (const id of unitIds) {
    if (seen.has(id)) continue;
    const u = unitsMap[id];
    if (!u) continue;
    seen.add(id);
    result.push(u);
  }
  return result;
}

function formatWeaponFx(w) {
  if (!w) return "—";
  const parts = [`${w.weapon_id}(dmg=${w.damage}, rof=${w.rof}, rng=${w.range}, warhead=${w.warhead})`];
  if (w.is_laser) {
    parts.push(`LASER[inner=${w.laser_inner_rgb}, outer=${w.laser_outer_rgb}, dur=${w.laser_duration}]`);
  }
  if (w.is_electric_bolt) parts.push(`ELECTRIC[${w.bolt_color || "blue/cyan"}]`);
  if (w.is_rad_beam) parts.push(`RAD[${w.rad_color || "rad"}]`);
  if (w.is_sonic) parts.push("SONIC");
  if (w.is_psychic) parts.push("PSYCHIC");
  if (w.is_cryo) parts.push("CRYO");
  const targets = [];
  if (w.aa) targets.push("AA");
  if (w.ag) targets.push("AG");
  parts.push(targets.join("/") || "NoTarget");
  return parts.join(" ");
}

async function cmdPrepareContext(args) {
  const cfg = parseInkosConfig();
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vol = resolveVolume(posArgs[0]);
  const chSpec = resolveChapterSpec(vol, posArgs[1]);
  const chNum = chSpec.chNum;
  const chTag = `ch${pad2(chNum)}`;
  const snapshot = loadRuntimeSnapshot(vol);

  // 1. Protected Foundation / Canon authority (canon_authority + foundation/01..05*.md + canon/serious_lore_threads.md)
  const canonAuthority = fs.existsSync(FOUNDATION_CANON_PATH)
    ? stripBom(fs.readFileSync(FOUNDATION_CANON_PATH, "utf8")).trim()
    : "(missing inkos_workspace/foundation/canon_authority.md)";

  const foundationDir = path.join(WORKSPACE_DIR, "foundation");
  const numberedFoundationFiles = fs.existsSync(foundationDir)
    ? fs
        .readdirSync(foundationDir, { withFileTypes: true })
        .filter((d) => d.isFile() && /^\d{2}_.+\.md$/i.test(d.name))
        .map((d) => d.name)
        .sort((a, b) => a.localeCompare(b, "en"))
    : [];
  const foundationSections = numberedFoundationFiles.map((fileName) => {
    const full = path.join(foundationDir, fileName);
    const text = stripBom(fs.readFileSync(full, "utf8")).trim();
    return `### [FOUNDATION: foundation/${fileName}]\n\n${text}`;
  });

  const seriousLorePath = path.join(WORKSPACE_DIR, "canon", "serious_lore_threads.md");
  const seriousLoreText = fs.existsSync(seriousLorePath)
    ? stripBom(fs.readFileSync(seriousLorePath, "utf8")).trim()
    : "";

  const craftSynthesisPath = path.join(WORKSPACE_DIR, "INKOS_V6_1_CRAFT_SYNTHESIS.md");
  const craftSynthesisText = fs.existsSync(craftSynthesisPath)
    ? stripBom(fs.readFileSync(craftSynthesisPath, "utf8")).trim()
    : "";

  const chronologyPath = path.join(WORKSPACE_DIR, "canon", "137_missions_chronology.json");
  const chronologyData = fs.existsSync(chronologyPath) ? readJsonSync(chronologyPath) : null;
  const chronologyChapter = chronologyData?.volumes?.[vol]?.chapters?.find(
    (c) => Number.parseInt(c.chapter_number, 10) === chNum,
  );
  const chronologyMissionMeta = new Map(
    (chronologyChapter?.missions || []).map((m) => [m.mission_id, m]),
  );

  const playbookPath = path.join(PROJECT_ROOT, cfg.canonSources.playbook);
  const playbookText = fs.existsSync(playbookPath)
    ? stripBom(fs.readFileSync(playbookPath, "utf8")).trim()
    : "(missing LITERARY_CRAFT_PLAYBOOK.md)";

  const termPath = path.join(PROJECT_ROOT, cfg.canonSources.zhTerminologyOfficial);
  const termData = fs.existsSync(termPath) ? readJsonSync(termPath) : null;
  const antiDrift = termData?.metadata?.anti_drift_warnings || [];

  // 2. Previous chapter tail (Anti-Seam Law)
  let prevTailSection = "（本章为该部首章，无前章正文尾段；若属第2–4部，须严格对齐 `timeline_master.json` 跨阵营同期时间锚点。）";
  if (chNum > 1) {
    const manifest = loadChapterManifest();
    const prevSpec = manifest.volumes[vol].find((c) => c.chNum === chNum - 1);
    const prevWorkRevised = path.join(getChapterWorkDir(vol, chNum - 1), "revised.md");
    const prevPublished = path.join(PROJECT_ROOT, "readers_edition", vol, `${prevSpec.slug}.md`);
    let prevText = null;
    let prevSrc = null;
    if (fs.existsSync(prevWorkRevised)) {
      prevText = stripBom(fs.readFileSync(prevWorkRevised, "utf8"));
      prevSrc = path.relative(PROJECT_ROOT, prevWorkRevised);
    } else if (fs.existsSync(prevPublished)) {
      prevText = stripBom(fs.readFileSync(prevPublished, "utf8"));
      prevSrc = path.relative(PROJECT_ROOT, prevPublished);
    }
    if (prevText) {
      // Strip appendix if present so tail focuses on narrative prose ending
      const appIdx = prevText.search(/\r?\n##\s+本章[^\n]*图鉴/);
      const proseOnly = (appIdx >= 0 ? prevText.slice(0, appIdx) : prevText).trim();
      const tail = proseOnly.slice(-1600);
      prevTailSection = [
        `- 来源：\`${prevSrc}\`（${prevSpec.titleZh}）`,
        `- 衔接铁律：前 200–400 字必须通过物理余波桥 / 物件伤口传递桥 / 未尽对白回声桥 / 伏笔反讽对切桥咬合以下尾段：`,
        "",
        "```markdown",
        tail,
        "```",
      ].join("\n");
    } else {
      prevTailSection = `（前章 ${prevSpec.titleZh} 尚未定稿；请先完成 ch${pad2(chNum - 1)} 并提交，或确保遵循无缝衔接铁律。）`;
    }
  }

  // 3. Missions & Mission Arsenals
  const missionBlocks = [];
  const collectedUnitIds = new Set(["ABRM", "AERO", "ETNK", "FV", "E1", "GGI"]);
  const factionDir = FACTION_ARSENAL_DIR[vol];

  for (const mId of chSpec.missionIds) {
    const mPath = path.join(PROJECT_ROOT, cfg.canonSources.missionsDir, `${mId}.json`);
    const aPath = path.join(PROJECT_ROOT, cfg.canonSources.missionArsenalsDir, factionDir, `${mId}.json`);

    if (!fs.existsSync(mPath)) {
      missionBlocks.push(`### [${mId}] (MISSING ${mPath})`);
      continue;
    }
    const m = readJsonSync(mPath);
    const dialogues = Array.isArray(m.in_mission_texts) ? m.in_mission_texts : [];
    const dialogueLines = dialogues.slice(0, 60).map((d, idx) => {
      const zh = (d.text_zh || "").replace(/\r?\n/g, " ");
      const en = (d.text_en || "").replace(/\r?\n/g, " ");
      return `${idx + 1}. [${d.csf_key || d.trigger_name || "TEXT"}] ZH: ${zh} | EN: ${en}`;
    });
    if (dialogues.length > 60) {
      dialogueLines.push(`...（共 ${dialogues.length} 条触发文本，其余见 sources/missions/${mId}.json）`);
    }

    let arsenalSummary = "（无对应 mission_arsenals JSON）";
    if (fs.existsSync(aPath)) {
      const a = readJsonSync(aPath);
      const extractIds = (obj) => {
        if (!obj) return [];
        if (Array.isArray(obj)) return obj.map((x) => (typeof x === "string" ? x : x?.id)).filter(Boolean);
        if (typeof obj === "object") {
          return Object.values(obj).flatMap((v) => extractIds(v));
        }
        return [];
      };
      const ids = [...new Set(extractIds(a))];
      for (const id of ids) collectedUnitIds.add(id);
      arsenalSummary = `涉及实体 ID（${ids.length}）：${ids.slice(0, 80).join(", ")}${ids.length > 80 ? " ..." : ""}`;
    }

    const chronoMeta = chronologyMissionMeta.get(mId);
    missionBlocks.push(
      [
        `### 战役节点：${m.title_zh || m.title_en}（${m.title_en} · ${mId} / ${m.mission_code || ""}）`,
        `- **地点**：${m.location_zh || ""}（${m.location_en || ""}）`,
        `- **时间/阶段**：${m.date_or_phase || ""} | **时间锚点**：${m.chronological_anchor_note || "—"}`,
        chronoMeta
          ? `- **编年角色与跨卷标签**：role=${chronoMeta.role_in_chapter || "primary"}${chronoMeta.sync_tags?.length ? ` | sync_tags=[${chronoMeta.sync_tags.join(", ")}]` : ""}`
          : "",
        `- **官方简报（ZH）**：\n${(m.briefing_zh || m.coop_briefing_zh || "（无）").trim()}`,
        `- **官方简报（EN）**：\n${(m.briefing_en || "（none）").trim()}`,
        `- **战后战报（ZH / EN）**：${(m.post_zh || "—").trim()} / ${(m.post_en || "—").trim()}`,
        m.official_lore?.aftermath_summary
          ? `- **官方编年史综述（Wiki Aftermath）**：${m.official_lore.aftermath_summary}`
          : "",
        `- **关卡武器库**：${arsenalSummary}`,
        `- **关卡内无线电与触发文本（${dialogues.length} 条）**：`,
        dialogueLines.length > 0 ? dialogueLines.join("\n") : "（无关卡内文本）",
      ]
        .filter(Boolean)
        .join("\n\n"),
    );
  }

  // 4. Debut Registry for this chapter (if available)
  const debutPath = path.join(PROJECT_ROOT, cfg.canonSources.debutRegistry);
  let debutBlock = "";
  if (fs.existsSync(debutPath)) {
    const debut = readJsonSync(debutPath);
    const expectedChapterFile = `readers_edition/${vol}/${chSpec.slug}.md`;
    const chDebut = (debut.chapters || []).find(
      (c) => c.chapter_file === expectedChapterFile || (c.part === vol && c.file === `${chSpec.slug}.md`),
    );
    const reg = chDebut?.debut_registry || chDebut?.debuts;
    if (chDebut && reg) {
      const lines = [];
      for (const bucket of ["heroes", "vehicles", "aircraft", "infantry", "structures"]) {
        const arr = reg[bucket] || [];
        for (const item of arr) {
          if (item.id) collectedUnitIds.add(item.id);
        }
        if (arr.length > 0) {
          lines.push(
            `- **${bucket} (${arr.length})**: ${arr.map((x) => `${x.id}(${x.name_zh || x.name_en})`).join(", ")}`,
          );
        }
      }
      const spotlight = chDebut.chapter_spotlighted;
      if (spotlight && typeof spotlight === "object") {
        const spotIds = Object.values(spotlight).flat().map((x) => (typeof x === "string" ? x : x?.id)).filter(Boolean);
        for (const id of spotIds) collectedUnitIds.add(id);
      }
      if (lines.length > 0) {
        debutBlock = `## 本章图鉴伴读首次登场清册（chapter_debut_registry）\n${lines.join("\n")}`;
      }
    }
  }

  // 5. Unit FX Ground Truth subset
  const unitFxPath = path.join(PROJECT_ROOT, cfg.canonSources.unitFxGroundTruth);
  const unitFxData = fs.existsSync(unitFxPath) ? readJsonSync(unitFxPath) : { units: {} };
  const matchedUnits = findUnitFxSubset([...collectedUnitIds], unitFxData);
  const unitFxRows = matchedUnits.map((u) => {
    const loc = `${u.locomotor || "—"}${u.is_amphibious ? "/两栖" : ""}${u.is_naval ? "/海军" : ""}${u.is_teleport ? "/超时空" : ""}`;
    const pW = formatWeaponFx(u.weapons?.primary);
    const sW = formatWeaponFx(u.weapons?.secondary);
    return `| ${u.id} | ${u.name_zh || "—"} | ${u.name_en || "—"} | ${u.side || "—"} | ${loc} | ${pW} | ${sW} |`;
  });

  // 6. Active facts, hooks, summaries
  const activeFacts = snapshot.currentState.facts.filter(
    (f) => f.validUntilChapter === null || f.validUntilChapter >= chNum,
  );
  const factLines =
    activeFacts.length > 0
      ? activeFacts.map(
          (f) => `- [${f.subject}] ${f.predicate}: ${f.object} (validFrom=${f.validFromChapter}, src=${f.sourceChapter})`,
        )
      : ["- （当前尚无活跃事实条目）"];

  const hookLines =
    snapshot.hooks.hooks.length > 0
      ? snapshot.hooks.hooks.map(
          (h) =>
            `- \`${h.hookId}\` [${h.status} | type=${h.type} | start=ch${h.startChapter} | lastAdv=ch${h.lastAdvancedChapter}] payoff="${h.expectedPayoff}" | notes="${h.notes}"`,
        )
      : ["- （当前伏笔池为空；可在 memo.json 的 candidateHooks 中提出新伏笔，并在 state_delta.json 的 newHookCandidates 中正式建档）"];

  const summaryLines =
    snapshot.chapterSummaries.rows.length > 0
      ? snapshot.chapterSummaries.rows.map(
          (r) =>
            `- Ch${pad2(r.chapter)}《${r.title}》 [${r.chapterType} / ${r.mood}] 人物=${r.characters}；事件=${r.events}；状态变化=${r.stateChanges}；伏笔=${r.hookActivity}`,
        )
      : ["- （尚无已提交章节摘要）"];

  const packet = [
    `# InkOS v2.0.0 Context Packet — ${vol} / ${chTag} (${chSpec.titleZh})`,
    "",
    "## 0. 宿主元数据与交付路径（Host-Owned Metadata）",
    `- **Volume**：\`${vol}\` (${cfg.volumes[vol].title})`,
    `- **Chapter**：\`${chNum}\` (\`${chTag}\`)`,
    `- **Canonical Title**：${chSpec.titleZh}`,
    `- **Dateline**：*${chSpec.dateline}*`,
    `- **Mapped Missions (Protected Reference Only — DO NOT LEAK CODES IN PROSE)**：${chSpec.missionIds.join(", ")}`,
    `- **Published Target**：\`readers_edition/${vol}/${chSpec.slug}.md\``,
    `- **Chapter Workdir**：\`inkos_workspace/volumes/${vol}/chapters/${chTag}/\``,
    `  - Planner outputs: \`memo.json\`, \`plan.md\``,
    `  - Writer/Reviser output: \`revised.md\``,
    `  - Settler output: \`state_delta.json\``,
    "",
    "---",
    "",
    "## 1. [PROTECTED] Foundation & Canon Authority",
    canonAuthority,
    "",
    ...foundationSections,
    "",
    craftSynthesisText ? `### [CRAFT SYNTHESIS: INKOS_V6_1_CRAFT_SYNTHESIS.md]\n\n${craftSynthesisText}` : "",
    "",
    seriousLoreText ? `### [CANON: canon/serious_lore_threads.md]\n\n${seriousLoreText}` : "",
    "",
    "### 官方译名防漂移红线（Anti-Drift Warnings）",
    ...antiDrift.map((w) => `- 必须用 **${w.canonical_zh}**（${w.en}），禁用：${(w.rejected_variants || []).join(" / ")}`),
    "",
    "### Literary Craft Playbook 全文摘要参考",
    `> 完整权威文本见 \`readers_edition/LITERARY_CRAFT_PLAYBOOK.md\`（共 ${playbookText.split(/\r?\n/).length} 行）。以下列出完整规则供逐项对表：`,
    "",
    playbookText,
    "",
    "---",
    "",
    `## 2. [PROTECTED] 当前运行时真值状态（Runtime Truth · lastAppliedChapter=${snapshot.manifest.lastAppliedChapter}, projectionVersion=${snapshot.manifest.projectionVersion}）`,
    "",
    "### 2.1 Active Facts (`runtime/current_state.json`)",
    ...factLines,
    "",
    "### 2.2 Hooks Pool (`runtime/hooks.json`)",
    ...hookLines,
    "",
    "### 2.3 Chapter Summaries (`runtime/chapter_summaries.json`)",
    ...summaryLines,
    "",
    "---",
    "",
    "## 3. [PROTECTED] 上一章正文尾段（Anti-Seam Law）",
    prevTailSection,
    "",
    "---",
    "",
    "## 4. [PROTECTED] 本章对应官方战役原始档案（`sources/missions/*`）",
    ...missionBlocks,
    "",
    debutBlock,
    "",
    "---",
    "",
    `## 5. [PROTECTED] 实机武器光效与单位性能地面真值（\`sources/unit_fx_ground_truth.json\` · ${matchedUnits.length} 个关联实体）`,
    "> **特别红线**：`ABRM`（艾布拉姆斯坦克：`AbramsLaser = 200,0,0`）与 `AERO`（天火/天焰战机：`AeroblazeSniper = 200,0,0 / 155,0,0`）皆为**正红激光**！",
    "",
    "| ID | 中文名 | 英文名 | 阵营 | 机动方式 | 主武器与光效 | 副武器与光效 |",
    "| :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ...unitFxRows,
    "",
  ]
    .filter((s) => s !== undefined)
    .join("\n");

  const chDir = getChapterWorkDir(vol, chNum);
  const outPath = path.join(chDir, "context_packet.md");
  await atomicWriteFiles([{ path: outPath, content: `${packet}\n` }]);

  console.log(`[prepare-context] Wrote ${path.relative(PROJECT_ROOT, outPath)}`);
  console.log(
    `  chapter=${chSpec.titleZh} (${chSpec.missionIds.join(", ")}), activeFacts=${activeFacts.length}, hooks=${snapshot.hooks.hooks.length}, unitFxRows=${matchedUnits.length}, bytes=${Buffer.byteLength(packet, "utf8")}`,
  );
}

// ============================================================================
// Command 3: validate-plan <vol> <chNum>
// ============================================================================

async function cmdValidatePlan(args) {
  parseInkosConfig();
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vol = resolveVolume(posArgs[0]);
  const chSpec = resolveChapterSpec(vol, posArgs[1]);
  const chNum = chSpec.chNum;
  const chDir = getChapterWorkDir(vol, chNum);
  const memoPath = path.join(chDir, "memo.json");
  const planPath = path.join(chDir, "plan.md");

  if (!fs.existsSync(memoPath)) {
    throw new Error(`Missing memo.json at ${path.relative(PROJECT_ROOT, memoPath)}`);
  }
  if (!fs.existsSync(planPath)) {
    throw new Error(`Missing plan.md at ${path.relative(PROJECT_ROOT, planPath)}`);
  }

  const snapshot = loadRuntimeSnapshot(vol);
  const validHookIds = new Set(snapshot.hooks.hooks.map((h) => h.hookId));

  let memo;
  try {
    memo = readJsonSync(memoPath);
  } catch (err) {
    throw new Error(`Invalid JSON in memo.json: ${err.message}`);
  }
  if (!isPlainObject(memo)) throw new Error("memo.json must be a JSON object.");
  if (memo.chapter !== chNum) {
    throw new Error(`memo.json chapter mismatch: expected ${chNum}, got ${memo.chapter}`);
  }
  if (!isNonEmptyString(memo.goal)) {
    throw new Error("memo.json must contain a non-empty string 'goal'.");
  }

  // Candidate hooks declared in memo.json
  const candidateHookIds = new Set();
  const candidateHooks = memo.candidateHooks ?? [];
  if (!Array.isArray(candidateHooks)) {
    throw new Error("memo.json 'candidateHooks' must be an array when provided.");
  }
  for (let i = 0; i < candidateHooks.length; i++) {
    const ch = candidateHooks[i];
    if (typeof ch === "string") {
      if (!isNonEmptyString(ch)) throw new Error(`memo.json candidateHooks[${i}] must be non-empty.`);
      candidateHookIds.add(ch.trim());
    } else if (isPlainObject(ch)) {
      const id = ch.hookId ?? ch.tempId ?? ch.candidateId ?? ch.id;
      if (!isNonEmptyString(id)) {
        throw new Error(`memo.json candidateHooks[${i}] must declare a non-empty hookId / tempId / candidateId / id.`);
      }
      if (!isNonEmptyString(ch.type) || !isNonEmptyString(ch.expectedPayoff)) {
        throw new Error(`memo.json candidateHooks[${i}] (${id}) requires non-empty 'type' and 'expectedPayoff'.`);
      }
      candidateHookIds.add(id.trim());
    } else {
      throw new Error(`memo.json candidateHooks[${i}] must be an object or string.`);
    }
  }

  const checkHookRef = (ref, location) => {
    if (isPlainObject(ref)) {
      if (ref.candidateHook === true && isNonEmptyString(ref.hookId)) {
        candidateHookIds.add(ref.hookId.trim());
        return;
      }
      throw new Error(`${location} object ref must have { hookId, candidateHook: true }.`);
    }
    if (!isNonEmptyString(ref)) {
      throw new Error(`${location} contains an empty hookId.`);
    }
    const id = ref.trim();
    if (id.startsWith("candidate:")) return;
    if (!validHookIds.has(id) && !candidateHookIds.has(id)) {
      throw new Error(
        `${location} references unknown hookId "${id}" (not in runtime/hooks.json and not declared in candidateHooks).`,
      );
    }
  };

  // Validate threadRefs (or hookRefs)
  const threadRefs = memo.threadRefs ?? memo.hookRefs ?? [];
  if (!Array.isArray(threadRefs)) {
    throw new Error("memo.json 'threadRefs' must be an array.");
  }
  for (let i = 0; i < threadRefs.length; i++) {
    checkHookRef(threadRefs[i], `memo.json threadRefs[${i}]`);
  }

  // Validate 2-5 scenes with sceneBudget & survivingConsequence
  if (!Array.isArray(memo.scenes)) {
    throw new Error("memo.json must contain a 'scenes' array.");
  }
  if (memo.scenes.length < 2 || memo.scenes.length > 5) {
    throw new Error(`memo.json 'scenes' must have 2–5 scenes, got ${memo.scenes.length}.`);
  }

  for (let i = 0; i < memo.scenes.length; i++) {
    const sc = memo.scenes[i];
    if (!isPlainObject(sc)) throw new Error(`memo.json scenes[${i}] must be an object.`);
    const budgetOk =
      (typeof sc.sceneBudget === "number" && Number.isFinite(sc.sceneBudget) && sc.sceneBudget > 0) ||
      isNonEmptyString(sc.sceneBudget);
    if (!budgetOk) {
      throw new Error(`memo.json scenes[${i}] is missing valid 'sceneBudget'.`);
    }
    if (!isNonEmptyString(sc.survivingConsequence)) {
      throw new Error(`memo.json scenes[${i}] is missing non-empty 'survivingConsequence'.`);
    }
    const scHooks = sc.hookRefs ?? sc.threadRefs ?? [];
    if (!Array.isArray(scHooks)) {
      throw new Error(`memo.json scenes[${i}].hookRefs/threadRefs must be an array.`);
    }
    for (let j = 0; j < scHooks.length; j++) {
      checkHookRef(scHooks[j], `memo.json scenes[${i}].hookRefs[${j}]`);
    }
  }

  // Validate plan.md
  const planText = stripBom(fs.readFileSync(planPath, "utf8")).trim();
  if (planText.length < 80) {
    throw new Error(`plan.md is too short (${planText.length} chars); expected a complete Markdown chapter plan.`);
  }
  const placeholderHits = [/\bTODO\b/i, /\bTBD\b/i, /\bFIXME\b/i, /\bXXX\b/, /待补充/, /占位/].filter((re) =>
    re.test(planText),
  );
  if (placeholderHits.length > 0) {
    throw new Error(`plan.md contains unresolved placeholder(s): ${placeholderHits.map((r) => r.source).join(", ")}`);
  }

  // If plan.md uses explicit scene headings, verify count matches 2..5
  const sceneHeadings = planText.match(/^#{2,4}\s*(?:场景|Scene|幕)\s*\d+/gim) || [];
  if (sceneHeadings.length > 0 && (sceneHeadings.length < 2 || sceneHeadings.length > 5)) {
    throw new Error(`plan.md scene heading count must be 2–5, found ${sceneHeadings.length}.`);
  }

  console.log(`[validate-plan] PASS — ${vol} ch${pad2(chNum)} (${chSpec.titleZh})`);
  console.log(
    `  scenes=${memo.scenes.length}, threadRefs=${threadRefs.length}, candidateHooks=${candidateHookIds.size}, planChars=${planText.length}`,
  );
}

// ============================================================================
// Command 4: commit-chapter <vol> <chNum>
// ============================================================================

async function cmdCommitChapter(args) {
  const cfg = parseInkosConfig();
  const allowReapply = args.includes("--reapply");
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vol = resolveVolume(posArgs[0]);
  const chSpec = resolveChapterSpec(vol, posArgs[1]);
  const chNum = chSpec.chNum;
  const chTag = `ch${pad2(chNum)}`;
  const chDir = getChapterWorkDir(vol, chNum);

  const revisedPath = path.join(chDir, "revised.md");
  const deltaPath = path.join(chDir, "state_delta.json");

  if (!fs.existsSync(revisedPath)) {
    throw new Error(`Missing revised.md at ${path.relative(PROJECT_ROOT, revisedPath)}`);
  }
  const revisedContent = stripBom(fs.readFileSync(revisedPath, "utf8"));
  if (revisedContent.trim().length === 0) {
    throw new Error(`revised.md is empty at ${path.relative(PROJECT_ROOT, revisedPath)}`);
  }
  for (const re of [/\bTODO\b/i, /\bTBD\b/i, /\bFIXME\b/i, /\bXXX\b/, /待补充/, /占位/]) {
    if (re.test(revisedContent)) {
      throw new Error(`revised.md contains forbidden placeholder matching ${re.source}`);
    }
  }

  if (!fs.existsSync(deltaPath)) {
    throw new Error(`Missing state_delta.json at ${path.relative(PROJECT_ROOT, deltaPath)}`);
  }
  let rawDelta;
  try {
    rawDelta = readJsonSync(deltaPath);
  } catch (err) {
    throw new Error(`Invalid JSON in state_delta.json: ${err.message}`);
  }

  const parsedDelta = parseRuntimeStateDelta(rawDelta);
  if (parsedDelta.chapter !== chNum) {
    throw new Error(`state_delta.json chapter (${parsedDelta.chapter}) does not match CLI chapter (${chNum}).`);
  }
  if (!parsedDelta.chapterSummary) {
    throw new Error("state_delta.json must include 'chapterSummary' for commit-chapter.");
  }

  let baselineSnapshot = loadRuntimeSnapshot(vol);

  // If reapplying the latest committed chapter, restore baseline from ch<N-1> snapshot if available
  if (allowReapply && parsedDelta.chapter === baselineSnapshot.manifest.lastAppliedChapter) {
    const prevSnapDir = path.join(getVolumeDir(vol), "snapshots", `ch${pad2(chNum - 1)}`, "runtime");
    if (!fs.existsSync(path.join(prevSnapDir, "state_manifest.json"))) {
      throw new Error(
        `Cannot --reapply chapter ${chNum}: missing baseline snapshot at ${path.relative(PROJECT_ROOT, prevSnapDir)}`,
      );
    }
    const prevManifest = readJsonSync(path.join(prevSnapDir, "state_manifest.json"));
    baselineSnapshot = {
      manifest: {
        ...prevManifest,
        projectionVersion: baselineSnapshot.manifest.projectionVersion,
      },
      hooks: readJsonSync(path.join(prevSnapDir, "hooks.json")),
      currentState: readJsonSync(path.join(prevSnapDir, "current_state.json")),
      chapterSummaries: readJsonSync(path.join(prevSnapDir, "chapter_summaries.json")),
    };
  }

  const { resolvedDelta, decisions } = arbitrateRuntimeStateDeltaHooks({
    hooks: baselineSnapshot.hooks.hooks,
    delta: parsedDelta,
    allowNewHooks: true,
  });

  const nextSnapshot = applyRuntimeStateDelta({
    snapshot: baselineSnapshot,
    delta: resolvedDelta,
    allowReapply,
  });

  const targetPartDir = cfg.volumes[vol].partDir;
  const publishedPath = path.join(PROJECT_ROOT, cfg.outputRoot || "readers_edition", targetPartDir, `${chSpec.slug}.md`);

  // Prepare snapshot & chapter artifact writes atomically alongside runtime & published output
  const extraWrites = [];

  // Ensure ch00 baseline snapshot exists before first chapter commit
  if (chNum === 1) {
    const ch00Dir = path.join(getVolumeDir(vol), "snapshots", "ch00", "runtime");
    if (!fs.existsSync(path.join(ch00Dir, "state_manifest.json"))) {
      extraWrites.push(
        { path: path.join(ch00Dir, "state_manifest.json"), content: `${JSON.stringify(baselineSnapshot.manifest, null, 2)}\n` },
        { path: path.join(ch00Dir, "hooks.json"), content: `${JSON.stringify(baselineSnapshot.hooks, null, 2)}\n` },
        { path: path.join(ch00Dir, "current_state.json"), content: `${JSON.stringify(baselineSnapshot.currentState, null, 2)}\n` },
        { path: path.join(ch00Dir, "chapter_summaries.json"), content: `${JSON.stringify(baselineSnapshot.chapterSummaries, null, 2)}\n` },
      );
    }
  }

  const chSnapDir = path.join(getVolumeDir(vol), "snapshots", chTag, "runtime");
  extraWrites.push(
    { path: path.join(chSnapDir, "state_manifest.json"), content: `${JSON.stringify(nextSnapshot.manifest, null, 2)}\n` },
    { path: path.join(chSnapDir, "hooks.json"), content: `${JSON.stringify(nextSnapshot.hooks, null, 2)}\n` },
    { path: path.join(chSnapDir, "current_state.json"), content: `${JSON.stringify(nextSnapshot.currentState, null, 2)}\n` },
    { path: path.join(chSnapDir, "chapter_summaries.json"), content: `${JSON.stringify(nextSnapshot.chapterSummaries, null, 2)}\n` },
    { path: path.join(chDir, "applied_delta.json"), content: `${JSON.stringify(resolvedDelta, null, 2)}\n` },
    { path: publishedPath, content: revisedContent },
  );

  await persistRuntimeSnapshot(vol, nextSnapshot, extraWrites);

  const cjkChars = countCJK(revisedContent);
  const activeFacts = nextSnapshot.currentState.facts.filter(
    (f) => f.validUntilChapter === null || f.validUntilChapter >= nextSnapshot.currentState.chapter,
  ).length;
  const openHooks = nextSnapshot.hooks.hooks.filter((h) => h.status === "open" || h.status === "progressing").length;
  const resolvedHooks = nextSnapshot.hooks.hooks.filter((h) => h.status === "resolved").length;

  console.log(`[commit-chapter] COMMITTED — ${vol} ${chTag} (${chSpec.titleZh})`);
  console.log(`  published: ${path.relative(PROJECT_ROOT, publishedPath)} (${cjkChars} CJK chars)`);
  console.log(
    `  manifest: lastAppliedChapter=${nextSnapshot.manifest.lastAppliedChapter}, projectionVersion=${nextSnapshot.manifest.projectionVersion}`,
  );
  console.log(
    `  state: activeFacts=${activeFacts} (totalFacts=${nextSnapshot.currentState.facts.length}), hooks=${nextSnapshot.hooks.hooks.length} (open/progressing=${openHooks}, resolved=${resolvedHooks}), newHooksCreated=${decisions.length}`,
  );
  if (decisions.length > 0) {
    console.log(`  createdHookIds: ${decisions.map((d) => `${d.hookId}(${d.candidate.type})`).join(", ")}`);
  }
}

// ============================================================================
// Auxiliary Commands: status & list-chapters & --help
// ============================================================================

async function cmdStatus(args) {
  const cfg = parseInkosConfig();
  const manifest = loadChapterManifest();
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vols = posArgs.length > 0 ? [resolveVolume(posArgs[0])] : Object.keys(cfg.volumes);

  console.log(`InkOS v${cfg.version} Workspace: ${cfg.name} (language=${cfg.language})`);
  for (const vol of vols) {
    const p = runtimePaths(vol);
    const totalCh = (manifest.volumes[vol] || []).length;
    if (!fs.existsSync(p.manifest)) {
      console.log(`  - ${vol} (${cfg.volumes[vol].title}): NOT INITIALIZED (0/${totalCh})`);
      continue;
    }
    const snap = loadRuntimeSnapshot(vol);
    const activeFacts = snap.currentState.facts.filter(
      (f) => f.validUntilChapter === null || f.validUntilChapter >= snap.currentState.chapter,
    ).length;
    console.log(
      `  - ${vol} (${cfg.volumes[vol].title}): ch ${snap.manifest.lastAppliedChapter}/${totalCh}, projVer=${snap.manifest.projectionVersion}, activeFacts=${activeFacts}, hooks=${snap.hooks.hooks.length}`,
    );
  }
}

async function cmdListChapters(args) {
  parseInkosConfig();
  const manifest = loadChapterManifest();
  const posArgs = args.filter((a) => !a.startsWith("-"));
  const vols = posArgs.length > 0 ? [resolveVolume(posArgs[0])] : Object.keys(manifest.volumes);

  for (const vol of vols) {
    console.log(`=== ${vol} ===`);
    for (const ch of manifest.volumes[vol]) {
      console.log(
        `  ch${pad2(ch.chNum)} | ${ch.slug}.md | ${ch.titleZh} | missions=[${ch.missionIds.join(", ")}]`,
      );
    }
  }
}

function printHelp() {
  console.log(`InkOS v2.0.0 Deterministic Runtime Harness (Mental Omega 3.3.6 Reader's Edition)

Usage:
  node scripts/inkos_harness.mjs <command> [options]

Commands:
  init-volume <vol> [--reset]
      Validate (or initialize) runtime/{state_manifest,hooks,current_state,chapter_summaries}.json
      and Markdown projections inside inkos_workspace/volumes/<vol>/runtime/.

  prepare-context <vol> <chNum>
      Assemble protected Foundation/Canon authority + current runtime state + previous chapter
      tail + sources/missions/* + sources/unit_fx_ground_truth.json into:
      inkos_workspace/volumes/<vol>/chapters/ch<NN>/context_packet.md

  validate-plan <vol> <chNum>
      Verify memo.json & plan.md exist, use only valid hookIds from runtime/hooks.json or
      declared candidateHooks, and contain 2–5 scenes with sceneBudget & survivingConsequence.

  commit-chapter <vol> <chNum> [--reapply]
      Validate revised.md & state_delta.json against InkOS v2.0.0 StateDelta/StateValidator rules,
      copy revised.md atomically to readers_edition/<part>/<slug>.md, deterministically apply
      factOps/stateFactOps + hookOps + newHookCandidates + chapterSummary to runtime/*.json
      (incrementing lastAppliedChapter & projectionVersion), and write chapter snapshot.

  status [<vol>]
      Show initialization and chapter commit progress for volume(s).

  list-chapters [<vol>]
      List canonical 42 chapters, target slugs, and mapped MO 3.3.6 mission IDs.

Volumes (<vol>):
  01_allied (or allied)   — 第一部 同盟国联军 (12 chapters)
  02_soviet (or soviet)   — 第二部 苏维埃联盟 (11 chapters)
  03_epsilon (or epsilon) — 第三部 厄普西隆军 (11 chapters)
  04_foehn (or foehn)     — 第四部 焚风反抗军 (8 chapters)
`);
}

// ============================================================================
// Entrypoint
// ============================================================================

async function main() {
  const [, , cmd, ...rest] = process.argv;
  if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
    printHelp();
    process.exit(0);
  }

  switch (cmd) {
    case "init-volume":
      await cmdInitVolume(rest);
      break;
    case "prepare-context":
      await cmdPrepareContext(rest);
      break;
    case "validate-plan":
      await cmdValidatePlan(rest);
      break;
    case "commit-chapter":
      await cmdCommitChapter(rest);
      break;
    case "status":
      await cmdStatus(rest);
      break;
    case "list-chapters":
      await cmdListChapters(rest);
      break;
    default:
      console.error(`Unknown command: ${cmd}\n`);
      printHelp();
      process.exit(1);
  }
}

main().catch((err) => {
  console.error(`[inkos_harness ERROR] ${err.message}`);
  process.exit(1);
});
