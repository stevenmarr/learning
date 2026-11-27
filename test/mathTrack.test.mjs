import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const eng = require('../content/tracks/math');
const adaptive = require('../src/adaptive');

describe('math track: precalc → DE structure', () => {
  it('units are contiguous from 1 and include the 19 first-half units', () => {
    assert.ok(eng.units.length >= 19);
    eng.units.forEach((u, i) => assert.equal(u.num, i + 1));
  });
  it('levels only reference loaded units and keep the requires chain', () => {
    const have = new Set(eng.units.map((u) => u.num));
    const ids = eng.meta.levels.map((l) => l.id);
    assert.deepEqual(ids.slice(0, 3), ['alg', 'precalc', 'calc1']);
    for (const l of eng.meta.levels) {
      assert.ok(l.units.length > 0, l.id);
      for (const n of l.units) assert.ok(have.has(n), `${l.id} unit ${n}`);
      if (l.requires) assert.ok(ids.includes(l.requires), `${l.id} requires ${l.requires}`);
    }
  });
  it('adaptive levelGate works on the filtered levels', () => {
    const rows = eng.units.map((u) => ({ unit: u.num, mastery: 0, attempted: 0, total: u.problems.length, mastered: false }));
    const g = adaptive.levelGate(eng.meta, rows, false);
    assert.equal(g[0].unlocked, true);
    if (g[1]) assert.equal(g[1].unlocked, false);
  });
  it('first-half lessons follow the full teaching arc with ≥3 problem types', () => {
    for (const u of eng.units.filter((x) => x.num <= 19)) {
      for (const k of ['Learning goals', 'Hook', 'Intuition', 'Formal', 'Worked example', 'Common mistakes', 'takeaways']) {
        assert.ok(u.lesson.includes(k), `${u.slug} missing ${k}`);
      }
      assert.ok(u.problems.length >= 3, u.slug + ' pool size');
      assert.ok(u.problems.some((p) => p.kind === 'mc'), u.slug + ' has a concept pool');
    }
  });
  it('first half never uses ids reserved for the Calc 2–DE half', () => {
    for (const u of eng.units.filter((x) => x.num <= 19)) {
      for (const p of u.problems) assert.doesNotMatch(p.id, /^math-u(7|8|9|10|11|12)-/);
    }
  });
  it('numeric problems self-grade and render cleanly across seeds', () => {
    for (const u of eng.units.filter((x) => x.num <= 19)) {
      for (const p of u.problems) {
        for (let s = 1; s <= 25; s++) {
          const inst = eng.instance(p.id, s * 104729);
          const v = eng.publicView(inst);
          assert.doesNotMatch(v.prompt, /katex-error/, p.id);
          if (p.kind !== 'mc') {
            const sub = {};
            for (const a of inst.data.answers) { assert.ok(Number.isFinite(a.value), p.id); sub[a.key] = String(a.value); }
            assert.ok(eng.grade(inst, { answers: sub }).correct, p.id);
          }
        }
      }
    }
  });
});
