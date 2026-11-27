'use strict';
/**
 * Math spine, second half: Calculus 2 (units 20–25), Calculus 3 (26–31),
 * Differential Equations (32–38). Exports an array of unit objects in the same
 * shape as content/tracks/math/index.js. Lessons follow the hub pedagogy arc:
 * goals → hook → intuition → formal (symbols defined) → worked examples →
 * common mistakes → takeaways. Problem ids math-u7-* … math-u12-* are reused
 * where the old Calc 2–DE concept survives, so learner progress carries over.
 */
const { fmt, qty, ans, mcPool } = require('../../helpers');

// ---------- small formatting helpers ----------
// term(3,'x',true) → "3x", term(-1,'x') → "-x", term(4,'') → "+4"
function term(c, v, first) {
  if (!c) return '';
  const a = Math.abs(c);
  const coef = (a === 1 && v) ? '' : fmt(a);
  const sign = c < 0 ? '-' : (first ? '' : '+');
  return sign + coef + v;
}
// poly([[3,'x^2'],[-2,'x'],[5,'']]) → "3x^2-2x+5"
function poly(terms) {
  let out = '';
  for (const [c, v] of terms) { if (c) out += term(c, v, out === ''); }
  return out || '0';
}
// lin(2,'x') → "(x - 2)", lin(0,'x') → "x" (a factor whose root is v)
const lin = (v, x) => (v ? `(${x} ${v < 0 ? '+' : '-'} ${fmt(Math.abs(v))})` : x);
const cf = (c, v) => term(c, v, true) || '0'; // leading term: cf(1,'t') → "t", cf(-1,'t') → "-t"
const sg = (n) => (n < 0 ? `- ${fmt(-n)}` : `+ ${fmt(n)}`); // "+ 3" / "- 3"
const par = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
// exact fraction text for solutions, e.g. frac(8,6) → "4/3"
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : `${n}/${d}`;
}
// A generated multiple-choice item (same output shape as mcPool).
function mcChoice(r, { q, correct, wrong, why, hints }) {
  return {
    prompt: q, svg: '',
    choices: r.shuffle([{ text: correct, correct: true }, ...wrong.map((t) => ({ text: t, correct: false }))]),
    hints: hints || ['Re-read this unit’s worked example, then rule out choices that break its key idea.'],
    solution: `<p><strong>Answer:</strong> ${correct}</p><p>${why}</p>`,
  };
}

