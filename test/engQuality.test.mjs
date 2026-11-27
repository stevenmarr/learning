import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

const REQUIRED_IDS = {
  circuits: [
    'cir-u1-current', 'cir-u1-ohm', 'cir-u1-ohm-r', 'cir-u1-power', 'cir-u1-mc',
    'cir-u2-series', 'cir-u2-parallel2', 'cir-u2-divider', 'cir-u2-mixed', 'cir-u2-current-series', 'cir-u2-mc',
    'cir-u3-kcl', 'cir-u3-kvl-loop', 'cir-u3-drop', 'cir-u3-kcl-in', 'cir-u3-mc',
    'cir-u4-tau', 'cir-u4-charge', 'cir-u4-discharge', 'cir-u4-pct', 'cir-u4-mc',
    'cir-u5-vl', 'cir-u5-rth', 'cir-u5-match', 'cir-u5-mc',
    'cir-u6-rms', 'cir-u6-p', 'cir-u6-f', 'cir-u6-peak', 'cir-u6-mc',
  ],
  digital: [
    'dig-u1-bin2dec', 'dig-u1-dec2bin-bits', 'dig-u1-range', 'dig-u1-bool', 'dig-u1-mc',
    'dig-u2-xor', 'dig-u2-nand', 'dig-u2-rows', 'dig-u2-mc',
    'dig-u3-half-sum', 'dig-u3-half-carry', 'dig-u3-mux-sel', 'dig-u3-dec-out', 'dig-u3-mc',
    'dig-u4-period', 'dig-u4-state', 'dig-u4-bits-store', 'dig-u4-mc',
    'dig-u5-hex', 'dig-u5-bytes', 'dig-u5-tmax', 'dig-u5-mc',
    'dig-u6-encode', 'dig-u6-period', 'dig-u6-mc',
  ],
  cs: [
    'cs-u1-steps', 'cs-u1-decomp', 'cs-u1-mc',
    'cs-u2-linear-worst', 'cs-u2-binary', 'cs-u2-mc', 'cs-u2-swap',
    'cs-u3-last-index', 'cs-u3-bytes-ascii', 'cs-u3-mc', 'cs-u3-len',
    'cs-u4-nested', 'cs-u4-double', 'cs-u4-mc', 'cs-u4-linear-double',
    'cs-u5-offby', 'cs-u5-tests', 'cs-u5-mc',
    'cs-u6-packets', 'cs-u6-mc', 'cs-u6-bandwidth',
  ],
};

for (const track of ['circuits', 'digital', 'cs']) {
  describe(`${track} pedagogy and practice`, () => {
    const eng = require(`../content/tracks/${track}`);

    it('keeps existing problem ids', () => {
      for (const id of REQUIRED_IDS[track]) {
        assert.ok(eng.byId.has(id), 'missing ' + id);
      }
    });

    it('every unit has the full teaching arc and a solid practice pool', () => {
      for (const u of eng.units) {
        assert.ok(u.lesson.includes('Learning goals'), u.slug + ' goals');
        assert.ok(u.lesson.includes('Hook'), u.slug + ' hook');
        assert.ok(/Intuition/.test(u.lesson), u.slug + ' intuition');
        assert.ok(/Formal/.test(u.lesson), u.slug + ' formal');
        assert.ok(u.lesson.includes('Worked example'), u.slug + ' example');
        assert.ok(u.lesson.includes('Common mistakes'), u.slug + ' mistakes');
        assert.ok(/class="takeaways"/.test(u.lesson), u.slug + ' takeaways');
        const numeric = u.problems.filter((p) => p.kind === 'numeric');
        const mc = u.problems.filter((p) => p.kind === 'mc');
        assert.ok(u.problems.length >= 3, u.slug + ' pool size ' + u.problems.length);
        assert.ok(numeric.length >= 2, u.slug + ' numeric types');
        assert.equal(mc.length, 1, u.slug + ' one concept MC');
        const html = eng.lessonHtml(u.num);
        assert.doesNotMatch(html, /katex-error/, u.slug + ' lesson KaTeX');
        const text = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
        assert.doesNotMatch(text, /\$/, u.slug + ' unrendered $');
      }
    });

    it('MC pools have at least 4 distinct items and 25 seeds stay clean', () => {
      for (const [id, def] of eng.byId) {
        const prompts = new Set();
        for (let s = 1; s <= 25; s++) {
          const inst = eng.instance(id, s);
          const d = inst.data;
          const pv = eng.publicView(inst);
          const html = [pv.prompt, ...(pv.hints || []), eng.solutionHtml(inst), ...(pv.choices || []).map((c) => c.html)].join('\n');
          const text = html.replace(/<annotation[\s\S]*?<\/annotation>/g, '').replace(/<[^>]+>/g, '');
          assert.doesNotMatch(html, /katex-error/, id + ' seed ' + s);
          assert.doesNotMatch(text, /\$/, id + ' seed ' + s + ' $');
          assert.doesNotMatch(text, /\\text\{/, id + ' seed ' + s + ' raw \\text');
          if (d.answers) for (const a of d.answers) assert.ok(Number.isFinite(a.value), id + ' seed ' + s + ' ' + a.key);
          if (d.svg) assert.doesNotMatch(d.svg, /NaN|undefined|\$/, id + ' svg');
          if (def.kind === 'mc') {
            assert.equal(d.choices.filter((c) => c.correct).length, 1, id + ' one correct');
            prompts.add(d.prompt);
          }
        }
        if (def.kind === 'mc') assert.ok(prompts.size >= 4, id + ' MC pool size ' + prompts.size);
      }
    });
  });
}

describe('circuits schematics', () => {
  it('lessons include schematic SVGs', () => {
    const eng = require('../content/tracks/circuits');
    for (const u of eng.units) {
      assert.ok(eng.lessonHtml(u.num).includes('<svg'), u.slug + ' schematic');
    }
  });
});
