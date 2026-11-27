'use strict';
// Tiny schematic sketches for Circuits lessons and problems.
// Built from content/svg.js primitives (do not add $ — lessons run through KaTeX).
const S = require('../../svg');

function zigH(x1, x2, y) {
  const mid = (x1 + x2) / 2;
  const z0 = mid - 18, z1 = mid + 18;
  const pts = [[x1, y], [z0, y]];
  for (let i = 0; i < 6; i++) pts.push([z0 + (i + 0.5) * 6, y + (i % 2 === 0 ? -8 : 8)]);
  pts.push([z1, y], [x2, y]);
  return S.pline(pts, 'dg-m');
}

function zigV(x, y1, y2) {
  const mid = (y1 + y2) / 2;
  const z0 = mid - 18, z1 = mid + 18;
  const pts = [[x, y1], [x, z0]];
  for (let i = 0; i < 6; i++) pts.push([x + (i % 2 === 0 ? 8 : -8), z0 + (i + 0.5) * 6]);
  pts.push([x, z1], [x, y2]);
  return S.pline(pts, 'dg-m');
}

function capV(x, y1, y2) {
  const mid = (y1 + y2) / 2;
  return S.line(x, y1, x, mid - 5, 'dg-m') +
    S.line(x - 12, mid - 5, x + 12, mid - 5, 'dg-m') +
    S.line(x - 12, mid + 5, x + 12, mid + 5, 'dg-m') +
    S.line(x, mid + 5, x, y2, 'dg-m');
}

function batteryV(x, yTop, yBot, label) {
  const mid = (yTop + yBot) / 2;
  const plusY = mid - 7, minusY = mid + 7;
  let out = S.line(x, yTop, x, plusY, 'dg-m') +
    S.line(x - 16, plusY, x + 16, plusY, 'dg-m') +
    S.line(x - 9, minusY, x + 9, minusY, 'dg-m') +
    S.line(x, minusY, x, yBot, 'dg-m') +
    S.text(x + 22, plusY, '+', { cls: 'dg-t', anchor: 'start' }) +
    S.text(x + 22, minusY, '\u2212', { cls: 'dg-t', anchor: 'start' });
  if (label) out += S.text(x - 20, mid, label, { cls: 'dg-tf', anchor: 'end' });
  return out;
}

function gnd(x, y) {
  return S.line(x, y, x, y + 6, 'dg-m') +
    S.line(x - 12, y + 6, x + 12, y + 6, 'dg-m') +
    S.line(x - 8, y + 10, x + 8, y + 10, 'dg-m') +
    S.line(x - 4, y + 14, x + 4, y + 14, 'dg-m');
}

// Battery and one resistor: the Ohm's-law loop.
function ohmLoop(opts = {}) {
  const V = opts.V || 'V';
  const R = opts.R || 'R';
  const I = opts.I || 'I';
  const out =
    batteryV(50, 28, 112, V) +
    S.line(50, 28, 100, 28, 'dg-m') + zigH(100, 210, 28) + S.line(210, 28, 250, 28, 'dg-m') +
    S.line(250, 28, 250, 112, 'dg-m') +
    S.line(250, 112, 50, 112, 'dg-m') +
    S.text(155, 12, R, { cls: 'dg-tf' }) +
    S.arrow(200, 112, 100, 112, { cls: 'dg-f', size: 7, label: I, lx: 150, ly: 126 });
  return S.svg(300, 150, out, 'battery and resistor loop');
}

// Two series resistors in one loop.
function seriesLoop(opts = {}) {
  const V = opts.V || 'Vs';
  const R1 = opts.R1 || 'R1';
  const R2 = opts.R2 || 'R2';
  const out =
    batteryV(50, 28, 118, V) +
    S.line(50, 28, 90, 28, 'dg-m') + zigH(90, 170, 28) +
    zigH(170, 250, 28) + S.line(250, 28, 260, 28, 'dg-m') +
    S.line(260, 28, 260, 118, 'dg-m') + S.line(260, 118, 50, 118, 'dg-m') +
    S.text(130, 12, R1, { cls: 'dg-tf' }) +
    S.text(210, 12, R2, { cls: 'dg-tf' });
  return S.svg(310, 150, out, 'two resistors in series');
}

