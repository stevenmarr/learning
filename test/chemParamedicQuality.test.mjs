import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const catalog = require('../content/catalog');

const ARC = ['Learning goals', 'Hook', 'Intuition', 'Formal', 'Worked example', 'Common mistakes'];
const CHEM_IDS = ['chem-u1-n', 'chem-u1-m', 'chem-u1-mc', 'chem-u2-ratio', 'chem-u2-limit', 'chem-u2-mc', 'chem-u3-mc', 'chem-u4-mc', 'chem-u5-mc', 'chem-u6-mc'];
const MED_IDS = ['med-u1-mc', 'med-u1-ppe', 'med-u2-mc', 'med-u2-sick', 'med-u3-mc', 'med-u3-oxy', 'med-u4-mc', 'med-u4-signs', 'med-u5-mc', 'med-u5-moi', 'med-u6-mc', 'med-u6-roles'];

function lessonIssues(html) {
  const text = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
  const out = [];
  if (/katex-error/.test(html)) out.push('KaTeX error');
  if (text.includes('$')) out.push('unrendered $');
  if (/NaN|undefined/.test(text)) out.push('NaN/undefined');
  return out;
}

function sweepPrompt(eng, def, seed) {
  const inst = eng.instance(def.id, seed);
  const d = inst.data;
  const view = eng.publicView(inst);
  const sol = eng.solutionHtml(inst);
  const blob = [d.prompt, ...(d.hints || []), d.solution, view.prompt, sol].join('\n');
  assert.doesNotMatch(d.prompt, /\\text\{/, `${def.id} seed ${seed} raw \\text{ in prompt`);
  assert.doesNotMatch(d.prompt, /\$\$/, `${def.id} seed ${seed} $$ in prompt`);
  assert.doesNotMatch(blob, /\bundefined\b|\bNaN\b/, `${def.id} seed ${seed} undefined/NaN`);
  const viewText = String(view.prompt).replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
  assert.ok(!viewText.includes('$'), `${def.id} seed ${seed} unrendered $`);
  assert.doesNotMatch(view.prompt + sol, /katex-error/, `${def.id} seed ${seed} KaTeX error`);
  if (def.kind === 'numeric') {
    assert.ok(d.answers && d.answers.length, `${def.id} missing answers`);
    for (const a of d.answers) assert.ok(Number.isFinite(a.value), `${def.id} seed ${seed} non-finite ${a.value}`);
    const sub = Object.fromEntries(d.answers.map((a) => [a.key, String(+a.value.toPrecision(4))]));
    assert.equal(eng.grade(inst, { answers: sub }).correct, true, `${def.id} seed ${seed} self-grade`);
  } else {
    const choices = d.choices || [];
    assert.equal(choices.filter((c) => c.correct).length, 1, `${def.id} seed ${seed} correct count`);
    assert.ok(choices.length >= 4, `${def.id} seed ${seed} needs 4 choices`);
    const idx = choices.findIndex((c) => c.correct);
    assert.equal(eng.grade(inst, { choice: idx }).correct, true, `${def.id} seed ${seed} MC grade`);
  }
}

describe('chemistry pedagogy', () => {
  const eng = catalog.getTrack('chemistry');
  it('keeps existing problem ids', () => {
    for (const id of CHEM_IDS) assert.ok(eng.byId.has(id), 'missing ' + id);
  });
  it('every unit has the full teaching arc, ≥3 types, and ≥2 numeric generators', () => {
    assert.ok(eng.units.length >= 7, 'expected gases/pH/equilibrium coverage as a unit');
    for (const u of eng.units) {
      for (const s of ARC) assert.ok(u.lesson.includes(s), `${u.slug} missing ${s}`);
      assert.ok(u.problems.length >= 3, `${u.slug} pool size ${u.problems.length}`);
      const numeric = u.problems.filter((p) => p.kind === 'numeric');
      assert.ok(numeric.length >= 2, `${u.slug} needs ≥2 numeric types`);
      const issues = lessonIssues(eng.lessonHtml(u.num));
      assert.deepEqual(issues, [], `${u.slug} lesson: ${issues.join('; ')}`);
    }
  });
  it('includes mole, stoich, gas-law, pH, and equilibrium numeric generators', () => {
    for (const id of ['chem-u1-n', 'chem-u2-ratio', 'chem-u4-ideal', 'chem-u7-ph', 'chem-u7-keq']) {
      assert.ok(eng.byId.has(id), 'missing generator ' + id);
      assert.equal(eng.byId.get(id).kind, 'numeric', id);
    }
  });
  it('generates clean instances across 20 seeds', () => {
    for (const u of eng.units) for (const p of u.problems) {
      for (let s = 1; s <= 20; s++) sweepPrompt(eng, p, s);
    }
  });
});

describe('paramedic pedagogy', () => {
  const eng = catalog.getTrack('paramedic');
  it('keeps existing problem ids', () => {
    for (const id of MED_IDS) assert.ok(eng.byId.has(id), 'missing ' + id);
  });
  it('every unit has the full teaching arc, 3+ pools, a case walk, and a scope boundary', () => {
    for (const u of eng.units) {
      for (const s of ARC) assert.ok(u.lesson.includes(s), `${u.slug} missing ${s}`);
      assert.ok(u.problems.length >= 3, `${u.slug} pool size ${u.problems.length}`);
      assert.ok(/presentation/i.test(u.lesson) && /decision/i.test(u.lesson), `${u.slug} needs a case walk`);
      assert.ok(/educational only/i.test(u.lesson), `${u.slug} missing educational-only scope`);
      assert.ok(/not a skills lab/i.test(u.lesson), `${u.slug} should say it is not a skills lab`);
      assert.ok(/drug doses/i.test(u.lesson), `${u.slug} should refuse drug doses`);
      const issues = lessonIssues(eng.lessonHtml(u.num));
      assert.deepEqual(issues, [], `${u.slug} lesson: ${issues.join('; ')}`);
    }
  });
  it('generates clean instances across 20 seeds', () => {
    for (const u of eng.units) for (const p of u.problems) {
      for (let s = 1; s <= 20; s++) sweepPrompt(eng, p, s);
    }
  });
});
