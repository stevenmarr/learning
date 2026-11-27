'use strict';
/**
 * Math track: Precalculus → Differential Equations.
 *   ./_precalc_calc1.js  units 1–19  (College Algebra review, Precalculus, Calculus 1)
 *   ./_calc2_de.js       units 20–38 (Calculus 2, Calculus 3, Differential Equations)
 * The second file is optional at load time so either half can ship alone.
 * Registry levels that point at units not loaded yet are filtered out here, so the hub
 * and adaptive gating only ever see real units.
 */
const { buildTrack } = require('../../lib/trackContent');
const { byId: reg } = require('../registry');

const first = require('./_precalc_calc1');
let second = [];
try {
  second = require('./_calc2_de');
} catch (e) {
  if (!(e && e.code === 'MODULE_NOT_FOUND' && /_calc2_de/.test(String(e.message)))) throw e;
  second = [];
}

// Units must be contiguous from 1 (lessonHtml indexes units[n-1]). Keep the longest contiguous run.
const all = [...first, ...(Array.isArray(second) ? second : [])].sort((a, b) => a.num - b.num);
const units = [];
for (const u of all) {
  if (u.num !== units.length + 1) break;
  units.push(u);
}

function effectiveMeta(meta, present) {
  if (!meta.levels) return meta;
  const kept = [];
  const dropped = new Map();
  for (const lvl of meta.levels) {
    const unitsHere = lvl.units.filter((n) => present.has(n));
    if (unitsHere.length) kept.push({ ...lvl, units: unitsHere });
    else dropped.set(lvl.id, lvl);
  }
  const keptIds = new Set(kept.map((l) => l.id));
  for (const lvl of kept) {
    // If the prerequisite level isn't loaded, fall back to its own prerequisite.
    let req = lvl.requires;
    while (req && !keptIds.has(req)) req = dropped.has(req) ? dropped.get(req).requires : undefined;
    if (req) lvl.requires = req; else delete lvl.requires;
  }
  return { ...meta, levels: kept };
}

const meta = effectiveMeta(reg.get('math'), new Set(units.map((u) => u.num)));
module.exports = buildTrack(meta, units);