// Two resistors in parallel across a source.
function parallelPair(opts = {}) {
  const V = opts.V || 'Vs';
  const R1 = opts.R1 || 'R1';
  const R2 = opts.R2 || 'R2';
  const out =
    batteryV(46, 28, 128, V) +
    S.line(46, 28, 120, 28, 'dg-m') + S.line(46, 128, 120, 128, 'dg-m') +
    S.line(120, 28, 120, 128, 'dg-m') +
    S.line(120, 28, 160, 28, 'dg-m') + zigV(160, 28, 128) + S.line(160, 128, 120, 128, 'dg-m') +
    S.line(120, 28, 230, 28, 'dg-m') + zigV(230, 28, 128) + S.line(230, 128, 120, 128, 'dg-m') +
    S.text(178, 78, R1, { cls: 'dg-tf', anchor: 'start' }) +
    S.text(248, 78, R2, { cls: 'dg-tf', anchor: 'start' });
  return S.svg(320, 160, out, 'two resistors in parallel');
}

// Voltage divider: source, top R1, bottom R2, output across R2.
function divider(opts = {}) {
  const V = opts.V || 'Vs';
  const R1 = opts.R1 || 'R1';
  const R2 = opts.R2 || 'R2';
  const V2 = opts.V2 || 'V2';
  const out =
    batteryV(50, 24, 150, V) +
    S.line(50, 24, 160, 24, 'dg-m') +
    zigV(160, 24, 86) +
    zigV(160, 86, 150) +
    S.line(160, 150, 50, 150, 'dg-m') +
    S.text(186, 55, R1, { cls: 'dg-tf', anchor: 'start' }) +
    S.text(186, 118, R2, { cls: 'dg-tf', anchor: 'start' }) +
    S.line(160, 86, 230, 86, 'dg-d') +
    S.line(160, 150, 230, 150, 'dg-d') +
    S.arrow(242, 86, 242, 150, { cls: 'dg-f', size: 7, label: V2, lx: 258, ly: 118, anchor: 'start' });
  return S.svg(320, 180, out, 'voltage divider with output across the bottom resistor');
}

// R1 in series with (R2 parallel R3).
function mixedNetwork(opts = {}) {
  const R1 = opts.R1 || 'R1';
  const R2 = opts.R2 || 'R2';
  const R3 = opts.R3 || 'R3';
  const out =
    S.line(30, 80, 60, 80, 'dg-m') + zigH(60, 140, 80) + S.line(140, 80, 160, 80, 'dg-m') +
    S.text(100, 64, R1, { cls: 'dg-tf' }) +
    S.line(160, 40, 160, 120, 'dg-m') +
    S.line(160, 40, 200, 40, 'dg-m') + zigH(200, 270, 40) + S.line(270, 40, 290, 40, 'dg-m') +
    S.line(160, 120, 200, 120, 'dg-m') + zigH(200, 270, 120) + S.line(270, 120, 290, 120, 'dg-m') +
    S.line(290, 40, 290, 120, 'dg-m') +
    S.text(235, 24, R2, { cls: 'dg-tf' }) +
    S.text(235, 136, R3, { cls: 'dg-tf' }) +
    S.text(24, 80, 'in', { cls: 'dg-td', anchor: 'end' }) +
    S.text(304, 80, 'out', { cls: 'dg-td', anchor: 'start' });
  return S.svg(340, 160, out, 'R1 in series with R2 in parallel with R3');
}

