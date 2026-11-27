import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const phys = require('../content/tracks/physics');
const em = require('../content/tracks/emwaves');

const KEPT_PHYS = [
  'phy-u1-vf', 'phy-u1-x', 'phy-u1-v2', 'phy-u1-fall', 'phy-u1-mc',
  'phy-u2-a', 'phy-u2-weight', 'phy-u2-net', 'phy-u2-mc',
  'phy-u3-K', 'phy-u3-W', 'phy-u3-p', 'phy-u3-mc',
  'phy-u4-gamma', 'phy-u4-dilate', 'phy-u4-mc',
  'phy-u5-mc', 'phy-u5-order',
  'phy-u6-cfl', 'phy-u6-ratio', 'phy-u6-mc',
  'phy-u7-mc', 'phy-u7-order',
];
const KEPT_EM = [
  'em-u1-mc', 'em-u1-period',
  'em-u2-lambda', 'em-u2-f', 'em-u2-vis',
  'em-u3-malus', 'em-u3-r2', 'em-u3-mc',
  'em-u4-quarter', 'em-u4-mc',
  'em-u5-mc',
];

function arcCheck(eng, name) {
  describe(`${name} pedagogy arc`, () => {
    it('keeps existing slugs and problem ids', () => {
      if (name === 'physics') {
        assert.deepEqual(eng.units.map((u) => u.slug), [
          'kinematics', 'newton-laws', 'energy-momentum', 'special-relativity',
          'general-relativity-ideas', 'quantum-photons', 'quantum-waves',
        ]);
        for (const id of KEPT_PHYS) assert.ok(eng.byId.has(id), 'missing ' + id);
      } else {
        assert.equal(eng.units[0].slug, 'maxwell-waves');
        assert.equal(eng.units[3].slug, 'antennas');
        assert.equal(eng.units[4].slug, 'propagation');
        assert.equal(eng.units[5].slug, 'wireless-links');
        for (const id of KEPT_EM) assert.ok(eng.byId.has(id), 'missing ' + id);
      }
    });

    it('every unit has the teaching arc, enough problem types, and 2+ numeric', () => {
      for (const u of eng.units) {
        assert.ok(u.lesson.includes('Learning goals'), u.slug + ' goals');
        assert.ok(u.lesson.includes('Hook'), u.slug + ' hook');
        assert.ok(/Intuition/.test(u.lesson), u.slug + ' intuition');
        assert.ok(/Formal/.test(u.lesson), u.slug + ' formal');
        assert.ok(u.lesson.includes('Worked example'), u.slug + ' example');
        assert.ok(u.lesson.includes('Common mistakes'), u.slug + ' mistakes');
        assert.ok(u.problems.length >= 3, u.slug + ' pool size ' + u.problems.length);
        const numeric = u.problems.filter((p) => p.kind === 'numeric');
        assert.ok(numeric.length >= 2, u.slug + ' numeric count');
      }
    });

    it('lessons render without KaTeX errors or leftover $ / NaN', () => {
      for (const u of eng.units) {
        const html = eng.lessonHtml(u.num);
        assert.doesNotMatch(html, /katex-error/, u.slug + ' katex');
        const text = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
        assert.ok(!text.includes('$'), u.slug + ' unrendered $');
        assert.doesNotMatch(text, /NaN|undefined/, u.slug + ' NaN');
      }
    });

    it('25 seeds: finite answers, no prompt leaks, self-grade holds, MC pools have 4+ items', () => {
      for (const [id, def] of eng.byId) {
        const seenMc = new Set();
        for (let s = 1; s <= 25; s++) {
          const inst = eng.instance(id, s);
          const d = inst.data;
          assert.ok(d.prompt, id + ' prompt');
          assert.doesNotMatch(d.prompt, /\\text\{/, id + ' raw \\text{ in prompt');
          assert.ok(!d.prompt.includes('$$'), id + ' $$ in prompt');
          assert.doesNotMatch(d.prompt + (d.solution || ''), /undefined|NaN/, id + ' NaN raw');
          const view = eng.publicView(inst);
          assert.doesNotMatch(view.prompt, /katex-error/, id + ' view katex');
          assert.doesNotMatch(view.prompt, /\\text\{/, id + ' leaked \\text in view');
          if (def.kind === 'mc') {
            assert.ok(d.choices && d.choices.length >= 4, id + ' choices');
            assert.equal(d.choices.filter((c) => c.correct).length, 1, id + ' one correct');
            seenMc.add(d.prompt);
          } else {
            assert.ok(d.answers && d.answers.length, id + ' answers');
            for (const a of d.answers) {
              assert.ok(Number.isFinite(a.value), `${id} ${a.key}=${a.value}`);
            }
            const sub = Object.fromEntries(d.answers.map((a) => [a.key, String(+a.value.toPrecision(4))]));
            assert.equal(eng.grade(inst, { answers: sub }).correct, true, id + ' seed ' + s + ' self-grade');
          }
        }
        if (def.kind === 'mc') {
          assert.ok(seenMc.size >= 4, id + ' MC pool size ' + seenMc.size);
        }
      }
    });
  });
}

arcCheck(phys, 'physics');
arcCheck(em, 'emwaves');

describe('relativity and quantum numeric emphasis', () => {
  it('includes time dilation, length contraction, photon energy, and de Broglie numbers', () => {
    assert.ok(phys.byId.has('phy-u4-dilate'));
    assert.ok(phys.byId.has('phy-u4-length'));
    assert.ok(phys.byId.has('phy-u6-energy'));
    assert.ok(phys.byId.has('phy-u7-debroglie'));
  });
});
