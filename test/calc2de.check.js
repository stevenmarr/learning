#!/usr/bin/env node
'use strict';
// Standalone check for content/tracks/math/_calc2_de.js (units 20–38).
// Usage: node test/calc2de.check.js [path-to-units-file]
const path = require('path');
const { makeRng, checkNumeric } = require('../content/helpers');
const { renderMath } = require('../content/lib/trackContent');
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '../content/tracks/math/_calc2_de.js');
const units = require(file);
const SEEDS = parseInt(process.env.SEEDS || '25', 10);
const partial = !!process.env.PARTIAL;
const issues = [];
const bad = (m) => { if (issues.length < 80) issues.push(m); };
const nums = units.map((u) => u.num);
if (!partial) {
  const want = Array.from({ length: 19 }, (_, i) => 20 + i);
  if (JSON.stringify(nums) !== JSON.stringify(want)) bad('unit numbers ' + nums.join(','));
}
const ids = new Set(), slugs = new Set();
let types = 0, gens = 0;
for (const u of units) {
  if (slugs.has(u.slug)) bad('dup slug ' + u.slug); slugs.add(u.slug);
  if (!['calc2', 'calc3', 'de'].includes(u.level)) bad(u.slug + ' level ' + u.level);
  for (const k of ['Learning goals', 'Hook', 'Intuition', 'Formal', 'Worked example', 'Common mistakes', 'Takeaways']) if (!u.lesson.includes(k)) bad(u.slug + ' lesson missing ' + k);
  if (/[\f\b\v\t\r]/.test(u.lesson)) bad(u.slug + ' lesson control char');
  const html = renderMath(u.lesson);
  if (/katex-error/.test(html)) bad(u.slug + ' lesson katex error: ' + (html.match(/katex-error[^>]*>([^<]{0,80})/) || [])[1]);
  if (/undefined|NaN/.test(u.lesson)) bad(u.slug + ' lesson has undefined/NaN');
  const nNum = u.problems.filter((p) => p.kind === 'numeric').length;
  if (u.problems.length < 3) bad(u.slug + ' fewer than 3 problem types');
  if (nNum < 2) bad(u.slug + ' fewer than 2 numeric types');
  for (const p of u.problems) {
    types++;
    if (ids.has(p.id)) bad('dup id ' + p.id); ids.add(p.id);
    if (!/^math-u\d+-/.test(p.id)) bad('id prefix ' + p.id);
    for (let s = 1; s <= SEEDS; s++) {
      gens++;
      let d;
      try { d = p.gen(makeRng(s * 7919 + 13)); } catch (e) { bad(`${p.id} s=${s} threw ${e.message}`); continue; }
      const text = [d.prompt, ...(d.hints || []), d.solution].join(' ');
      if (/undefined|NaN|Infinity/.test(text)) bad(`${p.id} s=${s} undefined/NaN in text`);
      if (/[\f\b\v\t\r]/.test(text)) bad(`${p.id} s=${s} control char (unescaped backslash?)`);
      if (/\\text\{/.test(d.prompt)) bad(`${p.id} s=${s} raw \\text{ in prompt`);
      if (/\$\$/.test(d.prompt)) bad(`${p.id} s=${s} $$ in prompt`);
      if (((d.prompt.match(/\$/g) || []).length) % 2) bad(`${p.id} s=${s} odd $ count in prompt`);
      if (!d.hints || d.hints.length < 1) bad(`${p.id} no hints`);
      for (const t of [d.prompt, ...(d.hints || []), d.solution]) {
        const h = renderMath(t);
        if (/katex-error/.test(h)) { bad(`${p.id} s=${s} katex error in: ${t.slice(0, 120)}`); break; }
        if (/\$/.test(h.replace(/<[^>]+>/g, ''))) { bad(`${p.id} s=${s} stray $ after render: ${t.slice(0, 120)}`); break; }
      }
      if (p.kind === 'mc') {
        const c = d.choices.filter((x) => x.correct).length;
        if (c !== 1 || d.choices.length < 3) bad(`${p.id} s=${s} mc choices`);
        const texts = d.choices.map((x) => x.text); if (new Set(texts).size !== texts.length) bad(`${p.id} s=${s} duplicate choices`);
      } else {
        if (!d.answers || !d.answers.length) bad(`${p.id} s=${s} no answers`);
        for (const a of d.answers || []) {
          if (!isFinite(a.value)) bad(`${p.id} s=${s} non-finite ${a.key}`);
          if (!checkNumeric(a, String(a.value)).ok) bad(`${p.id} s=${s} self-grade fail ${a.key}`);
          if (!checkNumeric(a, String(Number(a.value.toPrecision(4)))).ok) bad(`${p.id} s=${s} 4-sig answer fails ${a.key}=${a.value}`);
        }
      }
    }
  }
}
const byLevel = {};
for (const u of units) (byLevel[u.level] = byLevel[u.level] || []).push(`${u.num}:${u.slug}`);
console.log(`units=${units.length} types=${types} generations=${gens}`);
for (const [k, v] of Object.entries(byLevel)) console.log(k, v.join(' '));
if (issues.length) { console.log('ISSUES:\n' + issues.join('\n')); process.exit(1); }
console.log('OK');