const units = [
  // ======================= CALCULUS 2 =======================
  {
    num: 20, slug: 'calc2-integrals', title: 'Calculus 2: Definite Integrals, Riemann Sums & Σ',
    blurb: 'Add up thin slices to get a total: Σ notation, Riemann sums, and the Fundamental Theorem.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain a definite integral as “add up many thin slices of rate × width.”</li>
<li>Read Σ (sigma) notation and compute a small Riemann sum by hand.</li>
<li>Use the Fundamental Theorem of Calculus to get the exact total quickly.</li>
</ul>
<h2>Hook</h2>
<p>The solar pump fills the goats’ water tank. A flow meter shows gallons per minute, and the reading changes as the sun moves. How many gallons went in over ten minutes?</p>
<p>If the flow were steady, you would just multiply: rate × time. The flow is not steady. So chop the ten minutes into short pieces. In each short piece the flow is almost constant, so rate × time works there. Add the pieces. That is the whole idea of an integral.</p>
<h2>Intuition before symbols</h2>
<p>Draw the rate as a graph. Each short piece of time becomes a thin rectangle: its height is the rate, its width is the time. Its area is rate × time, which is gallons. Add all the rectangles and you get total gallons.</p>
<p>Thinner rectangles hug the curve better, so the estimate improves. If you could use infinitely many, infinitely thin rectangles, the estimate would be exact. That exact answer is the <strong>definite integral</strong>: the area under the rate curve, which equals the total amount accumulated.</p>
<h2>Formal ideas</h2>
<p><strong>Sigma notation.</strong> The symbol $\Sigma$ is the Greek capital letter sigma, an “S” for “sum.” It is shorthand for adding a list:</p>
$$\sum_{i=1}^{n} a_i = a_1 + a_2 + \cdots + a_n$$
<p>Here $i$ is a counter. It starts at the number under the $\Sigma$ and stops at the number on top. For example, $\sum_{i=1}^{3} i^2 = 1+4+9 = 14$.</p>
<p><strong>Riemann sum.</strong> Split the interval from $a$ to $b$ into $n$ equal pieces. Each piece has width $\Delta x = (b-a)/n$ (read “delta x,” a small change in $x$). A <em>right</em> sum uses each piece’s right edge, $x_i = a + i\,\Delta x$, for the rectangle height. A <em>left</em> sum uses each left edge instead.</p>
$$R_n = \sum_{i=1}^{n} f(x_i)\,\Delta x$$
<p><strong>Definite integral.</strong> The limit of these sums as $n$ grows without bound:</p>
$$\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x$$
<p>The $\int$ sign is a stretched S (sum again). The numbers $a$ and $b$ are the <em>limits</em>: where you start and stop. $f(x)$ is the height of a slice and $dx$ is its width, shrunk toward zero. Area below the $x$-axis counts as negative, so the integral gives <em>net</em> (signed) area.</p>
<p><strong>The shortcut: Fundamental Theorem of Calculus (FTC).</strong> An <em>antiderivative</em> of $f$ is a function $F$ whose derivative is $f$, written $F'(x)=f(x)$. Then</p>
$$\int_a^b f(x)\,dx = F(b) - F(a)$$
<p>Why it works: $F$ is a running total, and $f$ is how fast that total grows. The total change from $a$ to $b$ is just “end value minus start value.” We often write $\big[F(x)\big]_a^b$ to mean $F(b)-F(a)$.</p>
<p>The power rule run backward gives most antiderivatives you need now: $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$ for $n \ne -1$. You can always check by taking the derivative.</p>
<div class="example"><h3>Worked example 1: a Riemann sum by hand</h3>
<p>Estimate $\int_0^2 x^2\,dx$ with a right sum and $n=4$.</p>
<ol class="steps">
<li>Width first: $\Delta x = (2-0)/4 = 0.5$. Every rectangle is half a unit wide.</li>
<li>Right edges: $0.5,\ 1,\ 1.5,\ 2$. We skip $0$ because it is the <em>left</em> edge of the first piece.</li>
<li>Heights $f(x)=x^2$: $0.25,\ 1,\ 2.25,\ 4$. Their sum is $7.5$.</li>
<li>Multiply once by the shared width: $R_4 = 7.5 \times 0.5 = 3.75$.</li>
<li>Sanity check: the exact answer (from the FTC) is $8/3 \approx 2.67$. Our estimate is high. That makes sense: $x^2$ rises, so each right edge is the tallest point of its piece, and every rectangle pokes above the curve.</li>
</ol></div>
<div class="example"><h3>Worked example 2: filling the water tank</h3>
<p>The flow is $r(t) = 2 + 0.6t$ gallons per minute. How much water enters from $t=0$ to $t=10$ minutes?</p>
<ol class="steps">
<li>Total = integral of rate: $\int_0^{10} (2 + 0.6t)\,dt$.</li>
<li>Antiderivative, term by term: $F(t) = 2t + 0.3t^2$. Check: $F'(t) = 2 + 0.6t$. ✓</li>
<li>End minus start: $F(10) - F(0) = (20 + 30) - 0 = 50$ gallons.</li>
<li>Check with geometry: the graph is a straight line from 2 to 8, so the region is a trapezoid. Average height 5 × width 10 = 50. ✓</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Forgetting the width.</em> Adding heights alone gives the wrong total. Fix: multiply the sum of heights by $\Delta x$.</li>
<li><em>Wrong endpoints.</em> A right sum starts one step <em>after</em> $a$ and ends at $b$. A left sum starts at $a$ and stops one step before $b$.</li>
<li><em>Subtracting backward.</em> It is $F(b)-F(a)$: top limit first.</li>
<li><em>Calling negative area positive.</em> The integral gives net area. If a problem wants total area, split where the graph crosses the axis.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Integral = add up rate × tiny width.</li><li>Σ is a compact “add these up.”</li><li>FTC: total change = $F(b)-F(a)$.</li><li>Always check an antiderivative by differentiating it.</li></ul>
`,
    problems: [
      { id: 'math-u20-riemann', title: 'Riemann sum by hand', kind: 'numeric',
        gen(r) {
          const [b, n] = r.pick([[2, 4], [3, 3], [4, 4], [2, 2], [3, 6], [4, 2], [6, 3]]);
          const side = r.pick(['right', 'left']);
          const dx = b / n;
          const xs = [];
          for (let i = 0; i < n; i++) xs.push(side === 'right' ? (i + 1) * dx : i * dx);
          const hs = xs.map((x) => x * x);
          const sumH = hs.reduce((a, c) => a + c, 0);
          const R = sumH * dx;
          return {
            prompt: String.raw`Estimate $\int_0^{${b}} x^2\,dx$ using a ${side} Riemann sum with ${n} equal subintervals (rectangles). Enter the value of the sum.`,
            answers: [ans('S', side === 'right' ? 'R_{' + n + '}' : 'L_{' + n + '}', R, '')],
            hints: [
              String.raw`Find the width first: $\Delta x = (b-a)/n$.`,
              side === 'right' ? 'A right sum uses the right edge of each piece: start one step after 0 and end at the top limit.' : 'A left sum uses the left edge of each piece: start at 0 and stop one step before the top limit.',
              String.raw`Square each edge to get the heights, add them, then multiply the total by $\Delta x$ once.`,
            ],
            solution: String.raw`<ol class="steps"><li>Width: $\Delta x = ${b}/${n} = ${fmt(dx)}$.</li><li>${side === 'right' ? 'Right' : 'Left'} edges: $${xs.map((x) => fmt(x)).join(',\ ')}$.</li><li>Heights $x^2$: $${hs.map((h) => fmt(h)).join(',\ ')}$, which add to $${fmt(sumH)}$.</li><li>Sum $= ${fmt(sumH)} \times ${fmt(dx)} = ${fmt(R)}$.</li><li>The exact area is $${fmt(b * b * b / 3)}$; the ${side} sum is ${side === 'right' ? 'high because each right edge is the tallest point of its piece' : 'low because each left edge is the shortest point of its piece'}.</li></ol>`,
          };
        } },
      { id: 'math-u7-def', title: 'Definite integral with the FTC', kind: 'numeric',
        gen(r) {
          const p = r.pick([3, 6, -3]), qq = r.pick([2, 4, -2, -4, 0]), c = r.int(-2, 5);
          const a = r.pick([0, 1]), b = a + r.int(1, 3);
          const F = (x) => (p / 3) * x ** 3 + (qq / 2) * x * x + c * x;
          const v = F(b) - F(a);
          const fx = poly([[p, 'x^2'], [qq, 'x'], [c, '']]);
          const Fx = poly([[p / 3, 'x^3'], [qq / 2, 'x^2'], [c, 'x']]);
          return {
            prompt: String.raw`Use the Fundamental Theorem of Calculus to evaluate $\int_{${a}}^{${b}} \left(${fx}\right)dx$. Enter the exact value.`,
            answers: [ans('I', 'I', v, '')],
            hints: [
              String.raw`Find an antiderivative term by term with $\int x^n\,dx = x^{n+1}/(n+1)$. A constant $c$ integrates to $cx$.`,
              String.raw`Check it: the derivative of your $F(x)$ should give back the original integrand.`,
              String.raw`Compute $F(${b}) - F(${a})$, top limit first.`,
            ],
            solution: String.raw`<ol class="steps"><li>Antiderivative: $F(x) = ${Fx}$. (Differentiate to check: you get $${fx}$.)</li><li>$F(${b}) = ${fmt(F(b))}$ and $F(${a}) = ${fmt(F(a))}$.</li><li>$F(${b}) - F(${a}) = ${fmt(v)}$.</li></ol>`,
          };
        } },
      { id: 'math-u8-net', title: 'Tank filling: total from a rate', kind: 'numeric',
        gen(r) {
          const m = r.int(1, 5), k = r.pick([0.2, 0.4, 0.5, 1]), T = r.pick([4, 6, 10]);
          const tot = m * T + k * T * T / 2;
          return {
            prompt: String.raw`Water flows into the goats’ tank at $r(t) = ${poly([[m, ''], [k, 't']])}$ gallons per minute, where $t$ is minutes after the pump starts. How many gallons flow in during the first ${T} minutes? Enter the total in gallons.`,
            answers: [ans('V', 'V', tot, 'gal')],
            hints: [
              String.raw`Total amount = integral of the rate: $\int_0^{${T}} r(t)\,dt$.`,
              String.raw`An antiderivative of $${poly([[m, ''], [k, 't']])}$ is $${poly([[m, 't'], [k / 2, 't^2']])}$.`,
              'Check with geometry: the rate graph is a straight line, so the area is a trapezoid (average height × width).',
            ],
            solution: String.raw`<ol class="steps"><li>Set up: $\int_0^{${T}} (${poly([[m, ''], [k, 't']])})\,dt$.</li><li>Antiderivative: $F(t) = ${poly([[m, 't'], [k / 2, 't^2']])}$.</li><li>$F(${T}) - F(0) = ${fmt(m * T)} + ${fmt(k * T * T / 2)} = ${fmt(tot)}$ gallons.</li><li>Trapezoid check: heights $${m}$ and $${fmt(m + k * T)}$, average $${fmt(m + k * T / 2)}$, times ${T} minutes $= ${fmt(tot)}$. ✓</li></ol>`,
          };
        } },
      { id: 'math-u7-mc', title: 'Concept check: integrals', kind: 'mc',
        gen: mcPool([
          { q: 'A definite integral of a rate (like gallons per minute) over a time interval gives…', correct: 'the total amount accumulated over that interval', wrong: ['the rate at the end of the interval', 'the steepest slope of the graph', 'the average of the two endpoints only'], why: 'Rate × tiny time slices, added up, is the total amount.' },
          { q: 'If F′(x) = f(x), then the integral of f from a to b equals…', correct: 'F(b) − F(a)', wrong: ['F(a) − F(b)', 'F(a) · F(b)', 'f(b) − f(a)'], why: 'Fundamental Theorem: end value of the running total minus start value.' },
          { q: 'In a Riemann sum, Δx stands for…', correct: 'the width of each rectangle', wrong: ['the height of each rectangle', 'the number of rectangles', 'the exact area'], why: 'Δx = (b − a)/n, the width of one slice.' },
          { q: 'For an increasing function, a right Riemann sum usually…', correct: 'overestimates the area', wrong: ['underestimates the area', 'is always exact', 'is always zero'], why: 'Each right edge is the tallest point of its slice, so every rectangle pokes above the curve.' },
          { q: 'The symbol Σ (sigma) tells you to…', correct: 'add up a list of terms', wrong: ['multiply all the terms', 'take a derivative', 'find a square root'], why: 'Σ is a capital S for “sum.”' },
          { q: 'Part of a graph lies below the x-axis. In the definite integral, that part counts as…', correct: 'negative area', wrong: ['positive area', 'zero', 'undefined'], why: 'Integrals give net (signed) area.' },
        ]) },
    ],
  },
  {
    num: 21, slug: 'calc2-techniques', title: 'Calculus 2: u-Substitution',
    blurb: 'The chain rule run backward: rename the inside, convert dx, and simplify.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Recognize when an integral came from the chain rule.</li>
<li>Carry out a substitution: choose $u$, find $du$, and rewrite everything in $u$.</li>
<li>Change the limits of a definite integral so you never have to switch back.</li>
</ul>
<h2>Hook</h2>
<p>You already know the chain rule: the derivative of $(x^2+1)^5$ is $5(x^2+1)^4 \cdot 2x$. The “$\cdot\, 2x$” is the derivative of the inside. So if you ever see an integral like $\int 5(x^2+1)^4\, 2x\,dx$, you can recognize it: it is a chain rule answer, and you can run the rule backward.</p>
<h2>Intuition before symbols</h2>
<p>Substitution is renaming. A messy inside chunk, like $x^2+1$, gets a single letter, $u$. Then the integral looks like a basic one you already know.</p>
<p>There is a catch. The width $dx$ must also be converted, the way you convert every measurement when you switch from inches to feet. If you forget the width, you get the wrong total. That conversion is where the “derivative of the inside” gets used up.</p>
<h2>Formal ideas</h2>
<p>Let $u = g(x)$ be the inside function. The <strong>differential</strong> $du$ is a tiny change in $u$. It equals the rate times a tiny change in $x$:</p>
$$du = g'(x)\,dx$$
<p>Then</p>
$$\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$$
<p><strong>The five steps:</strong></p>
<ol>
<li>Pick $u$ = the inside of a composition, ideally one whose derivative appears as a factor.</li>
<li>Compute $du = g'(x)\,dx$. Solve for whatever piece you need (for example $dx = du/3$).</li>
<li>Rewrite <em>everything</em> in $u$. No $x$ may be left.</li>
<li>Integrate in $u$.</li>
<li>Indefinite integral: put $g(x)$ back in for $u$. Definite integral: change the limits instead. When $x=a$, $u=g(a)$; when $x=b$, $u=g(b)$.</li>
</ol>
<div class="example"><h3>Worked example 1: spotting the chain rule</h3>
<p>Find $\int 2x(x^2+1)^4\,dx$.</p>
<ol class="steps">
<li>The inside is $x^2+1$, and its derivative $2x$ is sitting right there. Good sign. Let $u = x^2+1$.</li>
<li>Then $du = 2x\,dx$. The factor $2x\,dx$ in the integral is exactly $du$.</li>
<li>Rewrite: $\int u^4\,du$. No $x$ left.</li>
<li>Integrate: $u^5/5 + C$.</li>
<li>Back-substitute: $(x^2+1)^5/5 + C$. Check by differentiating: $5(x^2+1)^4 \cdot 2x / 5 = 2x(x^2+1)^4$. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: a missing constant, and new limits</h3>
<p>Evaluate $\int_0^{\pi/6} \cos(3x)\,dx$.</p>
<ol class="steps">
<li>Let $u = 3x$ (the inside of cosine).</li>
<li>Then $du = 3\,dx$, so $dx = du/3$. The integral has no 3 in front, so we must carry a $1/3$.</li>
<li>New limits: $x=0$ gives $u=0$. $x=\pi/6$ gives $u=\pi/2$.</li>
<li>Rewrite: $\frac{1}{3}\int_0^{\pi/2} \cos u\,du = \frac{1}{3}\big[\sin u\big]_0^{\pi/2} = \frac{1}{3}(1 - 0) = \frac{1}{3}$.</li>
<li>Why the $1/3$ makes sense: $u$ runs three times faster than $x$, so each $du$ slice is three times wider than its $dx$ slice. We divide by 3 to undo that.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Not converting $dx$.</em> Writing $\int \cos u\,dx$ mixes letters. Fix: always replace $dx$ using $du = g'(x)\,dx$.</li>
<li><em>Losing a constant.</em> If $du = 3\,dx$ but the integral has no 3, put $1/3$ in front.</li>
<li><em>Old limits with the new variable.</em> If you change to $u$, change the limits too, or switch back to $x$ before plugging in.</li>
<li><em>Choosing a $u$ whose derivative is not there.</em> $\int e^{x^2}dx$ has no $x$ factor, so $u=x^2$ does not work.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>u-substitution is the chain rule backward.</li><li>Pick $u$ = inside; check that $du$ is (nearly) present.</li><li>Convert $dx$ and the limits; leave no $x$ behind.</li></ul>
`,
    problems: [
      { id: 'math-u8-sub', title: 'Definite integral by substitution', kind: 'numeric',
        gen(r) {
          const b = r.pick([1, 2]), n = r.int(2, 4);
          const top = b * b + 1;
          const v = (top ** (n + 1) - 1) / (n + 1);
          return {
            prompt: String.raw`Evaluate $\int_0^{${b}} 2x\,(x^2+1)^{${n}}\,dx$ using the substitution $u = x^2+1$. Enter the exact value (a fraction is fine).`,
            answers: [ans('I', 'I', v, '', { rel: 0.005 })],
            hints: [
              String.raw`With $u = x^2+1$, you get $du = 2x\,dx$, which is already in the integral.`,
              String.raw`Change the limits: $x=0$ gives $u=1$, and $x=${b}$ gives $u=${top}$.`,
              String.raw`Now integrate $u^{${n}}$ from $1$ to $${top}$ with the power rule.`,
            ],
            solution: String.raw`<ol class="steps"><li>$u = x^2+1$, $du = 2x\,dx$.</li><li>Limits: $u$ runs from $1$ to $${top}$.</li><li>$\int_1^{${top}} u^{${n}}\,du = \left[\frac{u^{${n + 1}}}{${n + 1}}\right]_1^{${top}} = \frac{${top ** (n + 1)} - 1}{${n + 1}} = ${frac(top ** (n + 1) - 1, n + 1)}${Number.isInteger(v) ? '' : String.raw` \approx ${fmt(v)}`}$.</li></ol>`,
          };
        } },
      { id: 'math-u21-cos', title: 'Substitution with a missing constant', kind: 'numeric',
        gen(r) {
          const k = r.int(2, 6), A = r.int(1, 9);
          return {
            prompt: String.raw`Evaluate $\int_0^{\pi/${2 * k}} ${A === 1 ? '' : A}\cos(${k}x)\,dx$. Use $u = ${k}x$. Enter the exact value (a fraction is fine).`,
            answers: [ans('I', 'I', A / k, '')],
            hints: [
              String.raw`$du = ${k}\,dx$, so $dx = du/${k}$. That $1/${k}$ must stay in front.`,
              String.raw`New limits: $x=0$ gives $u=0$; $x=\pi/${2 * k}$ gives $u=\pi/2$.`,
              String.raw`$\int_0^{\pi/2}\cos u\,du = \sin(\pi/2) - \sin 0 = 1$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$u = ${k}x$, so $dx = du/${k}$.</li><li>Limits become $0$ to $\pi/2$.</li><li>$\frac{${A}}{${k}}\int_0^{\pi/2}\cos u\,du = \frac{${A}}{${k}}(1 - 0) = ${frac(A, k)}$.</li><li>The $1/${k}$ appears because $u$ runs ${k} times faster than $x$.</li></ol>`,
          };
        } },
      { id: 'math-u8-mc', title: 'Concept check: choosing u', kind: 'mc',
        gen: mcPool([
          { q: 'u-substitution is the reverse of which derivative rule?', correct: 'the chain rule', wrong: ['the product rule', 'the quotient rule', 'the power rule for constants'], why: 'It undoes “derivative of outside × derivative of inside.”' },
          { q: 'For ∫ 3x²·cos(x³) dx, the best choice is…', correct: 'u = x³', wrong: ['u = cos(x³)', 'u = 3x²', 'u = x'], why: 'x³ is the inside, and its derivative 3x² is present.' },
          { q: 'For ∫ x·e^(x²) dx with u = x², the dx part becomes…', correct: 'x dx = du/2', wrong: ['dx = du', 'x dx = 2 du', 'dx = u'], why: 'du = 2x dx, so x dx = du/2.' },
          { q: 'After substituting in a definite integral, you should…', correct: 'change the limits to u-values (or switch back to x before plugging in)', wrong: ['keep the x-limits with the u integral', 'drop the limits entirely', 'add +C and stop'], why: 'Limits must match the variable you integrate in.' },
          { q: 'Why does ∫ e^(x²) dx NOT work with u = x²?', correct: 'its derivative 2x is not a factor in the integral', wrong: ['e cannot be integrated', 'u must always be linear', 'x² is not a function'], why: 'There is no x dx to turn into du.' },
        ]) },
    ],
  },
  {
    num: 22, slug: 'calc2-parts-partial-fractions', title: 'Calculus 2: Integration by Parts & Partial Fractions',
    blurb: 'The product rule backward, and splitting one hard fraction into easy ones.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use integration by parts, and choose $u$ and $dv$ wisely.</li>
<li>Split a fraction with a factored denominator into partial fractions.</li>
<li>Use the cover-up trick to find partial-fraction constants fast.</li>
</ul>
<h2>Hook</h2>
<p>Substitution handles chain-rule integrals. Two other shapes show up all the time in engineering. Products like $t\,e^{-t}$ show up in circuits and physics whenever something rises and fades at the same time. Fractions like $\frac{1}{(s+1)(s+2)}$ appear in every Laplace transform problem (unit 37) and in circuit analysis. This unit gives you a tool for each.</p>
<h2>Intuition before symbols</h2>
<p><strong>Parts</strong> is a trade. You can’t integrate the product directly. So you differentiate one factor (to make it simpler) and integrate the other (it should stay easy). You trade your integral for a new one that is easier.</p>
<p><strong>Partial fractions</strong> is adding fractions in reverse. You know $\frac{2}{x-1} + \frac{3}{x+2} = \frac{5x+1}{(x-1)(x+2)}$. Going backward breaks one hard fraction into simple pieces, and each piece integrates to a logarithm. It is like breaking a big hay bale into flakes you can carry.</p>
<h2>Formal ideas</h2>
<p><strong>Integration by parts.</strong> The product rule says $(uv)' = u'v + uv'$. Integrate both sides and rearrange:</p>
$$\int u\,dv = uv - \int v\,du$$
<p>Here $u$ is the factor you will differentiate ($du = u'\,dx$). $dv$ is the factor you will integrate ($v = \int dv$). For a definite integral, evaluate $uv$ between the limits too: $\int_a^b u\,dv = \big[uv\big]_a^b - \int_a^b v\,du$.</p>
<p><strong>Choosing $u$.</strong> Pick a $u$ that gets simpler when you differentiate it: polynomials and logarithms are good choices. Pick a $dv$ that is easy to integrate: $e^x$, $\sin x$, $\cos x$. A rough priority list is LIATE: Logs, Inverse trig, Algebraic (polynomials), Trig, Exponentials. Choose $u$ from earlier in the list.</p>
<p><strong>Partial fractions.</strong> If the denominator factors into different linear pieces, and the top has a lower degree than the bottom:</p>
$$\frac{px+q}{(x-r_1)(x-r_2)} = \frac{A}{x-r_1} + \frac{B}{x-r_2}$$
<p><strong>Cover-up trick.</strong> To find $A$, multiply both sides by $(x-r_1)$, then set $x = r_1$. The $B$ term becomes zero and disappears. In practice: cover up the $(x-r_1)$ factor and plug $x = r_1$ into what is left. Do the same at $r_2$ for $B$.</p>
<p>Then $\int \frac{A}{x-r}\,dx = A\ln|x-r| + C$.</p>
<div class="example"><h3>Worked example 1: parts</h3>
<p>Evaluate $\int_0^1 x\,e^x\,dx$.</p>
<ol class="steps">
<li>Choose $u = x$, because its derivative is just $1$ (simpler). Choose $dv = e^x\,dx$, because it is easy to integrate.</li>
<li>Then $du = dx$ and $v = e^x$.</li>
<li>Apply the formula: $\big[x e^x\big]_0^1 - \int_0^1 e^x\,dx$.</li>
<li>First part: $1\cdot e - 0 = e$. Second part: $\big[e^x\big]_0^1 = e - 1$.</li>
<li>Answer: $e - (e-1) = 1$.</li>
<li>Try the other choice ($u = e^x$, $dv = x\,dx$) and the new integral becomes $\int \frac{x^2}{2}e^x dx$, which is worse. That is how you know the first choice was right.</li>
</ol></div>
<div class="example"><h3>Worked example 2: partial fractions with cover-up</h3>
<p>Split $\dfrac{5x+1}{(x-1)(x+2)}$, then integrate.</p>
<ol class="steps">
<li>Set up: $\frac{A}{x-1} + \frac{B}{x+2}$.</li>
<li>Find $A$: cover $(x-1)$ and plug $x=1$ into the rest: $\frac{5(1)+1}{1+2} = \frac{6}{3} = 2$.</li>
<li>Find $B$: cover $(x+2)$ and plug $x=-2$: $\frac{5(-2)+1}{-2-1} = \frac{-9}{-3} = 3$.</li>
<li>Check by adding back: $\frac{2(x+2) + 3(x-1)}{(x-1)(x+2)} = \frac{5x+1}{(x-1)(x+2)}$. ✓</li>
<li>Integrate: $2\ln|x-1| + 3\ln|x+2| + C$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Sign slip in parts.</em> The formula is $uv$ <strong>minus</strong> $\int v\,du$. Write it out every time.</li>
<li><em>Choosing $u = e^x$ next to a polynomial.</em> The polynomial never shrinks, so the integral gets worse. Fix: let the polynomial be $u$.</li>
<li><em>Cover-up sign errors.</em> For the factor $(x+2)$, the root is $x = -2$, not $+2$.</li>
<li><em>Top degree too big.</em> If the numerator’s degree is at least the denominator’s, do long division first.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Parts: $\int u\,dv = uv - \int v\,du$; let $u$ be what simplifies.</li><li>Partial fractions undo adding fractions.</li><li>Cover-up: plug each root into what remains.</li></ul>
`,
    problems: [
      { id: 'math-u22-parts', title: 'Integration by parts', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.pick([1, 2, 3]);
          const v = a * ((b - 1) * Math.exp(b) + 1);
          return {
            prompt: String.raw`Evaluate $\int_0^{${b}} ${a === 1 ? '' : a}x\,e^{x}\,dx$ using integration by parts. Enter the value rounded to three decimal places.`,
            answers: [ans('I', 'I', v, '', { rel: 0.003 })],
            hints: [
              String.raw`Let $u = ${a === 1 ? '' : a}x$ (it gets simpler) and $dv = e^x\,dx$ (easy to integrate).`,
              String.raw`Then $du = ${a}\,dx$ and $v = e^x$. Apply $\big[uv\big]_0^{${b}} - \int_0^{${b}} v\,du$.`,
              String.raw`The antiderivative works out to $${a === 1 ? '' : a}(x-1)e^x$. Evaluate it at ${b} and at 0, then subtract.`,
            ],
            solution: String.raw`<ol class="steps"><li>$u = ${a === 1 ? '' : a}x$, $du = ${a}\,dx$; $dv = e^x dx$, $v = e^x$.</li><li>$\int ${a === 1 ? '' : a}x e^x dx = ${a === 1 ? '' : a}x e^x - \int ${a} e^x dx = ${a === 1 ? '' : a}(x-1)e^x$.</li><li>At $x=${b}$: $${a}(${b - 1})e^{${b}} = ${fmt(a * (b - 1) * Math.exp(b))}$. At $x=0$: $${a}(-1)(1) = ${-a}$.</li><li>Subtract: $${fmt(a * (b - 1) * Math.exp(b))} - (${-a}) \approx ${v.toFixed(3)}$.</li></ol>`,
          };
        } },
      { id: 'math-u22-pf', title: 'Partial fractions by cover-up', kind: 'numeric',
        gen(r) {
          let r1 = r.int(-4, 4), r2 = r.int(-4, 4);
          while (r2 === r1) r2 = r.int(-4, 4);
          const A = r.pick([-3, -2, -1, 1, 2, 3, 4]), B = r.pick([-2, -1, 1, 2, 3, 5]);
          const p = A + B, qq = -(A * r2 + B * r1);
          const f1 = r1 === 0 ? 'x' : `(x${r1 < 0 ? '+' + -r1 : '-' + r1})`;
          const f2 = r2 === 0 ? 'x' : `(x${r2 < 0 ? '+' + -r2 : '-' + r2})`;
          const num = poly([[p, 'x'], [qq, '']]);
          return {
            prompt: String.raw`Write $\dfrac{${num}}{${f1}${f2}}$ as $\dfrac{A}{${f1.replace(/[()]/g, '')}} + \dfrac{B}{${f2.replace(/[()]/g, '')}}$. Enter $A$ and $B$.`,
            answers: [ans('A', 'A', A, ''), ans('B', 'B', B, '')],
            hints: [
              String.raw`Cover-up for $A$: hide the factor $${f1}$ and plug $x = ${r1}$ into what remains.`,
              String.raw`Cover-up for $B$: hide $${f2}$ and plug $x = ${r2}$.`,
              'Check by adding your two fractions back together; you should get the original numerator.',
            ],
            solution: String.raw`<ol class="steps"><li>$A$: plug $x=${r1}$ into $\frac{${num}}{${f2}}$: $\frac{${fmt(p * r1 + qq)}}{${r1 - r2}} = ${A}$.</li><li>$B$: plug $x=${r2}$ into $\frac{${num}}{${f1}}$: $\frac{${fmt(p * r2 + qq)}}{${r2 - r1}} = ${B}$.</li><li>Check: $${A}${f2} ${B < 0 ? '-' : '+'} ${Math.abs(B)}${f1} = ${num}$. ✓</li></ol>`,
          };
        } },
      { id: 'math-u22-mc', title: 'Concept check: parts & partial fractions', kind: 'mc',
        gen: mcPool([
          { q: 'Integration by parts comes from reversing which rule?', correct: 'the product rule', wrong: ['the chain rule', 'the quotient rule', 'the power rule'], why: '(uv)′ = u′v + uv′, integrated and rearranged.' },
          { q: 'For ∫ x·sin x dx, the better choice is…', correct: 'u = x, dv = sin x dx', wrong: ['u = sin x, dv = x dx', 'u = x·sin x, dv = dx', 'no choice works'], why: 'x simplifies to 1 when differentiated; sin x stays easy to integrate.' },
          { q: 'The parts formula is…', correct: '∫ u dv = uv − ∫ v du', wrong: ['∫ u dv = uv + ∫ v du', '∫ u dv = u′v′', '∫ u dv = ∫ u · ∫ dv'], why: 'Note the minus sign.' },
          { q: 'To find A in (3x+1)/((x−2)(x+5)) = A/(x−2) + B/(x+5), the cover-up trick plugs in…', correct: 'x = 2', wrong: ['x = −2', 'x = −5', 'x = 0'], why: 'Hide (x − 2), then use its root x = 2.' },
          { q: 'Each simple piece A/(x − r) integrates to…', correct: 'A·ln|x − r| + C', wrong: ['A/(x − r)² + C', 'A·e^(x−r) + C', 'A·(x − r) + C'], why: 'The derivative of ln|x − r| is 1/(x − r).' },
        ]) },
    ],
  },
  {
    num: 23, slug: 'calc2-applications', title: 'Calculus 2: Area, Volume & Work',
    blurb: 'Slice, approximate, add: pasture strips, feed bins, and pumping a tank dry.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find the area between two curves.</li>
<li>Find a volume by slicing it into disks.</li>
<li>Find the work needed to pump water out of a tank.</li>
</ul>
<h2>Hook</h2>
<p>Three farm questions. How much grass is in the strip between a straight fence and a curving creek? How much feed fits in a bin with curved sides? How much work does the pump do to empty the water tank? None of these shapes is a simple rectangle or box. All three use one recipe.</p>
<h2>Intuition before symbols</h2>
<p>The recipe is <strong>slice, approximate, add</strong>.</p>
<ol>
<li><strong>Slice</strong> the object into thin pieces.</li>
<li><strong>Approximate</strong> one piece with a simple shape you can measure (a thin rectangle, a thin coin, a thin slab of water).</li>
<li><strong>Add</strong> all the pieces with an integral.</li>
</ol>
<p>The only thing that changes from problem to problem is step 2: what one slice looks like.</p>
<h2>Formal ideas</h2>
<p><strong>Area between curves.</strong> A thin vertical strip at position $x$ has height “top curve minus bottom curve” and width $dx$. So</p>
$$A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx$$
<p>The limits $a$ and $b$ are usually where the curves cross.</p>
<p><strong>Volume by disks.</strong> Spin a region around the $x$-axis. Each thin slice becomes a coin (a disk) of radius $R(x)$ and thickness $dx$. A coin’s volume is $\pi R^2 \times$ thickness, so</p>
$$V = \int_a^b \pi\,[R(x)]^2\,dx$$
<p><strong>Work.</strong> Work = force × distance. When pumping water, different layers travel different distances: top water barely moves, bottom water travels the full height. So slice the water into horizontal slabs. Each slab’s force is its weight, and its distance is how far it is lifted. Water weighs about $62.4$ pounds per cubic foot (its <em>weight density</em>, written $\rho g$ or just 62.4 lb/ft³). Work comes out in foot-pounds (ft·lb).</p>
<div class="example"><h3>Worked example 1: area between a fence and a curve</h3>
<p>Find the area between $y = 2x$ and $y = x^2$.</p>
<ol class="steps">
<li>Where do they cross? Set $x^2 = 2x$, so $x(x-2)=0$: $x=0$ and $x=2$.</li>
<li>Which is on top? Test $x=1$: $2x = 2$ and $x^2 = 1$. So $2x$ is the top curve.</li>
<li>Set up: $\int_0^2 (2x - x^2)\,dx$.</li>
<li>Integrate: $\big[x^2 - x^3/3\big]_0^2 = 4 - 8/3 = 4/3$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: volume of a curved feed bin</h3>
<p>Spin the region under $y = \sqrt{2x}$ from $x=0$ to $x=3$ ft around the $x$-axis.</p>
<ol class="steps">
<li>One slice is a coin with radius $R = \sqrt{2x}$.</li>
<li>Its face area is $\pi R^2 = \pi(2x)$. Squaring the square root is what makes this easy.</li>
<li>Add the coins: $V = \int_0^3 2\pi x\,dx = \pi\big[x^2\big]_0^3 = 9\pi \approx 28.3$ ft³.</li>
</ol></div>
<div class="example"><h3>Worked example 3: pumping out the water tank</h3>
<p>An upright cylindrical tank has radius 2 ft and height 5 ft. It is full. How much work does it take to pump all the water over the top rim?</p>
<ol class="steps">
<li>Slice: a horizontal slab at height $y$ (measured up from the bottom), thickness $dy$.</li>
<li>Its volume is $\pi(2)^2\,dy = 4\pi\,dy$ ft³, so its weight is $62.4 \times 4\pi\,dy$ lb.</li>
<li>Distance: this slab must rise from height $y$ to the rim at 5 ft, so it travels $5-y$ feet.</li>
<li>Work for this slab: weight × distance $= 62.4 \cdot 4\pi\,(5-y)\,dy$.</li>
<li>Add the slabs: $W = 62.4\cdot 4\pi\int_0^5 (5-y)\,dy = 62.4 \cdot 4\pi \cdot 12.5 \approx 9800$ ft·lb.</li>
<li>Pattern: for radius $R$ and height $H$, $W = 62.4\,\pi R^2 H^2/2$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Bottom minus top.</em> A negative area is a clue you swapped them. Test one point in between to see which is on top.</li>
<li><em>Forgetting to square the radius</em> (or forgetting $\pi$) in disks. A coin’s face is $\pi R^2$.</li>
<li><em>One distance for the whole tank.</em> Each slab travels its own distance $(H-y)$. That is why we need an integral.</li>
<li><em>Mixed units.</em> Keep feet with pounds; the answer is in ft·lb.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Slice → approximate one slice → add with an integral.</li><li>Area: top − bottom. Volume: $\pi R^2$ per coin.</li><li>Work: each slice’s weight × its own lift distance.</li></ul>
`,
    problems: [
      { id: 'math-u23-area', title: 'Area between curves', kind: 'numeric',
        gen(r) {
          const k = r.pick([1, 2, 3, 4, 6]);
          const A = k ** 3 / 6;
          return {
            prompt: String.raw`Find the area of the region between the line $y = ${k === 1 ? '' : k}x$ and the parabola $y = x^2$. Enter the area (a fraction is fine).`,
            answers: [ans('A', 'A', A, '', { rel: 0.005 })],
            hints: [
              String.raw`Find where they cross: solve $x^2 = ${k === 1 ? '' : k}x$.`,
              String.raw`Test a point between the crossings to see which curve is on top.`,
              String.raw`Integrate (top − bottom) between the crossings.`,
            ],
            solution: String.raw`<ol class="steps"><li>Crossings: $x(x-${k}) = 0$, so $x = 0$ and $x = ${k}$.</li><li>At $x = ${fmt(k / 2)}$, the line gives $${fmt(k * k / 2)}$ and the parabola gives $${fmt(k * k / 4)}$, so the line is on top.</li><li>$A = \int_0^{${k}} (${k === 1 ? '' : k}x - x^2)\,dx = \left[\frac{${k}x^2}{2} - \frac{x^3}{3}\right]_0^{${k}} = ${fmt(k ** 3 / 2)} - ${fmt(k ** 3 / 3)} = ${frac(k ** 3, 6)}$.</li></ol>`,
          };
        } },
      { id: 'math-u23-volume', title: 'Feed bin volume by disks', kind: 'numeric',
        gen(r) {
          const k = r.pick([1, 2, 3, 4]), h = r.pick([2, 3, 4, 5]);
          const V = Math.PI * k * h * h / 2;
          return {
            prompt: String.raw`A feed bin is shaped by spinning the region under $y = \sqrt{${k === 1 ? '' : k}x}$, from $x = 0$ to $x = ${h}$ feet, around the $x$-axis. Find the volume of the bin in cubic feet. Enter the volume as a decimal.`,
            answers: [ans('V', 'V', V, 'ft³', { rel: 0.01 })],
            hints: [
              String.raw`Each slice is a coin with radius $R = \sqrt{${k === 1 ? '' : k}x}$.`,
              String.raw`Coin face area: $\pi R^2 = \pi\cdot ${k === 1 ? '' : k}x$. Squaring removes the root.`,
              String.raw`Integrate $\pi\cdot ${k === 1 ? '' : k}x$ from 0 to ${h}.`,
            ],
            solution: String.raw`<ol class="steps"><li>$R^2 = ${k === 1 ? '' : k}x$.</li><li>$V = \int_0^{${h}} \pi\,${k === 1 ? '' : k}x\,dx = \pi\cdot\frac{${k}x^2}{2}\Big|_0^{${h}} = \frac{${k * h * h}\pi}{2}$.</li><li>$V \approx ${fmt(V)}$ ft³.</li></ol>`,
          };
        } },
      { id: 'math-u23-work', title: 'Work to pump out a tank', kind: 'numeric',
        gen(r) {
          const R = r.pick([1, 2, 3, 4]), H = r.pick([4, 5, 6, 8, 10]);
          const W = 62.4 * Math.PI * R * R * H * H / 2;
          return {
            prompt: String.raw`An upright cylindrical water tank has radius ${qty(R, 'ft')} and height ${qty(H, 'ft')}. It is full of water (weight density 62.4 lb per cubic foot). How much work does it take to pump all the water out over the top rim? Enter the work in foot-pounds.`,
            answers: [ans('W', 'W', W, 'ft·lb', { rel: 0.01 })],
            hints: [
              String.raw`Slice the water into horizontal slabs at height $y$ with thickness $dy$. Each slab weighs $62.4\cdot\pi\cdot ${R * R}\,dy$ lb.`,
              String.raw`A slab at height $y$ must rise $${H} - y$ feet to reach the rim.`,
              String.raw`Integrate weight × distance from $y = 0$ to $y = ${H}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Slab weight: $62.4\pi(${R})^2\,dy = ${fmt(62.4 * R * R)}\pi\,dy$ lb.</li><li>Lift distance: $${H} - y$ ft.</li><li>$W = ${fmt(62.4 * R * R)}\pi\int_0^{${H}} (${H} - y)\,dy = ${fmt(62.4 * R * R)}\pi\cdot ${fmt(H * H / 2)}$.</li><li>$W \approx ${fmt(W)}$ ft·lb.</li></ol>`,
          };
        } },
      { id: 'math-u23-mc', title: 'Concept check: applications', kind: 'mc',
        gen: mcPool([
          { q: 'The area between two curves uses which integrand?', correct: 'top curve minus bottom curve', wrong: ['bottom minus top', 'top times bottom', 'top plus bottom'], why: 'A vertical strip’s height is top − bottom.' },
          { q: 'In the disk method, each slice’s volume is…', correct: 'π·R²·(thickness)', wrong: ['2πR·(thickness)', 'R·(thickness)', 'π·R·(thickness)'], why: 'A coin’s face is a circle of area πR².' },
          { q: 'Why does pumping a tank need an integral instead of one multiplication?', correct: 'each layer of water is lifted a different distance', wrong: ['water weight changes with depth', 'the pump gets tired', 'the tank radius always changes'], why: 'Top layers move a little; bottom layers move the full height.' },
          { q: 'Your area integral came out negative. The most likely cause is…', correct: 'you subtracted top from bottom instead of bottom from top', wrong: ['area can be negative here', 'you used too many rectangles', 'the curves never cross'], why: 'Area between curves should be positive; swap the order.' },
          { q: 'Work done lifting a weight is measured in…', correct: 'foot-pounds (or joules)', wrong: ['pounds per foot', 'cubic feet', 'gallons per minute'], why: 'Work = force × distance.' },
        ]) },
    ],
  },
  {
    num: 24, slug: 'calc2-improper', title: 'Calculus 2: Improper Integrals',
    blurb: 'Can an infinitely long region have a finite area? Limits decide.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Rewrite an integral with an infinite limit as a limit of ordinary integrals.</li>
<li>Decide whether it converges (gives a finite number) or diverges.</li>
<li>Use the p-test for $\int_1^\infty 1/x^p\,dx$ and the exponential decay integral.</li>
</ul>
<h2>Hook</h2>
<p>A leaky tank drains forever, but the leak slows down as the water level drops. Does the total amount drained stay finite? A camera battery’s discharge current fades toward zero but never quite reaches it. How much charge does it deliver in total? Both questions ask for an integral that runs out to infinity.</p>
<h2>Intuition before symbols</h2>
<p>An infinitely long region does not have to have infinite area. It depends on how fast the height shrinks.</p>
<p>Think of $1 + \tfrac12 + \tfrac14 + \tfrac18 + \cdots$. Each piece is half the one before, and the total never passes 2. Heights that shrink fast enough behave like that. Heights that shrink too slowly pile up forever.</p>
<p>We never plug in “infinity” as if it were a number. Instead, we stop at a big number $b$, compute an ordinary integral, and then ask: what happens as $b$ keeps growing?</p>
<h2>Formal ideas</h2>
<p>The symbol $\infty$ means “without bound,” not a number. The notation $\lim_{b\to\infty}$ (“the limit as $b$ goes to infinity”) asks what value an expression settles toward as $b$ grows. An <strong>improper integral</strong> is defined as</p>
$$\int_a^\infty f(x)\,dx = \lim_{b\to\infty}\int_a^b f(x)\,dx$$
<p>If that limit is a finite number, the integral <strong>converges</strong> to that number. If not, it <strong>diverges</strong>.</p>
<p><strong>The p-test.</strong> For a constant $p$:</p>
$$\int_1^\infty \frac{1}{x^p}\,dx = \frac{1}{p-1}\ \text{ if } p > 1, \quad\text{and it diverges if } p \le 1.$$
<p><strong>Exponential decay.</strong> For a decay constant $k>0$: $\int_0^\infty A e^{-kt}\,dt = \dfrac{A}{k}$.</p>
<p>An integral can also be improper when the function blows up inside the interval, like $\int_0^1 \frac{1}{\sqrt{x}}\,dx$. Handle it the same way: stop just short of the trouble and take a limit.</p>
<div class="example"><h3>Worked example 1: a converging tail</h3>
<p>Evaluate $\int_1^\infty \frac{3}{x^2}\,dx$.</p>
<ol class="steps">
<li>Stop at a finite $b$: $\int_1^b 3x^{-2}\,dx = \big[-3/x\big]_1^b = -\tfrac{3}{b} + 3$.</li>
<li>Let $b$ grow. The term $3/b$ shrinks to $0$.</li>
<li>So the integral converges to $3$. An endless region holds only 3 square units of area.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a diverging tail</h3>
<p>Evaluate $\int_1^\infty \frac{1}{x}\,dx$.</p>
<ol class="steps">
<li>$\int_1^b \frac{1}{x}\,dx = \ln b - \ln 1 = \ln b$.</li>
<li>As $b$ grows, $\ln b$ grows forever (slowly, but without bound).</li>
<li>It diverges. Even though $1/x$ heads to zero, it does not get there fast enough. Compare $1/x^2$, which does.</li>
</ol></div>
<div class="example"><h3>Worked example 3: the leaky tank</h3>
<p>Water drains at $r(t) = 6e^{-0.5t}$ gallons per minute. How much drains in total, forever?</p>
<ol class="steps">
<li>Total $= \int_0^\infty 6e^{-0.5t}\,dt = \lim_{b\to\infty}\big[-12e^{-0.5t}\big]_0^b$.</li>
<li>At $t=b$: $-12e^{-0.5b}$ shrinks to $0$. At $t=0$: $-12$.</li>
<li>Total $= 0 - (-12) = 12$ gallons. Shortcut: $A/k = 6/0.5 = 12$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Plugging in ∞ like a number.</em> Write the limit with $b$ first, then reason about what happens as $b$ grows.</li>
<li><em>“The height goes to zero, so the area is finite.”</em> Not always: $1/x$ goes to zero and still diverges.</li>
<li><em>Hidden blow-ups.</em> $\int_{-1}^{1} \frac{1}{x^2}dx$ looks ordinary, but $1/x^2$ explodes at $x=0$. Check the whole interval.</li>
<li><em>p-test backward.</em> Converges only when $p > 1$ (strictly greater).</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Replace ∞ with $b$, integrate, then let $b$ grow.</li><li>$1/x^p$ converges past 1 only for $p>1$.</li><li>$\int_0^\infty Ae^{-kt}dt = A/k$.</li></ul>
`,
    problems: [
      { id: 'math-u24-pinf', title: 'Improper integral: p-test', kind: 'numeric',
        gen(r) {
          const c = r.int(1, 12), p = r.pick([2, 3, 4, 5]);
          const v = c / (p - 1);
          return {
            prompt: String.raw`Evaluate $\int_1^\infty \dfrac{${c}}{x^{${p}}}\,dx$. It converges. Enter its value (a fraction is fine).`,
            answers: [ans('I', 'I', v, '')],
            hints: [
              String.raw`Replace $\infty$ with $b$: integrate $${c}x^{-${p}}$ from 1 to $b$.`,
              String.raw`The antiderivative is $\frac{${c}x^{-${p - 1}}}{-${p - 1}}$. As $b$ grows, the $b$ term shrinks to $0$.`,
              String.raw`Shortcut to check: $\int_1^\infty 1/x^p\,dx = 1/(p-1)$ for $p>1$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\int_1^b ${c}x^{-${p}}dx = \left[-\frac{${c}}{${p - 1}x^{${p - 1}}}\right]_1^b = -\frac{${c}}{${p - 1}b^{${p - 1}}} + \frac{${c}}{${p - 1}}$.</li><li>As $b\to\infty$, the first term goes to $0$.</li><li>Value: $${frac(c, p - 1)}$.</li></ol>`,
          };
        } },
      { id: 'math-u24-exp', title: 'Total drained from a fading leak', kind: 'numeric',
        gen(r) {
          const A = r.int(2, 12), k = r.pick([0.1, 0.2, 0.25, 0.5]);
          return {
            prompt: String.raw`A tank leaks at $r(t) = ${A}e^{${cf(-k, 't')}}$ gallons per minute, where $t$ is in minutes. If it leaks forever, how many gallons leak out in total? Enter the total in gallons.`,
            answers: [ans('V', 'V', A / k, 'gal')],
            hints: [
              String.raw`Total $= \int_0^\infty ${A}e^{${cf(-k, 't')}}\,dt$. Stop at $b$ first.`,
              String.raw`An antiderivative of $e^{${cf(-k, 't')}}$ is $-\frac{1}{${k}}e^{${cf(-k, 't')}}$.`,
              String.raw`As $b$ grows, $e^{-${k}b}$ shrinks to $0$. Only the $t=0$ end survives.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\int_0^b ${A}e^{${cf(-k, 't')}}dt = \left[-\frac{${A}}{${k}}e^{${cf(-k, 't')}}\right]_0^b = -${fmt(A / k)}e^{-${k}b} + ${fmt(A / k)}$.</li><li>As $b\to\infty$: total $= ${fmt(A / k)}$ gallons.</li><li>Shortcut: $A/k = ${A}/${k} = ${fmt(A / k)}$.</li></ol>`,
          };
        } },
      { id: 'math-u24-mc', title: 'Concept check: convergence', kind: 'mc',
        gen: mcPool([
          { q: 'The integral from 1 to ∞ of 1/x dx…', correct: 'diverges', wrong: ['converges to 1', 'converges to 0', 'converges to e'], why: 'Its antiderivative ln b grows without bound.' },
          { q: 'The integral from 1 to ∞ of 1/x² dx…', correct: 'converges to 1', wrong: ['diverges', 'converges to 2', 'converges to 0'], why: 'p = 2 > 1, so the value is 1/(p − 1) = 1.' },
          { q: 'To evaluate an integral with upper limit ∞, you first…', correct: 'replace ∞ with b and take the limit as b grows', wrong: ['plug ∞ into the antiderivative', 'set the answer to ∞', 'drop the upper limit'], why: '∞ is not a number; use a limit.' },
          { q: 'f(x) shrinks toward 0 as x grows. Its integral to ∞…', correct: 'may converge or diverge; it depends on how fast f shrinks', wrong: ['always converges', 'always diverges', 'always equals 0'], why: '1/x² converges but 1/x diverges.' },
          { q: 'The integral from −1 to 1 of 1/x² dx is improper because…', correct: '1/x² blows up at x = 0, inside the interval', wrong: ['the limits are negative', 'the interval is too short', 'it is not improper'], why: 'Check for blow-ups inside the interval, not just infinite limits.' },
        ]) },
    ],
  },
  {
    num: 25, slug: 'calc2-series', title: 'Calculus 2: Sequences, Series & Taylor Polynomials',
    blurb: 'Infinite sums that settle down, and polynomials that imitate e^x and sin x.',
    level: 'calc2',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell a sequence (a list) from a series (a running sum).</li>
<li>Sum a geometric series and know when it converges.</li>
<li>Build a Taylor polynomial and use it to approximate a function value.</li>
</ul>
<h2>Hook</h2>
<p>How does a calculator find $e^{0.5}$ or $\sin(0.3)$? It can only add and multiply. So it uses a polynomial that imitates the function. Physics does the same thing: the pendulum rule $\sin\theta \approx \theta$ for small swings is the first term of a Taylor polynomial. Even a video encoder uses series ideas to compress a picture into a few big terms plus small corrections.</p>
<h2>Intuition before symbols</h2>
<p>A <strong>sequence</strong> is a list: 8, 4, 2, 1, … A <strong>series</strong> adds the list as you go: 8, then 12, then 14, then 15, … If those running totals settle down to one number, the series <strong>converges</strong>. Here they creep toward 16 and never pass it.</p>
<p>A <strong>Taylor polynomial</strong> is a copycat. Near one point, it matches the function’s value. Then it matches the slope. Then the bend. Each extra term matches one more derivative, so the copy hugs the real curve over a wider stretch.</p>
<h2>Formal ideas</h2>
<p><strong>Sequence and series.</strong> A sequence is $a_0, a_1, a_2, \ldots$. The $N$th <em>partial sum</em> is $S_N = \sum_{n=0}^{N} a_n$. The series $\sum_{n=0}^{\infty} a_n$ converges to $S$ if $S_N$ settles toward $S$ as $N$ grows.</p>
<p><strong>Geometric series.</strong> Each term is the previous one times a fixed ratio $r$. With first term $a$:</p>
$$\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}\quad\text{when } |r| < 1$$
<p>Why: call the sum $S$. Then $rS$ is the same list shifted by one term. Subtract: $S - rS = a$, so $S = a/(1-r)$. If $|r| \ge 1$, the terms don’t shrink, and the series diverges.</p>
<p><strong>Divergence test.</strong> If the terms do not head to $0$, the series diverges. Warning: terms heading to $0$ is <em>not enough</em> to converge. The harmonic series $1 + \frac12 + \frac13 + \cdots$ diverges.</p>
<p><strong>Factorial.</strong> $k!$ (“k factorial”) means $1\cdot 2\cdots k$. By definition $0! = 1$. So $3! = 6$ and $4! = 24$.</p>
<p><strong>Taylor polynomial</strong> of degree $n$ centered at $c$. Here $f^{(k)}$ means the $k$th derivative of $f$:</p>
$$P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(c)}{k!}(x-c)^k$$
<p>Centered at $c=0$ it is called a <em>Maclaurin</em> polynomial. Every derivative of $e^x$ is $e^x$, which equals 1 at $x=0$, so</p>
$$e^x \approx 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots + \frac{x^n}{n!}$$
<div class="example"><h3>Worked example 1: a geometric series</h3>
<p>Sum $8 + 4 + 2 + 1 + \cdots$.</p>
<ol class="steps">
<li>First term $a = 8$. Each term is half the last, so $r = 1/2$.</li>
<li>$|r| < 1$, so it converges.</li>
<li>$S = 8/(1 - 1/2) = 16$. That matches the running totals creeping toward 16.</li>
</ol></div>
<div class="example"><h3>Worked example 2: approximating e^0.5</h3>
<p>Use $P_3$ for $e^x$ at $x = 0.5$.</p>
<ol class="steps">
<li>Terms: $1$, then $0.5$, then $0.5^2/2 = 0.125$, then $0.5^3/6 \approx 0.020833$.</li>
<li>Add them: $P_3(0.5) \approx 1.645833$.</li>
<li>The true value is $e^{0.5} \approx 1.648721$. Off by less than 0.003 with just four terms.</li>
<li>Why so good: the next term, $0.5^4/24 \approx 0.0026$, is tiny. Small $x$ makes high powers shrink fast.</li>
</ol></div>
<div class="example"><h3>Worked example 3: a coefficient by substitution</h3>
<p>What is the coefficient of $x^3$ in the Maclaurin series of $e^{2x}$?</p>
<ol class="steps">
<li>Don’t take derivatives. Replace $x$ with $2x$ in the $e^x$ series.</li>
<li>The $x^3$ term becomes $\frac{(2x)^3}{3!} = \frac{8x^3}{6}$.</li>
<li>Coefficient: $8/6 = 4/3$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Using $a/(1-r)$ when $|r| \ge 1$.</em> That series diverges; the formula gives nonsense.</li>
<li><em>Forgetting the factorial.</em> The $x^3$ term is $x^3/3!$, not $x^3/3$.</li>
<li><em>Wrong first term.</em> $a$ is the first term you actually add, not the ratio.</li>
<li><em>“Terms go to 0, so it converges.”</em> The harmonic series is the counterexample.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Series = running sum of a sequence.</li><li>Geometric: $a/(1-r)$ only when $|r|<1$.</li><li>Taylor polynomials match derivatives at a point; more terms, better copy.</li></ul>
`,
    problems: [
      { id: 'math-u25-geo', title: 'Sum a geometric series', kind: 'numeric',
        gen(r) {
          const [rn, rd] = r.pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [1, 5]]);
          const a = rd * r.int(1, 6) * (rd === 2 ? 2 : 1);
          const rr = rn / rd;
          const t2 = a * rr, t3 = a * rr * rr;
          const S = a / (1 - rr);
          return {
            prompt: String.raw`Find the sum of the infinite geometric series ${fmt(a)} + ${fmt(t2)} + ${fmt(t3)} + … where each term is ${rn}/${rd} of the one before. Enter the sum.`,
            answers: [ans('S', 'S', S, '')],
            hints: [
              String.raw`First term $a = ${fmt(a)}$ and ratio $r = ${rn}/${rd}$.`,
              String.raw`Check that $|r| < 1$, so the series converges.`,
              String.raw`Use $S = a/(1-r)$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$a = ${fmt(a)}$, $r = ${rn}/${rd}$.</li><li>$1 - r = ${frac(rd - rn, rd)}$.</li><li>$S = ${fmt(a)} \div ${frac(rd - rn, rd)} = ${fmt(S)}$.</li></ol>`,
          };
        } },
      { id: 'math-u25-taylor', title: 'Taylor polynomial for e^x', kind: 'numeric',
        gen(r) {
          const x = r.pick([0.2, 0.5, 1, 0.3]), n = r.pick([2, 3, 4]);
          let P = 0, fact = 1;
          const terms = [];
          for (let k = 0; k <= n; k++) { if (k) fact *= k; const t = x ** k / fact; terms.push(t); P += t; }
          return {
            prompt: String.raw`Use the degree-${n} Maclaurin polynomial for $e^x$ to approximate $e^{${x}}$. Enter $P_{${n}}(${x})$ rounded to four decimal places.`,
            answers: [ans('P', 'P_' + n, P, '', { rel: 0.0004 })],
            hints: [
              String.raw`$P_${n}(x) = ${Array.from({ length: n + 1 }, (_, k) => (k === 0 ? '1' : k === 1 ? 'x' : String.raw`\frac{x^{${k}}}{${k}!}`)).join(' + ')}$.`,
              String.raw`Remember $k!$: $2! = 2$, $3! = 6$, $4! = 24$.`,
              String.raw`Compute each term at $x = ${x}$ separately, then add.`,
            ],
            solution: String.raw`<ol class="steps"><li>Terms at $x=${x}$: $${terms.map((t) => fmt(t, 6)).join(',\ ')}$.</li><li>Sum: $P_${n}(${x}) \approx ${P.toFixed(4)}$.</li><li>True $e^{${x}} \approx ${Math.exp(x).toFixed(4)}$, so the copy is close.</li></ol>`,
          };
        } },
      { id: 'math-u25-coef', title: 'Maclaurin coefficient', kind: 'numeric',
        gen(r) {
          const a = r.pick([2, 3, -1, -2]), k = r.pick([2, 3, 4]);
          const fk = [1, 1, 2, 6, 24][k];
          const v = a ** k / fk;
          return {
            prompt: String.raw`In the Maclaurin series of $e^{${cf(a, 'x')}}$, what is the coefficient of $x^{${k}}$? Enter it (a fraction is fine).`,
            answers: [ans('c', 'c', v, '')],
            hints: [
              String.raw`Start from $e^u = 1 + u + \frac{u^2}{2!} + \frac{u^3}{3!} + \cdots$.`,
              String.raw`Replace $u$ with $${cf(a, 'x')}$. The $x^{${k}}$ term is $\frac{(${cf(a, 'x')})^{${k}}}{${k}!}$.`,
              String.raw`Raise ${par(a)} to the power ${k} (watch the sign), then divide by ${k}! $= ${fk}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Term: $\frac{(${cf(a, 'x')})^{${k}}}{${k}!} = \frac{${a ** k}}{${fk}}x^{${k}}$.</li><li>Coefficient: $${frac(a ** k, fk)}$.</li></ol>`,
          };
        } },
      { id: 'math-u25-mc', title: 'Concept check: series', kind: 'mc',
        gen: mcPool([
          { q: 'The harmonic series 1 + 1/2 + 1/3 + 1/4 + …', correct: 'diverges', wrong: ['converges to 2', 'converges to 1', 'converges to e'], why: 'Its terms go to 0, but too slowly; the running totals grow forever.' },
          { q: 'A geometric series with ratio r converges when…', correct: '|r| < 1', wrong: ['r > 1', 'r = 1', 'any r'], why: 'Only then do the terms shrink fast enough.' },
          { q: 'A series’ terms do NOT head to 0. Then the series…', correct: 'diverges', wrong: ['converges', 'might converge', 'equals 0'], why: 'Divergence test: you keep adding chunks that don’t shrink.' },
          { q: '4! equals…', correct: '24', wrong: ['16', '10', '4'], why: '1·2·3·4 = 24.' },
          { q: 'A higher-degree Taylor polynomial generally…', correct: 'matches the function well over a wider range near the center', wrong: ['is exact everywhere', 'gets worse near the center', 'ignores derivatives'], why: 'Each extra term matches one more derivative at the center.' },
          { q: 'For small angles, sin θ ≈ θ comes from…', correct: 'the first term of the Taylor series of sin', wrong: ['the geometric series', 'the harmonic series', 'integration by parts'], why: 'sin θ = θ − θ³/3! + …; for small θ the first term dominates.' },
        ]) },
    ],
  },
  // ======================= CALCULUS 3 =======================
  {
    num: 26, slug: 'calc3-vectors', title: 'Calculus 3: Vectors, Dot & Cross Products',
    blurb: 'Arrows in 3D: how much two directions agree (dot) and the twist they make (cross).',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Write a 3D vector in components and find its length.</li>
<li>Compute a dot product and use it for work and angles.</li>
<li>Compute a cross product and explain what its direction and length mean.</li>
</ul>
<h2>Hook</h2>
<p>The tractor drags a log with a chain that angles upward. Only part of the pull drags the log forward; the rest just lifts. The <strong>dot product</strong> measures the useful part. When you tighten a lug nut on the trailer, the twist depends on how hard and how far out you push, and at what angle. The <strong>cross product</strong> measures that twist.</p>
<h2>Intuition before symbols</h2>
<p>A vector is an arrow: it has a length and a direction. Its components say how far it goes along $x$ (east), $y$ (north), and $z$ (up).</p>
<p>The <strong>dot product</strong> of two arrows answers: <em>how much do they point the same way?</em> Same direction gives a big positive number. Perpendicular gives zero. Opposite gives negative.</p>
<p>The <strong>cross product</strong> builds a <em>new arrow</em> that sticks straight out, perpendicular to both. Its length is the area of the parallelogram the two arrows span, so it is biggest when they are perpendicular and zero when they are parallel.</p>
<h2>Formal ideas</h2>
<p>A vector $\mathbf{v} = \langle v_1, v_2, v_3\rangle$ lists its $x$, $y$, $z$ components. (Bold letters mean vectors. The angle brackets hold the components.)</p>
<p><strong>Length (magnitude):</strong> $|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}$. This is the Pythagorean theorem used twice.</p>
<p><strong>Dot product</strong> (the result is a number, also called a scalar):</p>
$$\mathbf{u}\cdot\mathbf{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\mathbf{u}|\,|\mathbf{v}|\cos\theta$$
<p>where $\theta$ (theta) is the angle between the arrows. The work a constant force $\mathbf{F}$ does over a displacement $\mathbf{d}$ is $W = \mathbf{F}\cdot\mathbf{d}$.</p>
<p><strong>Cross product</strong> (the result is a vector):</p>
$$\mathbf{u}\times\mathbf{v} = \langle u_2v_3 - u_3v_2,\ \ u_3v_1 - u_1v_3,\ \ u_1v_2 - u_2v_1\rangle$$
<p>Memory aid: for the $x$ slot, cover the $x$ components and cross-multiply the $y$ and $z$ ones. The pattern cycles $x \to y \to z \to x$. Its length is $|\mathbf{u}||\mathbf{v}|\sin\theta$. Its direction follows the right-hand rule: curl your fingers from $\mathbf{u}$ to $\mathbf{v}$, and your thumb points along $\mathbf{u}\times\mathbf{v}$.</p>
<div class="example"><h3>Worked example 1: the tractor’s useful work</h3>
<p>The chain pulls with $\mathbf{F} = \langle 400, 0, 300\rangle$ lb. The log slides $\mathbf{d} = \langle 20, 0, 0\rangle$ ft.</p>
<ol class="steps">
<li>Dot product: $400\cdot 20 + 0\cdot 0 + 300\cdot 0 = 8000$ ft·lb of work.</li>
<li>Pull strength: $|\mathbf{F}| = \sqrt{400^2 + 300^2} = 500$ lb.</li>
<li>Meaning: $\cos\theta = 8000/(500\cdot 20) = 0.8$. Only 80% of the pull drags the log forward. The upward 300 lb does no work along the ground.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a cross product</h3>
<p>Find $\langle 1, 2, 0\rangle \times \langle 3, 1, 0\rangle$.</p>
<ol class="steps">
<li>$x$ slot: $2\cdot 0 - 0\cdot 1 = 0$.</li>
<li>$y$ slot: $0\cdot 3 - 1\cdot 0 = 0$.</li>
<li>$z$ slot: $1\cdot 1 - 2\cdot 3 = -5$.</li>
<li>Result $\langle 0, 0, -5\rangle$. Both inputs lie flat in the $xy$-plane, so the answer points straight down the $z$-axis, as expected.</li>
<li>Check: dot it with each input. Both give $0$, so it really is perpendicular to both. The parallelogram’s area is $5$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Mixing up results.</em> A dot product is a number. A cross product is a vector.</li>
<li><em>Order in the cross product.</em> $\mathbf{u}\times\mathbf{v} = -(\mathbf{v}\times\mathbf{u})$. Swapping flips the arrow.</li>
<li><em>Middle-slot sign.</em> The $y$ slot is $u_3v_1 - u_1v_3$. Follow the cycle, don’t guess.</li>
<li><em>Negative components in the length.</em> Square them: $(-3)^2 = 9$, not $-9$.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Dot: how much two arrows agree; zero means perpendicular.</li><li>Cross: a perpendicular arrow whose length is the parallelogram area.</li><li>Work $= \mathbf{F}\cdot\mathbf{d}$.</li></ul>
`,
    problems: [
      { id: 'math-u9-dot', title: 'Dot product', kind: 'numeric',
        gen(r) {
          const u = [r.int(-5, 6), r.int(-5, 6), r.int(-4, 5)], v = [r.int(-4, 6), r.int(-5, 5), r.int(-4, 6)];
          const d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
          return {
            prompt: String.raw`Find the dot product of $\mathbf{u} = \langle ${u.join(', ')}\rangle$ and $\mathbf{v} = \langle ${v.join(', ')}\rangle$. Enter $\mathbf{u}\cdot\mathbf{v}$.`,
            answers: [ans('d', 'u\\cdot v', d, '')],
            hints: ['Multiply matching components: x with x, y with y, z with z.', 'Add the three products. Watch the signs of negative numbers.'],
            solution: String.raw`<ol class="steps"><li>$${par(u[0])}\cdot ${par(v[0])} + ${par(u[1])}\cdot ${par(v[1])} + ${par(u[2])}\cdot ${par(v[2])}$.</li><li>$= ${u[0] * v[0]} ${sg(u[1] * v[1])} ${sg(u[2] * v[2])} = ${d}$.</li><li>${d === 0 ? 'Zero means the vectors are perpendicular.' : d > 0 ? 'Positive: they point roughly the same way.' : 'Negative: they point roughly opposite ways.'}</li></ol>`,
          };
        } },
      { id: 'math-u9-mag', title: 'Vector magnitude', kind: 'numeric',
        gen(r) {
          const base = r.pick([[1, 2, 2], [2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7], [2, 10, 11]]);
          const s = r.int(1, 3);
          const v = r.shuffle(base).map((c) => c * s * r.sign());
          const m = Math.sqrt(v[0] ** 2 + v[1] ** 2 + v[2] ** 2);
          return {
            prompt: String.raw`Find the length (magnitude) of $\mathbf{v} = \langle ${v.join(', ')}\rangle$. Enter $|\mathbf{v}|$.`,
            answers: [ans('m', '|v|', m, '')],
            hints: ['Square each component (squares are never negative).', 'Add the squares, then take the square root.'],
            solution: String.raw`<ol class="steps"><li>$${v.map((c) => par(c) + '^2').join(' + ')} = ${v.map((c) => c * c).join(' + ')} = ${fmt(m * m)}$.</li><li>$|\mathbf{v}| = \sqrt{${fmt(m * m)}} = ${fmt(m)}$.</li></ol>`,
          };
        } },
      { id: 'math-u26-cross', title: 'Cross product components', kind: 'numeric',
        gen(r) {
          const u = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)], v = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)];
          const c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
          return {
            prompt: String.raw`Find $\mathbf{u}\times\mathbf{v}$ for $\mathbf{u} = \langle ${u.join(', ')}\rangle$ and $\mathbf{v} = \langle ${v.join(', ')}\rangle$. Enter the $x$, $y$, and $z$ components of the result.`,
            answers: [ans('x', 'x', c[0], ''), ans('y', 'y', c[1], ''), ans('z', 'z', c[2], '')],
            hints: [
              String.raw`$x$ slot: $u_2v_3 - u_3v_2$ (cover the $x$ components).`,
              String.raw`$y$ slot: $u_3v_1 - u_1v_3$. $z$ slot: $u_1v_2 - u_2v_1$.`,
              'Check your answer: its dot product with u and with v should both be 0.',
            ],
            solution: String.raw`<ol class="steps"><li>$x$: $${par(u[1])}\cdot ${par(v[2])} - ${par(u[2])}\cdot ${par(v[1])} = ${c[0]}$.</li><li>$y$: $${par(u[2])}\cdot ${par(v[0])} - ${par(u[0])}\cdot ${par(v[2])} = ${c[1]}$.</li><li>$z$: $${par(u[0])}\cdot ${par(v[1])} - ${par(u[1])}\cdot ${par(v[0])} = ${c[2]}$.</li><li>Check: $\langle ${c.join(', ')}\rangle\cdot\mathbf{u} = ${c[0] * u[0] + c[1] * u[1] + c[2] * u[2]}$. ✓</li></ol>`,
          };
        } },
      { id: 'math-u9-mc', title: 'Concept check: vectors', kind: 'mc',
        gen: mcPool([
          { q: 'The dot product of two perpendicular vectors is…', correct: '0', wrong: ['1', 'the product of their lengths', 'a vector'], why: 'cos 90° = 0.' },
          { q: 'The cross product u × v is…', correct: 'a vector perpendicular to both u and v', wrong: ['a number', 'parallel to u', 'always zero'], why: 'It sticks straight out of the plane of u and v.' },
          { q: 'Swapping the order, v × u equals…', correct: '−(u × v)', wrong: ['u × v', '0', 'u · v'], why: 'Order matters; swapping flips the direction.' },
          { q: 'A force does no work when it is…', correct: 'perpendicular to the motion', wrong: ['parallel to the motion', 'very large', 'pointing forward'], why: 'W = F · d = |F||d|cos 90° = 0.' },
          { q: 'The length of u × v equals…', correct: 'the area of the parallelogram formed by u and v', wrong: ['the sum of their lengths', 'their dot product', 'the angle between them'], why: '|u × v| = |u||v| sin θ, the parallelogram area.' },
        ]) },
    ],
  },
  {
    num: 27, slug: 'calc3-lines-curves', title: 'Calculus 3: Lines, Planes & Vector Functions',
    blurb: 'Describe flat surfaces, straight paths, and a drone’s curved flight in 3D.',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Write a line in 3D from a point and a direction.</li>
<li>Write a plane from a point and a normal vector, and find where a line hits it.</li>
<li>Find velocity and speed for a vector function $\mathbf{r}(t)$.</li>
</ul>
<h2>Hook</h2>
<p>On a video shoot, a drone flies a smooth path while filming. Its position at time $t$ is a vector function $\mathbf{r}(t)$. Where is it after 3 seconds? How fast is it moving? Where does a straight laser line from the camera hit a flat wall? This unit answers those questions.</p>
<h2>Intuition before symbols</h2>
<p><strong>A line</strong> is “start here, then walk in one fixed direction.” Walk $t$ steps and you are at a new point. Every value of $t$ gives one point on the line.</p>
<p><strong>A plane</strong> is a flat sheet. Stand a pencil straight up on a tabletop. The pencil is the plane’s <em>normal</em> direction. Any arrow lying in the table is perpendicular to the pencil. That perpendicular test is the whole equation of a plane.</p>
<p><strong>A vector function</strong> is a moving point. Its derivative is the velocity arrow, which points the way the object is heading. The length of that arrow is the speed.</p>
<h2>Formal ideas</h2>
<p><strong>Line</strong> through point $P_0 = (x_0, y_0, z_0)$ with direction $\mathbf{v} = \langle a, b, c\rangle$. The parameter $t$ is any real number:</p>
$$\mathbf{r}(t) = \langle x_0 + at,\ y_0 + bt,\ z_0 + ct\rangle$$
<p><strong>Plane</strong> through $P_0$ with normal vector $\mathbf{n} = \langle A, B, C\rangle$. A point $(x,y,z)$ is on the plane when the arrow from $P_0$ to it is perpendicular to $\mathbf{n}$, which works out to</p>
$$Ax + By + Cz = D, \qquad D = Ax_0 + By_0 + Cz_0$$
<p><strong>Line meets plane:</strong> plug the line’s $x(t)$, $y(t)$, $z(t)$ into the plane equation and solve for $t$. Then plug that $t$ back into the line.</p>
<p><strong>Vector function</strong> $\mathbf{r}(t) = \langle x(t), y(t), z(t)\rangle$. Velocity is $\mathbf{r}'(t) = \langle x'(t), y'(t), z'(t)\rangle$ (differentiate each component). Speed is its length, $|\mathbf{r}'(t)|$.</p>
<div class="example"><h3>Worked example 1: a plane</h3>
<p>Find the plane through $(1, 2, 3)$ with normal $\langle 2, -1, 4\rangle$.</p>
<ol class="steps">
<li>The left side uses the normal’s components: $2x - y + 4z$.</li>
<li>The right side is the same expression at the known point: $D = 2(1) - 2 + 4(3) = 12$.</li>
<li>Plane: $2x - y + 4z = 12$. Check: $(1,2,3)$ gives $2 - 2 + 12 = 12$. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: where a line hits a plane</h3>
<p>Line $\langle 1+2t,\ t,\ 3-t\rangle$; plane $x + y + z = 10$.</p>
<ol class="steps">
<li>Substitute the line into the plane: $(1+2t) + t + (3-t) = 10$.</li>
<li>Simplify: $4 + 2t = 10$, so $t = 3$.</li>
<li>Plug $t=3$ into the line: the point is $(7, 3, 0)$. Check: $7+3+0 = 10$. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 3: drone speed</h3>
<p>A drone’s position (in meters, $t$ in seconds) is $\mathbf{r}(t) = \langle 3t,\ 4t,\ t^2\rangle$. Find its speed at $t = 2$.</p>
<ol class="steps">
<li>Velocity: differentiate each piece: $\mathbf{r}'(t) = \langle 3, 4, 2t\rangle$.</li>
<li>At $t=2$: $\langle 3, 4, 4\rangle$. It is moving horizontally and climbing.</li>
<li>Speed: $\sqrt{9 + 16 + 16} = \sqrt{41} \approx 6.40$ m/s.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Normal vs. direction.</em> A plane’s normal is perpendicular to the plane. A line’s direction runs along the line. They play different roles.</li>
<li><em>Forgetting $D$.</em> The right side of the plane equation comes from plugging in the known point.</li>
<li><em>Speed as a sum.</em> Speed is the <em>length</em> of the velocity vector, not $x' + y' + z'$.</li>
<li><em>Stopping at $t$.</em> If the question asks for the point, plug $t$ back into the line.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Line = point + $t$ × direction.</li><li>Plane: $\mathbf{n}\cdot\langle x,y,z\rangle = \mathbf{n}\cdot P_0$.</li><li>Velocity = derivative of position; speed = its length.</li></ul>
`,
    problems: [
      { id: 'math-u27-plane', title: 'Plane from point and normal', kind: 'numeric',
        gen(r) {
          const n = [r.int(-4, 5), r.int(-4, 5), r.int(1, 5)], P = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)];
          const D = n[0] * P[0] + n[1] * P[1] + n[2] * P[2];
          const lhs = poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']]);
          return {
            prompt: String.raw`A plane passes through the point $(${P.join(', ')})$ and has normal vector $\langle ${n.join(', ')}\rangle$. Its equation can be written $${lhs} = D$. Enter $D$.`,
            answers: [ans('D', 'D', D, '')],
            hints: ['The left side already uses the normal’s components.', 'D is the left side evaluated at the known point.'],
            solution: String.raw`<ol class="steps"><li>$D = ${par(n[0])}\cdot ${par(P[0])} + ${par(n[1])}\cdot ${par(P[1])} + ${par(n[2])}\cdot ${par(P[2])}$.</li><li>$D = ${D}$, so the plane is $${lhs} = ${D}$.</li></ol>`,
          };
        } },
      { id: 'math-u27-hit', title: 'Where a line hits a plane', kind: 'numeric',
        gen(r) {
          const P = [r.int(-3, 3), r.int(-3, 3), r.int(-3, 3)];
          let v = [r.int(-2, 3), r.int(-2, 3), r.int(-2, 3)];
          const n = [r.int(1, 3), r.int(-2, 2), r.int(1, 3)];
          let nv = n[0] * v[0] + n[1] * v[1] + n[2] * v[2];
          if (nv === 0) { v = [v[0] + 1, v[1], v[2] + 1]; nv = n[0] * v[0] + n[1] * v[1] + n[2] * v[2]; }
          if (nv === 0) { v = [2, 1, 1]; nv = 2 * n[0] + n[1] + n[2]; }
          const t = r.int(-3, 4);
          const X = P.map((p, i) => p + t * v[i]);
          const D = n[0] * X[0] + n[1] * X[1] + n[2] * X[2];
          const comp = (p, a) => poly([[p, ''], [a, 't']]);
          const nP = n[0] * P[0] + n[1] * P[1] + n[2] * P[2];
          return {
            prompt: String.raw`The line $\mathbf{r}(t) = \langle ${comp(P[0], v[0])},\ ${comp(P[1], v[1])},\ ${comp(P[2], v[2])}\rangle$ crosses the plane $${poly([[n[0], 'x'], [n[1], 'y'], [n[2], 'z']])} = ${D}$. Find the value of $t$ where it crosses, and the point’s $x$-coordinate. Enter $t$ and $x$.`,
            answers: [ans('t', 't', t, ''), ans('x', 'x', X[0], '')],
            hints: [
              'Substitute the line’s x(t), y(t), z(t) into the plane equation.',
              'Collect the t terms and the constant terms, then solve for t.',
              'Plug t back into the line’s x-component.',
            ],
            solution: String.raw`<ol class="steps"><li>Substitute: the constants give $${nP}$ and the $t$ terms give $${cf(nv, 't')}$, so $${poly([[nP, ''], [nv, 't']])} = ${D}$.</li><li>$t = (${D} - ${par(nP)})/${par(nv)} = ${t}$.</li><li>Point: $(${X.join(', ')})$, so $x = ${X[0]}$.</li></ol>`,
          };
        } },
      { id: 'math-u27-speed', title: 'Drone speed from r(t)', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 5), b = r.pick([0.5, 1, 1.5, 2]), c = r.int(0, 4), t = r.int(1, 4);
          const vx = a, vy = 2 * b * t, vz = c;
          const s = Math.sqrt(vx * vx + vy * vy + vz * vz);
          return {
            prompt: String.raw`A camera drone’s position in meters is $\mathbf{r}(t) = \langle ${cf(a, 't')},\ ${cf(b, 't^2')},\ ${cf(c, 't')}\rangle$, with $t$ in seconds. Find its speed at $t = ${t}$ seconds. Enter the speed in meters per second.`,
            answers: [ans('v', 'v', s, 'm/s', { rel: 0.005 })],
            hints: ['Differentiate each component to get the velocity vector.', `Plug in t = ${t}.`, 'Speed is the length of the velocity vector: square, add, square root.'],
            solution: String.raw`<ol class="steps"><li>$\mathbf{r}'(t) = \langle ${a},\ ${cf(2 * b, 't')},\ ${c}\rangle$.</li><li>At $t=${t}$: $\langle ${vx}, ${fmt(vy)}, ${vz}\rangle$.</li><li>Speed $= \sqrt{${vx * vx} + ${fmt(vy * vy)} + ${vz * vz}} \approx ${fmt(s)}$ m/s.</li></ol>`,
          };
        } },
      { id: 'math-u27-mc', title: 'Concept check: lines & planes', kind: 'mc',
        gen: mcPool([
          { q: 'In the plane 3x − y + 2z = 7, the vector ⟨3, −1, 2⟩ is…', correct: 'normal (perpendicular) to the plane', wrong: ['a direction lying in the plane', 'a point on the plane', 'the plane’s speed'], why: 'The coefficients of x, y, z form the normal.' },
          { q: 'The line ⟨1 + 2t, 4 − t, 3t⟩ points in the direction…', correct: '⟨2, −1, 3⟩', wrong: ['⟨1, 4, 0⟩', '⟨3, 3, 3⟩', '⟨1, −1, 1⟩'], why: 'The direction is the coefficients of t.' },
          { q: 'Speed for a vector function r(t) is…', correct: 'the length of r′(t)', wrong: ['the sum of the components of r′(t)', 'the length of r(t)', 'r″(t)'], why: 'Speed = |velocity|.' },
          { q: 'To find where a line meets a plane, you…', correct: 'substitute the line’s coordinates into the plane equation and solve for t', wrong: ['set t = 0', 'take the cross product of the normals', 'differentiate the plane'], why: 'Then plug t back in to get the point.' },
          { q: 'Two planes are parallel when…', correct: 'their normal vectors are parallel', wrong: ['their D values match', 'their normals are perpendicular', 'they share a point'], why: 'Same tilt means same normal direction.' },
        ]) },
    ],
  },
  {
    num: 28, slug: 'calc3-partial', title: 'Calculus 3: Partial Derivatives & the Gradient',
    blurb: 'Slopes in one direction at a time, and the arrow (∇) that points uphill.',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Take a partial derivative by holding the other variables fixed.</li>
<li>Build the gradient $\nabla f$ and say what it points toward.</li>
<li>Find the slope in any direction with a directional derivative.</li>
</ul>
<h2>Hook</h2>
<p>Picture the back pasture as a hilly surface. The height depends on two numbers: how far east ($x$) and how far north ($y$) you stand. Which way should water drain? Which way is steepest uphill? How steep is the walk if you head northeast? One function of two variables, three questions, all answered here.</p>
<h2>Intuition before symbols</h2>
<p>On a hill, “the slope” depends on which way you face. So we measure one direction at a time.</p>
<p>A <strong>partial derivative</strong> with respect to $x$ is the slope if you walk straight east and don’t move north or south at all. Since $y$ isn’t changing, you treat it like a fixed number.</p>
<p>The <strong>gradient</strong> packs the east slope and the north slope into one arrow. That arrow points in the steepest uphill direction. Water drains the opposite way.</p>
<p>For any other heading, the slope is how much your heading agrees with the gradient: a dot product.</p>
<h2>Formal ideas</h2>
<p>For a function $f(x,y)$:</p>
<ul>
<li>$\dfrac{\partial f}{\partial x}$, also written $f_x$, is the derivative in $x$ with $y$ held constant. The curly $\partial$ (“partial”) is a reminder that other variables are frozen.</li>
<li>$\dfrac{\partial f}{\partial y}$, or $f_y$, is the derivative in $y$ with $x$ held constant.</li>
</ul>
<p><strong>Gradient.</strong> The symbol $\nabla$ is read “del” or “grad”:</p>
$$\nabla f = \langle f_x,\ f_y\rangle$$
<p>It points in the direction of fastest increase. Its length $|\nabla f|$ is that fastest rate.</p>
<p><strong>Directional derivative</strong> in the direction of a <em>unit</em> vector $\mathbf{u}$ (length 1):</p>
$$D_{\mathbf{u}} f = \nabla f\cdot\mathbf{u}$$
<p>If your direction isn’t length 1, divide it by its length first.</p>
<div class="example"><h3>Worked example: slopes on a hill</h3>
<p>Let $f(x,y) = x^2y + 3y^2$. Work at the point $(2, 1)$.</p>
<ol class="steps">
<li>$f_x$: freeze $y$. In $x^2y$, $y$ is just a constant multiplier, so the derivative is $2xy$. The term $3y^2$ has no $x$ at all, so it is a constant and its derivative is $0$. So $f_x = 2xy$.</li>
<li>$f_y$: freeze $x$. In $x^2y$, $x^2$ is a constant multiplier, so you get $x^2$. The term $3y^2$ gives $6y$. So $f_y = x^2 + 6y$.</li>
<li>Plug in $(2,1)$ <em>after</em> differentiating: $f_x = 4$ and $f_y = 4 + 6 = 10$.</li>
<li>Gradient: $\nabla f = \langle 4, 10\rangle$. Steepest uphill is mostly north.</li>
<li>Slope heading toward $\langle 3, 4\rangle$: its length is 5, so the unit vector is $\langle 0.6, 0.8\rangle$. Then $D_{\mathbf{u}}f = 4(0.6) + 10(0.8) = 10.4$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Differentiating the frozen variable.</em> In $f_x$, a term like $5y^3$ is a constant, so it contributes $0$.</li>
<li><em>Dropping the multiplier.</em> In $f_x$ of $x^2y$, keep the $y$: the answer is $2xy$, not $2x$.</li>
<li><em>Plugging in too early.</em> Differentiate first, then substitute the point.</li>
<li><em>Not normalizing.</em> $D_{\mathbf{u}}f$ needs a direction of length 1. Divide by the length first.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Partial = ordinary derivative with the other variables frozen.</li><li>$\nabla f$ points steepest uphill; $|\nabla f|$ is that slope.</li><li>Slope in direction $\mathbf{u}$: $\nabla f\cdot\mathbf{u}$ with $|\mathbf{u}|=1$.</li></ul>
`,
    problems: [
      { id: 'math-u10-fx', title: 'Partial derivative in x', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.int(-3, 3) || 2, c = r.int(-5, 5), x = r.int(-2, 3), y = r.int(-2, 3);
          const fx = 2 * a * x * y + c;
          const f = poly([[a, 'x^2y'], [b, 'y^3'], [c, 'x']]);
          return {
            prompt: String.raw`Let $f(x,y) = ${f}$. Find $\dfrac{\partial f}{\partial x}$ at the point $(${x}, ${y})$. Enter $f_x$.`,
            answers: [ans('fx', 'f_x', fx, '')],
            hints: [
              String.raw`Treat $y$ as a fixed number. Any term with no $x$ in it differentiates to 0.`,
              String.raw`$\frac{\partial}{\partial x}(x^2y) = 2xy$ (the $y$ rides along as a multiplier).`,
              'Differentiate first, then plug in the point.',
            ],
            solution: String.raw`<ol class="steps"><li>$f_x = ${poly([[2 * a, 'xy'], [c, '']])}$. (The $y^3$ term has no $x$, so it gives 0.)</li><li>At $(${x}, ${y})$: $${2 * a}(${x})(${y}) ${sg(c)} = ${fx}$.</li></ol>`,
          };
        } },
      { id: 'math-u10-fy', title: 'Partial derivative in y', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.int(-3, 3) || 1, c = r.int(-5, 5), x = r.int(-2, 3), y = r.int(-2, 3);
          const fy = a * x * x + 3 * b * y * y;
          const f = poly([[a, 'x^2y'], [b, 'y^3'], [c, 'x']]);
          return {
            prompt: String.raw`Let $f(x,y) = ${f}$. Find $\dfrac{\partial f}{\partial y}$ at the point $(${x}, ${y})$. Enter $f_y$.`,
            answers: [ans('fy', 'f_y', fy, '')],
            hints: [
              String.raw`Treat $x$ as a fixed number. The term $${c}x$ has no $y$, so it gives 0.`,
              String.raw`$\frac{\partial}{\partial y}(x^2y) = x^2$ and $\frac{\partial}{\partial y}(y^3) = 3y^2$.`,
              'Differentiate first, then plug in the point.',
            ],
            solution: String.raw`<ol class="steps"><li>$f_y = ${poly([[a, 'x^2'], [3 * b, 'y^2']])}$.</li><li>At $(${x}, ${y})$: $${a}(${x})^2 ${sg(3 * b)}(${y})^2 = ${fy}$.</li></ol>`,
          };
        } },
      { id: 'math-u28-dir', title: 'Directional derivative', kind: 'numeric',
        gen(r) {
          const gx = r.int(-6, 8), gy = r.int(-6, 8);
          const [ux, uy, L] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [-3, 4, 5], [6, 8, 10], [8, -6, 10]]);
          const D = (gx * ux + gy * uy) / L;
          return {
            prompt: String.raw`At a point on a pasture, the height function has gradient $\nabla f = \langle ${gx}, ${gy}\rangle$. Find the slope (directional derivative) in the direction of $\langle ${ux}, ${uy}\rangle$. Enter $D_{\mathbf{u}}f$ (a decimal or fraction is fine).`,
            answers: [ans('D', 'D_u f', D, '')],
            hints: [
              String.raw`First make the direction a unit vector: divide $\langle ${ux}, ${uy}\rangle$ by its length.`,
              String.raw`The length is $\sqrt{${ux * ux} + ${uy * uy}} = ${L}$.`,
              String.raw`Then dot with the gradient: $D_{\mathbf{u}}f = \nabla f\cdot\mathbf{u}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\mathbf{u} = \langle ${ux}/${L},\ ${uy}/${L}\rangle$.</li><li>$D_{\mathbf{u}}f = (${gx}\cdot${par(ux)} + ${par(gy)}\cdot${par(uy)})/${L} = ${gx * ux + gy * uy}/${L} = ${fmt(D)}$.</li></ol>`,
          };
        } },
      { id: 'math-u10-mc', title: 'Concept check: partials & gradient', kind: 'mc',
        gen: mcPool([
          { q: 'When computing ∂f/∂x, you treat y as…', correct: 'a constant', wrong: ['zero', 'another variable to differentiate', 'equal to x'], why: 'A partial derivative freezes all other variables.' },
          { q: 'The gradient ∇f points…', correct: 'in the direction of steepest increase', wrong: ['downhill', 'along a level curve', 'straight up the z-axis always'], why: 'Its direction is fastest increase; its length is that rate.' },
          { q: 'The directional derivative in the direction of u requires u to be…', correct: 'a unit vector (length 1)', wrong: ['the gradient itself', 'perpendicular to ∇f', 'any vector'], why: 'Otherwise the slope gets scaled by the length.' },
          { q: 'For f(x, y) = 5y³ + 2x, ∂f/∂x equals…', correct: '2', wrong: ['15y² + 2', '2x', '5y³'], why: '5y³ has no x, so it is a constant in x.' },
          { q: 'Walking along a contour (level curve) of f, the slope is…', correct: '0, because the height does not change', wrong: ['the steepest possible', '|∇f|', 'always negative'], why: 'Contours are perpendicular to the gradient.' },
        ]) },
    ],
  },
  {
    num: 29, slug: 'calc3-optimization', title: 'Calculus 3: Optimization & Lagrange Multipliers',
    blurb: 'Find hilltops, valleys and saddles, then the best goat pen a fixed fence can make.',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find critical points of $f(x,y)$ by setting both partials to zero.</li>
<li>Classify them with the second-derivative test (min, max, or saddle).</li>
<li>Optimize with a constraint using a Lagrange multiplier.</li>
</ul>
<h2>Hook</h2>
<p>You have 120 feet of fence to build a goat pen against the barn. The barn wall is one side, so you only fence three sides. What shape gives the goats the most room? That is optimization with a <em>constraint</em>: you can’t use more fence than you have.</p>
<h2>Intuition before symbols</h2>
<p>At the top of a hill or the bottom of a valley, the ground is level in <em>every</em> direction. So both the east slope and the north slope are zero. Those flat spots are the <strong>critical points</strong>.</p>
<p>Flat doesn’t always mean top or bottom. A horse saddle is flat in the middle, but it curves up front-to-back and down side-to-side. That is a <strong>saddle point</strong>. The second-derivative test tells the three cases apart.</p>
<p>With a constraint, you can’t roam the whole hill; you must stay on a path (the fence budget). The best point on the path is where the path just <em>touches</em> a contour of $f$ without crossing it. At a touching point, the two curves share a direction, so their gradients point the same way.</p>
<h2>Formal ideas</h2>
<p><strong>Critical point:</strong> solve $f_x = 0$ and $f_y = 0$ together.</p>
<p><strong>Second-derivative test.</strong> Here $f_{xx}$ means differentiate in $x$ twice, and $f_{xy}$ means once in $x$, then once in $y$. At a critical point compute</p>
$$D = f_{xx}f_{yy} - (f_{xy})^2$$
<ul>
<li>$D > 0$ and $f_{xx} > 0$: local minimum (a bowl).</li>
<li>$D > 0$ and $f_{xx} < 0$: local maximum (a dome).</li>
<li>$D < 0$: saddle point.</li>
<li>$D = 0$: the test can’t decide.</li>
</ul>
<p><strong>Lagrange multipliers.</strong> To optimize $f(x,y)$ subject to a constraint $g(x,y) = k$, solve</p>
$$\nabla f = \lambda\,\nabla g, \qquad g(x,y) = k$$
<p>The Greek letter $\lambda$ (lambda) is the <em>multiplier</em>, an unknown number. That gives three equations for three unknowns ($x$, $y$, $\lambda$). Bonus meaning: $\lambda$ tells roughly how much the best value improves per extra unit of constraint (here, per extra foot of fence).</p>
<div class="example"><h3>Worked example 1: find and classify</h3>
<p>Let $f(x,y) = x^2 + y^2 - 4x + 6y + 20$.</p>
<ol class="steps">
<li>Partials: $f_x = 2x - 4$ and $f_y = 2y + 6$.</li>
<li>Set both to zero: $x = 2$ and $y = -3$. One critical point, $(2, -3)$.</li>
<li>Second derivatives: $f_{xx} = 2$, $f_{yy} = 2$, $f_{xy} = 0$. So $D = 2\cdot 2 - 0 = 4 > 0$ and $f_{xx} > 0$: a minimum.</li>
<li>Value: $f(2,-3) = 4 + 9 - 8 - 18 + 20 = 7$.</li>
<li>Sense check: completing squares gives $(x-2)^2 + (y+3)^2 + 7$. Squares are never negative, so 7 really is the lowest value.</li>
</ol></div>
<div class="example"><h3>Worked example 2: the goat pen</h3>
<p>Let $x$ be the side along the barn (no fence there) and $y$ each of the two other sides. The fence used is $x + 2y = 120$. Maximize the area $A = xy$.</p>
<ol class="steps">
<li>Gradients: $\nabla A = \langle y, x\rangle$ and $\nabla g = \langle 1, 2\rangle$.</li>
<li>Set $\nabla A = \lambda\nabla g$: $y = \lambda$ and $x = 2\lambda$. So $x = 2y$: the barn side should be twice as long as each end.</li>
<li>Use the constraint: $2y + 2y = 120$, so $y = 30$ and $x = 60$.</li>
<li>Area: $60 \times 30 = 1800$ ft².</li>
<li>Meaning of $\lambda = 30$: one more foot of fence buys about 30 more square feet.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Calling every flat point a max or min.</em> Check $D$; it might be a saddle.</li>
<li><em>Squaring wrong in $D$.</em> It is $f_{xx}f_{yy}$ <strong>minus</strong> $(f_{xy})^2$.</li>
<li><em>Forgetting the constraint.</em> $\nabla f = \lambda\nabla g$ gives two equations; you need $g = k$ as the third.</li>
<li><em>Fencing the barn side.</em> Read the setup: the wall replaces one side, so the constraint is $x + 2y$, not $2x + 2y$.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Critical points: all partials zero.</li><li>$D>0$: min or max (sign of $f_{xx}$); $D<0$: saddle.</li><li>Constraint: $\nabla f = \lambda\nabla g$ plus $g = k$.</li></ul>
`,
    problems: [
      { id: 'math-u29-min', title: 'Minimum of a bowl-shaped surface', kind: 'numeric',
        gen(r) {
          const h = r.int(-4, 4), k = r.int(-4, 4), m = r.int(-5, 10);
          const a = -2 * h, b = -2 * k, c = h * h + k * k + m;
          const f = poly([[1, 'x^2'], [1, 'y^2'], [a, 'x'], [b, 'y'], [c, '']]);
          return {
            prompt: String.raw`The function $f(x,y) = ${f}$ has one critical point, and it is a minimum. Find the critical point and the minimum value. Enter $x$, $y$, and the minimum value $f_{\min}$.`,
            answers: [ans('x', 'x', h, ''), ans('y', 'y', k, ''), ans('f', 'f_{\\min}', m, '')],
            hints: [
              String.raw`Set $f_x = ${poly([[2, 'x'], [a, '']])} = 0$ and $f_y = ${poly([[2, 'y'], [b, '']])} = 0$.`,
              'Solve each equation for its variable.',
              'Plug the point back into f to get the minimum value.',
            ],
            solution: String.raw`<ol class="steps"><li>$f_x = ${poly([[2, 'x'], [a, '']])} = 0 \Rightarrow x = ${h}$. $f_y = ${poly([[2, 'y'], [b, '']])} = 0 \Rightarrow y = ${k}$.</li><li>$D = 2\cdot 2 - 0 = 4 > 0$ and $f_{xx} = 2 > 0$: a minimum.</li><li>$f(${h}, ${k}) = ${m}$. (Completing squares: $${lin(h, 'x')}^2 + ${lin(k, 'y')}^2 ${sg(m)}$.)</li></ol>`,
          };
        } },
      { id: 'math-u29-D', title: 'Second-derivative test value', kind: 'numeric',
        gen(r) {
          const A = r.pick([-3, -2, -1, 1, 2, 3]), B = r.int(-4, 4), C = r.pick([-3, -2, -1, 1, 2, 3]);
          const D = (2 * A) * (2 * C) - B * B;
          const f = poly([[A, 'x^2'], [B, 'xy'], [C, 'y^2']]);
          const kind = D > 0 ? (A > 0 ? 'a local minimum' : 'a local maximum') : D < 0 ? 'a saddle point' : 'undecided by the test';
          return {
            prompt: String.raw`For $f(x,y) = ${f}$, the origin $(0,0)$ is a critical point. Compute the second-derivative test value $D = f_{xx}f_{yy} - (f_{xy})^2$ there. Enter $D$.`,
            answers: [ans('D', 'D', D, '')],
            hints: [
              String.raw`$f_{xx}$: differentiate $f$ twice in $x$. For $${A}x^2$ that gives $${2 * A}$.`,
              String.raw`$f_{xy}$: differentiate once in $x$, then once in $y$. Only the $xy$ term survives.`,
              'Then D = f_xx · f_yy − (f_xy)². Square f_xy before subtracting.',
            ],
            solution: String.raw`<ol class="steps"><li>$f_{xx} = ${2 * A}$, $f_{yy} = ${2 * C}$, $f_{xy} = ${B}$.</li><li>$D = (${2 * A})(${2 * C}) - (${B})^2 = ${4 * A * C} - ${B * B} = ${D}$.</li><li>So the origin is ${kind}.</li></ol>`,
          };
        } },
      { id: 'math-u29-pen', title: 'Best goat pen against the barn', kind: 'numeric',
        gen(r) {
          const L = r.pick([40, 60, 80, 100, 120, 160, 200]);
          const y = L / 4, x = L / 2, A = x * y;
          return {
            prompt: String.raw`You have ${qty(L, 'ft')} of fence to build a rectangular goat pen against the barn. The barn wall forms one long side, so you fence only the other three sides. What is the largest possible area? Enter the area in square feet.`,
            answers: [ans('A', 'A', A, 'ft²')],
            hints: [
              String.raw`Let $x$ = the side along the barn and $y$ = each end. The constraint is $x + 2y = ${L}$.`,
              String.raw`Lagrange: $\langle y, x\rangle = \lambda\langle 1, 2\rangle$ gives $x = 2y$.`,
              'Substitute x = 2y into the constraint, solve for y, then find x and the area.',
            ],
            solution: String.raw`<ol class="steps"><li>$\nabla(xy) = \lambda\nabla(x + 2y)$: $y = \lambda$, $x = 2\lambda$, so $x = 2y$.</li><li>Constraint: $4y = ${L}$, so $y = ${fmt(y)}$ ft and $x = ${fmt(x)}$ ft.</li><li>Area: $${fmt(x)}\times${fmt(y)} = ${fmt(A)}$ ft².</li></ol>`,
          };
        } },
      { id: 'math-u29-mc', title: 'Concept check: optimization', kind: 'mc',
        gen: mcPool([
          { q: 'At a critical point, D < 0. The point is…', correct: 'a saddle point', wrong: ['a local minimum', 'a local maximum', 'not a critical point'], why: 'Negative D means it curves up one way and down another.' },
          { q: 'At a critical point, D > 0 and f_xx < 0. The point is…', correct: 'a local maximum', wrong: ['a local minimum', 'a saddle point', 'undecided'], why: 'D > 0 means bowl or dome; f_xx < 0 means it curves down (dome).' },
          { q: 'Lagrange multipliers solve problems where…', correct: 'you optimize f while staying on a constraint g = k', wrong: ['there are no restrictions', 'f has only one variable', 'you want f = 0'], why: 'They handle “best value subject to a budget.”' },
          { q: 'At the constrained optimum, ∇f and ∇g are…', correct: 'parallel', wrong: ['perpendicular', 'both zero always', 'unrelated'], why: 'The constraint curve just touches a contour of f, so their normals line up.' },
          { q: 'The multiplier λ roughly measures…', correct: 'how much the best value improves per extra unit of constraint', wrong: ['the slope of the barn', 'the area of the pen', 'the number of critical points'], why: 'In the pen example, λ is extra area per extra foot of fence.' },
        ]) },
    ],
  },
  {
    num: 30, slug: 'calc3-multiple-integrals', title: 'Calculus 3: Double & Triple Integrals',
    blurb: 'Add up tiny tiles and tiny cubes: total rainfall on a field, mass of a hay bale.',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Evaluate a double integral as an iterated (one-at-a-time) integral.</li>
<li>Set up limits for a non-rectangular region.</li>
<li>Use a triple integral to find a mass from a varying density.</li>
</ul>
<h2>Hook</h2>
<p>Rain doesn’t fall evenly. One corner of the hay field gets more than another. If you know the rainfall per square foot at every spot, how much water landed on the whole field? A hay bale is packed tighter at the bottom than the top. If you know its density everywhere, what does it weigh? You add up tiny pieces, but now the pieces are tiles and cubes instead of strips.</p>
<h2>Intuition before symbols</h2>
<p>A single integral adds up thin strips along a line. A <strong>double integral</strong> adds up tiny tiles over a flat region: (amount per tile) × (tile area). Think of painting a canvas square by square and adding up all the paint.</p>
<p>The trick for computing it: do it one row at a time. First add along one row (that is an ordinary integral). Then add up all the rows (another ordinary integral). A <strong>triple integral</strong> does the same with tiny cubes in a solid.</p>
<h2>Formal ideas</h2>
<p>For a region $R$ in the plane, $\iint_R f(x,y)\,dA$ adds $f$ times tiny area $dA$. For a rectangle $a\le x\le b$, $c\le y\le d$, it equals an <strong>iterated integral</strong>:</p>
$$\iint_R f\,dA = \int_a^b\left(\int_c^d f(x,y)\,dy\right)dx$$
<p>Work from the inside out. In the inner integral, $x$ is held constant (just like a partial derivative). Here $dA = dy\,dx$.</p>
<p><strong>Non-rectangular regions.</strong> The inner limits may depend on the outer variable. For the triangle $0 \le y \le x$, $0 \le x \le L$, the inner $y$ runs from $0$ up to $x$. The outer limits must always be plain numbers.</p>
<p><strong>Triple integral.</strong> For a solid $E$ with density $\rho(x,y,z)$ (rho, mass per unit volume), the mass is $\iiint_E \rho\,dV$, where $dV = dx\,dy\,dz$ is a tiny cube’s volume.</p>
<p><strong>Polar coordinates</strong> (for round regions): $dA = r\,dr\,d\theta$. The extra $r$ is there because tiles farther from the center are wider.</p>
<div class="example"><h3>Worked example 1: a rectangle</h3>
<p>Evaluate $\iint_R (x + 2y)\,dA$ over $0\le x\le 2$, $0\le y\le 3$.</p>
<ol class="steps">
<li>Inner integral in $y$ (hold $x$ fixed): $\int_0^3 (x + 2y)\,dy = \big[xy + y^2\big]_0^3 = 3x + 9$.</li>
<li>That is the total along one vertical row at position $x$.</li>
<li>Outer integral adds the rows: $\int_0^2 (3x + 9)\,dx = \big[1.5x^2 + 9x\big]_0^2 = 6 + 18 = 24$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a triangle</h3>
<p>Evaluate $\iint y\,dA$ over the triangle $0 \le y \le x$, $0 \le x \le 2$.</p>
<ol class="steps">
<li>Sketch it: at each $x$, the region runs from the floor $y=0$ up to the slanted line $y = x$.</li>
<li>Inner: $\int_0^x y\,dy = x^2/2$. The answer depends on $x$, and that’s expected.</li>
<li>Outer: $\int_0^2 \frac{x^2}{2}\,dx = \frac{8}{6} = \frac{4}{3}$.</li>
</ol></div>
<div class="example"><h3>Worked example 3: mass of a bale</h3>
<p>A block $0\le x\le 1$, $0\le y\le 2$, $0\le z\le 3$ has density $\rho = 2z$.</p>
<ol class="steps">
<li>Mass $= \int_0^1\int_0^2\int_0^3 2z\,dz\,dy\,dx$.</li>
<li>Innermost: $\int_0^3 2z\,dz = 9$.</li>
<li>The rest just multiplies by the base area $1\times 2$: mass $= 18$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Variable limits on the outside.</em> The outer limits must be numbers. Only inner limits may contain the outer variable.</li>
<li><em>Integrating in the wrong variable.</em> Match the inner limits to the inner $d$-variable.</li>
<li><em>Forgetting the $r$ in polar.</em> $dA = r\,dr\,d\theta$, not $dr\,d\theta$.</li>
<li><em>Integrating a constant.</em> $\int_0^3 x\,dy = 3x$: the $x$ is constant, so you multiply by the length.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Double integral = add tiny tiles; compute one row at a time.</li><li>Inner limits may depend on the outer variable, never the reverse.</li><li>Mass $= \iiint \rho\,dV$.</li></ul>
`,
    problems: [
      { id: 'math-u30-rect', title: 'Double integral over a rectangle', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.int(1, 4), m = r.int(1, 4), n = r.int(1, 4);
          const v = a * m * m * n / 2 + b * m * n * n / 2;
          return {
            prompt: String.raw`Evaluate $\iint_R (${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)\,dA$ over the rectangle $0\le x\le ${m}$, $0\le y\le ${n}$. Enter the value.`,
            answers: [ans('I', 'I', v, '')],
            hints: [
              String.raw`Inner integral in $y$, holding $x$ fixed: $\int_0^{${n}} (${a === 1 ? '' : a}x + ${b === 1 ? '' : b}y)\,dy$.`,
              String.raw`That gives $${a * n}x + ${fmt(b * n * n / 2)}$. Now integrate that in $x$ from 0 to ${m}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Inner: $\left[${a === 1 ? '' : a}xy + \frac{${b}y^2}{2}\right]_0^{${n}} = ${a * n}x + ${fmt(b * n * n / 2)}$.</li><li>Outer: $\int_0^{${m}} (${a * n}x + ${fmt(b * n * n / 2)})\,dx = ${fmt(a * n * m * m / 2)} + ${fmt(b * n * n * m / 2)} = ${fmt(v)}$.</li></ol>`,
          };
        } },
      { id: 'math-u30-tri', title: 'Double integral over a triangle', kind: 'numeric',
        gen(r) {
          const c = r.int(1, 6), L = r.int(1, 4);
          const v = c * L ** 3 / 6;
          return {
            prompt: String.raw`Evaluate $\iint_T ${c === 1 ? '' : c}y\,dA$ over the triangle $T$ where $0 \le y \le x$ and $0 \le x \le ${L}$. Enter the value (a fraction is fine).`,
            answers: [ans('I', 'I', v, '', { rel: 0.005 })],
            hints: [
              String.raw`At each $x$, $y$ runs from $0$ up to $x$. So the inner integral is $\int_0^x ${c === 1 ? '' : c}y\,dy$.`,
              String.raw`The inner result is $\frac{${c}x^2}{2}$. Integrate it from $x=0$ to $x=${L}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Inner: $\int_0^x ${c === 1 ? '' : c}y\,dy = \frac{${c}x^2}{2}$.</li><li>Outer: $\int_0^{${L}} \frac{${c}x^2}{2}dx = \frac{${c}\cdot ${L ** 3}}{6} = ${frac(c * L ** 3, 6)}$.</li></ol>`,
          };
        } },
      { id: 'math-u30-mass', title: 'Mass from a triple integral', kind: 'numeric',
        gen(r) {
          const k = r.int(1, 5), a = r.int(1, 4), b = r.int(1, 4), c = r.int(1, 4);
          const M = k * a * b * c * c / 2;
          return {
            prompt: String.raw`A block of hay fills $0\le x\le ${a}$, $0\le y\le ${b}$, $0\le z\le ${c}$, in feet, where $z$ is the depth below the top. It is packed tighter the deeper you go: its density is $\rho = ${k === 1 ? '' : k}z$ pounds per cubic foot. Find the total mass in pounds. Enter the mass.`,
            answers: [ans('M', 'M', M, 'lb')],
            hints: [
              String.raw`Mass $= \int_0^{${a}}\int_0^{${b}}\int_0^{${c}} ${k === 1 ? '' : k}z\,dz\,dy\,dx$.`,
              String.raw`Do the $z$ integral first: $\int_0^{${c}} ${k === 1 ? '' : k}z\,dz$.`,
              'The density does not depend on x or y, so the last two integrals just multiply by the base area.',
            ],
            solution: String.raw`<ol class="steps"><li>$\int_0^{${c}} ${k === 1 ? '' : k}z\,dz = ${fmt(k * c * c / 2)}$.</li><li>Times base area $${a}\times${b} = ${a * b}$.</li><li>Mass $= ${fmt(M)}$.</li></ol>`,
          };
        } },
      { id: 'math-u30-mc', title: 'Concept check: multiple integrals', kind: 'mc',
        gen: mcPool([
          { q: 'In an iterated integral, which limits may depend on another variable?', correct: 'only the inner limits (on the outer variable)', wrong: ['only the outer limits', 'both, freely', 'neither, ever'], why: 'Outer limits must be numbers so the final answer is a number.' },
          { q: 'In polar coordinates, dA equals…', correct: 'r dr dθ', wrong: ['dr dθ', 'r² dr dθ', 'θ dr'], why: 'Tiles farther out are wider by a factor of r.' },
          { q: 'The double integral of 1 dA over a region gives…', correct: 'the area of the region', wrong: ['its perimeter', 'zero', 'its volume always'], why: 'Adding tile areas gives the total area.' },
          { q: 'Mass from a variable density ρ is…', correct: 'the triple integral of ρ dV', wrong: ['ρ times the surface area', 'the derivative of ρ', 'the average of ρ at the corners'], why: 'Tiny cube mass = density × tiny volume; add them up.' },
          { q: 'When integrating in y first, x is treated as…', correct: 'a constant', wrong: ['zero', 'equal to y', 'a second variable to integrate now'], why: 'Same idea as a partial derivative.' },
        ]) },
    ],
  },
  {
    num: 31, slug: 'calc3-vector-calculus', title: 'Calculus 3: Line Integrals, Green, Stokes & Divergence',
    blurb: 'Work along a path, spin around a loop, and flow out of a box: the language of EM fields.',
    level: 'calc3',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Compute work along a path, using a potential function when the field is conservative.</li>
<li>Use Green’s theorem to turn a loop integral into an area integral.</li>
<li>Use the divergence theorem to find net outflow from a closed box, and say what Stokes’ theorem means.</li>
</ul>
<h2>Hook</h2>
<p>Wind pushes on a drone as it flies a route. How much work does the wind do? Water swirls in a stock tank; how much does it spin around the edge? Air flows out of a ventilated barn; how much leaves per second? These same ideas are the language of electricity and magnetism. Maxwell’s equations in the EM waves track are written with exactly these theorems.</p>
<h2>Intuition before symbols</h2>
<p>A <strong>vector field</strong> puts an arrow at every point: wind, water current, or force. A <strong>line integral</strong> walks a path and adds up “how much the arrow pushes along my step” at every step. For a force field, that total is work.</p>
<p>Some fields are <strong>conservative</strong>, like gravity. Climb a hill by any trail; the energy you gain depends only on the start and end heights. For these fields there is a “height function” (a <em>potential</em>), and work = height at the end minus height at the start.</p>
<p><strong>Green’s theorem:</strong> picture a region covered with tiny whirlpools. Neighboring whirlpools cancel along their shared edges. Only the outer edge survives. So the total spin inside equals the circulation around the boundary. <strong>Stokes’ theorem</strong> is the same idea on a curved surface. The <strong>divergence theorem</strong> says the same about flow: everything produced inside a box must leave through its walls.</p>
<h2>Formal ideas</h2>
<p>A 2D field is $\mathbf{F} = \langle P(x,y),\ Q(x,y)\rangle$; in 3D add a third component $R$.</p>
<p><strong>Line integral</strong> along a path $C$ traced by $\mathbf{r}(t)$, $a\le t\le b$:</p>
$$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$$
<p><strong>Conservative fields.</strong> If $\mathbf{F} = \nabla\varphi$ for some function $\varphi$ (phi, the potential), then $\int_C \mathbf{F}\cdot d\mathbf{r} = \varphi(\text{end}) - \varphi(\text{start})$. Quick test in 2D: $\mathbf{F}$ is conservative (on a region with no holes) when $\partial P/\partial y = \partial Q/\partial x$.</p>
<p><strong>Green’s theorem.</strong> The symbol $\oint$ means an integral around a closed loop. For a loop $C$ traveled counterclockwise around a flat region $D$:</p>
$$\oint_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA$$
<p><strong>Divergence.</strong> For $\mathbf{F} = \langle P, Q, R\rangle$, $\operatorname{div}\mathbf{F} = \nabla\cdot\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$. It is a number at each point: how much the field “spreads out” there. The <strong>divergence theorem</strong> says the net outward flux (flow) through a closed surface $S$ equals $\iiint_E \operatorname{div}\mathbf{F}\,dV$ over the solid inside.</p>
<p><strong>Stokes’ theorem.</strong> The <em>curl</em>, $\nabla\times\mathbf{F}$, measures spin. Circulation around a loop equals the total curl flowing through any surface the loop bounds: $\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\mathbf{n}\,dS$, where $S$ is the surface, $dS$ is a tiny patch of its area, and $\mathbf{n}$ is the unit normal (a length-1 arrow sticking straight out of the surface).</p>
<div class="example"><h3>Worked example 1: work with a potential</h3>
<p>$\mathbf{F} = \langle 2y,\ 2x + 2y\rangle$. Find the work from $(0,0)$ to $(1,3)$ along any path.</p>
<ol class="steps">
<li>Test: $\partial P/\partial y = 2$ and $\partial Q/\partial x = 2$. Equal, so it’s conservative and the path doesn’t matter.</li>
<li>Find $\varphi$: we need $\varphi_x = 2y$, so $\varphi = 2xy + (\text{something in } y)$. Then $\varphi_y = 2x + (\ldots)'$ must equal $2x + 2y$, so the something is $y^2$. So $\varphi = 2xy + y^2$.</li>
<li>Work $= \varphi(1,3) - \varphi(0,0) = (6 + 9) - 0 = 15$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: Green’s theorem</h3>
<p>Find the circulation of $\mathbf{F} = \langle -3y,\ 3x\rangle$ counterclockwise around a 4 by 2 rectangle.</p>
<ol class="steps">
<li>$\partial Q/\partial x - \partial P/\partial y = 3 - (-3) = 6$. The spin is the same everywhere.</li>
<li>So the circulation is $6 \times \text{area} = 6\times 8 = 48$.</li>
<li>Walking all four sides would take four separate line integrals. Green’s theorem did it in one line.</li>
</ol></div>
<div class="example"><h3>Worked example 3: flow out of a box</h3>
<p>$\mathbf{F} = \langle x,\ 2y,\ 3z\rangle$ flows through a cube of side 3. What is the net outflow?</p>
<ol class="steps">
<li>$\operatorname{div}\mathbf{F} = 1 + 2 + 3 = 6$, the same at every point.</li>
<li>Net outflow $= 6 \times \text{volume} = 6 \times 27 = 162$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Wrong direction.</em> Green’s theorem assumes counterclockwise. Clockwise flips the sign.</li>
<li><em>Swapping the Green’s order.</em> It is $\partial Q/\partial x - \partial P/\partial y$, not the reverse.</li>
<li><em>Using a potential without checking.</em> Test $\partial P/\partial y = \partial Q/\partial x$ first.</li>
<li><em>Mixing up div and curl.</em> Divergence is a number (spreading). Curl is a vector (spinning).</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Line integral = add up push along each step.</li><li>Conservative: work = potential(end) − potential(start).</li><li>Green / Stokes: edge circulation = total spin inside. Divergence: outflow = total spreading inside.</li></ul>
`,
    problems: [
      { id: 'math-u31-cons', title: 'Work in a conservative field', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.int(1, 3), p = r.int(-3, 4), qv = r.int(-3, 4);
          const W = a * p * qv + b * qv * qv;
          const Q = poly([[a, 'x'], [2 * b, 'y']]);
          return {
            prompt: String.raw`The force field $\mathbf{F} = \langle ${a === 1 ? '' : a}y,\ ${Q}\rangle$ is conservative. Find the work it does on an object moving from $(0, 0)$ to $(${p}, ${qv})$. Enter the work.`,
            answers: [ans('W', 'W', W, '')],
            hints: [
              String.raw`Find $\varphi$ with $\varphi_x = ${a === 1 ? '' : a}y$: start with $\varphi = ${a === 1 ? '' : a}xy + g(y)$.`,
              String.raw`Match $\varphi_y$ to $${Q}$ to find $g(y)$.`,
              String.raw`Work $= \varphi(\text{end}) - \varphi(\text{start})$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Check: $\partial P/\partial y = ${a} = \partial Q/\partial x$. ✓</li><li>Potential: $\varphi = ${a === 1 ? '' : a}xy ${b === 1 ? '+' : '+ ' + b}y^2$.</li><li>$W = \varphi(${p}, ${qv}) - \varphi(0,0) = ${a * p * qv} ${sg(b * qv * qv)} = ${W}$.</li></ol>`,
          };
        } },
      { id: 'math-u31-green', title: 'Circulation by Green’s theorem', kind: 'numeric',
        gen(r) {
          const k = r.int(1, 5), W = r.int(1, 6), H = r.int(1, 5);
          const v = 2 * k * W * H;
          return {
            prompt: String.raw`Use Green’s theorem to find the counterclockwise circulation of $\mathbf{F} = \langle -${k === 1 ? '' : k}y,\ ${k === 1 ? '' : k}x\rangle$ around the rectangle with corners $(0,0)$, $(${W},0)$, $(${W},${H})$, and $(0,${H})$. Enter the circulation.`,
            answers: [ans('C', 'C', v, '')],
            hints: [
              String.raw`Compute $\partial Q/\partial x - \partial P/\partial y$ with $P = -${k === 1 ? '' : k}y$ and $Q = ${k === 1 ? '' : k}x$.`,
              'That value is constant, so the double integral is that constant times the rectangle’s area.',
            ],
            solution: String.raw`<ol class="steps"><li>$\partial Q/\partial x - \partial P/\partial y = ${k} - (-${k}) = ${2 * k}$.</li><li>Area $= ${W}\times${H} = ${W * H}$.</li><li>Circulation $= ${2 * k}\times${W * H} = ${v}$.</li></ol>`,
          };
        } },
      { id: 'math-u31-div', title: 'Net outflow by the divergence theorem', kind: 'numeric',
        gen(r) {
          const a = r.int(-2, 4), b = r.int(1, 4), c = r.int(-1, 3), s = r.int(1, 4);
          const div = a + b + c, v = div * s ** 3;
          return {
            prompt: String.raw`Air in a barn moves with velocity field $\mathbf{F} = \langle ${term(a, 'x', true) || '0'},\ ${term(b, 'y', true)},\ ${term(c, 'z', true) || '0'}\rangle$. Use the divergence theorem to find the net outward flux through the surface of a cube with side ${s} (one corner at the origin). Enter the flux.`,
            answers: [ans('F', '\\Phi', v, '')],
            hints: [
              String.raw`$\operatorname{div}\mathbf{F} = \partial P/\partial x + \partial Q/\partial y + \partial R/\partial z$.`,
              'Here the divergence is a constant, so the triple integral is that constant times the cube’s volume.',
            ],
            solution: String.raw`<ol class="steps"><li>$\operatorname{div}\mathbf{F} = ${a} ${sg(b)} ${sg(c)} = ${div}$.</li><li>Volume $= ${s}^3 = ${s ** 3}$.</li><li>Flux $= ${div}\times${s ** 3} = ${v}$.</li></ol>`,
          };
        } },
      { id: 'math-u31-mc', title: 'Concept check: vector calculus', kind: 'mc',
        gen: mcPool([
          { q: 'For a conservative field, the work along a path depends on…', correct: 'only the start and end points', wrong: ['the length of the path', 'how fast you travel', 'the number of turns'], why: 'Work = φ(end) − φ(start).' },
          { q: 'Green’s theorem connects a loop integral to…', correct: 'a double integral of ∂Q/∂x − ∂P/∂y over the region inside', wrong: ['a triple integral over a solid', 'the derivative of the loop', 'the loop’s length'], why: 'Edge circulation = total spin inside.' },
          { q: 'Divergence measures…', correct: 'how much a field spreads out from a point', wrong: ['how much it spins', 'its speed only', 'its direction only'], why: 'Positive divergence means a source; negative means a sink.' },
          { q: 'If a loop is traveled clockwise instead of counterclockwise, the circulation…', correct: 'changes sign', wrong: ['stays the same', 'doubles', 'becomes zero'], why: 'Green’s theorem assumes counterclockwise orientation.' },
          { q: 'The divergence theorem says the net outflow through a closed surface equals…', correct: 'the integral of div F over the solid inside', wrong: ['the curl at the center', 'zero always', 'the surface area'], why: 'Whatever spreads out inside must exit through the walls.' },
          { q: 'Stokes’ theorem generalizes which result to curved surfaces?', correct: 'Green’s theorem', wrong: ['the p-test', 'the chain rule', 'the power rule'], why: 'Green’s theorem is Stokes’ theorem for a flat region.' },
        ]) },
    ],
  },
  // ======================= DIFFERENTIAL EQUATIONS =======================
  {
    num: 32, slug: 'de-modeling', title: 'Diff Eq: Modeling & Direction Fields',
    blurb: 'Equations about rates: read them, sketch their slopes, and step along with Euler’s method.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Say what a differential equation (DE) is and what counts as a solution.</li>
<li>Read a direction field, and find and classify equilibrium solutions.</li>
<li>Approximate a solution with Euler’s method.</li>
</ul>
<h2>Hook</h2>
<p>Fresh goat milk must cool fast. A new litter of Kunekune piglets gains weight. The solar battery charges. In all three, what we can easily measure is <em>how fast</em> something is changing right now. A differential equation is a rule that gives that rate. Solving it means recovering the whole story over time from the rule.</p>
<h2>Intuition before symbols</h2>
<p>A differential equation says: “if you are <em>here</em>, at this time with this value, your slope is <em>this</em>.” Draw a tiny dash with that slope at many points and you get a <strong>direction field</strong>. A solution curve follows the dashes like a leaf floating on a stream.</p>
<p>Some spots have slope zero for all time. If you start there, you stay there. That is an <strong>equilibrium</strong>. If nearby curves flow <em>toward</em> it, it is <strong>stable</strong>, like a marble in a bowl. If they flow <em>away</em>, it is <strong>unstable</strong>, like a marble balanced on a hilltop.</p>
<p>When we can’t solve a DE exactly, we can still walk along the dashes in small straight steps. That is <strong>Euler’s method</strong>.</p>
<h2>Formal ideas</h2>
<p>A first-order DE has the form $y' = f(t, y)$, where $y' = dy/dt$ is the rate of change of $y$ with respect to time $t$. Its <strong>order</strong> is the highest derivative that appears. A <strong>solution</strong> is a function $y(t)$ that makes the equation true. An <strong>initial condition</strong> $y(t_0) = y_0$ picks out one particular solution curve.</p>
<p>An <strong>autonomous</strong> DE has no $t$ on the right side: $y' = f(y)$. Its equilibria are the values $y^*$ where $f(y^*) = 0$. To classify one, check the sign of $f$ just below and just above it:</p>
<ul>
<li>$f$ positive below and negative above: curves move toward $y^*$, so it is <strong>stable</strong>.</li>
<li>$f$ negative below and positive above: curves move away, so it is <strong>unstable</strong>.</li>
</ul>
<p><strong>Euler’s method</strong> with step size $h$:</p>
$$y_{n+1} = y_n + h\,f(t_n, y_n), \qquad t_{n+1} = t_n + h$$
<p>In words: new value = old value + (step size) × (slope at the old point). Smaller $h$ is more accurate but takes more steps.</p>
<div class="example"><h3>Worked example 1: building a model</h3>
<p>Milk at 90°F goes into a 38°F refrigerator. Newton’s law of cooling says it cools at a rate proportional to the temperature difference.</p>
<ol class="steps">
<li>Name things: $T(t)$ is the milk temperature; $k > 0$ is a constant.</li>
<li>Translate: rate $=$ constant × difference: $\dfrac{dT}{dt} = -k(T - 38)$.</li>
<li>Read the sign to check it: when $T > 38$, the right side is negative, so $T$ falls. ✓ When $T = 38$, the rate is zero: an equilibrium.</li>
</ol></div>
<div class="example"><h3>Worked example 2: Euler’s method</h3>
<p>$y' = y - t$, with $y(0) = 2$ and step $h = 0.5$. Estimate $y(1)$.</p>
<ol class="steps">
<li>Step 1: slope at $(0, 2)$ is $2 - 0 = 2$. So $y_1 = 2 + 0.5(2) = 3$ at $t = 0.5$.</li>
<li>Step 2: use the <em>new</em> point. Slope at $(0.5, 3)$ is $3 - 0.5 = 2.5$. So $y_2 = 3 + 0.5(2.5) = 4.25$ at $t = 1$.</li>
<li>Estimate: $y(1) \approx 4.25$. (The exact answer is about 4.72. Euler undershoots here because the curve bends upward away from each straight step.)</li>
</ol></div>
<div class="example"><h3>Worked example 3: which equilibrium is stable?</h3>
<p>$y' = (y - 1)(y - 4)$.</p>
<ol class="steps">
<li>Equilibria: the right side is zero at $y = 1$ and $y = 4$.</li>
<li>Test $y = 0$ (below 1): $(-1)(-4) = 4 > 0$, so $y$ rises toward 1.</li>
<li>Test $y = 2$ (between): $(1)(-2) = -2 < 0$, so $y$ falls toward 1.</li>
<li>Test $y = 5$ (above 4): $(4)(1) = 4 > 0$, so $y$ rises away from 4.</li>
<li>Verdict: $y = 1$ is stable (both sides flow in); $y = 4$ is unstable.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Equilibrium means $y = 0$.</em> No: it means the <strong>rate</strong> $y' = 0$.</li>
<li><em>Reusing the old slope.</em> In Euler’s method, compute a fresh slope at each new point.</li>
<li><em>Swapping $t$ and $y$.</em> In $f(t, y)$, plug the time into $t$ and the current value into $y$.</li>
<li><em>Stability from one side only.</em> Check just below <em>and</em> just above.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>A DE is a rule for the rate; a solution is a function that obeys it.</li><li>Equilibria: where the rate is zero; stable if neighbors flow in.</li><li>Euler: new = old + $h$ × slope at old point.</li></ul>
`,
    problems: [
      { id: 'math-u32-euler', title: 'Two steps of Euler’s method', kind: 'numeric',
        gen(r) {
          const a = r.pick([1, -1, 2, 0.5]), b = r.pick([-1, 1, 2, 0]), y0 = r.int(1, 4), h = r.pick([0.5, 0.25, 0.1]);
          const f = (t, y) => a * y + b * t;
          const y1 = y0 + h * f(0, y0), t1 = h;
          const y2 = y1 + h * f(t1, y1);
          const rhs = poly([[a, 'y'], [b, 't']]);
          return {
            prompt: String.raw`Use Euler’s method with step size $h = ${h}$ on $y' = ${rhs}$, starting from $y(0) = ${y0}$. Take two steps and enter your estimate of $y(${fmt(2 * h)})$.`,
            answers: [ans('y', 'y_2', y2, '', { rel: 0.002 })],
            hints: [
              String.raw`Step 1: slope at $(0, ${y0})$ is $f(0, ${y0})$. Then $y_1 = ${y0} + ${h}\times\text{slope}$.`,
              String.raw`Step 2: compute a <em>new</em> slope at $(${h}, y_1)$, then $y_2 = y_1 + ${h}\times\text{new slope}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Slope at $(0, ${y0})$: $${fmt(f(0, y0))}$. $y_1 = ${y0} + ${h}(${fmt(f(0, y0))}) = ${fmt(y1, 6)}$.</li><li>Slope at $(${h}, ${fmt(y1, 6)})$: $${fmt(f(t1, y1), 6)}$. $y_2 = ${fmt(y1, 6)} + ${h}(${fmt(f(t1, y1), 6)}) = ${fmt(y2, 6)}$.</li></ol>`,
          };
        } },
      { id: 'math-u32-equil', title: 'Find the stable equilibrium', kind: 'numeric',
        gen(r) {
          const p = r.int(-3, 3); let q = r.int(-3, 5); if (q <= p) q = p + r.int(1, 4);
          const flip = r.next() < 0.5;
          // y' = (y-p)(y-q): p stable. y' = -(y-p)(y-q): q stable.
          const stable = flip ? q : p, unstable = flip ? p : q;
          const f = (flip ? '-' : '') + lin(p, 'y') + lin(q, 'y');
          return {
            prompt: String.raw`The equation $y' = ${f}$ has two equilibrium solutions. One is stable and one is unstable. Enter the stable equilibrium value of $y$.`,
            answers: [ans('y', 'y^*', stable, '')],
            hints: [
              'Equilibria are where the right side equals zero.',
              'Pick a test value below, between, and above them. Find the sign of y′ at each.',
              'Stable: the arrows on both sides point toward it.',
            ],
            solution: String.raw`<ol class="steps"><li>Equilibria: $y = ${p}$ and $y = ${q}$.</li><li>Signs of $y'$: below ${p}: ${flip ? 'negative' : 'positive'}; between: ${flip ? 'positive' : 'negative'}; above ${q}: ${flip ? 'negative' : 'positive'}.</li><li>Flow points toward $y = ${stable}$ from both sides, so it is stable. $y = ${unstable}$ is unstable.</li></ol>`,
          };
        } },
      { id: 'math-u32-slope', title: 'Read a slope from the DE', kind: 'numeric',
        gen(r) {
          const k = r.pick([0.1, 0.2, 0.5]), M = r.pick([38, 40, 35]), T = r.int(60, 100);
          const s = -k * (T - M);
          return {
            prompt: String.raw`Milk in a ${qty(M, '°F')} refrigerator follows $\dfrac{dT}{dt} = -${k}(T - ${M})$, with $t$ in minutes. How fast is the temperature changing when the milk is at ${qty(T, '°F')}? Enter $dT/dt$ in degrees per minute (negative means cooling).`,
            answers: [ans('s', 'dT/dt', s, '°F/min')],
            hints: ['A DE gives the slope directly: plug the current temperature into the right side.', `Difference first: ${T} − ${M}.`],
            solution: String.raw`<ol class="steps"><li>Difference: $${T} - ${M} = ${T - M}$.</li><li>$dT/dt = -${k}\times${T - M} = ${fmt(s)}$ °F per minute. Negative: it is cooling.</li></ol>`,
          };
        } },
      { id: 'math-u32-mc', title: 'Concept check: modeling', kind: 'mc',
        gen: mcPool([
          { q: 'An equilibrium solution of y′ = f(y) is a value where…', correct: 'f(y) = 0, so y stays constant', wrong: ['y = 0', 't = 0', 'f(y) is largest'], why: 'Zero rate means no change.' },
          { q: 'An equilibrium is stable when…', correct: 'nearby solutions move toward it', wrong: ['nearby solutions move away', 'it equals zero', 'the DE is linear'], why: 'Like a marble settling in a bowl.' },
          { q: 'Euler’s method updates y by…', correct: 'adding step size × slope at the current point', wrong: ['multiplying y by the slope', 'adding the slope only', 'averaging y with t'], why: 'y_{n+1} = y_n + h·f(t_n, y_n).' },
          { q: 'The order of y″ + 3y′ = t is…', correct: '2', wrong: ['1', '3', '0'], why: 'The highest derivative is the second.' },
          { q: 'Making Euler’s step size smaller usually…', correct: 'improves accuracy but takes more steps', wrong: ['makes it less accurate', 'changes the DE', 'has no effect'], why: 'Shorter straight steps follow the curve more closely.' },
        ]) },
    ],
  },
  {
    num: 33, slug: 'de-first-order', title: 'Diff Eq: Separable & First-Order Linear',
    blurb: 'Two exact methods: separate the variables, or multiply by an integrating factor.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Solve separable equations by moving all $y$’s to one side and all $t$’s (or $x$’s) to the other.</li>
<li>Solve $y' = ky$ and explain exponential growth and decay.</li>
<li>Solve first-order linear equations with an integrating factor.</li>
</ul>
<h2>Hook</h2>
<p>Euler’s method gives numbers. Often we want a formula instead: one that tells us the temperature at any minute, or how much charge is on a capacitor at any instant. For two very common kinds of first-order equations, there are exact recipes. They show up in circuits (RC charging), cooling, mixing and population growth, which is the next unit.</p>
<h2>Intuition before symbols</h2>
<p><strong>Separable:</strong> if the rate splits into “a part with only $y$” times “a part with only $t$,” you can sort the pieces. Put every $y$ (with $dy$) on one side and every $t$ (with $dt$) on the other, then integrate both sides.</p>
<p><strong>Linear with an integrating factor:</strong> the left side $y' + ay$ is <em>almost</em> a product-rule derivative. Multiply everything by a cleverly chosen factor, and the left side becomes exactly the derivative of (factor × $y$). Then one integration finishes it.</p>
<h2>Formal ideas</h2>
<p><strong>Separable equations</strong> look like $\dfrac{dy}{dx} = g(x)\,h(y)$. Rearrange and integrate:</p>
$$\int \frac{dy}{h(y)} = \int g(x)\,dx + C$$
<p>Add the constant $C$ right after integrating. Then use the initial condition to find $C$.</p>
<p><strong>Exponential growth and decay.</strong> $y' = ky$ separates to $\int dy/y = \int k\,dt$, so $\ln|y| = kt + C$, which gives</p>
$$y(t) = y_0\,e^{kt}$$
<p>where $y_0 = y(0)$. If $k > 0$ it grows; if $k < 0$ it decays.</p>
<p><strong>First-order linear</strong> equations have the form $y' + p(t)\,y = g(t)$. Make sure $y'$ has coefficient 1 first. The <strong>integrating factor</strong> is $\mu(t) = e^{\int p(t)\,dt}$ (mu). Multiply through by $\mu$; the left side becomes $(\mu y)'$, so</p>
$$\mu y = \int \mu\,g\,dt + C$$
<p>Constant-coefficient case $y' + ay = b$: here $\mu = e^{at}$, and the solution is</p>
$$y(t) = \frac{b}{a} + \left(y_0 - \frac{b}{a}\right)e^{-at}$$
<p>The term $b/a$ is the equilibrium the solution heads toward (when $a>0$). The exponential term is the fading memory of where you started.</p>
<div class="example"><h3>Worked example 1: separable</h3>
<p>Solve $\dfrac{dy}{dx} = \dfrac{x}{y}$ with $y(0) = 3$, and find $y(4)$.</p>
<ol class="steps">
<li>Separate: multiply both sides by $y\,dx$: $y\,dy = x\,dx$.</li>
<li>Integrate both sides: $\frac{y^2}{2} = \frac{x^2}{2} + C$.</li>
<li>Use $y(0) = 3$: $\frac{9}{2} = 0 + C$, so $C = \frac{9}{2}$. Then $y^2 = x^2 + 9$.</li>
<li>Choose the sign: $y(0) = 3$ is positive, so take the positive root: $y = \sqrt{x^2 + 9}$.</li>
<li>$y(4) = \sqrt{16 + 9} = 5$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: integrating factor</h3>
<p>Solve $y' + 2y = 6$ with $y(0) = 1$.</p>
<ol class="steps">
<li>It is linear with $p = 2$. Integrating factor: $\mu = e^{2t}$.</li>
<li>Multiply: $e^{2t}y' + 2e^{2t}y = 6e^{2t}$. The left side is exactly $(e^{2t}y)'$; check it with the product rule.</li>
<li>Integrate: $e^{2t}y = 3e^{2t} + C$, so $y = 3 + Ce^{-2t}$.</li>
<li>Initial condition: $1 = 3 + C$, so $C = -2$. Answer: $y = 3 - 2e^{-2t}$.</li>
<li>Read it: $y$ starts at 1 and climbs toward the equilibrium 3. At $t = 1$, $y \approx 3 - 2(0.135) \approx 2.73$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Adding $C$ too late.</em> Put $+C$ right after integrating, before solving for $y$. Adding it at the very end gives the wrong function.</li>
<li><em>Forgetting to make $y'$’s coefficient 1.</em> For $2y' + 6y = 4$, divide by 2 first, then $p = 3$.</li>
<li><em>Exponent slips.</em> $e^{kt + C} = e^C e^{kt}$, which becomes $y_0 e^{kt}$. It is not $e^{kt} + C$.</li>
<li><em>Wrong square-root sign.</em> Let the initial condition choose.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Separable: sort $y$’s and $t$’s, integrate both sides, add $C$ immediately.</li><li>$y' = ky \Rightarrow y = y_0e^{kt}$.</li><li>Linear: multiply by $\mu = e^{\int p\,dt}$ so the left side is $(\mu y)'$.</li></ul>
`,
    problems: [
      { id: 'math-u11-exp', title: 'Exponential growth or decay', kind: 'numeric',
        gen(r) {
          const y0 = r.int(10, 200), k = r.pick([0.05, 0.1, 0.2, -0.1, -0.2, -0.05]), t = r.int(1, 10);
          const y = y0 * Math.exp(k * t);
          return {
            prompt: String.raw`A quantity satisfies $y' = ${k}y$ with $y(0) = ${y0}$, where $t$ is in hours. Find $y(${t})$. Enter the value rounded to two decimal places.`,
            answers: [ans('y', 'y', y, '', { rel: 0.002 })],
            hints: [
              String.raw`$y' = ky$ has solution $y = y_0e^{kt}$.`,
              String.raw`Here $k = ${k}$${k < 0 ? ' (negative, so it decays)' : ' (positive, so it grows)'}. Compute $${y0}e^{${fmt(k * t)}}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$y(t) = ${y0}e^{${k}t}$.</li><li>$y(${t}) = ${y0}e^{${fmt(k * t)}} \approx ${y.toFixed(2)}$.</li></ol>`,
          };
        } },
      { id: 'math-u33-sep', title: 'Separable equation', kind: 'numeric',
        gen(r) {
          const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]]);
          return {
            prompt: String.raw`Solve $\dfrac{dy}{dx} = \dfrac{x}{y}$ with $y(0) = ${a}$. Then find $y(${b})$. Enter $y(${b})$.`,
            answers: [ans('y', 'y', c, '')],
            hints: [
              String.raw`Separate: $y\,dy = x\,dx$. Integrate both sides and add $C$.`,
              String.raw`Use $y(0) = ${a}$ to find $C$. You should get $y^2 = x^2 + ${a * a}$.`,
              'Take the positive square root, because the starting value is positive.',
            ],
            solution: String.raw`<ol class="steps"><li>$\frac{y^2}{2} = \frac{x^2}{2} + C$.</li><li>$y(0) = ${a}$ gives $y^2 = x^2 + ${a * a}$.</li><li>$y(${b}) = \sqrt{${b * b} + ${a * a}} = ${c}$.</li></ol>`,
          };
        } },
      { id: 'math-u33-linear', title: 'First-order linear (integrating factor)', kind: 'numeric',
        gen(r) {
          const a = r.pick([1, 2, 0.5, 4]), b = r.pick([2, 4, 6, 8, 10]), y0 = r.int(0, 5), t = r.pick([0.5, 1, 2]);
          const eq = b / a;
          const y = eq + (y0 - eq) * Math.exp(-a * t);
          return {
            prompt: String.raw`Solve $y' + ${cf(a, 'y')} = ${b}$ with $y(0) = ${y0}$, using an integrating factor. Then find $y(${t})$. Enter the value rounded to three decimal places.`,
            answers: [ans('y', 'y', y, '', { rel: 0.002 })],
            hints: [
              String.raw`The integrating factor is $\mu = e^{${cf(a, 't')}}$.`,
              String.raw`After integrating: $y = ${fmt(eq)} + Ce^{${cf(-a, 't')}}$. The constant ${fmt(eq)} is $b/a$, the equilibrium.`,
              String.raw`Use $y(0) = ${y0}$ to find $C$, then plug in $t = ${t}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$(e^{${cf(a, 't')}}y)' = ${b}e^{${cf(a, 't')}}$, so $e^{${cf(a, 't')}}y = ${fmt(eq)}e^{${cf(a, 't')}} + C$.</li><li>$y = ${fmt(eq)} + Ce^{${cf(-a, 't')}}$; $y(0) = ${y0}$ gives $C = ${fmt(y0 - eq)}$.</li><li>$y(${t}) = ${fmt(eq)} ${y0 - eq < 0 ? '-' : '+'} ${Math.abs(y0 - eq) === 1 ? '' : fmt(Math.abs(y0 - eq))}e^{-${fmt(a * t)}} \approx ${y.toFixed(3)}$.</li></ol>`,
          };
        } },
      { id: 'math-u11-mc', title: 'Concept check: first-order DEs', kind: 'mc',
        gen: mcPool([
          { q: 'Which equation is separable?', correct: 'dy/dx = x²·y', wrong: ['dy/dx = x + y', 'dy/dx = sin(x + y)', 'dy/dx = x + y²'], why: 'x²·y splits into (x part) × (y part).' },
          { q: 'The solution of y′ = ky with y(0) = y₀ is…', correct: 'y = y₀·e^(kt)', wrong: ['y = y₀ + kt', 'y = k·e^(y₀t)', 'y = y₀·t^k'], why: 'Separate and integrate: ln|y| = kt + C.' },
          { q: 'For y′ + 3y = 6, the integrating factor is…', correct: 'e^(3t)', wrong: ['e^(6t)', '3t', 'e^(−3t)'], why: 'μ = e^(∫p dt) with p = 3.' },
          { q: 'For y′ + 2y = 10, the long-run value of y is…', correct: '5', wrong: ['10', '2', '0'], why: 'Equilibrium b/a = 10/2 = 5.' },
          { q: 'When should you add the constant C?', correct: 'right after integrating, before solving for y', wrong: ['only at the very end', 'never', 'before separating'], why: 'Adding it late changes the shape of the answer.' },
        ]) },
    ],
  },
  {
    num: 34, slug: 'de-applications', title: 'Diff Eq: Cooling, Mixing & Population',
    blurb: 'Turn real situations into DEs: chilling milk, a brine tank, a growing population.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Set up and solve Newton’s law of cooling, including finding the constant from data.</li>
<li>Build a mixing model from “rate in minus rate out.”</li>
<li>Use exponential decay (half-life) and the logistic model for limited growth.</li>
</ul>
<h2>Hook</h2>
<p>Milk from the Nubian goats should be chilled quickly. If it drops from 95°F to 76°F in the first ten minutes, when will it be cold? A stock tank fed by a salty well slowly gets saltier; how salty after an hour? A pond can only support so many fish; how does the count level off? Each is a first-order DE you already know how to solve. The new skill is <em>building</em> the equation from words.</p>
<h2>Intuition before symbols</h2>
<p><strong>Cooling:</strong> hot things cool fast at first and slowly later, because the push is the temperature <em>difference</em>. The difference shrinks by the same fraction in every equal time step.</p>
<p><strong>Mixing:</strong> keep a ledger. The amount of salt changes by what flows in minus what flows out. What flows out depends on how salty the tank is right now.</p>
<p><strong>Logistic growth:</strong> a population grows almost exponentially while it is small, then slows as it nears the most the environment can support.</p>
<h2>Formal ideas</h2>
<p><strong>Newton’s law of cooling.</strong> $T$ is the object’s temperature, $T_a$ the surrounding (ambient) temperature, $k>0$ a constant:</p>
$$\frac{dT}{dt} = -k(T - T_a) \quad\Longrightarrow\quad T(t) = T_a + (T_0 - T_a)e^{-kt}$$
<p>The difference $T - T_a$ decays exponentially. So if the difference is multiplied by some fraction in 10 minutes, it is multiplied by that fraction <em>again</em> in the next 10 minutes.</p>
<p><strong>Mixing.</strong> $Q(t)$ is the amount of salt (lb) in a tank of constant volume $V$ (gal). Brine with concentration $c$ (lb/gal) flows in at $r$ gal/min, and well-mixed liquid flows out at the same rate. The outflow concentration is $Q/V$:</p>
$$\frac{dQ}{dt} = \underbrace{c\,r}_{\text{in}} - \underbrace{\frac{Q}{V}r}_{\text{out}} \quad\Longrightarrow\quad Q(t) = cV\left(1 - e^{-rt/V}\right)\ \text{ if } Q(0)=0$$
<p>Long run, $Q \to cV$: the tank ends up as salty as the incoming brine.</p>
<p><strong>Half-life.</strong> For decay $y' = -ky$, the time to halve is $t_{1/2} = \ln 2/k$, and $y(t) = y_0\left(\tfrac12\right)^{t/t_{1/2}}$.</p>
<p><strong>Logistic model.</strong> $P$ is the population, $r$ the growth rate when small, $K$ the <em>carrying capacity</em> (the most the environment supports):</p>
$$\frac{dP}{dt} = rP\left(1 - \frac{P}{K}\right) \quad\Longrightarrow\quad P(t) = \frac{K}{1 + Ae^{-rt}},\ \ A = \frac{K - P_0}{P_0}$$
<div class="example"><h3>Worked example 1: chilling goat milk</h3>
<p>Milk at 95°F goes into a 38°F cooler. After 10 minutes it is 76°F. What is it after 20 minutes?</p>
<ol class="steps">
<li>Work with the <em>difference</em> from 38°F. At the start it is $95 - 38 = 57$. After 10 minutes it is $76 - 38 = 38$.</li>
<li>So in 10 minutes the difference is multiplied by $38/57 = 2/3$.</li>
<li>Another 10 minutes multiplies it by $2/3$ again: $57\cdot(2/3)^2 \approx 25.3$.</li>
<li>Temperature $= 38 + 25.3 \approx 63.3$°F. We never needed $k$ itself. (If you want it: $k = \ln(3/2)/10 \approx 0.0405$ per minute.)</li>
</ol></div>
<div class="example"><h3>Worked example 2: a brine tank</h3>
<p>A 100-gallon tank starts with fresh water. Brine at 0.5 lb/gal flows in at 4 gal/min, and mixed water flows out at 4 gal/min. How much salt is in it after 25 minutes?</p>
<ol class="steps">
<li>Ledger: in $= 0.5 \times 4 = 2$ lb/min. Out $= \frac{Q}{100}\times 4$ lb/min.</li>
<li>DE: $Q' = 2 - 0.04Q$, which is linear, with $Q(0) = 0$.</li>
<li>Solution: $Q = 50(1 - e^{-0.04t})$. The 50 is $cV$, the long-run amount.</li>
<li>At $t = 25$: $50(1 - e^{-1}) \approx 31.6$ lb.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Scaling the temperature instead of the difference.</em> It’s $T - T_a$ that decays, not $T$.</li>
<li><em>Outflow with the inflow concentration.</em> What leaves is at the <strong>tank’s</strong> concentration, $Q/V$.</li>
<li><em>Mixed time units.</em> If $k$ is per minute, $t$ must be in minutes.</li>
<li><em>Logistic $A$ upside down.</em> $A = (K - P_0)/P_0$. Check: at $t = 0$ you should get $P_0$ back.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Cooling: the difference shrinks by the same fraction each equal time step.</li><li>Mixing: rate in − rate out, with out at $Q/V$.</li><li>Logistic: near-exponential at first, levels off at $K$.</li></ul>
`,
    problems: [
      { id: 'math-u34-cool', title: 'Cooling from one data point', kind: 'numeric',
        gen(r) {
          const Ta = r.pick([36, 38, 40]), d0 = r.pick([54, 60, 48, 72]);
          const [fn, fd] = r.pick([[2, 3], [1, 2], [3, 4], [5, 6]]);
          const m = r.pick([5, 10, 15]), n = r.pick([2, 3]);
          const T0 = Ta + d0, T1 = Ta + d0 * fn / fd;
          const Tn = Ta + d0 * (fn / fd) ** n;
          return {
            prompt: String.raw`Fresh goat milk at ${qty(T0, '°F')} is placed in a cooler held at ${qty(Ta, '°F')}. After ${m} minutes it reads ${qty(T1, '°F')}. Assuming Newton’s law of cooling, what will it read ${n * m} minutes after it went in? Enter the temperature in °F.`,
            answers: [ans('T', 'T', Tn, '°F', { rel: 0.005 })],
            hints: [
              `Work with the difference from ${Ta}°F: it starts at ${d0} and is ${fmt(d0 * fn / fd)} after ${m} minutes.`,
              `Find the fraction the difference is multiplied by every ${m} minutes.`,
              `${n * m} minutes is ${n} of those steps, so multiply the starting difference by that fraction ${n} times, then add ${Ta} back.`,
            ],
            solution: String.raw`<ol class="steps"><li>Differences: $${d0}$ then $${fmt(d0 * fn / fd)}$, so the factor per ${m} min is $${fn}/${fd}$.</li><li>After ${n} steps: $${d0}\cdot(${fn}/${fd})^${n} = ${fmt(d0 * (fn / fd) ** n)}$.</li><li>$T = ${Ta} + ${fmt(d0 * (fn / fd) ** n)} = ${fmt(Tn)}$ °F.</li></ol>`,
          };
        } },
      { id: 'math-u34-mix', title: 'Salt in a mixing tank', kind: 'numeric',
        gen(r) {
          const V = r.pick([50, 100, 200]), c = r.pick([0.2, 0.25, 0.5, 1]), rr = r.pick([2, 4, 5, 10]), t = r.pick([5, 10, 20, 30]);
          const Q = c * V * (1 - Math.exp(-rr * t / V));
          return {
            prompt: String.raw`A ${qty(V, 'gal')} stock tank starts with fresh water. Brine containing ${qty(c, 'lb/gal')} of salt flows in at ${qty(rr, 'gal/min')}, and the well-mixed water flows out at the same rate. How many pounds of salt are in the tank after ${qty(t, 'min')}? Enter the amount rounded to two decimal places.`,
            answers: [ans('Q', 'Q', Q, 'lb', { rel: 0.003 })],
            hints: [
              String.raw`Rate in $= ${fmt(c)}\times${rr}$ lb/min. Rate out $= \frac{Q}{${V}}\times${rr}$ lb/min.`,
              String.raw`So $Q' = ${fmt(c * rr)} - ${fmt(rr / V)}Q$ with $Q(0) = 0$, whose solution is $Q = ${fmt(c * V)}\left(1 - e^{-${fmt(rr / V)}t}\right)$.`,
              String.raw`Plug in $t = ${t}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$Q' = ${fmt(c * rr)} - ${fmt(rr / V)}Q$, $Q(0)=0$.</li><li>$Q(t) = ${fmt(c * V)}(1 - e^{-${fmt(rr / V)}t})$; the long-run amount is $cV = ${fmt(c * V)}$ lb.</li><li>$Q(${t}) = ${fmt(c * V)}(1 - e^{-${fmt(rr * t / V)}}) \approx ${Q.toFixed(2)}$ lb.</li></ol>`,
          };
        } },
      { id: 'math-u11-halflife', title: 'Half-life remaining', kind: 'numeric',
        gen(r) {
          const A0 = r.pick([80, 100, 160, 200, 64]), h = r.pick([2, 3, 5, 8]), n = r.pick([1, 2, 3, 0.5]);
          const t = n * h, A = A0 * 0.5 ** n;
          return {
            prompt: String.raw`A sample of a radioactive tracer has a half-life of ${qty(h, 'hours')}. It starts at ${qty(A0, 'mg')}. How much remains after ${qty(t, 'hours')}? Enter the amount in milligrams.`,
            answers: [ans('A', 'A', A, 'mg', { rel: 0.005 })],
            hints: [
              String.raw`Count half-lives: $t/t_{1/2} = ${fmt(t)}/${h}$.`,
              String.raw`Remaining $= A_0\left(\tfrac12\right)^{t/t_{1/2}}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Number of half-lives: $${fmt(t)}/${h} = ${fmt(n)}$.</li><li>$A = ${A0}\cdot(1/2)^{${fmt(n)}} = ${fmt(A)}$ mg.</li></ol>`,
          };
        } },
      { id: 'math-u34-logistic', title: 'Logistic population', kind: 'numeric',
        gen(r) {
          const K = r.pick([500, 1000, 2000]), P0 = K / r.pick([10, 5, 4, 20]), rr = r.pick([0.2, 0.3, 0.5]), t = r.pick([2, 5, 10]);
          const A = (K - P0) / P0;
          const P = K / (1 + A * Math.exp(-rr * t));
          return {
            prompt: String.raw`A fish population in a farm pond follows the logistic model with carrying capacity $K = ${K}$, growth rate $r = ${rr}$ per year, and starting population ${fmt(P0)}. Find the population after ${t} years. Enter the population rounded to the nearest whole fish.`,
            answers: [ans('P', 'P', P, 'fish', { rel: 0.005 })],
            hints: [
              String.raw`$A = (K - P_0)/P_0 = (${K} - ${fmt(P0)})/${fmt(P0)}$.`,
              String.raw`$P(t) = \frac{K}{1 + Ae^{-rt}}$. Compute $e^{-${fmt(rr * t)}}$ first.`,
            ],
            solution: String.raw`<ol class="steps"><li>$A = ${fmt(A)}$.</li><li>$P(${t}) = \frac{${K}}{1 + ${fmt(A)}e^{-${fmt(rr * t)}}} \approx ${Math.round(P)}$.</li><li>Check: at $t=0$, $${K}/(1 + ${fmt(A)}) = ${fmt(P0)}$. ✓</li></ol>`,
          };
        } },
      { id: 'math-u34-mc', title: 'Concept check: applications', kind: 'mc',
        gen: mcPool([
          { q: 'In Newton’s law of cooling, what decays exponentially?', correct: 'the difference between the object’s temperature and the surroundings', wrong: ['the temperature itself, toward 0', 'the cooling constant k', 'the room temperature'], why: 'T − Tₐ = (T₀ − Tₐ)e^(−kt).' },
          { q: 'In a mixing tank, the salt leaving per minute equals…', correct: '(Q/V) × outflow rate', wrong: ['inflow concentration × outflow rate', 'Q × V', 'zero'], why: 'Outflow is at the tank’s current concentration.' },
          { q: 'In the logistic model, K is…', correct: 'the carrying capacity (the long-run population)', wrong: ['the starting population', 'the growth rate', 'the half-life'], why: 'P levels off at K.' },
          { q: 'A substance has a 5-hour half-life. After 15 hours, the fraction left is…', correct: '1/8', wrong: ['1/3', '1/6', '1/15'], why: 'Three half-lives: (1/2)³.' },
          { q: 'Milk’s temperature difference drops from 60 to 30 degrees in 10 minutes. In the next 10 minutes it drops to…', correct: '15 degrees', wrong: ['0 degrees', '20 degrees', '30 degrees'], why: 'Same fraction (1/2) every equal time step.' },
        ]) },
    ],
  },
  {
    num: 35, slug: 'de-second-order', title: 'Diff Eq: Second-Order Homogeneous Equations',
    blurb: 'Springs, suspensions and ringing circuits: the characteristic equation and its three cases.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Turn $ay'' + by' + cy = 0$ into a characteristic equation and solve it.</li>
<li>Write the general solution for distinct real, repeated, and complex roots.</li>
<li>Use two initial conditions to find the constants.</li>
</ul>
<h2>Hook</h2>
<p>Hit a bump with the livestock trailer and the suspension bounces, then settles. Tap a speaker cone and it rings for a moment. In an RLC circuit, current sloshes back and forth between the inductor and capacitor. Each is a <em>second</em>-order equation, because Newton’s law $F = ma$ involves acceleration, which is a second derivative.</p>
<h2>Intuition before symbols</h2>
<p>We need a function whose derivatives look like itself, so that $y''$, $y'$ and $y$ can cancel each other out. The exponential $e^{rt}$ is perfect: each derivative just multiplies it by $r$. So guess $y = e^{rt}$ and ask which $r$ values work. That turns calculus into a quadratic equation.</p>
<p>A quadratic has three possible outcomes, and each one means something physical:</p>
<ul>
<li>Two real roots: two decaying exponentials, so it settles without bouncing (overdamped).</li>
<li>One repeated root: the fastest settle without bouncing (critically damped).</li>
<li>Complex roots: it oscillates inside a shrinking envelope (underdamped). This is the bounce.</li>
</ul>
<h2>Formal ideas</h2>
<p>For $ay'' + by' + cy = 0$ (constants $a, b, c$, with $a\neq 0$), substitute $y = e^{rt}$. Since $y' = re^{rt}$ and $y'' = r^2e^{rt}$, dividing out $e^{rt}$ (never zero) leaves the <strong>characteristic equation</strong>:</p>
$$ar^2 + br + c = 0$$
<p>Its roots $r_1, r_2$ give the general solution, with constants $C_1, C_2$:</p>
<ul>
<li><strong>Distinct real roots</strong> ($b^2 - 4ac > 0$): $y = C_1e^{r_1t} + C_2e^{r_2t}$.</li>
<li><strong>Repeated root</strong> $r$ ($b^2 - 4ac = 0$): $y = (C_1 + C_2t)e^{rt}$. The extra $t$ is needed to get a second, different solution.</li>
<li><strong>Complex roots</strong> $r = \alpha \pm \beta i$ ($b^2 - 4ac < 0$): $y = e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$. Here $i = \sqrt{-1}$, $\alpha$ (alpha) is the real part and sets the decay, and $\beta$ (beta) is the angular frequency of the wiggle.</li>
</ul>
<p>Two constants need two facts, usually $y(0)$ and $y'(0)$: the starting position and starting velocity.</p>
<div class="example"><h3>Worked example 1: distinct roots and initial conditions</h3>
<p>Solve $y'' + 5y' + 6y = 0$ with $y(0) = 1$ and $y'(0) = 0$.</p>
<ol class="steps">
<li>Characteristic equation: $r^2 + 5r + 6 = 0$, which factors as $(r+2)(r+3) = 0$. Roots: $-2$ and $-3$.</li>
<li>General solution: $y = C_1e^{-2t} + C_2e^{-3t}$. Both terms decay, so there’s no bounce.</li>
<li>$y(0) = 1$ gives $C_1 + C_2 = 1$.</li>
<li>$y' = -2C_1e^{-2t} - 3C_2e^{-3t}$, so $y'(0) = 0$ gives $-2C_1 - 3C_2 = 0$.</li>
<li>Solve: from step 3, $C_1 = 1 - C_2$. Then $-2 + 2C_2 - 3C_2 = 0$, so $C_2 = -2$ and $C_1 = 3$.</li>
<li>Answer: $y = 3e^{-2t} - 2e^{-3t}$. Check: $y(0) = 3 - 2 = 1$. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: complex roots (a bounce)</h3>
<p>Solve $y'' + 2y' + 10y = 0$.</p>
<ol class="steps">
<li>$r^2 + 2r + 10 = 0$. Quadratic formula: $r = \frac{-2 \pm\sqrt{4 - 40}}{2} = -1 \pm 3i$.</li>
<li>So $\alpha = -1$ and $\beta = 3$.</li>
<li>$y = e^{-t}(C_1\cos 3t + C_2\sin 3t)$.</li>
<li>Read it: it wiggles at 3 radians per second, inside an envelope $e^{-t}$ that shrinks. That is a trailer bouncing and settling.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Root signs.</em> $r^2 - 5r + 6 = 0$ has roots $+2$ and $+3$ (growing!), not $-2$ and $-3$.</li>
<li><em>Repeated roots.</em> $C_1e^{rt} + C_2e^{rt}$ is really just one term. Use $(C_1 + C_2t)e^{rt}$.</li>
<li><em>Complex roots.</em> $\alpha$ keeps its sign (it is usually negative); $\beta$ is the positive number in front of $i$.</li>
<li><em>Plugging in initial conditions too early.</em> Write the general solution first, then differentiate, then plug in $t = 0$.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Guess $e^{rt}$ → characteristic equation $ar^2 + br + c = 0$.</li><li>Real roots: decays. Repeated: add a $t$. Complex $\alpha\pm\beta i$: oscillation in an $e^{\alpha t}$ envelope.</li><li>Two initial conditions fix $C_1$ and $C_2$.</li></ul>
`,
    problems: [
      { id: 'math-u12-char', title: 'Characteristic roots', kind: 'numeric',
        gen(r) {
          const r1 = r.int(-6, 2); let r2 = r.int(-6, 3); if (r2 === r1) r2 = r1 - 1;
          const lo = Math.min(r1, r2), hi = Math.max(r1, r2);
          const b = -(lo + hi), c = lo * hi;
          const de = poly([[1, "y''"], [b, "y'"], [c, 'y']]);
          return {
            prompt: String.raw`Find the roots of the characteristic equation for $${de} = 0$. Enter the smaller root $r_1$ and the larger root $r_2$.`,
            answers: [ans('r1', 'r_1', lo, ''), ans('r2', 'r_2', hi, '')],
            hints: [
              String.raw`Replace $y''$ with $r^2$, $y'$ with $r$, and $y$ with $1$: $${poly([[1, 'r^2'], [b, 'r'], [c, '']])} = 0$.`,
              String.raw`Factor: find two numbers that multiply to $${c}$ and add to $${b}$. The roots are those numbers with their signs flipped.`,
            ],
            solution: String.raw`<ol class="steps"><li>$${poly([[1, 'r^2'], [b, 'r'], [c, '']])} = ${lin(lo, 'r')}${lin(hi, 'r')} = 0$.</li><li>Roots: $r_1 = ${lo}$, $r_2 = ${hi}$.</li><li>General solution: $y = C_1e^{${lo}t} + C_2e^{${hi}t}$.</li></ol>`,
          };
        } },
      { id: 'math-u35-ivp', title: 'Initial-value problem: find C₁ and C₂', kind: 'numeric',
        gen(r) {
          const r1 = r.pick([-1, -2, -3]); let r2 = r.pick([-2, -3, -4, -5]); if (r2 === r1) r2 = r1 - 2;
          const C1 = r.int(-3, 4) || 2, C2 = r.int(-3, 3) || -1;
          const y0 = C1 + C2, v0 = r1 * C1 + r2 * C2;
          const de = poly([[1, "y''"], [-(r1 + r2), "y'"], [r1 * r2, 'y']]);
          return {
            prompt: String.raw`The general solution of $${de} = 0$ is $y = C_1e^{${cf(r1, 't')}} + C_2e^{${cf(r2, 't')}}$. Find the constants if $y(0) = ${y0}$ and $y'(0) = ${v0}$. Enter $C_1$ and $C_2$.`,
            answers: [ans('C1', 'C_1', C1, ''), ans('C2', 'C_2', C2, '')],
            hints: [
              String.raw`$y(0) = C_1 + C_2 = ${y0}$.`,
              String.raw`$y' = ${poly([[r1, 'C_1e^{' + cf(r1, 't') + '}'], [r2, 'C_2e^{' + cf(r2, 't') + '}']])}$, so $y'(0) = ${poly([[r1, 'C_1'], [r2, 'C_2']])} = ${v0}$.`,
              'Solve the two equations together (substitute C₁ = y(0) − C₂ into the second).',
            ],
            solution: String.raw`<ol class="steps"><li>$C_1 + C_2 = ${y0}$ and $${poly([[r1, 'C_1'], [r2, 'C_2']])} = ${v0}$.</li><li>Substitute $C_1 = ${y0} - C_2$: $${r1}(${y0} - C_2) ${sg(r2)}C_2 = ${v0}$, so $${cf(r2 - r1, 'C_2')} = ${v0 - r1 * y0}$ and $C_2 = ${C2}$.</li><li>$C_1 = ${y0} - (${C2}) = ${C1}$.</li></ol>`,
          };
        } },
      { id: 'math-u35-complex', title: 'Complex roots: decay and frequency', kind: 'numeric',
        gen(r) {
          const al = r.int(1, 4), be = r.int(1, 6);
          const b = 2 * al, c = al * al + be * be;
          return {
            prompt: String.raw`The equation $y'' + ${b}y' + ${c}y = 0$ has complex characteristic roots $r = \alpha \pm \beta i$. Enter $\alpha$ (the real part, with its sign) and $\beta$ (the positive frequency).`,
            answers: [ans('a', '\\alpha', -al, ''), ans('b', '\\beta', be, '')],
            hints: [
              String.raw`Quadratic formula on $r^2 + ${b}r + ${c} = 0$: $r = \frac{-${b} \pm \sqrt{${b * b} - ${4 * c}}}{2}$.`,
              String.raw`The square root of a negative number $-N$ is $\sqrt{N}\,i$.`,
              'α is the real part; β is the number multiplying i.',
            ],
            solution: String.raw`<ol class="steps"><li>Discriminant: $${b * b} - ${4 * c} = ${b * b - 4 * c}$, so $\sqrt{${b * b - 4 * c}} = ${2 * be}i$.</li><li>$r = \frac{-${b} \pm ${2 * be}i}{2} = ${-al} \pm ${cf(be, 'i')}$.</li><li>$\alpha = ${-al}$, $\beta = ${be}$: $y = e^{${cf(-al, 't')}}(C_1\cos ${cf(be, 't')} + C_2\sin ${cf(be, 't')})$, a decaying oscillation.</li></ol>`,
          };
        } },
      { id: 'math-u12-mc', title: 'Concept check: second-order DEs', kind: 'mc',
        gen: mcPool([
          { q: 'We try y = e^(rt) because…', correct: 'its derivatives are multiples of itself, so the terms can cancel', wrong: ['it is always positive', 'it is the only function with a derivative', 'it makes y″ = 0'], why: 'Each derivative multiplies by r, turning the DE into a quadratic.' },
          { q: 'Complex roots α ± βi with α < 0 mean the solution…', correct: 'oscillates while decaying', wrong: ['grows without bound', 'never crosses zero', 'is a straight line'], why: 'e^(αt) shrinks; cos and sin wiggle.' },
          { q: 'For a repeated root r, the general solution is…', correct: '(C₁ + C₂t)e^(rt)', wrong: ['C₁e^(rt) + C₂e^(rt)', 'C₁e^(rt)', 'C₁ cos rt + C₂ sin rt'], why: 'The factor t provides a second independent solution.' },
          { q: 'y″ − 5y′ + 6y = 0 has characteristic roots…', correct: '2 and 3', wrong: ['−2 and −3', '5 and 6', '1 and 6'], why: 'r² − 5r + 6 = (r − 2)(r − 3).' },
          { q: 'How many initial conditions does a second-order DE need for a unique solution?', correct: 'two (usually y(0) and y′(0))', wrong: ['one', 'three', 'none'], why: 'There are two constants, C₁ and C₂.' },
          { q: 'Discriminant b² − 4ac < 0 means the system is…', correct: 'underdamped (it oscillates)', wrong: ['overdamped', 'critically damped', 'not a second-order system'], why: 'Negative discriminant gives complex roots.' },
        ]) },
    ],
  },
  {
    num: 36, slug: 'de-nonhomogeneous', title: 'Diff Eq: Forced Systems, Springs & RLC Circuits',
    blurb: 'Undetermined coefficients, plus the shared math of a spring-mass system and an RLC circuit.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Split a solution into a natural response and a forced response.</li>
<li>Find a particular solution by undetermined coefficients (exponential and polynomial forcing).</li>
<li>Compute natural frequency and damping ratio for a spring-mass system or an RLC circuit.</li>
</ul>
<h2>Hook</h2>
<p>A speaker cone is pushed by the audio signal. A trailer rolls over a washboard gravel road. An RLC filter in a video switcher is driven by an incoming signal. In each case an outside force keeps pushing. The spring and the circuit obey <em>the same equation</em> with different letters. Learn it once and you can use it in both the circuits track and physics.</p>
<h2>Intuition before symbols</h2>
<p>The full response has two parts. The <strong>natural response</strong> is what the system does on its own: the ringing from last unit. With damping, it fades away. The <strong>forced response</strong> is the system following the push. It is what remains after the ringing dies out.</p>
<p>To find the forced part, make an educated guess shaped like the push. If you push with an exponential, the response is an exponential of the same kind. If you push with a straight line, the response is a straight line. Leave the coefficients unknown, plug in, and match. That is why it is called the method of <em>undetermined coefficients</em>.</p>
<h2>Formal ideas</h2>
<p>For $ay'' + by' + cy = g(t)$, the general solution is</p>
$$y = y_h + y_p$$
<p>where $y_h$ solves the equation with $g = 0$ (unit 35) and $y_p$ is any one particular solution of the full equation.</p>
<p><strong>Guesses for $y_p$:</strong></p>
<ul>
<li>$g = Fe^{kt}$: guess $y_p = Ae^{kt}$.</li>
<li>$g = mt + n$ (a line): guess $y_p = Pt + Q$.</li>
<li>$g = F\cos\omega t$ or $F\sin\omega t$: guess $y_p = A\cos\omega t + B\sin\omega t$ (you need both).</li>
<li>If your guess already solves the homogeneous equation, multiply it by $t$. This happens at <em>resonance</em>.</li>
</ul>
<p><strong>Spring-mass.</strong> $m x'' + c x' + k x = F(t)$, where $m$ is mass, $c$ is the damping coefficient (a shock absorber), and $k$ is spring stiffness. Define</p>
$$\omega_n = \sqrt{\frac{k}{m}}, \qquad \zeta = \frac{c}{2\sqrt{mk}}$$
<p>$\omega_n$ (omega-n) is the natural angular frequency in rad/s. $\zeta$ (zeta) is the damping ratio: $\zeta < 1$ underdamped (rings), $\zeta = 1$ critically damped, $\zeta > 1$ overdamped.</p>
<p><strong>Series RLC circuit.</strong> With charge $q$ on the capacitor, inductance $L$ (henries), resistance $R$ (ohms), capacitance $C$ (farads) and source voltage $E(t)$:</p>
$$L q'' + R q' + \frac{1}{C}q = E(t)$$
<p>It is the spring equation with $m \to L$, $c \to R$, $k \to 1/C$. So $\omega_0 = \dfrac{1}{\sqrt{LC}}$ and $\zeta = \dfrac{R}{2}\sqrt{\dfrac{C}{L}}$.</p>
<div class="example"><h3>Worked example 1: exponential forcing</h3>
<p>Find a particular solution of $y'' + 3y' + 2y = 12e^{t}$.</p>
<ol class="steps">
<li>The push is $e^t$, so guess $y_p = Ae^t$. Then $y_p' = Ae^t$ and $y_p'' = Ae^t$.</li>
<li>Plug in: $Ae^t + 3Ae^t + 2Ae^t = 6Ae^t$.</li>
<li>Match: $6A = 12$, so $A = 2$ and $y_p = 2e^t$.</li>
<li>Shortcut you can see now: $A = F/(k^2 + bk + c)$, the push divided by the characteristic polynomial at $r = k$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a straight-line push</h3>
<p>Find $y_p$ for $y'' + y' + 2y = 4t + 6$.</p>
<ol class="steps">
<li>Guess $y_p = Pt + Q$. Then $y_p' = P$ and $y_p'' = 0$.</li>
<li>Plug in: $0 + P + 2(Pt + Q) = 2Pt + (P + 2Q)$.</li>
<li>Match the $t$ terms: $2P = 4$, so $P = 2$.</li>
<li>Match the constants: $P + 2Q = 6$, so $Q = 2$. Answer: $y_p = 2t + 2$.</li>
</ol></div>
<div class="example"><h3>Worked example 3: an RLC filter</h3>
<p>A circuit has $L = 0.5$ H, $R = 2\ \Omega$, $C = 0.02$ F.</p>
<ol class="steps">
<li>$\omega_0 = 1/\sqrt{0.5 \times 0.02} = 1/\sqrt{0.01} = 10$ rad/s.</li>
<li>$\zeta = \frac{2}{2}\sqrt{0.02/0.5} = \sqrt{0.04} = 0.2$.</li>
<li>$\zeta < 1$, so this circuit rings: a sudden input produces a decaying oscillation near 10 rad/s.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Dropping the constant.</em> For a line push, guess $Pt + Q$, not just $Pt$.</li>
<li><em>Only a cosine.</em> A cosine push needs both cosine and sine in the guess, because derivatives swap them.</li>
<li><em>Resonance.</em> If the guess solves the homogeneous equation, the plug-in gives $0 = F$. Multiply the guess by $t$.</li>
<li><em>ζ formula mix-ups.</em> For springs it is $c/(2\sqrt{mk})$. For RLC it is $(R/2)\sqrt{C/L}$. Check that ζ has no units.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>$y = y_h + y_p$: natural ringing + forced following.</li><li>Guess $y_p$ shaped like the push; match coefficients.</li><li>Spring ↔ RLC: $m\leftrightarrow L$, $c\leftrightarrow R$, $k\leftrightarrow 1/C$.</li></ul>
`,
    problems: [
      { id: 'math-u36-exp', title: 'Particular solution: exponential push', kind: 'numeric',
        gen(r) {
          const k = r.pick([1, 2, -1, 3]), b = r.int(1, 5), c = r.int(1, 6);
          const P = k * k + b * k + c;
          const A = r.int(1, 4) * (P === 0 ? 1 : 1);
          const F = A * P;
          return {
            prompt: String.raw`Find the particular solution $y_p = Ae^{${cf(k, 't')}}$ of $y'' + ${b === 1 ? '' : b}y' + ${c}y = ${F}e^{${cf(k, 't')}}$. Enter $A$.`,
            answers: [ans('A', 'A', A, '')],
            hints: [
              String.raw`With $y_p = Ae^{${cf(k, 't')}}$: $y_p' = ${k}Ae^{${cf(k, 't')}}$ and $y_p'' = ${k * k}Ae^{${cf(k, 't')}}$.`,
              String.raw`Plug in and collect: $(${k * k} ${sg(b * k)} ${sg(c)})A = ${F}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Substitute: $${cf(k * k, 'A')} ${b * k < 0 ? '-' : '+'} ${cf(Math.abs(b * k), 'A')} + ${cf(c, 'A')} = ${cf(P, 'A')}$.</li><li>Match: $${cf(P, 'A')} = ${F}$, so $A = ${A}$.</li></ol>`,
          };
        } },
      { id: 'math-u36-poly', title: 'Particular solution: straight-line push', kind: 'numeric',
        gen(r) {
          const b = r.int(1, 4), c = r.pick([1, 2, 4]), P = r.int(-3, 4) || 1, Q = r.int(-3, 4);
          const m = c * P, n = b * P + c * Q;
          return {
            prompt: String.raw`Find the particular solution $y_p = Pt + Q$ of $y'' + ${b === 1 ? '' : b}y' + ${c === 1 ? '' : c}y = ${poly([[m, 't'], [n, '']])}$. Enter $P$ and $Q$.`,
            answers: [ans('P', 'P', P, ''), ans('Q', 'Q', Q, '')],
            hints: [
              String.raw`$y_p' = P$ and $y_p'' = 0$.`,
              String.raw`Plug in: $${b === 1 ? '' : b}P + ${c === 1 ? '' : c}(Pt + Q) = ${c === 1 ? '' : c}Pt + (${b === 1 ? '' : b}P + ${c === 1 ? '' : c}Q)$.`,
              'Match the t coefficients first to get P, then the constants to get Q.',
            ],
            solution: String.raw`<ol class="steps"><li>$t$ terms: $${cf(c, 'P')} = ${m}$, so $P = ${P}$.</li><li>Constants: $${poly([[b, 'P'], [c, 'Q']])} = ${n}$, so $${cf(c, 'Q')} = ${n} - ${par(b * P)} = ${n - b * P}$ and $Q = ${Q}$.</li><li>$y_p = ${poly([[P, 't'], [Q, '']])}$.</li></ol>`,
          };
        } },
      { id: 'math-u36-osc', title: 'Natural frequency & damping ratio', kind: 'numeric',
        gen(r) {
          if (r.next() < 0.5) {
            const m = r.pick([1, 2, 4, 0.5]), k = m * r.pick([4, 9, 16, 25, 36]), c = r.pick([0.5, 1, 2, 4, 8]);
            const wn = Math.sqrt(k / m), z = c / (2 * Math.sqrt(m * k));
            return {
              prompt: String.raw`A trailer suspension is modeled as a spring-mass system with mass ${qty(m * 100, 'kg')}, damping coefficient ${qty(c * 100, 'N·s/m')}, and spring stiffness ${qty(k * 100, 'N/m')}. Find the natural angular frequency $\omega_n$ in rad/s and the damping ratio $\zeta$. Enter $\omega_n$ and $\zeta$.`,
              answers: [ans('w', '\\omega_n', wn, 'rad/s', { rel: 0.01 }), ans('z', '\\zeta', z, '', { rel: 0.01 })],
              hints: [String.raw`$\omega_n = \sqrt{k/m}$.`, String.raw`$\zeta = c/(2\sqrt{mk})$. Compute $\sqrt{mk}$ first.`, 'ζ < 1 means it bounces before settling.'],
              solution: String.raw`<ol class="steps"><li>$\omega_n = \sqrt{${fmt(k * 100)}/${fmt(m * 100)}} = ${fmt(wn)}$ rad/s.</li><li>$\zeta = ${fmt(c * 100)}/(2\sqrt{${fmt(m * k * 10000)}}) = ${fmt(z)}$.</li><li>${z < 1 ? 'Underdamped: it bounces before settling.' : z === 1 ? 'Critically damped.' : 'Overdamped: it settles without bouncing.'}</li></ol>`,
            };
          }
          const L = r.pick([0.1, 0.5, 1, 2]), C = r.pick([0.01, 0.02, 0.05, 0.001]), R = r.pick([1, 2, 5, 10, 20]);
          const w0 = 1 / Math.sqrt(L * C), z = (R / 2) * Math.sqrt(C / L);
          return {
            prompt: String.raw`A series RLC circuit has inductance ${qty(L, 'H')}, resistance ${qty(R, 'Ω')}, and capacitance ${qty(C, 'F')}. Find the natural angular frequency $\omega_0$ in rad/s and the damping ratio $\zeta$. Enter $\omega_0$ and $\zeta$.`,
            answers: [ans('w', '\\omega_0', w0, 'rad/s', { rel: 0.01 }), ans('z', '\\zeta', z, '', { rel: 0.01 })],
            hints: [String.raw`$\omega_0 = 1/\sqrt{LC}$. Multiply $L$ and $C$ first.`, String.raw`$\zeta = \frac{R}{2}\sqrt{C/L}$.`, 'Same math as a spring: L acts like mass, R like damping, 1/C like stiffness.'],
            solution: String.raw`<ol class="steps"><li>$LC = ${fmt(L * C)}$, so $\omega_0 = 1/\sqrt{${fmt(L * C)}} = ${fmt(w0)}$ rad/s.</li><li>$\zeta = \frac{${R}}{2}\sqrt{${fmt(C)}/${fmt(L)}} = ${fmt(z)}$.</li><li>${z < 1 ? 'Underdamped: the circuit rings.' : 'Overdamped or critical: no ringing.'}</li></ol>`,
          };
        } },
      { id: 'math-u36-mc', title: 'Concept check: forced systems', kind: 'mc',
        gen: mcPool([
          { q: 'The general solution of a forced linear DE is…', correct: 'y_h + y_p (natural response + one particular solution)', wrong: ['y_p only', 'y_h only', 'y_h × y_p'], why: 'Linearity lets the two parts add.' },
          { q: 'For y″ + 4y = 3t + 1, a good guess for y_p is…', correct: 'Pt + Q', wrong: ['Pt', 'A e^t', 'A cos 2t'], why: 'Match the shape of the push, including the constant.' },
          { q: 'For forcing F cos(ωt), the guess should include…', correct: 'both A cos ωt and B sin ωt', wrong: ['only A cos ωt', 'only A sin ωt', 'A e^(ωt)'], why: 'Derivatives turn cosines into sines and back.' },
          { q: 'In the RLC–spring analogy, inductance L plays the role of…', correct: 'mass m', wrong: ['damping c', 'stiffness k', 'force F'], why: 'L q″ matches m x″.' },
          { q: 'A damping ratio ζ = 0.2 means…', correct: 'underdamped: it oscillates as it settles', wrong: ['overdamped: no oscillation', 'critically damped', 'it grows without bound'], why: 'ζ < 1 means underdamped.' },
          { q: 'Plugging your guess in gives 0 = F. What happened?', correct: 'the guess solves the homogeneous equation (resonance); multiply it by t', wrong: ['the DE has no solution', 'F must be zero', 'you should drop the forcing'], why: 'This is the resonance case.' },
        ]) },
    ],
  },
  {
    num: 37, slug: 'de-laplace', title: 'Diff Eq: Laplace Transforms',
    blurb: 'Turn a differential equation into algebra, solve, and translate back.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Say what the Laplace transform does and compute simple transforms from a table.</li>
<li>Transform derivatives, including the initial conditions.</li>
<li>Solve an initial-value problem: transform, solve the algebra, split by partial fractions, transform back.</li>
</ul>
<h2>Hook</h2>
<p>Electrical engineers solve circuit equations with Laplace transforms every day. They are especially good when a switch flips or a signal turns on suddenly, and they bring in the initial conditions automatically. It ties together three earlier units: improper integrals (24), partial fractions (22), and second-order DEs (35).</p>
<h2>Intuition before symbols</h2>
<p>The Laplace transform is a translator. It turns a function of time $t$ into a function of a new variable $s$. The magic is that in the “s-world,” taking a derivative becomes <em>multiplying by s</em>. So a differential equation becomes an algebra equation.</p>
<p>The plan has three steps: translate the DE into the s-world, solve with algebra, then translate back with a table. It is like converting a recipe to metric to do the math, then converting back to cups.</p>
<h2>Formal ideas</h2>
<p>The Laplace transform of $f(t)$, for $t \ge 0$, is the improper integral</p>
$$F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st}f(t)\,dt$$
<p>The curly $\mathcal{L}$ just stands for “Laplace transform of.” We write lowercase for the time function and uppercase for its transform: $y(t) \leftrightarrow Y(s)$. The $e^{-st}$ factor is a fading weight; it is what makes the integral converge.</p>
<p><strong>Core table</strong> (valid for $s$ large enough):</p>
<ul>
<li>$1 \to \dfrac{1}{s}$, and $t \to \dfrac{1}{s^2}$.</li>
<li>$e^{at} \to \dfrac{1}{s-a}$. So $e^{-2t} \to \dfrac{1}{s+2}$.</li>
<li>$\sin bt \to \dfrac{b}{s^2+b^2}$, and $\cos bt \to \dfrac{s}{s^2+b^2}$.</li>
</ul>
<p><strong>Linearity:</strong> constants come along, and sums transform piece by piece: $\mathcal{L}\{3f + 2g\} = 3F + 2G$.</p>
<p><strong>Derivatives</strong> (this is where the initial conditions come in). The rule comes from integration by parts (unit 22): the boundary term at $t=0$ leaves behind $y(0)$.</p>
$$\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - s\,y(0) - y'(0)$$
<div class="example"><h3>Worked example 1: one transform from the definition</h3>
<p>Show that $\mathcal{L}\{e^{-2t}\} = \frac{1}{s+2}$.</p>
<ol class="steps">
<li>$\int_0^\infty e^{-st}e^{-2t}\,dt = \int_0^\infty e^{-(s+2)t}\,dt$. Exponents add.</li>
<li>That is the decay integral from unit 24 with $k = s+2$, so it equals $\frac{1}{s+2}$ (as long as $s > -2$, so it really decays).</li>
</ol></div>
<div class="example"><h3>Worked example 2: a full solve</h3>
<p>Solve $y'' + 3y' + 2y = 0$ with $y(0) = 1$ and $y'(0) = 0$.</p>
<ol class="steps">
<li>Transform each term: $\big(s^2Y - s\cdot 1 - 0\big) + 3\big(sY - 1\big) + 2Y = 0$.</li>
<li>Collect the $Y$ terms: $Y(s^2 + 3s + 2) = s + 3$.</li>
<li>Solve the algebra: $Y = \dfrac{s+3}{(s+1)(s+2)}$.</li>
<li>Partial fractions by cover-up: at $s = -1$, $\frac{-1+3}{-1+2} = 2$. At $s = -2$, $\frac{-2+3}{-2+1} = -1$. So $Y = \frac{2}{s+1} - \frac{1}{s+2}$.</li>
<li>Translate back with the table: $y = 2e^{-t} - e^{-2t}$.</li>
<li>Check: $y(0) = 2 - 1 = 1$ ✓ and $y'(0) = -2 + 2 = 0$ ✓.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Sign in the exponential rule.</em> $e^{at} \to 1/(s - a)$, so $e^{-3t} \to 1/(s+3)$.</li>
<li><em>Dropping initial values.</em> $\mathcal{L}\{y'\}$ is $sY - y(0)$, not just $sY$.</li>
<li><em>Forgetting a constant.</em> $\mathcal{L}\{5\} = 5/s$, not $1/s$.</li>
<li><em>Cover-up roots.</em> For the factor $(s+2)$, plug in $s = -2$.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>Laplace turns derivatives into multiplication by $s$.</li><li>Transform → solve for $Y(s)$ → partial fractions → table back.</li><li>Initial conditions enter through the derivative rules.</li></ul>
`,
    problems: [
      { id: 'math-u37-eval', title: 'Evaluate a transform', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 6), B = r.int(1, 5), k = r.int(1, 4), C = r.int(0, 4), s = r.int(1, 4);
          const F = (A ? A / s : 0) + B / (s + k) + (C ? C / (s * s) : 0);
          const f = poly([[A, ''], [C, 't']]);
          const ft = (f === '0' ? '' : f + ' + ') + `${B === 1 ? '' : B}e^{${cf(-k, 't')}}`;
          return {
            prompt: String.raw`Let $f(t) = ${ft}$. Use the Laplace table to find $F(s)$, then evaluate it at $s = ${s}$. Enter $F(${s})$ (a fraction is fine).`,
            answers: [ans('F', 'F(s)', F, '', { rel: 0.005 })],
            hints: [
              String.raw`Transform each piece separately: $1 \to 1/s$, $t \to 1/s^2$, $e^{at} \to 1/(s-a)$.`,
              String.raw`So $e^{${cf(-k, 't')}} \to 1/(s+${k})$. Keep the constants in front.`,
              String.raw`Plug in $s = ${s}$ and add.`,
            ],
            solution: String.raw`<ol class="steps"><li>$F(s) = ${[A ? String.raw`\frac{${A}}{s}` : '', C ? String.raw`\frac{${C}}{s^2}` : '', String.raw`\frac{${B}}{s+${k}}`].filter(Boolean).join(' + ')}$.</li><li>At $s=${s}$: $${[A ? String.raw`\frac{${A}}{${s}}` : '', C ? String.raw`\frac{${C}}{${s * s}}` : '', String.raw`\frac{${B}}{${s + k}}`].filter(Boolean).join(' + ')} \approx ${fmt(F)}$.</li></ol>`,
          };
        } },
      { id: 'math-u37-solve', title: 'Solve an IVP with Laplace', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 3); let b = r.int(2, 5); if (b === a) b = a + 1;
          const A = r.int(-3, 4) || 1, B = r.int(-3, 3) || 2;
          const y0 = A + B, v0 = -a * A - b * B;
          const de = poly([[1, "y''"], [a + b, "y'"], [a * b, 'y']]);
          const numS = poly([[y0, 's'], [v0 + (a + b) * y0, '']]);
          return {
            prompt: String.raw`Use Laplace transforms to solve $${de} = 0$ with $y(0) = ${y0}$ and $y'(0) = ${v0}$. The solution has the form $y = Ae^{${cf(-a, 't')}} + Be^{${cf(-b, 't')}}$. Enter $A$ and $B$.`,
            answers: [ans('A', 'A', A, ''), ans('B', 'B', B, '')],
            hints: [
              String.raw`Transform: $(s^2Y - ${par(y0)}s - ${par(v0)}) + ${a + b}(sY - ${par(y0)}) + ${a * b}Y = 0$.`,
              String.raw`Solve: $Y = \dfrac{${numS}}{(s+${a})(s+${b})}$.`,
              String.raw`Cover-up: $A$ comes from plugging $s = -${a}$ into $\frac{${numS}}{s+${b}}$; $B$ from $s = -${b}$ into $\frac{${numS}}{s+${a}}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$Y(s^2 + ${a + b}s + ${a * b}) = ${numS}$, so $Y = \frac{${numS}}{(s+${a})(s+${b})}$.</li><li>$A$: at $s=-${a}$, $\frac{${y0 * -a + v0 + (a + b) * y0}}{${b - a}} = ${A}$. $B$: at $s=-${b}$, $\frac{${y0 * -b + v0 + (a + b) * y0}}{${a - b}} = ${B}$.</li><li>$y = ${poly([[A, 'e^{' + cf(-a, 't') + '}'], [B, 'e^{' + cf(-b, 't') + '}']])}$. Check: $y(0) = ${y0}$ ✓.</li></ol>`,
          };
        } },
      { id: 'math-u37-mc', title: 'Concept check: Laplace', kind: 'mc',
        gen: mcPool([
          { q: 'The Laplace transform of e^(−4t) is…', correct: '1/(s + 4)', wrong: ['1/(s − 4)', '−4/s', 's/(s + 4)'], why: 'e^(at) → 1/(s − a) with a = −4.' },
          { q: 'L{y′} equals…', correct: 'sY − y(0)', wrong: ['sY', 'Y/s', 'sY + y(0)'], why: 'Integration by parts puts the initial value in.' },
          { q: 'The main advantage of Laplace transforms for DEs is…', correct: 'derivatives become multiplication by s, so the DE becomes algebra', wrong: ['they remove the need for initial conditions', 'they only work for first-order DEs', 'they make every answer a constant'], why: 'Solve algebra in s, then translate back.' },
          { q: 'L{7} equals…', correct: '7/s', wrong: ['7', '1/s', '7s'], why: 'Linearity: 7 · (1/s).' },
          { q: 'After solving for Y(s) as a fraction, the usual next step is…', correct: 'partial fractions, then the table', wrong: ['differentiate Y', 'set s = 0', 'multiply by e^(st)'], why: 'Split into simple pieces you can look up.' },
        ]) },
    ],
  },
  {
    num: 38, slug: 'de-systems', title: 'Diff Eq: Systems & the Phase Plane',
    blurb: 'Two quantities changing together: eigenvalues decide whether things settle, spiral, or run away.',
    level: 'de',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Write a linear system $\mathbf{x}' = A\mathbf{x}$ and rewrite a second-order DE as a system.</li>
<li>Find eigenvalues of a 2×2 matrix from its trace and determinant.</li>
<li>Classify the origin as a node, saddle, spiral, or center from the eigenvalues.</li>
</ul>
<h2>Hook</h2>
<p>Foxes and chickens: more chickens feed more foxes, and more foxes mean fewer chickens. Two water tanks drain into each other. The capacitor voltage and inductor current in an RLC circuit push on each other. In each case two quantities change <em>together</em>. Instead of one curve, we watch a point move in a plane.</p>
<h2>Intuition before symbols</h2>
<p>The <strong>state</strong> is a point $(x, y)$: for example, the trailer’s position and its velocity. The system gives an arrow at every point telling where the state moves next. Following the arrows draws a <strong>trajectory</strong>. The picture of all trajectories is the <strong>phase plane</strong>.</p>
<p>For linear systems, there are special straight-line directions. Along them the arrow points straight along the line, so the motion just stretches or shrinks by a factor of $e^{\lambda t}$. Those numbers $\lambda$ are the <strong>eigenvalues</strong>. Their signs tell the whole story: negative means the motion shrinks toward the origin, positive means it grows away, and complex means it spins.</p>
<h2>Formal ideas</h2>
<p>A 2×2 linear system:</p>
$$x' = ax + by, \quad y' = cx + dy, \qquad\text{or}\qquad \mathbf{x}' = A\mathbf{x},\ \ A = \begin{pmatrix} a & b\\ c & d\end{pmatrix}$$
<p><strong>Eigenvalues</strong> $\lambda$ (lambda) are the roots of $\det(A - \lambda I) = 0$. Here $I$ is the identity matrix, so $A - \lambda I$ just means “subtract $\lambda$ from each diagonal entry of $A$.” For a 2×2 matrix this becomes</p>
$$\lambda^2 - (\operatorname{tr}A)\,\lambda + \det A = 0, \qquad \operatorname{tr}A = a + d,\ \ \det A = ad - bc$$
<p>The trace “tr” is the sum of the diagonal. The determinant “det” is $ad - bc$.</p>
<p><strong>Classification of the origin:</strong></p>
<ul>
<li>Both real and negative: <strong>stable node</strong> (a sink). Everything flows in.</li>
<li>Both real and positive: <strong>unstable node</strong> (a source). Everything flows out.</li>
<li>Real with opposite signs: <strong>saddle</strong>. In along one line, out along the other.</li>
<li>Complex $\alpha \pm \beta i$ with $\alpha < 0$: <strong>stable spiral</strong>. With $\alpha > 0$: <strong>unstable spiral</strong>. With $\alpha = 0$: <strong>center</strong> (closed loops).</li>
</ul>
<p><strong>From a second-order DE.</strong> For $y'' + by' + cy = 0$, let $x_1 = y$ (position) and $x_2 = y'$ (velocity). Then $x_1' = x_2$ and $x_2' = -cx_1 - bx_2$. Its eigenvalues are exactly the characteristic roots from unit 35.</p>
<div class="example"><h3>Worked example 1: a saddle</h3>
<p>$A = \begin{pmatrix} 1 & 2\\ 2 & 1\end{pmatrix}$.</p>
<ol class="steps">
<li>Trace $= 1 + 1 = 2$. Determinant $= 1\cdot 1 - 2\cdot 2 = -3$.</li>
<li>$\lambda^2 - 2\lambda - 3 = 0$, which factors as $(\lambda - 3)(\lambda + 1) = 0$. So $\lambda = 3$ and $\lambda = -1$.</li>
<li>Opposite signs: a saddle. Trajectories come in along one direction and get flung out along the other.</li>
<li>Shortcut: a negative determinant always means a saddle.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a stable spiral</h3>
<p>$A = \begin{pmatrix} -1 & 2\\ -2 & -1\end{pmatrix}$.</p>
<ol class="steps">
<li>Trace $= -2$. Determinant $= (-1)(-1) - (2)(-2) = 1 + 4 = 5$.</li>
<li>$\lambda^2 + 2\lambda + 5 = 0$, so $\lambda = \frac{-2 \pm\sqrt{4 - 20}}{2} = -1 \pm 2i$.</li>
<li>Complex with negative real part: a stable spiral. The state circles in toward the origin, like a damped spring seen in the position–velocity plane.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><em>Determinant sign.</em> It is $ad - bc$. With negative entries, use parentheses: $(-1)(-1) - (2)(-2)$.</li>
<li><em>Characteristic sign.</em> The equation is $\lambda^2 - (\text{tr})\lambda + \det = 0$: <strong>minus</strong> the trace.</li>
<li><em>Classifying by the imaginary part.</em> For spirals, stability depends on the <strong>real</strong> part $\alpha$.</li>
<li><em>Mixing up eigenvalues and eigenvectors.</em> Eigenvalues are numbers (rates). Eigenvectors are the straight-line directions.</li>
</ul></div>
<h2>Takeaways</h2>
<ul class="takeaways"><li>State = point in the phase plane; the system gives its velocity arrow.</li><li>$\lambda^2 - (\text{tr})\lambda + \det = 0$.</li><li>Signs of the (real parts of the) eigenvalues decide sink, source, saddle, or spiral.</li></ul>
`,
    problems: [
      { id: 'math-u38-eig', title: 'Eigenvalues of a 2×2 system', kind: 'numeric',
        gen(r) {
          const l1 = r.int(-5, 3); let l2 = r.int(-5, 4); if (l2 === l1) l2 = l1 + 2;
          // A = P diag(l1,l2) P^-1 with P = [[1,1],[1,2]]
          const a = 2 * l1 - l2, b = l2 - l1, c = 2 * l1 - 2 * l2, d = 2 * l2 - l1;
          const lo = Math.min(l1, l2), hi = Math.max(l1, l2);
          const tr = a + d, det = a * d - b * c;
          return {
            prompt: String.raw`Find the eigenvalues of the system $x' = ${poly([[a, 'x'], [b, 'y']])}$, $y' = ${poly([[c, 'x'], [d, 'y']])}$. Enter the smaller eigenvalue $\lambda_1$ and the larger $\lambda_2$.`,
            answers: [ans('l1', '\\lambda_1', lo, ''), ans('l2', '\\lambda_2', hi, '')],
            hints: [
              String.raw`The matrix is $\begin{pmatrix} ${a} & ${b}\\ ${c} & ${d}\end{pmatrix}$. Trace $= a + d$; determinant $= ad - bc$.`,
              String.raw`Solve $\lambda^2 - (\text{trace})\lambda + \det = 0$.`,
            ],
            solution: String.raw`<ol class="steps"><li>Trace $= ${a} ${sg(d)} = ${tr}$. Determinant $= (${a})(${d}) - (${b})(${c}) = ${det}$.</li><li>$\lambda^2 ${sg(-tr)}\lambda ${sg(det)} = 0$ factors as $${lin(lo, '\\lambda')}${lin(hi, '\\lambda')} = 0$.</li><li>$\lambda_1 = ${lo}$, $\lambda_2 = ${hi}$. ${lo < 0 && hi < 0 ? 'Both negative: stable node.' : lo > 0 ? 'Both positive: unstable node.' : lo < 0 && hi > 0 ? 'Opposite signs: saddle.' : 'One eigenvalue is zero: a line of equilibria.'}</li></ol>`,
          };
        } },
      { id: 'math-u38-spiral', title: 'Spiral: decay rate and turning speed', kind: 'numeric',
        gen(r) {
          const al = r.pick([-3, -2, -1, 1, 2]), be = r.int(1, 5);
          const tr = 2 * al, det = al * al + be * be;
          return {
            prompt: String.raw`For the system $x' = ${poly([[al, 'x'], [be, 'y']])}$, $y' = ${poly([[-be, 'x'], [al, 'y']])}$, the eigenvalues are complex, $\lambda = \alpha \pm \beta i$. Enter $\alpha$ (the real part, with its sign) and $\beta$ (positive).`,
            answers: [ans('a', '\\alpha', al, ''), ans('b', '\\beta', be, '')],
            hints: [
              String.raw`Trace $= ${al} + ${par(al)} = ${tr}$. Determinant $= (${al})(${al}) - (${be})(${-be}) = ${det}$.`,
              String.raw`Solve $\lambda^2 ${sg(-tr)}\lambda + ${det} = 0$ with the quadratic formula.`,
              'The real part decides in or out; β is how fast it turns, in radians per unit time.',
            ],
            solution: String.raw`<ol class="steps"><li>$\lambda^2 ${sg(-tr)}\lambda + ${det} = 0$.</li><li>$\lambda = \frac{${tr} \pm \sqrt{${tr * tr} - ${4 * det}}}{2} = ${al} \pm ${cf(be, 'i')}$.</li><li>$\alpha = ${al}$, $\beta = ${be}$: ${al < 0 ? 'a stable spiral (it winds inward)' : 'an unstable spiral (it winds outward)'}.</li></ol>`,
          };
        } },
      { id: 'math-u38-classify', title: 'Classify the phase portrait', kind: 'mc',
        gen(r) {
          const kinds = ['stable node (sink)', 'unstable node (source)', 'saddle', 'stable spiral', 'unstable spiral', 'center'];
          const kind = r.pick(kinds);
          let a, b, c, d, why;
          if (kind === 'stable spiral' || kind === 'unstable spiral' || kind === 'center') {
            const al = kind === 'center' ? 0 : (kind === 'stable spiral' ? -r.int(1, 3) : r.int(1, 3));
            const be = r.int(1, 4), s = r.int(1, 2);
            a = al; d = al; b = s * be; c = -be; // eigenvalues al ± be·sqrt(s)·i
            const tr = a + d, det = a * d - b * c;
            why = `Trace ${tr}, determinant ${det}. The discriminant ${tr * tr - 4 * det} is negative, so the eigenvalues are complex with real part ${tr / 2}: ${kind}.`;
          } else {
            let l1, l2;
            if (kind === 'stable node (sink)') { l1 = -r.int(1, 3); l2 = l1 - r.int(1, 3); }
            else if (kind === 'unstable node (source)') { l1 = r.int(1, 3); l2 = l1 + r.int(1, 3); }
            else { l1 = -r.int(1, 4); l2 = r.int(1, 4); }
            a = 2 * l1 - l2; b = l2 - l1; c = 2 * l1 - 2 * l2; d = 2 * l2 - l1;
            why = `Trace ${a + d}, determinant ${a * d - b * c}. The eigenvalues are ${Math.min(l1, l2)} and ${Math.max(l1, l2)}: ${kind}.`;
          }
          const wrong = r.shuffle(kinds.filter((k) => k !== kind)).slice(0, 3);
          return mcChoice(r, {
            q: String.raw`Classify the equilibrium at the origin for $x' = ${poly([[a, 'x'], [b, 'y']])}$, $y' = ${poly([[c, 'x'], [d, 'y']])}$.`,
            correct: kind, wrong, why,
            hints: [String.raw`Compute the trace $a + d$ and determinant $ad - bc$.`, String.raw`Solve $\lambda^2 - (\text{tr})\lambda + \det = 0$. Complex roots give spirals or a center; real roots give nodes or a saddle.`, 'Stability depends on the sign of the real part.'],
          });
        } },
      { id: 'math-u38-mc', title: 'Concept check: systems', kind: 'mc',
        gen: mcPool([
          { q: 'A 2×2 system has a negative determinant. The origin is…', correct: 'a saddle', wrong: ['a stable node', 'a center', 'an unstable spiral'], why: 'det = λ₁λ₂ < 0 means real eigenvalues of opposite signs.' },
          { q: 'Eigenvalues −1 ± 3i mean the origin is…', correct: 'a stable spiral', wrong: ['an unstable spiral', 'a saddle', 'a center'], why: 'Complex with negative real part.' },
          { q: 'Rewriting y″ + 4y′ + 3y = 0 as a system with x₁ = y, x₂ = y′ gives x₂′ =…', correct: '−3x₁ − 4x₂', wrong: ['x₁', '3x₁ + 4x₂', '−4x₁ − 3x₂'], why: 'y″ = −3y − 4y′.' },
          { q: 'The trace of the matrix with rows (2, 5) and (1, −3) is…', correct: '−1', wrong: ['−1 − 5', '11', '6'], why: 'Trace = 2 + (−3) = −1.' },
          { q: 'Purely imaginary eigenvalues ±2i give…', correct: 'a center: closed loops around the origin', wrong: ['a stable node', 'a saddle', 'an unstable node'], why: 'Real part zero: no growth, no decay, just circling.' },
        ]) },
    ],
  },
];

module.exports = units;