// KCL at a node: two currents in, two out.
function kclNode(opts = {}) {
  const a = opts.a || 'Ia';
  const b = opts.b || 'Ib';
  const c = opts.c || 'Ic';
  const x = opts.x || 'Ix';
  const out =
    S.arrow(20, 70, 130, 70, { cls: 'dg-f', size: 8, label: a, lx: 70, ly: 54 }) +
    S.arrow(70, 20, 145, 62, { cls: 'dg-f', size: 8, label: b, lx: 90, ly: 28 }) +
    S.arrow(160, 70, 270, 70, { cls: 'dg-f', size: 8, label: c, lx: 220, ly: 54 }) +
    S.arrow(155, 78, 200, 130, { cls: 'dg-f', size: 8, label: x, lx: 210, ly: 124, anchor: 'start' }) +
    S.circle(150, 70, 6, 'dg-node') +
    S.text(150, 96, 'node', { cls: 'dg-td' });
  return S.svg(300, 150, out, 'currents entering and leaving a node');
}

// Single-loop KVL circuit: source and two series resistors, already covered by seriesLoop.
// RC charging circuit: source, resistor, capacitor to ground / return.
function rcLoop(opts = {}) {
  const V = opts.V || 'Vs';
  const R = opts.R || 'R';
  const C = opts.C || 'C';
  const out =
    batteryV(50, 28, 130, V) +
    S.line(50, 28, 100, 28, 'dg-m') + zigH(100, 190, 28) + S.line(190, 28, 230, 28, 'dg-m') +
    S.text(145, 12, R, { cls: 'dg-tf' }) +
    capV(230, 28, 130) +
    S.text(252, 80, C, { cls: 'dg-tf', anchor: 'start' }) +
    S.line(230, 130, 50, 130, 'dg-m') +
    S.text(230, 148, 'v(t)', { cls: 'dg-tf' });
  return S.svg(310, 170, out, 'series RC circuit');
}

// Thevenin equivalent driving a load.
function theveninLoad(opts = {}) {
  const V = opts.V || 'Vth';
  const Rth = opts.Rth || 'Rth';
  const RL = opts.RL || 'RL';
  const VL = opts.VL || 'VL';
  const out =
    batteryV(50, 28, 130, V) +
    S.line(50, 28, 90, 28, 'dg-m') + zigH(90, 170, 28) + S.line(170, 28, 200, 28, 'dg-m') +
    S.text(130, 12, Rth, { cls: 'dg-tf' }) +
    S.line(200, 28, 200, 50, 'dg-m') +
    zigV(200, 50, 110) +
    S.line(200, 110, 200, 130, 'dg-m') +
    S.line(200, 130, 50, 130, 'dg-m') +
    S.text(222, 80, RL, { cls: 'dg-tf', anchor: 'start' }) +
    S.arrow(260, 50, 260, 110, { cls: 'dg-f', size: 7, label: VL, lx: 274, ly: 80, anchor: 'start' }) +
    S.line(200, 50, 248, 50, 'dg-d') +
    S.line(200, 110, 248, 110, 'dg-d');
  return S.svg(330, 165, out, 'Thevenin source and resistance driving a load');
}

// Sine wave with peak and RMS marked.
function sineMarks() {
  const pts = [];
  for (let i = 0; i <= 48; i++) {
    const x = 28 + i * (250 / 48);
    const y = 72 - 40 * Math.sin((i / 48) * 2 * Math.PI);
    pts.push([x, y]);
  }
  const yrms = 72 - 40 / Math.SQRT2;
  const out =
    S.line(20, 72, 290, 72, 'dg-d') +
    S.pline(pts, 'dg-m') +
    S.line(28, 32, 28, 72, 'dg-d') +
    S.text(32, 28, 'Vp', { cls: 'dg-tf', anchor: 'start' }) +
    S.line(28, yrms, 100, yrms, 'dg-d') +
    S.text(104, yrms, 'Vrms', { cls: 'dg-tf', anchor: 'start' }) +
    S.text(160, 118, 'one cycle', { cls: 'dg-td' });
  return S.svg(310, 140, out, 'sine wave with peak and RMS marked');
}

module.exports = {
  ohmLoop, seriesLoop, parallelPair, divider, mixedNetwork,
  kclNode, rcLoop, theveninLoad, sineMarks,
};
