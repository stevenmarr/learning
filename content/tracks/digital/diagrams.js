'use strict';
// Timing-trace sketches for Digital lessons and problems.
// Built from content/svg.js primitives (do not add $ — lessons run through KaTeX).
const S = require('../../svg');

function timingTrace(signals, aria = 'timing diagram') {
  const bitW = 32, left = 58, top0 = 16, rowH = 42, padR = 14, padB = 12;
  const n = Math.max(...signals.map((s) => s.bits.length));
  const W = left + n * bitW + padR;
  const H = top0 + signals.length * rowH + padB;
  let out = '';
  signals.forEach((s, ri) => {
    const yHigh = top0 + ri * rowH;
    const yLow = yHigh + 22;
    const yMid = (yHigh + yLow) / 2;
    out += S.text(4, yMid, s.name, { cls: 'dg-tf', anchor: 'start' });
    const bits = String(s.bits).split('');
    const pts = [];
    bits.forEach((b, i) => {
      const x0 = left + i * bitW;
      const x1 = x0 + bitW;
      const y = b === '1' ? yHigh : yLow;
      if (i === 0) pts.push([x0, y]);
      else if (bits[i - 1] !== b) {
        pts.push([x0, bits[i - 1] === '1' ? yHigh : yLow]);
        pts.push([x0, y]);
      }
      pts.push([x1, y]);
    });
    out += S.pline(pts, 'dg-m');
    for (let i = 0; i <= n; i++) out += S.line(left + i * bitW, yHigh - 3, left + i * bitW, yLow + 3, 'dg-d');
  });
  return S.svg(W, H, out, aria);
}

// A one-cycle timing budget: clk-to-q, logic, then a setup window before the next edge.
function timingBudget(opts = {}) {
  const cq = opts.cq || 't clk-q';
  const logic = opts.logic || 't logic';
  const su = opts.su || 't setup';
  const y = 50;
  const out =
    S.line(20, y, 300, y, 'dg-m') +
    S.line(20, 20, 20, 80, 'dg-d') +
    S.line(300, 20, 300, 80, 'dg-d') +
    S.text(20, 12, 'edge', { cls: 'dg-td' }) +
    S.text(300, 12, 'next edge', { cls: 'dg-td' }) +
    S.arrow(20, 70, 90, 70, { cls: 'dg-f', size: 6, label: cq, lx: 55, ly: 84 }) +
    S.arrow(90, 70, 220, 70, { cls: 'dg-f', size: 6, label: logic, lx: 155, ly: 84 }) +
    S.arrow(220, 70, 300, 70, { cls: 'dg-f', size: 6, label: su, lx: 260, ly: 84 }) +
    S.text(160, 34, 'T clk (min)', { cls: 'dg-tf' });
  return S.svg(320, 110, out, 'minimum clock period as clk-to-q plus logic plus setup');
}

module.exports = { timingTrace, timingBudget };
