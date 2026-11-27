'use strict';
/**
 * Math track, first half: College Algebra review (units 1–3), Precalculus (4–11), Calculus 1 (12–19).
 * Units 20–38 (Calc 2, Calc 3, Differential Equations) live in ./_calc2_de.js.
 * Convention: String.raw with SINGLE backslashes for KaTeX. Quantities in prose use plain words or qty().
 * Old ids math-u1-* … math-u6-* are kept where the concept survives. New ids use math-n<unit>-*.
 * Do NOT use math-u7-* … math-u12-*: the second half reuses those.
 */
const { fmt, ans, mcPool } = require('../../helpers');

// ---------- small formatting helpers ----------
// Polynomial from coefficients, highest degree first: polyS([2,-3,1]) -> "2x^2-3x+1"
function polyS(coeffs, v = 'x') {
  const deg = coeffs.length - 1;
  let s = '';
  coeffs.forEach((c, i) => {
    if (c === 0) return;
    const p = deg - i;
    const abs = Math.abs(c);
    const sign = c < 0 ? '-' : (s ? '+' : '');
    const coef = (abs === 1 && p > 0) ? '' : fmt(abs);
    const vv = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
    s += sign + coef + vv;
  });
  return s || '0';
}
const lin = (m, b, v = 'x') => polyS([m, b], v);
// "+ 3" / "- 3" for gluing a constant onto an expression
const plus = (n) => (n < 0 ? `-${fmt(-n)}` : `+${fmt(n)}`);
// wrap negatives in parentheses for substitution
const pr = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));

const units = [
  // =====================================================================
  // COLLEGE ALGEBRA REVIEW (1–3)
  // =====================================================================
  {
    num: 1, slug: 'alg-functions', level: 'alg',
    title: 'Algebra Review: Functions, Graphs & Lines',
    blurb: 'What a function really is, how to read f(x), and what slope and a vertex tell you.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain in your own words what a function is and what $f(x)$ means.</li>
<li>Find the slope of a line from two points and say what the number means.</li>
<li>Find the vertex of a parabola and explain why it sits where it does.</li>
</ul>
<h2>Hook</h2>
<p>On the farm, the feed you buy depends on how many goats you have. Your camera battery's charge depends on how many minutes you have been recording. Each time, one quantity <strong>depends on</strong> another. Calculus is the study of how those dependencies <em>change</em>. Before we can talk about change, we need a clean language for "depends on." That language is the function.</p>
<h2>Intuition before symbols</h2>
<p>Think of a function as a machine. You drop in an input. The machine follows a rule. Out comes <strong>exactly one</strong> output. If the same input could give two different outputs, you could not trust the machine, so we do not call it a function.</p>
<p>A <strong>line</strong> is the simplest machine: every time the input goes up by 1, the output changes by the same amount. That fixed amount is the <strong>slope</strong>. It is a rate, like "2 pounds of feed per goat."</p>
<p>A <strong>parabola</strong> (the U-shaped graph of a quadratic) is the next simplest. It goes down and then up (or up and then down). The turning point is called the <strong>vertex</strong>. Turning points matter because they are where things are biggest or smallest. Later, calculus will find them for any shape.</p>
<h2>Formal ideas</h2>
<p><strong>Function notation.</strong> We write $f(x)$, read "f of x." Here $f$ is the name of the rule and $x$ is the input. So $f(x)$ means "the output when the input is $x$." It does <em>not</em> mean $f$ times $x$.</p>
<p><strong>Lines.</strong> A line can be written $y=mx+b$. The number $m$ is the slope, and $b$ is the $y$-intercept (the output when $x=0$). Given two points $(x_1,y_1)$ and $(x_2,y_2)$, the slope is</p>
$$m=\frac{y_2-y_1}{x_2-x_1}=\frac{\text{rise}}{\text{run}}.$$
<p>The symbol $\Delta$ (Greek capital delta) means "change in," so you will also see $m=\Delta y/\Delta x$.</p>
<p><strong>Parabolas.</strong> A quadratic has the form $y=ax^2+bx+c$ with $a\ne 0$. If $a>0$ it opens upward (a valley). If $a<0$ it opens downward (a hill). The vertex is at</p>
$$x=-\frac{b}{2a}.$$
<p>Why there? A parabola is symmetric. Its two halves mirror each other across a vertical line, and the vertex sits on that mirror line. The formula $-b/(2a)$ is simply where that mirror line falls. You will prove it with calculus in Unit 16.</p>
<div class="example"><h3>Worked example 1: reading a function</h3>
<p>The rule $f(x)=2x+3$ gives the pounds of feed for $x$ goats (2 pounds each, plus 3 pounds of waste). How much for 4 goats?</p>
<ol class="steps">
<li>The question asks for $f(4)$. That means "replace every $x$ with 4."</li>
<li>$f(4)=2(4)+3=8+3=11$.</li>
<li>Interpret it: 4 goats need 11 pounds. The slope 2 says each extra goat adds 2 pounds.</li>
</ol></div>
<div class="example"><h3>Worked example 2: slope and vertex</h3>
<p>(a) Find the slope through $(1,2)$ and $(4,11)$. (b) Find the vertex of $g(x)=x^2-4x+1$.</p>
<ol class="steps">
<li>(a) Rise: $11-2=9$. Run: $4-1=3$. Keep the same order (second point minus first) on top and bottom.</li>
<li>Slope: $m=9/3=3$. The output climbs 3 for every 1 step right.</li>
<li>(b) Match $x^2-4x+1$ to $ax^2+bx+c$: $a=1$, $b=-4$, $c=1$. Notice $b$ is <em>negative</em> 4. The sign comes along.</li>
<li>$x=-b/(2a)=-(-4)/(2\cdot1)=4/2=2$.</li>
<li>The height there is $g(2)=4-8+1=-3$. So the vertex is $(2,-3)$, the bottom of the valley because $a>0$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Reading $f(x)$ as multiplication.</strong> $f(3)$ is "the output at 3," never "$f$ times 3."</li>
<li><strong>Mixing the order in the slope.</strong> If you do $y_2-y_1$ on top, you must do $x_2-x_1$ on the bottom. Mixing gives the wrong sign.</li>
<li><strong>Dropping the sign of $b$.</strong> In $x^2-4x+1$, $b=-4$, so $-b=+4$. Write $b$ down with its sign before you plug in.</li>
</ul></div>
<ul class="takeaways"><li>A function gives exactly one output for each input.</li><li>Slope is a rate: output change per unit of input.</li><li>The vertex of a parabola is on its line of symmetry, $x=-b/(2a)$.</li></ul>
`,
    problems: [
      { id: 'math-u1-eval', title: 'Evaluate a function', kind: 'numeric',
        gen(r) {
          const m = r.int(1, 5), b = r.int(-5, 8), x = r.int(-3, 6);
          const y = m * x + b;
          return {
            prompt: String.raw`A rule is given by $f(x)=${lin(m, b)}$. Find the output when the input is ${x}. Enter the value of $f(${x})$.`,
            answers: [ans('y', 'f(x)', y, '')],
            hints: [String.raw`$f(${x})$ means "replace every $x$ with ${x}." It is not multiplication.`, String.raw`Compute $${m}\cdot ${pr(x)}$ first, then add ${b}.`],
            solution: String.raw`<ol class="steps"><li>Substitute: $f(${x})=${m}\cdot${pr(x)}${plus(b)}$.</li><li>Multiply: $${m * x}${plus(b)}$.</li><li>Add: $f(${x})=${y}$.</li></ol>`,
          };
        } },
      { id: 'math-u1-slope', title: 'Slope between two points', kind: 'numeric',
        gen(r) {
          const x1 = r.int(-3, 3), y1 = r.int(-5, 5), x2 = x1 + r.int(1, 4), y2 = y1 + r.int(-6, 6);
          const m = (y2 - y1) / (x2 - x1);
          return {
            prompt: String.raw`A line passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. Find its slope $m$. Enter $m$ as a fraction or a decimal.`,
            answers: [ans('m', 'm', m, '')],
            hints: ['Slope is rise over run: the change in y divided by the change in x.', String.raw`Use the same order on top and bottom: $(${y2}-${pr(y1)})/(${x2}-${pr(x1)})$.`],
            solution: String.raw`<ol class="steps"><li>Rise: $${y2}-${pr(y1)}=${y2 - y1}$.</li><li>Run: $${x2}-${pr(x1)}=${x2 - x1}$.</li><li>$m=${y2 - y1}/${x2 - x1}=${fmt(m)}$. ${m > 0 ? 'Positive: the line climbs to the right.' : m < 0 ? 'Negative: the line falls to the right.' : 'Zero: the line is flat.'}</li></ol>`,
          };
        } },
      { id: 'math-u1-vertex', title: 'Vertex of a parabola', kind: 'numeric',
        gen(r) {
          const a = r.pick([1, 2, -1, -2]), b = r.pick([-8, -6, -4, -2, 2, 4, 6, 8]), c = r.int(-5, 5);
          const xv = -b / (2 * a);
          return {
            prompt: String.raw`The parabola is $y=${polyS([a, b, c])}$. Find the $x$-coordinate of its vertex (its turning point). Enter that $x$ value.`,
            answers: [ans('x', 'x', xv, '')],
            hints: [String.raw`First write down $a$ and $b$ with their signs: $a=${a}$, $b=${b}$.`, String.raw`The vertex is on the mirror line $x=-b/(2a)$.`],
            solution: String.raw`<ol class="steps"><li>$a=${a}$, $b=${b}$.</li><li>$x=-b/(2a)=-${pr(b)}/(2\cdot${pr(a)})=${fmt(-b)}/${2 * a}$.</li><li>$x=${fmt(xv)}$. The parabola opens ${a > 0 ? 'up, so this is the lowest point' : 'down, so this is the highest point'}.</li></ol>`,
          };
        } },
      { id: 'math-u1-mc', title: 'Concept check: functions', kind: 'mc',
        gen: mcPool([
          { q: 'What does $f(5)$ mean?', correct: 'The output of the rule f when the input is 5', wrong: ['f multiplied by 5', 'The input that makes the output 5', 'The slope of f at 5'], why: 'Function notation names an output. f(5) is "what comes out when 5 goes in."' },
          { q: 'Which of these is NOT a function?', correct: 'A rule where the input 2 can give either 3 or 7', wrong: ['A rule where every input gives its double', 'A rule where every input gives 4', 'A rule where 1 and 2 both give 5'], why: 'A function must give exactly one output for each input. Two inputs sharing an output is fine.' },
          { q: 'A feed rule has slope 2.5 pounds per goat. What does that tell you?', correct: 'Each extra goat adds 2.5 pounds of feed', wrong: ['Every goat eats 2.5 goats', 'The total feed is always 2.5 pounds', 'Feed doubles with each goat'], why: 'Slope is a rate: change in output per one unit of input.' },
          { q: 'The parabola $y=-x^2+6x$ has $a=-1$. What is true of its vertex?', correct: 'It is the highest point, because the parabola opens down', wrong: ['It is the lowest point', 'There is no vertex', 'It is at x = -3'], why: 'a < 0 makes a hill. The vertex x = -6/(2·(-1)) = 3 is the top.' },
        ]) },
    ],
  },
  {
    num: 2, slug: 'alg-equations', level: 'alg',
    title: 'Algebra Review: Equations & Systems',
    blurb: 'Solve equations by keeping them balanced, and solve two equations at once by elimination.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Solve a linear equation and explain why each step is allowed.</li>
<li>Solve a system of two equations in two unknowns by elimination.</li>
<li>Check an answer by plugging it back in.</li>
</ul>
<h2>Hook</h2>
<p>When an engineer checks that a trailer hitch will hold, she writes "forces left = forces right" and "forces up = forces down." That is two equations with two unknown forces. When you split a budget between two kinds of feed, you get the same thing. Every science and engineering course leans on this skill, so it must be automatic.</p>
<h2>Intuition before symbols</h2>
<p>An equation is a <strong>balance scale</strong>. The equals sign says both sides weigh the same. You may do anything you like to one side, as long as you do the same thing to the other side. Then the scale stays balanced. Solving means using those moves to leave $x$ alone on one side.</p>
<p>A <strong>system</strong> is two balance scales that share the same unknowns. Each equation alone has endless solutions (a whole line of them). Together, they usually agree on just one point: where the two lines cross.</p>
<h2>Formal ideas</h2>
<p><strong>Allowed moves</strong> (they keep the solution the same): add or subtract the same number on both sides; multiply or divide both sides by the same <em>nonzero</em> number.</p>
<p><strong>Undo in reverse order.</strong> In $3x+5=20$, the rule did "times 3, then plus 5." To undo it, go backward: subtract 5, then divide by 3.</p>
<p><strong>Elimination.</strong> Given two equations, add or subtract them (after scaling if needed) so that one unknown cancels. Then you have one equation in one unknown.</p>
<div class="example"><h3>Worked example 1: one equation</h3>
<p>Solve $3x+5=20$.</p>
<ol class="steps">
<li>The rule did "times 3, then plus 5." Undo the last step first: subtract 5 from both sides. $3x=15$.</li>
<li>Now undo "times 3": divide both sides by 3. $x=5$.</li>
<li>Check: $3(5)+5=20$. ✓ Always check. It takes five seconds.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a system</h3>
<p>Solve $2x+y=7$ and $x-y=2$.</p>
<ol class="steps">
<li>Look for a variable that is easy to cancel. The first has $+y$ and the second has $-y$. Adding them will cancel $y$.</li>
<li>Add left sides and right sides: $(2x+y)+(x-y)=7+2$, so $3x=9$.</li>
<li>Divide by 3: $x=3$.</li>
<li>Put $x=3$ into either equation to find $y$. Using $x-y=2$: $3-y=2$, so $y=1$.</li>
<li>Check in the <em>other</em> equation: $2(3)+1=7$. ✓</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Doing a move to only one side.</strong> Say the move out loud: "subtract 5 from <em>both</em> sides."</li>
<li><strong>Dividing only one term.</strong> From $3x=15+6$, divide the whole right side: $x=21/3=7$. Do not divide just the 15.</li>
<li><strong>Checking in the same equation you used.</strong> That only proves your arithmetic. Check in the other equation to catch real errors.</li>
</ul></div>
<ul class="takeaways"><li>An equation is a balance: same move on both sides.</li><li>Undo operations in reverse order.</li><li>Elimination cancels one unknown, then you solve for the other.</li></ul>
`,
    problems: [
      { id: 'math-u2-linear', title: 'Solve a linear equation', kind: 'numeric',
        gen(r) {
          const a = r.int(2, 9), x = r.int(-5, 8), b = r.int(-10, 10) || 3, c = a * x + b;
          return {
            prompt: String.raw`Solve the equation $${a}x${plus(b)}=${c}$ for $x$. Enter the value of $x$.`,
            answers: [ans('x', 'x', x, '')],
            hints: [String.raw`Undo the ${b < 0 ? 'subtraction' : 'addition'} first: ${b < 0 ? 'add ' + (-b) + ' to' : 'subtract ' + b + ' from'} both sides.`, String.raw`Then divide both sides by ${a}.`],
            solution: String.raw`<ol class="steps"><li>${b < 0 ? 'Add ' + (-b) + ' to' : 'Subtract ' + b + ' from'} both sides: $${a}x=${c - b}$.</li><li>Divide both sides by ${a}: $x=${x}$.</li><li>Check: $${a}\cdot${pr(x)}${plus(b)}=${c}$ ✓</li></ol>`,
          };
        } },
      { id: 'math-u2-sys', title: 'Solve a 2×2 system', kind: 'numeric',
        gen(r) {
          const x = r.int(1, 6), y = r.int(-3, 6);
          const c1 = 2 * x + y, c2 = x - y;
          return {
            prompt: String.raw`Solve the system of two equations: $2x+y=${c1}$ and $x-y=${c2}$. Enter the value of $x$.`,
            answers: [ans('x', 'x', x, '')],
            hints: [String.raw`One equation has $+y$ and the other has $-y$. What happens if you add the two equations?`, String.raw`Adding gives $3x=${c1 + c2}$.`],
            solution: String.raw`<ol class="steps"><li>Add the equations so $y$ cancels: $3x=${c1}+${pr(c2)}=${c1 + c2}$.</li><li>Divide by 3: $x=${x}$.</li><li>Back-substitute into $x-y=${c2}$: $y=${y}$. Check: $2(${x})+${pr(y)}=${c1}$ ✓</li></ol>`,
          };
        } },
      { id: 'math-u2-mc', title: 'Concept check: equations', kind: 'mc',
        gen: mcPool([
          { q: 'Why may you subtract 5 from both sides of an equation?', correct: 'Doing the same thing to both sides keeps them equal', wrong: ['Because 5 is a small number', 'Because subtraction always simplifies', 'You may only subtract from the left side'], why: 'An equation is a balance. Equal changes on both sides keep it balanced.' },
          { q: 'To solve $4x-7=13$, which step comes first?', correct: 'Add 7 to both sides', wrong: ['Divide both sides by 4', 'Subtract 13 from both sides', 'Multiply both sides by 7'], why: 'Undo in reverse order. The rule did "times 4, then minus 7," so undo the minus 7 first.' },
          { q: 'What does the solution of a system of two linear equations represent on a graph?', correct: 'The point where the two lines cross', wrong: ['The slope of the first line', 'The y-intercept of both lines', 'The area between the lines'], why: 'The solution satisfies both equations, so it lies on both lines.' },
          { q: 'You solved a system and got x = 3, y = 1 using the first equation. How should you check?', correct: 'Plug x = 3, y = 1 into the second equation', wrong: ['Plug them into the first equation again', 'Graph only one line', 'No check is needed'], why: 'Checking in the other equation catches mistakes that the first one cannot.' },
        ]) },
    ],
  },
  {
    num: 3, slug: 'alg-exp-log', level: 'alg',
    title: 'Algebra Review: Exponents & Logarithms',
    blurb: 'Exponent rules from scratch, and logarithms as the question "what power?"',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use the exponent rules and explain why each one is true.</li>
<li>Read $\log_b(n)$ as a question and answer it.</li>
<li>Know that $\ln$ means log base $e$.</li>
</ul>
<h2>Hook</h2>
<p>A litter of piglets doubles its weight in a few weeks. A charged capacitor in a camera flash drains by the same fraction each millisecond. Money in savings grows by a percent each year. Anything that changes by a <strong>fixed multiple</strong> is exponential. Logarithms are how you ask "how long until…?" for these stories. Both show up all through calculus and differential equations.</p>
<h2>Intuition before symbols</h2>
<p>An exponent is a count of repeated multiplication. $2^3$ means "multiply three 2s": $2\cdot2\cdot2=8$. The rules are just bookkeeping about counting factors.</p>
<p>A logarithm reverses the question. Instead of "what is 2 to the 3rd?" it asks "2 to <em>what power</em> gives 8?" The answer, 3, is $\log_2(8)$. A log is an exponent you are looking for.</p>
<h2>Formal ideas</h2>
<p><strong>Notation.</strong> In $a^n$, $a$ is the <em>base</em> and $n$ is the <em>exponent</em> (or power).</p>
<p><strong>Product rule:</strong> $a^m\cdot a^n=a^{m+n}$. Why: $m$ factors of $a$, then $n$ more, is $m+n$ factors.</p>
<p><strong>Power rule:</strong> $(a^m)^n=a^{mn}$. Why: $n$ groups, each with $m$ factors.</p>
<p><strong>Quotient rule:</strong> $a^m/a^n=a^{m-n}$. Why: factors on top and bottom cancel in pairs. This also explains $a^0=1$ (everything cancels) and $a^{-n}=1/a^n$.</p>
<p><strong>Logarithm:</strong> $\log_b(n)=k$ means exactly the same as $b^k=n$. The base $b$ must be positive and not 1.</p>
<p><strong>Natural log:</strong> $\ln x$ means $\log_e x$, where $e\approx2.718$ is a special constant. You will see why $e$ is special in Unit 14: $e^x$ is the one function whose rate of change equals itself.</p>
<p><strong>Log rules</strong> (they mirror exponent rules): $\log(xy)=\log x+\log y$, $\log(x/y)=\log x-\log y$, and $\log(x^p)=p\log x$.</p>
<div class="example"><h3>Worked example 1: simplify</h3>
<p>Simplify $\dfrac{3^5\cdot3^2}{3^4}$.</p>
<ol class="steps">
<li>Top: same base, multiplying, so add exponents: $3^{5+2}=3^7$.</li>
<li>Divide by $3^4$: same base, dividing, so subtract: $3^{7-4}=3^3$.</li>
<li>$3^3=27$. Sanity check by counting: seven 3s on top, four on the bottom, three left over.</li>
</ol></div>
<div class="example"><h3>Worked example 2: evaluate a log</h3>
<p>Find $\log_5(125)$.</p>
<ol class="steps">
<li>Turn it into a question: "5 to what power gives 125?"</li>
<li>Try powers: $5^1=5$, $5^2=25$, $5^3=125$. ✓</li>
<li>So $\log_5(125)=3$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Multiplying exponents when you should add.</strong> $2^3\cdot2^4=2^7$, not $2^{12}$. Count the factors if you are unsure.</li>
<li><strong>Combining different bases.</strong> $2^3\cdot3^2$ does not simplify to $6^5$. The rules need the same base.</li>
<li><strong>Splitting a log of a sum.</strong> $\log(x+y)$ is <em>not</em> $\log x+\log y$. The rule is for a product, $\log(xy)$.</li>
</ul></div>
<ul class="takeaways"><li>Exponents count repeated factors; the rules are counting shortcuts.</li><li>$\log_b(n)$ asks "b to what power gives n?"</li><li>$\ln$ is the log with base $e\approx2.718$.</li></ul>
`,
    problems: [
      { id: 'math-u3-exp', title: 'Combine exponents', kind: 'numeric',
        gen(r) {
          const a = r.int(2, 7), m = r.int(2, 6), n = r.int(1, 5), d = r.int(1, 4);
          const k = m + n - d;
          return {
            prompt: String.raw`Write $\dfrac{${a}^{${m}}\cdot ${a}^{${n}}}{${a}^{${d}}}$ as a single power $${a}^{k}$. Enter the exponent $k$.`,
            answers: [ans('k', 'k', k, '')],
            hints: ['Same base multiplied: add the exponents. Same base divided: subtract.', String.raw`Top first: ${m} + ${n}. Then subtract ${d}.`],
            solution: String.raw`<ol class="steps"><li>Top: $${a}^{${m}+${n}}=${a}^{${m + n}}$.</li><li>Divide: $${a}^{${m + n}-${d}}=${a}^{${k}}$.</li><li>$k=${k}$.</li></ol>`,
          };
        } },
      { id: 'math-u3-log', title: 'Evaluate a logarithm', kind: 'numeric',
        gen(r) {
          const b = r.pick([2, 3, 4, 5, 10]), k = r.int(-2, 4), n = b ** k;
          const nS = k < 0 ? String.raw`\frac{1}{${b ** -k}}` : String(n);
          return {
            prompt: String.raw`Evaluate $\log_{${b}}\left(${nS}\right)$. Enter the value.`,
            answers: [ans('x', 'x', k, '')],
            hints: [String.raw`Ask the question: "${b} to what power gives this number?"`, k < 0 ? String.raw`A fraction $1/${b ** -k}$ means a negative power: $${b}^{-p}=1/${b}^{p}$.` : String.raw`List the powers of ${b}: ${b}, ${b * b}, ${b ** 3}, …`],
            solution: String.raw`<ol class="steps"><li>We need $${b}^{k}=${nS}$.</li><li>Since $${b}^{${k}}=${nS}$, the answer is $k=${k}$.</li></ol>`,
          };
        } },
      { id: 'math-u3-mc', title: 'Concept check: exponents and logs', kind: 'mc',
        gen: mcPool([
          { q: '$\\ln x$ is the logarithm with which base?', correct: '$e\\approx 2.718$', wrong: ['10', '2', '$\\pi$'], why: 'ln is the natural logarithm, base e.' },
          { q: 'What does $\\log_b(b^x)$ equal?', correct: '$x$', wrong: ['$b$', '0', '$b^x$'], why: 'log base b asks "b to what power?" Here the power is x.' },
          { q: 'Why is $a^m\\cdot a^n=a^{m+n}$?', correct: 'm factors of a followed by n more factors is m + n factors', wrong: ['Because exponents always add', 'Because a times a is 2a', 'It is only true when m = n'], why: 'The rule is counting factors.' },
          { q: 'Which statement is FALSE?', correct: '$\\log(x+y)=\\log x+\\log y$', wrong: ['$\\log(xy)=\\log x+\\log y$', '$\\log(x^3)=3\\log x$', '$a^0=1$ for $a\\ne0$'], why: 'The log of a SUM does not split. Only the log of a product does.' },
        ]) },
    ],
  },
  // =====================================================================
  // PRECALCULUS (4–11)
  // =====================================================================
  {
    num: 4, slug: 'pre-functions', level: 'precalc',
    title: 'Precalc: Transformations, Composition & Inverses',
    blurb: 'Shift and stretch graphs, chain functions together, and run a function backward.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Predict how $f(x-h)+k$ and $a\,f(x)$ move and stretch a graph.</li>
<li>Evaluate a composition $f(g(x))$ inside-out.</li>
<li>Find an inverse function and explain what it undoes.</li>
</ul>
<h2>Hook</h2>
<p>In video editing you take a clip and slide it later on the timeline, raise its volume, or speed it up. You are not changing the clip's shape, only moving and stretching it. Graphs work the same way. And when you pipe a camera into a converter, then into a recorder, the signal passes through one device after another. That chain is called <strong>composition</strong>. Calculus uses both ideas constantly, especially the chain rule in Unit 14.</p>
<h2>Intuition before symbols</h2>
<p><strong>Shifts.</strong> Adding a number <em>outside</em> the function, $f(x)+3$, adds 3 to every output, so the graph moves <strong>up</strong> 3. Changing the input, $f(x-2)$, is sneakier. The graph moves <strong>right</strong> 2. Why right? The new function reaches each old output when $x-2$ equals the old input, which happens 2 units later. Think "the clip now starts 2 seconds late."</p>
<p><strong>Composition.</strong> $f(g(x))$ means "do $g$ first, then feed its output into $f$." Work from the inside out, like opening nested boxes.</p>
<p><strong>Inverse.</strong> An inverse runs the machine backward. If $f$ turns 3 into 11, then the inverse turns 11 back into 3.</p>
<h2>Formal ideas</h2>
<p><strong>Transformations of $y=f(x)$.</strong></p>
<ul>
<li>$y=f(x)+k$: shift up by $k$ (down if $k<0$).</li>
<li>$y=f(x-h)$: shift right by $h$ (left if $h<0$).</li>
<li>$y=a\,f(x)$: vertical stretch by factor $a$. If $a<0$ the graph also flips upside down.</li>
</ul>
<p><strong>Composition.</strong> $(f\circ g)(x)=f(g(x))$. The small circle $\circ$ is read "composed with." Order matters: usually $f(g(x))\ne g(f(x))$.</p>
<p><strong>Inverse.</strong> The inverse of $f$ is written $f^{-1}$. It satisfies $f^{-1}(f(x))=x$. Careful: the $-1$ here is <em>not</em> an exponent. $f^{-1}(x)$ does not mean $1/f(x)$.</p>
<p><strong>How to find an inverse:</strong> write $y=f(x)$, solve for $x$ in terms of $y$, then rename. A function has an inverse only if it never gives the same output twice (it passes the "horizontal line test").</p>
<div class="example"><h3>Worked example 1: transform a graph</h3>
<p>Describe $y=(x-3)^2+1$ compared with $y=x^2$. Where is the vertex?</p>
<ol class="steps">
<li>Inside, $x$ was replaced with $x-3$. That shifts the graph right 3 (the "late start").</li>
<li>Outside, $+1$ was added. That shifts it up 1.</li>
<li>The vertex of $x^2$ was $(0,0)$. It moves to $(3,1)$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: compose and invert</h3>
<p>Let $f(x)=2x+1$ and $g(x)=x^2$. Find $f(g(3))$ and $g(f(3))$. Then find $f^{-1}(x)$.</p>
<ol class="steps">
<li>$f(g(3))$: inside first, $g(3)=9$. Then $f(9)=2\cdot9+1=19$.</li>
<li>$g(f(3))$: inside first, $f(3)=7$. Then $g(7)=49$. Different! Order matters.</li>
<li>Inverse: write $y=2x+1$. Solve for $x$: $y-1=2x$, so $x=(y-1)/2$.</li>
<li>Rename: $f^{-1}(x)=(x-1)/2$. Check: $f(3)=7$ and $f^{-1}(7)=(7-1)/2=3$ ✓. The inverse undoes "times 2, plus 1" by doing "minus 1, divide by 2," in reverse order.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Shifting the wrong way.</strong> $f(x-3)$ moves <em>right</em>, not left. Test one point: the old vertex at $x=0$ now happens when $x-3=0$, at $x=3$.</li>
<li><strong>Composing outside-in.</strong> In $f(g(x))$, $g$ acts first. Always start with the innermost function.</li>
<li><strong>Treating $f^{-1}$ as $1/f$.</strong> The inverse undoes $f$. The reciprocal is a different thing.</li>
</ul></div>
<ul class="takeaways"><li>Outside changes move up/down; inside changes move left/right, opposite to the sign.</li><li>$f(g(x))$: do $g$ first.</li><li>$f^{-1}$ undoes $f$; find it by solving for $x$.</li></ul>
`,
    problems: [
      { id: 'math-n4-compose', title: 'Evaluate a composition', kind: 'numeric',
        gen(r) {
          const m = r.int(2, 5), b = r.int(-4, 6), c = r.int(-3, 4), x = r.int(-3, 3);
          const g = x * x + c, val = m * g + b;
          return {
            prompt: String.raw`Let $f(x)=${lin(m, b)}$ and $g(x)=${polyS([1, 0, c])}$. Find $f(g(${x}))$. Enter the value.`,
            answers: [ans('v', 'f(g(x))', val, '')],
            hints: [String.raw`Work inside-out: find $g(${x})$ first.`, String.raw`$g(${x})=${g}$. Now feed ${g} into $f$.`],
            solution: String.raw`<ol class="steps"><li>Inside: $g(${x})=${pr(x)}^2${c ? plus(c) : ''}=${g}$.</li><li>Outside: $f(${g})=${m}\cdot${pr(g)}${plus(b)}=${val}$.</li></ol>`,
          };
        } },
      { id: 'math-n4-inverse', title: 'Use an inverse function', kind: 'numeric',
        gen(r) {
          const m = r.int(2, 6), b = r.int(-8, 8) || 2, x = r.int(-4, 6), y = m * x + b;
          return {
            prompt: String.raw`Let $f(x)=${lin(m, b)}$. Find $f^{-1}(${y})$, the input that $f$ turns into ${y}. Enter the value.`,
            answers: [ans('x', 'x', x, '')],
            hints: [String.raw`$f^{-1}(${y})$ answers: "which $x$ gives $f(x)=${y}$?"`, String.raw`Solve $${lin(m, b)}=${y}$.`],
            solution: String.raw`<ol class="steps"><li>Set $${lin(m, b)}=${y}$.</li><li>Undo ${b < 0 ? 'minus ' + (-b) : 'plus ' + b}: $${m}x=${y - b}$.</li><li>Divide by ${m}: $x=${x}$. So $f^{-1}(${y})=${x}$. Check: $f(${x})=${y}$ ✓</li></ol>`,
          };
        } },
      { id: 'math-n4-mc', title: 'Concept check: transformations', kind: 'mc',
        gen: mcPool([
          { q: 'Compared with $y=x^2$, the graph of $y=(x+4)^2$ is…', correct: 'shifted left 4', wrong: ['shifted right 4', 'shifted up 4', 'stretched by 4'], why: 'Inside changes move opposite to the sign. The vertex now happens when x + 4 = 0, at x = −4.' },
          { q: 'Compared with $y=f(x)$, the graph of $y=f(x)-5$ is…', correct: 'shifted down 5', wrong: ['shifted right 5', 'shifted left 5', 'flipped upside down'], why: 'Subtracting outside lowers every output by 5.' },
          { q: 'In $f(g(x))$, which function acts first?', correct: '$g$', wrong: ['$f$', 'Both at once', 'It depends on which is larger'], why: 'Work inside-out: g acts on x, then f acts on that result.' },
          { q: 'What does $f^{-1}(x)$ mean?', correct: 'The function that undoes f', wrong: ['$1/f(x)$', '$-f(x)$', 'f evaluated at −1'], why: 'The −1 is notation for inverse, not an exponent.' },
          { q: 'The graph of $y=-2f(x)$ compared with $y=f(x)$ is…', correct: 'stretched vertically by 2 and flipped upside down', wrong: ['shifted down 2', 'shifted left 2', 'shrunk by half'], why: 'Multiplying outputs by −2 doubles their size and flips their sign.' },
        ]) },
    ],
  },
  {
    num: 5, slug: 'pre-poly-rational', level: 'precalc',
    title: 'Precalc: Polynomial & Rational Functions',
    blurb: 'Zeros and factoring, end behavior, and where rational functions blow up.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find the zeros of a factored polynomial and explain why factoring finds them.</li>
<li>Predict the end behavior of a polynomial from its leading term.</li>
<li>Find vertical and horizontal asymptotes of a rational function.</li>
</ul>
<h2>Hook</h2>
<p>Suppose you sell goat milk soap. Profit might be a polynomial in the number of bars: a little loss at first (setup costs), then profit, then loss again if you flood the market. The <strong>zeros</strong> are your break-even points. And when you split a fixed load of hay among $n$ animals, each gets $H/n$. That is a rational function, and it shows what happens as $n$ grows or shrinks toward zero.</p>
<h2>Intuition before symbols</h2>
<p><strong>Zeros.</strong> If two numbers multiply to zero, at least one of them must be zero. That one fact is why factoring works. Once a polynomial is written as a product, each factor tells you a zero.</p>
<p><strong>End behavior.</strong> For huge $x$, the highest power drowns out everything else. When $x=1000$, $x^3$ is a billion, while $5x$ is only 5000. So far out, a polynomial acts like its leading term.</p>
<p><strong>Rational functions</strong> are fractions of polynomials. Dividing by something close to zero makes a huge number. So wherever the bottom hits zero (and the top doesn't), the graph shoots up or down toward a vertical line called a <strong>vertical asymptote</strong>. Far out, the graph may level off toward a horizontal line, the <strong>horizontal asymptote</strong>.</p>
<h2>Formal ideas</h2>
<p><strong>Polynomial:</strong> a sum of terms $a_n x^n+\dots+a_1x+a_0$ with whole-number powers. The <em>degree</em> $n$ is the highest power. The <em>leading coefficient</em> $a_n$ is the number in front of it. (Subscripts like $a_n$ just label the coefficients.)</p>
<p><strong>Zero:</strong> an input $r$ with $p(r)=0$. If $p(x)=(x-r)\cdot(\text{other stuff})$, then $r$ is a zero.</p>
<p><strong>Rational function:</strong> $R(x)=\dfrac{p(x)}{q(x)}$ with polynomials $p$ and $q$.</p>
<ul>
<li>Vertical asymptote at $x=c$ when $q(c)=0$ but $p(c)\ne0$.</li>
<li>Horizontal asymptote: compare degrees. If top and bottom have the same degree, it is $y=$ (ratio of leading coefficients). If the bottom's degree is bigger, it is $y=0$. If the top's is bigger, there is none.</li>
</ul>
<div class="example"><h3>Worked example 1: zeros</h3>
<p>Find the zeros of $p(x)=x^2-5x+6$.</p>
<ol class="steps">
<li>Factor. We want two numbers that multiply to $+6$ and add to $-5$. Those are $-2$ and $-3$. So $p(x)=(x-2)(x-3)$.</li>
<li>A product is zero only if a factor is zero. So $x-2=0$ or $x-3=0$.</li>
<li>Zeros: $x=2$ and $x=3$. Check: $p(2)=4-10+6=0$ ✓.</li>
</ol></div>
<div class="example"><h3>Worked example 2: asymptotes</h3>
<p>Find the asymptotes of $R(x)=\dfrac{6x+1}{2x-4}$.</p>
<ol class="steps">
<li>Vertical: set the bottom to zero. $2x-4=0$ gives $x=2$. The top at 2 is $13\ne0$, so $x=2$ is a vertical asymptote.</li>
<li>Horizontal: top and bottom both have degree 1. For huge $x$, $R\approx 6x/2x=3$.</li>
<li>So the graph levels off near $y=3$ far to the left and right.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Sign flip on zeros.</strong> The factor $(x-3)$ gives the zero $x=+3$, not $-3$. Solve $x-3=0$ to be sure.</li>
<li><strong>Setting the top to zero for vertical asymptotes.</strong> Zeros of the <em>top</em> are where the graph crosses the axis. Zeros of the <em>bottom</em> are where it blows up.</li>
<li><strong>Using the constant terms for the horizontal asymptote.</strong> Far out, only the leading terms matter.</li>
</ul></div>
<ul class="takeaways"><li>Factor, then set each factor to zero.</li><li>Far out, a polynomial behaves like its leading term.</li><li>Bottom equals zero → vertical asymptote. Compare degrees → horizontal asymptote.</li></ul>
`,
    problems: [
      { id: 'math-n5-zero', title: 'Larger zero of a quadratic', kind: 'numeric',
        gen(r) {
          let r1 = r.int(-6, 6), r2 = r.int(-6, 6);
          if (r1 === r2) r2 = r1 + 2;
          const b = -(r1 + r2), c = r1 * r2, big = Math.max(r1, r2);
          return {
            prompt: String.raw`The polynomial is $p(x)=${polyS([1, b, c])}$. It has two zeros. Find the larger zero. Enter that $x$ value.`,
            answers: [ans('x', 'x', big, '')],
            hints: [String.raw`Look for two numbers that multiply to ${c} and add to ${b}.`, 'Write p(x) as (x − r)(x − s); the zeros are r and s.'],
            solution: String.raw`<ol class="steps"><li>Two numbers with product ${c} and sum ${b}: ${-r1} and ${-r2}.</li><li>So $p(x)=(${lin(1, -r1)})(${lin(1, -r2)})$.</li><li>Zeros: $x=${r1}$ and $x=${r2}$. The larger is ${big}.</li></ol>`,
          };
        } },
      { id: 'math-n5-hasym', title: 'Horizontal asymptote', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 9), b = r.int(-5, 5), c = r.int(1, 5), d = r.int(-6, 6) || 1;
          return {
            prompt: String.raw`Find the horizontal asymptote of $R(x)=\dfrac{${lin(a, b)}}{${lin(c, d)}}$. Enter the number $L$ in $y=L$, as a fraction or decimal.`,
            answers: [ans('L', 'L', a / c, '')],
            hints: ['For very large x, only the leading terms matter.', String.raw`Compare $${a}x$ with $${c === 1 ? '' : c}x$.`],
            solution: String.raw`<ol class="steps"><li>Both top and bottom have degree 1.</li><li>For huge $x$: $R\approx\frac{${a}x}{${c}x}=\frac{${a}}{${c}}$.</li><li>$L=${fmt(a / c)}$.</li></ol>`,
          };
        } },
      { id: 'math-n5-mc', title: 'Concept check: polynomials and rationals', kind: 'mc',
        gen: mcPool([
          { q: 'Why does factoring help find zeros?', correct: 'A product is zero only when one of its factors is zero', wrong: ['Factoring makes the numbers smaller', 'Factors are always zeros', 'It removes the x terms'], why: 'This "zero product property" turns one hard equation into easy ones.' },
          { q: 'For very large $x$, $p(x)=-2x^3+50x^2+7$ behaves like…', correct: '$-2x^3$, so it heads down to negative infinity', wrong: ['$50x^2$, so it heads up', '7, so it levels off', '$x^2$'], why: 'The leading term eventually dominates.' },
          { q: 'Where is the vertical asymptote of $R(x)=\\dfrac{x+1}{x-4}$?', correct: '$x=4$', wrong: ['$x=-1$', '$x=-4$', '$y=1$'], why: 'The bottom is zero at x = 4 while the top is 5, so R blows up there.' },
          { q: 'What is the horizontal asymptote of $R(x)=\\dfrac{5}{x^2+1}$?', correct: '$y=0$', wrong: ['$y=5$', '$y=1$', 'There is none'], why: 'The bottom grows without bound while the top stays 5, so R shrinks toward 0.' },
          { q: 'The factor $(x+6)$ of a polynomial gives which zero?', correct: '$x=-6$', wrong: ['$x=6$', '$x=0$', '$x=1/6$'], why: 'Solve x + 6 = 0.' },
        ]) },
    ],
  },
  {
    num: 6, slug: 'pre-exp-log-models', level: 'precalc',
    title: 'Precalc: Exponential & Log Modeling',
    blurb: 'Growth and decay by a fixed percent, half-life, and solving for time with logs.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Build an exponential model from a starting amount and a growth or decay rate.</li>
<li>Use half-life and doubling time.</li>
<li>Solve for time with a logarithm, and explain why the log is needed.</li>
</ul>
<h2>Hook</h2>
<p>Steven's camera batteries lose some capacity every year. A turkey poult's weight climbs quickly at first. A medication in a patient's blood (Nathan sees this on EMT calls) clears by about the same <em>fraction</em> each hour. These are all exponential. Knowing how to model them, and how to ask "when will it reach…?", is the bridge to differential equations at the end of this track.</p>
<h2>Intuition before symbols</h2>
<p>Linear change adds the <strong>same amount</strong> each step: +3, +3, +3. Exponential change multiplies by the <strong>same factor</strong> each step: ×1.1, ×1.1, ×1.1. Early on they look alike. Later, the exponential one runs away (or, for decay, shrinks toward zero but never quite reaches it).</p>
<p>Because time sits in the <em>exponent</em>, ordinary algebra can't pull it out. A logarithm can. Logs bring exponents down to ground level.</p>
<h2>Formal ideas</h2>
<p><strong>Discrete model:</strong> $A(t)=A_0(1+r)^t$. Here $A_0$ ("A naught") is the starting amount, $r$ is the rate per step as a decimal (0.05 for 5%), and $t$ counts steps. For decay, $r$ is negative, e.g. $(1-0.2)^t=0.8^t$.</p>
<p><strong>Continuous model:</strong> $A(t)=A_0e^{kt}$. The constant $k$ is the continuous rate. $k>0$ is growth, $k<0$ is decay.</p>
<p><strong>Half-life $T$:</strong> the time to drop to half. Then $A(t)=A_0\left(\tfrac12\right)^{t/T}$. After one half-life you have half; after two, a quarter.</p>
<p><strong>Solving for time.</strong> From $A_0e^{kt}=A$, divide by $A_0$ and take $\ln$ of both sides. Since $\ln(e^{u})=u$, you get $kt=\ln(A/A_0)$, so</p>
$$t=\frac{\ln(A/A_0)}{k}.$$
<div class="example"><h3>Worked example 1: half-life</h3>
<p>A drug has a half-life of 4 hours. A patient starts with 200 mg in their system. How much is left after 12 hours? (This is a math model only, not medical guidance.)</p>
<ol class="steps">
<li>How many half-lives fit in 12 hours? $12/4=3$.</li>
<li>Halve three times: $200\to100\to50\to25$.</li>
<li>Formula check: $200\cdot(1/2)^3=200/8=25$ mg.</li>
</ol></div>
<div class="example"><h3>Worked example 2: solve for time</h3>
<p>A herd's feed bill grows continuously at $k=0.06$ per year. When will it double?</p>
<ol class="steps">
<li>Doubling means $A=2A_0$. So $A_0e^{0.06t}=2A_0$.</li>
<li>Divide by $A_0$: $e^{0.06t}=2$. The starting amount cancels, so doubling time does not depend on where you start.</li>
<li>Take $\ln$: $0.06t=\ln2\approx0.693$.</li>
<li>$t\approx0.693/0.06\approx11.6$ years.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Using 5 instead of 0.05.</strong> Rates go in as decimals: 5% means $r=0.05$, so the factor is 1.05.</li>
<li><strong>Taking the log too early.</strong> First isolate the exponential ($e^{kt}=\dots$), then take the log. $\ln(A_0e^{kt})$ is not $A_0kt$.</li>
<li><strong>Thinking decay reaches zero.</strong> Each step keeps a fraction. The amount gets tiny but never exactly zero.</li>
</ul></div>
<ul class="takeaways"><li>Exponential = same factor each step.</li><li>Half-life: $A_0(1/2)^{t/T}$.</li><li>Isolate the exponential, then take $\ln$ to free $t$.</li></ul>
`,
    problems: [
      { id: 'math-n6-halflife', title: 'Amount left after half-lives', kind: 'numeric',
        gen(r) {
          const T = r.pick([2, 3, 4, 5, 6, 8]), n = r.int(1, 4), A0 = r.pick([80, 160, 240, 320, 400, 640]);
          const t = n * T, A = A0 / 2 ** n;
          return {
            prompt: String.raw`A substance has a half-life of ${T} hours. You start with ${A0} grams. How many grams remain after ${t} hours? Enter the amount in grams.`,
            answers: [ans('A', 'A', A, 'g')],
            hints: [String.raw`First count half-lives: ${t} ÷ ${T}.`, 'Halve the amount once for each half-life.'],
            solution: String.raw`<ol class="steps"><li>Half-lives: $${t}/${T}=${n}$.</li><li>$A=${A0}\cdot(1/2)^{${n}}=${A0}/${2 ** n}=${fmt(A)}$ grams.</li></ol>`,
          };
        } },
      { id: 'math-n6-solve-t', title: 'Solve for time with ln', kind: 'numeric',
        gen(r) {
          const k = r.pick([0.02, 0.03, 0.04, 0.05, 0.08, 0.1]), m = r.pick([2, 3, 4, 5]);
          const t = Math.log(m) / k;
          return {
            prompt: String.raw`A quantity grows continuously as $A(t)=A_0e^{${k}t}$, with $t$ in years. How many years until it is ${m} times its starting amount? Enter $t$ in years (decimal OK).`,
            answers: [ans('t', 't', t, 'years')],
            hints: [String.raw`Set $A_0e^{${k}t}=${m}A_0$ and divide by $A_0$.`, String.raw`Take $\ln$ of both sides: $${k}t=\ln ${m}$.`],
            solution: String.raw`<ol class="steps"><li>$e^{${k}t}=${m}$ (the $A_0$ cancels).</li><li>$${k}t=\ln ${m}\approx${fmt(Math.log(m))}$.</li><li>$t\approx${fmt(Math.log(m))}/${k}\approx${fmt(t)}$ years.</li></ol>`,
          };
        } },
      { id: 'math-n6-mc', title: 'Concept check: exponential models', kind: 'mc',
        gen: mcPool([
          { q: 'What makes a change exponential instead of linear?', correct: 'It multiplies by the same factor each step', wrong: ['It adds the same amount each step', 'It always grows fast', 'It has an x squared in it'], why: 'Linear adds a constant. Exponential multiplies by a constant.' },
          { q: 'A herd grows 8% per year. What is the yearly growth factor?', correct: '1.08', wrong: ['8', '0.08', '1.8'], why: 'Keep 100% and add 8%: 1 + 0.08.' },
          { q: 'Why do we take a logarithm to solve $e^{0.05t}=3$?', correct: 'The unknown is in the exponent, and logs bring exponents down', wrong: ['Logs make numbers smaller', 'Because 3 is prime', 'To cancel the 0.05'], why: 'ln(e^u) = u, so ln frees t from the exponent.' },
          { q: 'After three half-lives, what fraction of the original remains?', correct: '1/8', wrong: ['1/3', '1/6', '3/8'], why: '(1/2)·(1/2)·(1/2) = 1/8.' },
          { q: 'Doubling time for $A_0e^{kt}$ depends on…', correct: 'only the rate k', wrong: ['only the starting amount', 'both k and the starting amount', 'neither'], why: 'A₀ cancels: e^{kt} = 2 gives t = ln 2 / k.' },
        ]) },
    ],
  },
  {
    num: 7, slug: 'pre-trig-circle', level: 'precalc',
    title: 'Precalc: Right-Triangle & Unit-Circle Trig',
    blurb: 'Sine, cosine and tangent as ratios, radians, and the unit circle that ties them together.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Define sine, cosine and tangent from a right triangle and use them to find a side.</li>
<li>Convert between degrees and radians, and explain what a radian is.</li>
<li>Read sine and cosine of an angle off the unit circle.</li>
</ul>
<h2>Hook</h2>
<p>A loading ramp for the livestock trailer rises at an angle. How long must it be to reach a 3-foot deck? A camera on a tripod is tilted 20°. How high up the wall is it aimed? Any time an angle meets a length, trig answers the question. Later, sine and cosine also describe anything that repeats: AC power, sound waves, a swinging gate.</p>
<h2>Intuition before symbols</h2>
<p>All right triangles with the same angle are the same shape, just scaled up or down. So the <strong>ratios</strong> of their sides depend only on the angle. Sine, cosine and tangent are names for those ratios. Your calculator has memorized them for every angle.</p>
<p>The <strong>unit circle</strong> is a circle of radius 1 centered at the origin. Walk counterclockwise around it starting from the point $(1,0)$. After turning through angle $\theta$, your position is $(\cos\theta,\ \sin\theta)$. Cosine is how far right you are; sine is how far up. This lets trig work for any angle, even ones bigger than 90°.</p>
<h2>Formal ideas</h2>
<p>The Greek letter $\theta$ ("theta") is the usual name for an angle. In a right triangle, pick one of the sharp angles $\theta$. The <em>hypotenuse</em> is the longest side (across from the right angle). The <em>opposite</em> side is across from $\theta$. The <em>adjacent</em> side touches $\theta$ but is not the hypotenuse.</p>
$$\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},\quad \cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}},\quad \tan\theta=\frac{\text{opposite}}{\text{adjacent}}.$$
<p>Memory aid: SOH-CAH-TOA.</p>
<p><strong>Radians.</strong> A radian measures an angle by arc length on the unit circle. One full turn is the whole circumference, $2\pi$. So $360^\circ=2\pi$ radians, and</p>
$$\text{radians}=\text{degrees}\times\frac{\pi}{180}.$$
<p>Calculus uses radians because they make the derivative formulas clean (Unit 14). Check your calculator's mode!</p>
<p><strong>Key values:</strong> $\sin 30^\circ=\tfrac12$, $\cos60^\circ=\tfrac12$, $\sin45^\circ=\cos45^\circ=\tfrac{\sqrt2}{2}\approx0.707$, $\sin90^\circ=1$, $\cos 90^\circ=0$.</p>
<div class="example"><h3>Worked example 1: a ramp</h3>
<p>A ramp makes a 20° angle with the ground and must rise 3 feet. How long is the ramp?</p>
<ol class="steps">
<li>Sketch: the rise (3 ft) is <em>opposite</em> the 20° angle. The ramp is the <em>hypotenuse</em>, the unknown $L$.</li>
<li>Which ratio links opposite and hypotenuse? Sine. So $\sin20^\circ=3/L$.</li>
<li>Solve for $L$: $L=3/\sin20^\circ\approx3/0.342\approx8.77$ feet.</li>
<li>Sanity check: a gentle ramp should be much longer than its rise. 8.8 ft vs 3 ft makes sense.</li>
</ol></div>
<div class="example"><h3>Worked example 2: unit circle</h3>
<p>Find $\cos 120^\circ$ without a calculator.</p>
<ol class="steps">
<li>120° is past straight up (90°), so the point is in the upper-left. Its $x$-coordinate (cosine) is negative.</li>
<li>It is 60° short of 180°, so it is a mirror image of the 60° point.</li>
<li>$\cos60^\circ=\tfrac12$, so $\cos120^\circ=-\tfrac12$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Calculator in the wrong mode.</strong> $\sin 30$ in radian mode gives about $-0.988$, not 0.5. If an answer looks crazy, check the mode first.</li>
<li><strong>Mixing up opposite and adjacent.</strong> They depend on which angle you are standing at. Label the sides from the angle you are using.</li>
<li><strong>Forgetting signs past 90°.</strong> Use the unit circle: left of center means cosine is negative; below means sine is negative.</li>
</ul></div>
<ul class="takeaways"><li>SOH-CAH-TOA: trig functions are side ratios.</li><li>$180^\circ=\pi$ radians.</li><li>On the unit circle, the point at angle $\theta$ is $(\cos\theta,\sin\theta)$.</li></ul>
`,
    problems: [
      { id: 'math-n7-side', title: 'Find a side with trig', kind: 'numeric',
        gen(r) {
          const th = r.pick([15, 20, 25, 30, 35, 40, 50, 60]), L = r.int(6, 20);
          const h = L * Math.sin(th * Math.PI / 180);
          return {
            prompt: String.raw`${[8, 11, 18].includes(L) ? 'An' : 'A'} ${L}-foot ramp leans against a trailer deck, making a ${th}° angle with the ground. How high is the top of the ramp? Enter the height in feet.`,
            answers: [ans('h', 'h', h, 'ft')],
            hints: ['The ramp is the hypotenuse. The height is the side opposite the angle.', String.raw`Opposite over hypotenuse is sine: $\sin ${th}^\circ=h/${L}$.`],
            solution: String.raw`<ol class="steps"><li>Height is opposite, ramp is hypotenuse, so use sine.</li><li>$h=${L}\sin${th}^\circ\approx${L}\cdot${fmt(Math.sin(th * Math.PI / 180), 3)}$.</li><li>$h\approx${fmt(h)}$ ft.</li></ol>`,
          };
        } },
      { id: 'math-n7-rad', title: 'Degrees to radians', kind: 'numeric',
        gen(r) {
          const d = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300, 360]);
          return {
            prompt: String.raw`Convert ${d}° to radians. Enter the value as a decimal (for example, 90° is about 1.571).`,
            answers: [ans('x', '\\theta', d * Math.PI / 180, 'rad')],
            hints: [String.raw`$180^\circ$ is $\pi$ radians.`, String.raw`Multiply ${d} by $\pi/180$.`],
            solution: String.raw`<ol class="steps"><li>$${d}\times\frac{\pi}{180}$.</li><li>$\approx${fmt(d * Math.PI / 180)}$ radians.</li></ol>`,
          };
        } },
      { id: 'math-n7-mc', title: 'Concept check: trig basics', kind: 'mc',
        gen: mcPool([
          { q: 'In a right triangle, $\\cos\\theta$ equals…', correct: 'adjacent ÷ hypotenuse', wrong: ['opposite ÷ hypotenuse', 'opposite ÷ adjacent', 'hypotenuse ÷ adjacent'], why: 'CAH: cosine is adjacent over hypotenuse.' },
          { q: 'Why do trig ratios depend only on the angle?', correct: 'Right triangles with the same angle are scaled copies, so their side ratios match', wrong: ['Because all triangles are equal', 'Because the hypotenuse is always 1', 'They also depend on the side lengths'], why: 'Similar triangles have equal ratios.' },
          { q: 'On the unit circle, the point at angle $\\theta$ is…', correct: '$(\\cos\\theta,\\sin\\theta)$', wrong: ['$(\\sin\\theta,\\cos\\theta)$', '$(\\tan\\theta,1)$', '$(\\theta,1)$'], why: 'Cosine is the horizontal coordinate, sine the vertical.' },
          { q: 'Your calculator says $\\sin 30=-0.988$. What happened?', correct: 'It is in radian mode', wrong: ['Sine of 30° is negative', 'The battery is low', '30 is too large for sine'], why: 'sin 30° = 0.5. In radians, 30 is almost 5 full turns.' },
          { q: 'What is the sign of $\\sin 210^\\circ$?', correct: 'Negative', wrong: ['Positive', 'Zero', 'It is undefined'], why: '210° is in the lower-left quarter of the circle, below the x-axis.' },
        ]) },
    ],
  },
  {
    num: 8, slug: 'pre-trig-identities', level: 'precalc',
    title: 'Precalc: Trig Identities & Equations',
    blurb: 'Why sin²+cos²=1, using identities to simplify, and solving trig equations.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain where $\sin^2\theta+\cos^2\theta=1$ comes from and use it.</li>
<li>Use the double-angle formula for sine.</li>
<li>Solve a basic trig equation and explain why it has more than one answer.</li>
</ul>
<h2>Hook</h2>
<p>Identities are the "unit conversions" of trig. They let you swap one expression for an easier one that means the same thing. You will need them in Calculus 2 to integrate things like $\sin^2 x$. Trig equations show up whenever you ask "when does this wave hit that level?" such as when an AC voltage first reaches 100 volts.</p>
<h2>Intuition before symbols</h2>
<p>The point $(\cos\theta,\sin\theta)$ sits on a circle of radius 1. Draw a line from the center to that point. Drop straight down to the $x$-axis. You get a right triangle with legs $\cos\theta$ and $\sin\theta$ and hypotenuse 1. Pythagoras says leg² + leg² = hypotenuse². That is the whole identity.</p>
<p>Sine waves repeat. So if one angle solves $\sin\theta=0.5$, infinitely many do, one every full turn. On a single lap (0° to 360°) there are usually two: one going up and one coming down.</p>
<h2>Formal ideas</h2>
<p><strong>Notation:</strong> $\sin^2\theta$ means $(\sin\theta)^2$. It is the square of the sine, not sine of sine.</p>
<p><strong>Pythagorean identity:</strong> $\sin^2\theta+\cos^2\theta=1$ for every angle.</p>
<p><strong>Tangent:</strong> $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$.</p>
<p><strong>Double angle:</strong> $\sin(2\theta)=2\sin\theta\cos\theta$ and $\cos(2\theta)=\cos^2\theta-\sin^2\theta$.</p>
<p><strong>Symmetry:</strong> $\sin(180^\circ-\theta)=\sin\theta$. This is why sine equations have a second solution on each lap.</p>
<div class="example"><h3>Worked example 1: use the identity</h3>
<p>An angle $\theta$ is between 0° and 90°, and $\sin\theta=0.6$. Find $\cos\theta$.</p>
<ol class="steps">
<li>Start with $\sin^2\theta+\cos^2\theta=1$.</li>
<li>Substitute: $0.36+\cos^2\theta=1$, so $\cos^2\theta=0.64$.</li>
<li>Take the square root: $\cos\theta=\pm0.8$ (the symbol $\pm$ means "plus or minus": a square root could be either sign). The angle is between 0° and 90°, where cosine is positive. So $\cos\theta=0.8$.</li>
<li>Check: this is the 3-4-5 triangle scaled down: $0.6^2+0.8^2=1$ ✓.</li>
</ol></div>
<div class="example"><h3>Worked example 2: solve an equation</h3>
<p>Solve $2\sin\theta=1$ for $0^\circ\le\theta<360^\circ$.</p>
<ol class="steps">
<li>Isolate the sine first: $\sin\theta=\tfrac12$.</li>
<li>First solution from key values: $\theta=30^\circ$.</li>
<li>Second solution by symmetry: $180^\circ-30^\circ=150^\circ$. Both points are at height $\tfrac12$ on the unit circle.</li>
<li>Answer: $30^\circ$ and $150^\circ$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Stopping at one solution.</strong> Your calculator's $\sin^{-1}$ gives only one angle. Use symmetry to find the other.</li>
<li><strong>Dropping the ± after a square root.</strong> Then pick the sign using which quarter of the circle the angle is in.</li>
<li><strong>Thinking $\sin(2\theta)=2\sin\theta$.</strong> Doubling the angle does not double the sine. Try 90°: $\sin180^\circ=0$, but $2\sin90^\circ=2$.</li>
</ul></div>
<ul class="takeaways"><li>$\sin^2+\cos^2=1$ is Pythagoras on the unit circle.</li><li>$\sin 2\theta=2\sin\theta\cos\theta$.</li><li>Trig equations repeat; find every answer in the range.</li></ul>
`,
    problems: [
      { id: 'math-n8-pyth', title: 'Cosine from sine', kind: 'numeric',
        gen(r) {
          const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]]);
          const s = a / c, co = b / c;
          return {
            prompt: String.raw`An angle $\theta$ is between 0° and 90°, and $\sin\theta=${a}/${c}$. Use $\sin^2\theta+\cos^2\theta=1$ to find $\cos\theta$. Enter $\cos\theta$ as a fraction or decimal.`,
            answers: [ans('c', '\\cos\\theta', co, '')],
            hints: [String.raw`$\cos^2\theta=1-(${a}/${c})^2$.`, 'Between 0° and 90°, cosine is positive, so take the positive root.'],
            solution: String.raw`<ol class="steps"><li>$\cos^2\theta=1-\frac{${a * a}}{${c * c}}=\frac{${b * b}}{${c * c}}$.</li><li>$\cos\theta=\frac{${b}}{${c}}\approx${fmt(co)}$ (positive in this range).</li></ol>`,
          };
        } },
      { id: 'math-n8-solve', title: 'Second solution of a sine equation', kind: 'numeric',
        gen(r) {
          const [val, base] = r.pick([['1/2', 30], ['\\sqrt{2}/2', 45], ['\\sqrt{3}/2', 60]]);
          const k = r.pick([1, 2]);
          const rhs = k === 1 ? val : (val === '1/2' ? '1' : val.replace('/2', ''));
          return {
            prompt: String.raw`Solve $${k === 1 ? '' : '2'}\sin\theta=${rhs}$ for $0^\circ\le\theta<360^\circ$. There are two solutions. One is ${base}°. Enter the other one in degrees.`,
            answers: [ans('t', '\\theta', 180 - base, '°')],
            hints: [String.raw`Sine is the height on the unit circle. Which other angle has the same height as ${base}°?`, String.raw`Use $\sin(180^\circ-\theta)=\sin\theta$.`],
            solution: String.raw`<ol class="steps"><li>${k === 2 ? String.raw`Divide by 2: $\sin\theta=${val}$.` : String.raw`$\sin\theta=${val}$.`}</li><li>One solution is ${base}°.</li><li>By symmetry, $180^\circ-${base}^\circ=${180 - base}^\circ$ has the same sine.</li></ol>`,
          };
        } },
      { id: 'math-n8-mc', title: 'Concept check: identities', kind: 'mc',
        gen: mcPool([
          { q: 'Where does $\\sin^2\\theta+\\cos^2\\theta=1$ come from?', correct: 'The Pythagorean theorem on a unit-circle triangle', wrong: ['It is a definition with no reason', 'The double-angle formula', 'The law of sines'], why: 'Legs cos θ and sin θ, hypotenuse 1.' },
          { q: '$\\sin^2\\theta$ means…', correct: '$(\\sin\\theta)^2$', wrong: ['$\\sin(\\sin\\theta)$', '$\\sin(\\theta^2)$', '$2\\sin\\theta$'], why: 'The exponent applies to the value of sine.' },
          { q: '$\\sin(2\\theta)$ equals…', correct: '$2\\sin\\theta\\cos\\theta$', wrong: ['$2\\sin\\theta$', '$\\sin^2\\theta$', '$\\sin\\theta+\\cos\\theta$'], why: 'The double-angle identity.' },
          { q: 'Why does $\\sin\\theta=0.3$ have two solutions between 0° and 360°?', correct: 'Two points on the unit circle are at height 0.3', wrong: ['Because 0.3 is positive', 'Sine has two values at each angle', 'It only has one solution'], why: 'One on the way up, one on the way down: θ and 180° − θ.' },
          { q: 'Which is equivalent to $\\tan\\theta$?', correct: '$\\sin\\theta/\\cos\\theta$', wrong: ['$\\cos\\theta/\\sin\\theta$', '$\\sin\\theta\\cos\\theta$', '$1/\\sin\\theta$'], why: 'Opposite/adjacent = (opp/hyp)/(adj/hyp).' },
        ]) },
    ],
  },
  {
    num: 9, slug: 'pre-inverse-trig-laws', level: 'precalc',
    title: 'Precalc: Inverse Trig & the Laws of Sines and Cosines',
    blurb: 'Find angles from sides, and solve triangles that have no right angle.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use inverse trig to find an angle from two sides, and know its output range.</li>
<li>Use the law of cosines to find a side.</li>
<li>Use the law of sines to find a side or angle.</li>
</ul>
<h2>Hook</h2>
<p>You are fencing a triangular pasture. You measured two sides and the angle between them. How long is the third side? Or you know a guy-wire's length and where it is anchored, and you want its angle. Real fields are rarely right triangles. These two laws handle any triangle.</p>
<h2>Intuition before symbols</h2>
<p><strong>Inverse trig</strong> runs trig backward. Sine takes an angle and gives a ratio. Inverse sine takes a ratio and gives back the angle.</p>
<p><strong>Law of cosines</strong> is Pythagoras with a correction. If the angle between two sides is exactly 90°, the third side is just $\sqrt{a^2+b^2}$. If the angle opens wider, the third side gets longer. If it closes, the side gets shorter. The correction term does exactly that.</p>
<p><strong>Law of sines</strong> says big angles face big sides, in a precise ratio.</p>
<h2>Formal ideas</h2>
<p><strong>Inverse trig:</strong> $\sin^{-1}x$ (also written $\arcsin x$) is the angle between $-90^\circ$ and $90^\circ$ whose sine is $x$. Similarly, $\cos^{-1}x$ gives an angle from $0^\circ$ to $180^\circ$, and $\tan^{-1}x$ gives one between $-90^\circ$ and $90^\circ$. The range is restricted so each answer is unique. Again, the $-1$ means inverse, not reciprocal.</p>
<p><strong>Triangle labels:</strong> sides $a,b,c$; the angle across from side $a$ is $A$, across from $b$ is $B$, across from $c$ is $C$.</p>
<p><strong>Law of cosines:</strong> $c^2=a^2+b^2-2ab\cos C$. Use it when you know two sides and the angle between them, or all three sides.</p>
<p><strong>Law of sines:</strong> $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}$. Use it when you know an angle and the side across from it.</p>
<div class="example"><h3>Worked example 1: fencing a pasture</h3>
<p>Two fence lines meet at a 70° corner. They are 120 m and 90 m long. How long is the third side?</p>
<ol class="steps">
<li>We know two sides and the angle between them. That is the law of cosines situation.</li>
<li>$c^2=120^2+90^2-2(120)(90)\cos70^\circ$.</li>
<li>$=14400+8100-21600(0.342)\approx22500-7388=15112$.</li>
<li>$c\approx\sqrt{15112}\approx123$ m. Check: with a 90° corner it would be 150 m. The corner is narrower, so the side is shorter. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: an angle from sides</h3>
<p>A 10 ft guy-wire reaches a point 6 ft up a pole. What angle does it make with the ground?</p>
<ol class="steps">
<li>6 ft is opposite the angle; 10 ft is the hypotenuse. So $\sin\theta=0.6$.</li>
<li>Run sine backward: $\theta=\sin^{-1}(0.6)\approx36.9^\circ$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Forgetting to take the square root</strong> at the end of the law of cosines. You found $c^2$, not $c$.</li>
<li><strong>Using the wrong angle.</strong> In $c^2=a^2+b^2-2ab\cos C$, angle $C$ must be the one <em>between</em> sides $a$ and $b$.</li>
<li><strong>Order of operations:</strong> compute $2ab\cos C$ as one product, then subtract. Do not subtract $2ab$ first.</li>
</ul></div>
<ul class="takeaways"><li>Inverse trig: ratio in, angle out.</li><li>Law of cosines: Pythagoras plus a correction for the angle.</li><li>Law of sines: each side over the sine of its opposite angle is the same.</li></ul>
`,
    problems: [
      { id: 'math-n9-cosines', title: 'Law of cosines: third side', kind: 'numeric',
        gen(r) {
          const a = r.int(5, 20), b = r.int(5, 20), C = r.pick([40, 50, 60, 75, 100, 120]);
          const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(C * Math.PI / 180));
          return {
            prompt: String.raw`Two sides of a triangular pen are ${a} m and ${b} m, and the angle between them is ${C}°. Find the length of the third side. Enter it in meters.`,
            answers: [ans('c', 'c', c, 'm')],
            hints: [String.raw`Two sides and the included angle: use $c^2=a^2+b^2-2ab\cos C$.`, 'Remember to take the square root at the end.'],
            solution: String.raw`<ol class="steps"><li>$c^2=${a}^2+${b}^2-2(${a})(${b})\cos${C}^\circ$.</li><li>$c^2\approx${fmt(a * a + b * b)}-${fmt(2 * a * b * Math.cos(C * Math.PI / 180))}=${fmt(c * c)}$.</li><li>$c\approx${fmt(c)}$ m.</li></ol>`,
          };
        } },
      { id: 'math-n9-asin', title: 'Angle from two sides', kind: 'numeric',
        gen(r) {
          const hyp = r.int(8, 20), opp = r.int(2, hyp - 1);
          const th = Math.asin(opp / hyp) * 180 / Math.PI;
          return {
            prompt: String.raw`${[8, 11, 18].includes(hyp) ? 'An' : 'A'} ${hyp}-foot guy-wire runs from the ground to a point ${opp} feet up a pole. Find the angle the wire makes with the ground. Enter the angle in degrees.`,
            answers: [ans('t', '\\theta', th, '°')],
            hints: [String.raw`The height is opposite the angle and the wire is the hypotenuse, so $\sin\theta=${opp}/${hyp}$.`, String.raw`Use inverse sine in degree mode.`],
            solution: String.raw`<ol class="steps"><li>$\sin\theta=${opp}/${hyp}\approx${fmt(opp / hyp)}$.</li><li>$\theta=\sin^{-1}(${fmt(opp / hyp)})\approx${fmt(th)}^\circ$.</li></ol>`,
          };
        } },
      { id: 'math-n9-mc', title: 'Concept check: solving triangles', kind: 'mc',
        gen: mcPool([
          { q: 'You know two sides and the angle between them. Which tool finds the third side?', correct: 'Law of cosines', wrong: ['Law of sines', 'Inverse tangent', 'The Pythagorean theorem alone'], why: 'Two sides plus the included angle is the law of cosines case.' },
          { q: 'If $C=90^\\circ$, the law of cosines becomes…', correct: 'the Pythagorean theorem', wrong: ['the law of sines', '$c=a+b$', '$c=0$'], why: 'cos 90° = 0, so the correction term vanishes.' },
          { q: 'What does $\\sin^{-1}(0.5)$ give?', correct: '30°, the angle whose sine is 0.5', wrong: ['2, the reciprocal of 0.5', '−0.5', '150° only'], why: 'Inverse sine returns an angle between −90° and 90°.' },
          { q: 'Why is the output of $\\sin^{-1}$ limited to between −90° and 90°?', correct: 'So each input gives exactly one angle, making it a true function', wrong: ['Sine is undefined elsewhere', 'Calculators cannot show bigger angles', 'No reason'], why: 'Many angles share a sine. Restricting the range picks one.' },
          { q: 'In a triangle, the largest angle is always across from…', correct: 'the longest side', wrong: ['the shortest side', 'any side', 'the base'], why: 'Law of sines: a bigger side matches a bigger sine.' },
        ]) },
    ],
  },
  {
    num: 10, slug: 'pre-vectors-polar', level: 'precalc',
    title: 'Precalc: Vectors, Parametric & Polar',
    blurb: 'Quantities with direction, motion described by time, and points described by distance and angle.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Break a vector into components and find its length.</li>
<li>Read a parametric curve as a path traced over time.</li>
<li>Convert a point between polar and rectangular coordinates.</li>
</ul>
<h2>Hook</h2>
<p>When the tractor pulls a stump with a chain at an angle, part of the pull goes forward and part goes up. Splitting a force like that is a vector problem, and it is the heart of statics. A drone filming a field follows a path where its $x$ and $y$ both depend on time. And a sprinkler or a radar sweep naturally describes points by "how far, in which direction." That is polar.</p>
<h2>Intuition before symbols</h2>
<p>A <strong>vector</strong> is an arrow: it has a length (how much) and a direction (which way). Any arrow in the plane can be built from a horizontal piece and a vertical piece. Those pieces are its <strong>components</strong>. Adding vectors is just adding the pieces.</p>
<p><strong>Parametric</strong> curves use a third variable, usually time $t$, to say where you are. Instead of "$y$ depends on $x$," both $x$ and $y$ depend on $t$. It is like a GPS log: at each time, a position.</p>
<p><strong>Polar</strong> coordinates describe a point by distance $r$ from the center and angle $\theta$ from the positive $x$-axis, like "50 feet away at 30°."</p>
<h2>Formal ideas</h2>
<p><strong>Components.</strong> A vector of length $F$ at angle $\theta$ has components $F_x=F\cos\theta$ and $F_y=F\sin\theta$. We write $\vec v=\langle v_x,v_y\rangle$. The arrow over $v$ marks it as a vector, and the subscripts name the parts: $v_x$ is the horizontal piece, $v_y$ the vertical piece.</p>
<p><strong>Length</strong> (magnitude): $|\vec v|=\sqrt{v_x^2+v_y^2}$. This is Pythagoras again.</p>
<p><strong>Parametric:</strong> $x=f(t)$, $y=g(t)$. Plug in a time to get a point.</p>
<p><strong>Polar ↔ rectangular:</strong> $x=r\cos\theta$, $y=r\sin\theta$, and $r=\sqrt{x^2+y^2}$. Notice this is the same as vector components: the point is the tip of an arrow of length $r$.</p>
<div class="example"><h3>Worked example 1: a chain pull</h3>
<p>The tractor pulls with 800 lb of force at 25° above horizontal. How much of that pull is horizontal?</p>
<ol class="steps">
<li>The horizontal part is next to the angle, so it uses cosine.</li>
<li>$F_x=800\cos25^\circ\approx800(0.906)\approx725$ lb.</li>
<li>The vertical part is $F_y=800\sin25^\circ\approx338$ lb. Check: $\sqrt{725^2+338^2}\approx800$ ✓.</li>
<li>Meaning: tilting the chain costs some forward pull but adds lift on the stump.</li>
</ol></div>
<div class="example"><h3>Worked example 2: parametric and polar</h3>
<p>(a) A drone follows $x=3t$, $y=20-t^2$. Where is it at $t=2$? (b) Convert polar $r=10$, $\theta=60^\circ$ to $(x,y)$.</p>
<ol class="steps">
<li>(a) Plug in the time: $x=3(2)=6$, $y=20-4=16$. Position $(6,16)$.</li>
<li>(b) $x=10\cos60^\circ=10(0.5)=5$.</li>
<li>$y=10\sin60^\circ\approx10(0.866)=8.66$. Point $(5,\ 8.66)$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Swapping sine and cosine.</strong> Ask which side is next to the angle. If the angle is measured from horizontal, horizontal uses cosine.</li>
<li><strong>Adding lengths instead of components.</strong> Two 5-lb pulls at right angles give about 7.07 lb, not 10. Add the pieces, then find the length.</li>
<li><strong>Forgetting $t$ is not on the graph.</strong> A parametric graph shows the path; time is hidden. Label a few times along the curve.</li>
</ul></div>
<ul class="takeaways"><li>Vector = length + direction = components $\langle F\cos\theta, F\sin\theta\rangle$.</li><li>Length is $\sqrt{v_x^2+v_y^2}$.</li><li>Parametric: position as a function of time. Polar: distance and angle.</li></ul>
`,
    problems: [
      { id: 'math-n10-comp', title: 'Horizontal component of a force', kind: 'numeric',
        gen(r) {
          const F = r.pick([200, 300, 450, 500, 600, 800, 1000]), th = r.pick([15, 20, 25, 30, 35, 40, 45, 60]);
          const Fx = F * Math.cos(th * Math.PI / 180);
          return {
            prompt: String.raw`A chain pulls a stump with a force of ${F} pounds at ${th}° above the horizontal. Find the horizontal component of the pull. Enter it in pounds.`,
            answers: [ans('Fx', 'F_x', Fx, 'lb')],
            hints: ['The horizontal side is adjacent to the angle.', String.raw`Use $F_x=F\cos\theta$.`],
            solution: String.raw`<ol class="steps"><li>$F_x=${F}\cos${th}^\circ$.</li><li>$\approx${F}\cdot${fmt(Math.cos(th * Math.PI / 180), 3)}\approx${fmt(Fx)}$ lb.</li></ol>`,
          };
        } },
      { id: 'math-n10-mag', title: 'Length of a vector', kind: 'numeric',
        gen(r) {
          const x = r.int(-9, 9) || 4, y = r.int(-9, 9) || -3;
          const m = Math.hypot(x, y);
          return {
            prompt: String.raw`A vector has components $\langle ${x}, ${y}\rangle$. Find its length (magnitude). Enter the length as a decimal.`,
            answers: [ans('m', '|v|', m, '')],
            hints: ['The components are the legs of a right triangle; the vector is the hypotenuse.', String.raw`$|\vec v|=\sqrt{${pr(x)}^2+${pr(y)}^2}$. Squaring removes negative signs.`],
            solution: String.raw`<ol class="steps"><li>$|\vec v|=\sqrt{${x * x}+${y * y}}=\sqrt{${x * x + y * y}}$.</li><li>$\approx${fmt(m)}$.</li></ol>`,
          };
        } },
      { id: 'math-n10-polar', title: 'Polar to rectangular', kind: 'numeric',
        gen(r) {
          const rr = r.int(2, 12), th = r.pick([30, 45, 60, 120, 135, 150, 210, 240, 300, 330]);
          const y = rr * Math.sin(th * Math.PI / 180);
          return {
            prompt: String.raw`A point is ${rr} units from the origin at an angle of ${th}° from the positive $x$-axis (polar coordinates). Find its $y$-coordinate. Enter $y$ as a decimal.`,
            answers: [ans('y', 'y', y, '')],
            hints: [String.raw`Use $y=r\sin\theta$.`, String.raw`Watch the sign: angles between 180° and 360° are below the $x$-axis.`],
            solution: String.raw`<ol class="steps"><li>$y=${rr}\sin${th}^\circ$.</li><li>$\approx${rr}\cdot${fmt(Math.sin(th * Math.PI / 180), 3)}\approx${fmt(y)}$.</li></ol>`,
          };
        } },
      { id: 'math-n10-mc', title: 'Concept check: vectors and coordinates', kind: 'mc',
        gen: mcPool([
          { q: 'Two 5-lb forces pull at right angles to each other. What is the size of their combined pull?', correct: 'About 7.07 lb', wrong: ['10 lb', '5 lb', '0 lb'], why: '√(5² + 5²) ≈ 7.07. Add components, not lengths.' },
          { q: 'In the parametric curve $x=2t$, $y=t^2$, what does $t$ represent?', correct: 'A third variable (like time) that sets where you are on the path', wrong: ['The slope', 'The x-intercept', 'The length of the curve'], why: 'Each value of t gives one point (x, y).' },
          { q: 'Polar coordinates describe a point by…', correct: 'its distance from the origin and its angle', wrong: ['its x and y values', 'two angles', 'its slope and intercept'], why: '(r, θ): how far and which way.' },
          { q: 'A force is measured at angle θ from horizontal. Its vertical component is…', correct: '$F\\sin\\theta$', wrong: ['$F\\cos\\theta$', '$F\\tan\\theta$', '$F/\\sin\\theta$'], why: 'Vertical is opposite the angle: sine.' },
        ]) },
    ],
  },
  {
    num: 11, slug: 'pre-sequences-limits', level: 'precalc',
    title: 'Precalc: Sequences, Series, Σ Notation & a Limits Preview',
    blurb: 'Patterns of numbers, adding them up with Σ, and the first taste of "approaching."',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find terms of arithmetic and geometric sequences.</li>
<li>Read and evaluate sums written in $\Sigma$ notation.</li>
<li>Explain how an infinite sum can have a finite total, as a first look at limits.</li>
</ul>
<h2>Hook</h2>
<p>Each spring a hen lays a few more eggs per week than the last. That is a sequence. Add the weeks together and you have a series. Now imagine walking halfway to the barn, then half the remaining distance, then half again, forever. You take infinitely many steps but still arrive at the barn. Making sense of that is exactly what calculus is built on.</p>
<h2>Intuition before symbols</h2>
<p>A <strong>sequence</strong> is a numbered list. An <strong>arithmetic</strong> sequence adds the same amount each time (like a line). A <strong>geometric</strong> sequence multiplies by the same amount each time (like an exponential).</p>
<p>A <strong>series</strong> is what you get when you add the terms up. Writing "$1+2+3+\dots+100$" is clumsy, so we use a compact symbol, the capital Greek letter sigma, $\Sigma$, meaning "sum."</p>
<p>In the barn walk, the steps are $\tfrac12,\tfrac14,\tfrac18,\dots$. The total keeps getting closer to 1 but never passes it. We say the sum <strong>approaches</strong> 1. "Approaches" is the idea of a <strong>limit</strong>, the main tool of Calculus 1.</p>
<h2>Formal ideas</h2>
<p><strong>Terms</strong> are written $a_1,a_2,a_3,\dots$; the subscript $n$ in $a_n$ is the term's position.</p>
<ul>
<li>Arithmetic: $a_n=a_1+(n-1)d$, where $d$ is the common difference.</li>
<li>Geometric: $a_n=a_1r^{\,n-1}$, where $r$ is the common ratio.</li>
</ul>
<p><strong>Sigma notation:</strong> $\displaystyle\sum_{k=1}^{n}a_k$ means "let $k$ run from 1 up to $n$, and add up $a_k$ each time." The letter $k$ is just a counter; any letter works.</p>
<p><strong>Arithmetic sum:</strong> $S_n=\dfrac{n(a_1+a_n)}{2}$. (Pair the first and last terms; each pair has the same total.)</p>
<p><strong>Geometric sum:</strong> $S_n=a_1\dfrac{1-r^n}{1-r}$. The bars in $|r|$ mean absolute value: the size of $r$ with its sign ignored. If $|r|<1$, then $r^n$ shrinks toward 0 as $n$ grows, and the infinite sum approaches $\dfrac{a_1}{1-r}$.</p>
<p><strong>Limit preview:</strong> we write $\displaystyle\lim_{n\to\infty}a_n=L$ ("the limit as $n$ goes to infinity of $a_n$ is $L$") when the terms get as close to $L$ as you like and stay there.</p>
<div class="example"><h3>Worked example 1: Σ notation</h3>
<p>Evaluate $\displaystyle\sum_{k=1}^{4}(2k+1)$.</p>
<ol class="steps">
<li>Plug in each counter value: $k=1$ gives 3, $k=2$ gives 5, $k=3$ gives 7, $k=4$ gives 9.</li>
<li>Add them: $3+5+7+9=24$.</li>
<li>Shortcut check: arithmetic with 4 terms, first 3, last 9: $4(3+9)/2=24$ ✓.</li>
</ol></div>
<div class="example"><h3>Worked example 2: an infinite sum</h3>
<p>Find $6+3+1.5+0.75+\dots$ forever.</p>
<ol class="steps">
<li>Each term is half the previous one, so it is geometric with $a_1=6$, $r=\tfrac12$.</li>
<li>Since $|r|<1$, the terms shrink fast enough for the sum to settle.</li>
<li>Total: $\dfrac{6}{1-\tfrac12}=\dfrac{6}{0.5}=12$.</li>
<li>Sanity check: the first four terms already add to 11.25, and each new term is small. Heading to 12 is believable.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Off-by-one in $a_n$.</strong> The first term uses $n-1=0$ steps. The 10th term has only 9 steps from the first.</li>
<li><strong>Using the infinite formula when $|r|\ge1$.</strong> If terms don't shrink, the sum grows forever. $1+2+4+\dots$ has no finite total.</li>
<li><strong>Counting terms wrong in Σ.</strong> $\sum_{k=3}^{7}$ has 5 terms (3, 4, 5, 6, 7), not 4.</li>
</ul></div>
<ul class="takeaways"><li>Arithmetic adds $d$; geometric multiplies by $r$.</li><li>$\Sigma$ is shorthand for "add these up."</li><li>An infinite sum can approach a finite number. That "approaching" is a limit.</li></ul>
`,
    problems: [
      { id: 'math-n11-sigma', title: 'Evaluate a sigma sum', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 5), b = r.int(-3, 4), n = r.int(4, 8);
          let s = 0; for (let k = 1; k <= n; k++) s += a * k + b;
          return {
            prompt: String.raw`Evaluate the sum $\displaystyle\sum_{k=1}^{${n}}(${lin(a, b, 'k')})$, which adds the expression for $k=1,2,\dots,${n}$. Enter the total.`,
            answers: [ans('S', 'S', s, '')],
            hints: [String.raw`Write out the first term ($k=1$) and the last term ($k=${n}$).`, String.raw`The terms go up by ${a} each time, so you can use $n(\text{first}+\text{last})/2$.`],
            solution: String.raw`<ol class="steps"><li>First term: $${a + b}$. Last term: $${a * n + b}$. There are ${n} terms.</li><li>$S=\frac{${n}(${a + b}+${pr(a * n + b)})}{2}=${s}$.</li></ol>`,
          };
        } },
      { id: 'math-n11-geo', title: 'Infinite geometric sum', kind: 'numeric',
        gen(r) {
          const a = r.pick([2, 3, 4, 6, 8, 9, 10, 12]), rr = r.pick([0.5, 0.25, 0.2, 0.1, -0.5, 0.75]);
          const S = a / (1 - rr);
          return {
            prompt: String.raw`An infinite geometric series starts at ${a} and each term is ${rr} times the previous one: $${a}+${pr(a * rr)}+${pr(a * rr * rr)}+\cdots$. Find the total it approaches. Enter the sum.`,
            answers: [ans('S', 'S', S, '')],
            hints: [String.raw`The ratio is $r=${rr}$, and $|r|<1$, so the sum settles.`, String.raw`Use $S=a_1/(1-r)$.`],
            solution: String.raw`<ol class="steps"><li>$a_1=${a}$, $r=${rr}$.</li><li>$S=\frac{${a}}{1-${pr(rr)}}=\frac{${a}}{${fmt(1 - rr)}}=${fmt(S)}$.</li></ol>`,
          };
        } },
      { id: 'math-n11-mc', title: 'Concept check: sequences and limits', kind: 'mc',
        gen: mcPool([
          { q: 'What does $\\displaystyle\\sum_{k=1}^{5}k$ mean?', correct: '1 + 2 + 3 + 4 + 5', wrong: ['5 × k', '5 + 5 + 5 + 5 + 5', 'k⁵'], why: 'Σ adds the expression for each counter value from 1 to 5.' },
          { q: 'How can infinitely many positive numbers add to a finite total?', correct: 'The terms shrink fast enough that the total approaches a fixed value', wrong: ['They cannot', 'Some terms must be negative', 'Only if there are fewer than 100'], why: '1/2 + 1/4 + 1/8 + … approaches 1.' },
          { q: 'Which sequence is geometric?', correct: '3, 6, 12, 24, …', wrong: ['3, 6, 9, 12, …', '1, 4, 9, 16, …', '2, 3, 5, 7, …'], why: 'Each term is twice the one before.' },
          { q: 'Does $1+2+4+8+\\cdots$ have a finite sum?', correct: 'No, because the ratio 2 is not less than 1 in size', wrong: ['Yes, it is 1/(1−2) = −1', 'Yes, it is 15', 'Only after 10 terms'], why: 'The infinite formula needs |r| < 1.' },
          { q: '$\\displaystyle\\lim_{n\\to\\infty}\\frac1n$ equals…', correct: '0', wrong: ['1', '∞', 'It does not exist'], why: 'As n grows, 1/n gets as close to 0 as you like.' },
        ]) },
    ],
  },
  // =====================================================================
  // CALCULUS 1 (12–19)
  // =====================================================================
  {
    num: 12, slug: 'calc1-limits', level: 'calc1',
    title: 'Calculus 1: Limits & Continuity',
    blurb: 'What "approaching" means, how to handle 0/0, and what makes a function continuous.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain in plain words what $\lim_{x\to a}f(x)=L$ means.</li>
<li>Evaluate limits by substitution, and by factoring when you hit $0/0$.</li>
<li>Decide whether a function is continuous at a point.</li>
</ul>
<h2>Hook</h2>
<p>Your truck's speedometer shows one number: your speed <em>right now</em>. But speed is distance divided by time, and "right now" has zero time. How can you divide by zero? You can't. What you <em>can</em> do is measure over shorter and shorter time windows and see what number the answers settle toward. That settling number is a limit. Every idea in calculus (slopes, rates, areas) is built on it.</p>
<h2>Intuition before symbols</h2>
<p>A limit asks: "As the input gets closer and closer to $a$, what do the outputs get closer to?" It does <em>not</em> ask what happens exactly at $a$. The function might be undefined there, or have a hole, and the limit can still exist.</p>
<p>Picture walking along a graph toward $x=2$ from both sides. If both paths head toward the same height, that height is the limit, whether or not there is a dot at $x=2$.</p>
<p>A function is <strong>continuous</strong> at $a$ when there is no surprise: the graph heads toward a height, and the dot is actually at that height. Informally, you can draw it without lifting your pencil.</p>
<h2>Formal ideas</h2>
<p><strong>Notation:</strong> $\displaystyle\lim_{x\to a}f(x)=L$ reads "the limit of $f(x)$ as $x$ approaches $a$ is $L$." It means $f(x)$ can be made as close to $L$ as we want by taking $x$ close enough to $a$ (but not equal to $a$).</p>
<p><strong>One-sided limits:</strong> $x\to a^-$ means approaching from the left (smaller values) and $x\to a^+$ from the right. The two-sided limit exists only if both one-sided limits agree.</p>
<p><strong>Continuity at $a$:</strong> all three must hold: $f(a)$ is defined, the limit exists, and $\lim_{x\to a}f(x)=f(a)$. Polynomials, $e^x$, $\sin x$, and $\cos x$ are continuous everywhere.</p>
<p><strong>Strategy:</strong></p>
<ol>
<li>Try substituting $x=a$. If you get a normal number, that's the limit (for continuous functions).</li>
<li>If you get $0/0$, that is a signal, not an answer. It means a hidden common factor. Factor, cancel, then substitute.</li>
<li>If you get (nonzero)/0, the function blows up there; the limit does not exist as a finite number.</li>
</ol>
<div class="example"><h3>Worked example 1: substitution</h3>
<p>Find $\displaystyle\lim_{x\to3}(x^2+2x)$.</p>
<ol class="steps">
<li>Polynomials are continuous, so the limit equals the value.</li>
<li>$3^2+2(3)=9+6=15$.</li>
</ol></div>
<div class="example"><h3>Worked example 2: the 0/0 case</h3>
<p>Find $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$.</p>
<ol class="steps">
<li>Try substituting: $\frac{4-4}{2-2}=\frac00$. Not an answer. It means $x-2$ is hiding in the top too.</li>
<li>Factor the top: $x^2-4=(x-2)(x+2)$.</li>
<li>For $x\ne2$ (and a limit never uses $x=2$ itself), cancel: $\frac{(x-2)(x+2)}{x-2}=x+2$.</li>
<li>Now substitute: $2+2=4$. The limit is 4. The original graph is the line $y=x+2$ with a hole at $(2,4)$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Writing "$0/0$" as the answer or as "undefined, so no limit."</strong> $0/0$ means "do more algebra."</li>
<li><strong>Thinking the limit must equal $f(a)$.</strong> That's only true for continuous functions. A hole can have a perfectly good limit.</li>
<li><strong>Cancelling terms instead of factors.</strong> In $\frac{x^2-4}{x-2}$ you cannot cancel the $x$'s or the 2's. Factor first, then cancel whole factors.</li>
</ul></div>
<ul class="takeaways"><li>A limit is about approaching, not arriving.</li><li>Substitute first; $0/0$ means factor and cancel.</li><li>Continuous = the dot is where the graph is heading.</li></ul>
`,
    problems: [
      { id: 'math-u4-lim-poly', title: 'Limit by substitution', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 3), b = r.int(-4, 5), c = r.int(-5, 5), x0 = r.int(-3, 4);
          const L = a * x0 * x0 + b * x0 + c;
          return {
            prompt: String.raw`Evaluate $\displaystyle\lim_{x\to ${x0}}\left(${polyS([a, b, c])}\right)$. Enter the value of the limit.`,
            answers: [ans('L', 'L', L, '')],
            hints: ['Polynomials are continuous everywhere, so the limit equals the value at that point.', String.raw`Substitute $x=${x0}$ carefully, with parentheses around negatives.`],
            solution: String.raw`<ol class="steps"><li>Continuous, so substitute $x=${x0}$.</li><li>$${a}\cdot${pr(x0)}^2${plus(b)}\cdot${pr(x0)}${plus(c)}=${L}$.</li></ol>`,
          };
        } },
      { id: 'math-u4-lim-quad', title: 'Limit of a 0/0 form', kind: 'numeric',
        gen(r) {
          const a = r.int(-5, 6) || 3, k = r.int(-4, 5);
          // (x-a)(x-k) / (x-a) -> a-k
          const b = -(a + k), c = a * k;
          return {
            prompt: String.raw`Evaluate $\displaystyle\lim_{x\to ${a}}\frac{${polyS([1, b, c])}}{${lin(1, -a)}}$. Substituting directly gives $0/0$, so simplify first. Enter the value of the limit.`,
            answers: [ans('L', 'L', a - k, '')],
            hints: [String.raw`$0/0$ means $(${lin(1, -a)})$ is a hidden factor of the top.`, String.raw`Factor the top as $(${lin(1, -a)})(x-\square)$, cancel, then substitute.`],
            solution: String.raw`<ol class="steps"><li>Factor: $${polyS([1, b, c])}=(${lin(1, -a)})(${lin(1, -k)})$.</li><li>Cancel the common factor (allowed since $x\ne${a}$ in a limit): left with $${lin(1, -k)}$.</li><li>Substitute: $${a}${plus(-k)}=${a - k}$.</li></ol>`,
          };
        } },
      { id: 'math-u4-mc', title: 'Concept check: limits', kind: 'mc',
        gen: mcPool([
          { q: 'What does $\\displaystyle\\lim_{x\\to a}f(x)=L$ mean?', correct: 'As x gets close to a, f(x) gets close to L', wrong: ['f(a) must equal L', 'x equals a', 'f is undefined at a'], why: 'A limit describes approaching. f(a) may differ or not exist.' },
          { q: 'You substitute and get $0/0$. What should you do?', correct: 'Simplify (often factor and cancel), then try again', wrong: ['Answer 0', 'Say the limit does not exist', 'Answer 1'], why: '0/0 signals a hidden common factor.' },
          { q: 'A graph has a hole at $(2,5)$ and is otherwise smooth. What is the limit as $x\\to2$?', correct: '5', wrong: ['It does not exist', '0', 'Whatever f(2) is defined as'], why: 'The graph approaches height 5 from both sides.' },
          { q: 'The left-hand limit at 1 is 3 and the right-hand limit is 4. The two-sided limit…', correct: 'does not exist', wrong: ['is 3.5', 'is 3', 'is 4'], why: 'Both sides must agree.' },
          { q: 'Which function is continuous at every $x$?', correct: '$x^3-2x+1$', wrong: ['$1/x$', '$\\dfrac{x^2-1}{x-1}$', '$\\tan x$'], why: 'Polynomials are continuous everywhere; the others have breaks.' },
        ]) },
    ],
  },
  {
    num: 13, slug: 'calc1-derivatives', level: 'calc1',
    title: 'Calculus 1: The Derivative',
    blurb: 'From average rate to instantaneous rate: the limit definition, the power rule, and what f′ means.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Compute an average rate of change and explain how it leads to the derivative.</li>
<li>State the limit definition of the derivative and say what each piece means.</li>
<li>Use the power rule and interpret $f'(a)$ with units.</li>
</ul>
<h2>Hook</h2>
<p>A pig gains weight faster some weeks than others. If you weigh her on Monday and Friday, you learn her <em>average</em> gain per day. But what was her rate of gain exactly on Wednesday? The derivative answers "how fast is this changing at this instant?" It is the single most useful idea in engineering math.</p>
<h2>Intuition before symbols</h2>
<p>The <strong>average rate</strong> between two points on a graph is the slope of the straight line joining them (a <em>secant</em> line). Now slide the second point toward the first. The secant line swings and settles onto the line that just grazes the curve at that point: the <strong>tangent line</strong>. Its slope is the instantaneous rate. That settling is a limit, from Unit 12.</p>
<p>So the derivative is just "slope, zoomed in until the curve looks straight." Zoom in far enough on any smooth curve and it looks like a line.</p>
<h2>Formal ideas</h2>
<p><strong>Average rate</strong> of $f$ from $x$ to $x+h$ (where $h$ is a small step):</p>
$$\frac{f(x+h)-f(x)}{h}.$$
<p><strong>Derivative:</strong> let the step shrink to zero.</p>
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.$$
<p>Read $f'(x)$ as "f prime of x." Another common notation is $\dfrac{df}{dx}$ ("dee f dee x"), which reminds you it is a tiny change in $f$ over a tiny change in $x$. It is not a regular fraction, but it behaves like one surprisingly often.</p>
<p><strong>Units:</strong> the derivative has units of (output units) per (input unit). If weight is in pounds and time in days, $f'$ is pounds per day.</p>
<p><strong>Power rule:</strong> $\dfrac{d}{dx}x^n=nx^{n-1}$. Bring the exponent down in front, then lower the exponent by one.</p>
<p><strong>Basic rules:</strong> constants have derivative 0 (a flat line); $(cf)'=cf'$; $(f+g)'=f'+g'$. So you can take a polynomial term by term.</p>
<div class="example"><h3>Worked example 1: from the definition</h3>
<p>Use the definition to find $f'(x)$ for $f(x)=x^2$.</p>
<ol class="steps">
<li>Average rate: $\dfrac{(x+h)^2-x^2}{h}$.</li>
<li>Expand the top: $x^2+2xh+h^2-x^2=2xh+h^2$.</li>
<li>Divide by $h$: $2x+h$. We could divide because $h\ne0$ in a limit.</li>
<li>Let $h\to0$: $f'(x)=2x$. This matches the power rule: bring down the 2, lower the power to 1.</li>
</ol></div>
<div class="example"><h3>Worked example 2: interpret a derivative</h3>
<p>A pig's weight in pounds after $t$ weeks is modeled by $W(t)=40+6t+0.5t^2$. How fast is she gaining at week 4?</p>
<ol class="steps">
<li>Differentiate term by term. The 40 is constant, so its derivative is 0. $6t\to6$. $0.5t^2\to0.5\cdot2t=t$.</li>
<li>$W'(t)=6+t$.</li>
<li>$W'(4)=10$.</li>
<li>Meaning: at week 4 she is gaining about 10 pounds per week. Units matter: pounds per week.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Forgetting to lower the exponent.</strong> $\frac{d}{dx}x^5=5x^4$, not $5x^5$.</li>
<li><strong>Keeping constants.</strong> The derivative of a constant like 40 is 0, because a constant never changes.</li>
<li><strong>Confusing $f(a)$ and $f'(a)$.</strong> $f(4)$ is her weight. $f'(4)$ is how fast her weight is changing.</li>
</ul></div>
<ul class="takeaways"><li>Derivative = slope of the tangent = instantaneous rate.</li><li>$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$.</li><li>Power rule: $nx^{n-1}$. Units: output per input.</li></ul>
`,
    problems: [
      { id: 'math-n13-avg', title: 'Average rate of change', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 3), b = r.int(-4, 6), x1 = r.int(0, 3), x2 = x1 + r.int(1, 4);
          const f = (x) => a * x * x + b * x;
          const m = (f(x2) - f(x1)) / (x2 - x1);
          return {
            prompt: String.raw`For $f(x)=${polyS([a, b, 0])}$, find the average rate of change from $x=${x1}$ to $x=${x2}$. This is the slope of the secant line. Enter the value.`,
            answers: [ans('m', 'm', m, '')],
            hints: [String.raw`Compute $f(${x2})$ and $f(${x1})$ first.`, String.raw`Average rate $=\dfrac{f(${x2})-f(${x1})}{${x2}-${x1}}$.`],
            solution: String.raw`<ol class="steps"><li>$f(${x2})=${f(x2)}$, $f(${x1})=${f(x1)}$.</li><li>$\dfrac{${f(x2)}-${pr(f(x1))}}{${x2 - x1}}=${fmt(m)}$.</li></ol>`,
          };
        } },
      { id: 'math-u5-power', title: 'Power rule', kind: 'numeric',
        gen(r) {
          const n = r.int(2, 7), c = r.int(1, 6);
          return {
            prompt: String.raw`If $f(x)=${c === 1 ? '' : c}x^{${n}}$, then $f'(x)=Ax^{${n - 1}}$. Find the coefficient $A$. Enter $A$.`,
            answers: [ans('A', 'A', c * n, '')],
            hints: ['Power rule: bring the exponent down in front, then lower the exponent by one.', String.raw`Multiply the coefficient ${c} by the exponent ${n}.`],
            solution: String.raw`<ol class="steps"><li>$\frac{d}{dx}x^{${n}}=${n}x^{${n - 1}}$.</li><li>Times the constant ${c}: $A=${c}\cdot${n}=${c * n}$.</li></ol>`,
          };
        } },
      { id: 'math-u5-eval', title: 'Rate at an instant', kind: 'numeric',
        gen(r) {
          const c = r.pick([0.5, 1, 1.5, 2]), b = r.int(2, 8), W0 = r.pick([20, 30, 40, 50]), t = r.int(1, 8);
          const rate = b + 2 * c * t;
          return {
            prompt: String.raw`A pig's weight in pounds after $t$ weeks is $W(t)=${W0}+${b}t+${c}t^2$. Find $W'(${t})$, how fast she is gaining at week ${t}. Enter the rate in pounds per week.`,
            answers: [ans('r', "W'", rate, 'lb/week')],
            hints: ['Differentiate term by term. A constant has derivative 0.', String.raw`$W'(t)=${b}+${fmt(2 * c)}t$. Now put in $t=${t}$.`],
            solution: String.raw`<ol class="steps"><li>$W'(t)=0+${b}+2(${c})t=${b}+${fmt(2 * c)}t$.</li><li>$W'(${t})=${b}+${fmt(2 * c)}\cdot${t}=${fmt(rate)}$ pounds per week.</li></ol>`,
          };
        } },
      { id: 'math-u5-mc', title: 'Concept check: derivatives', kind: 'mc',
        gen: mcPool([
          { q: '$f\'(x)$ measures…', correct: 'the instantaneous rate of change of f (slope of the tangent)', wrong: ['the area under f', 'the average value of f', 'f(x) divided by x'], why: 'The derivative is the zoomed-in slope.' },
          { q: 'How does the secant line relate to the tangent line?', correct: 'As the second point slides toward the first, the secant settles onto the tangent', wrong: ['They are always the same', 'The secant is perpendicular to the tangent', 'They never relate'], why: 'That settling is the limit h → 0.' },
          { q: 'If position is in meters and time in seconds, the derivative of position has units of…', correct: 'meters per second', wrong: ['meters', 'seconds per meter', 'meters times seconds'], why: 'Output units per input unit.' },
          { q: 'If $f\'(a)=0$, then at $x=a$…', correct: 'the tangent line is horizontal', wrong: ['f(a) must be 0', 'f is undefined', 'the graph has a hole'], why: 'Zero slope means flat for an instant.' },
          { q: 'The derivative of the constant 40 is…', correct: '0', wrong: ['40', '1', '40x'], why: 'A constant never changes, so its rate of change is 0.' },
        ]) },
    ],
  },
  {
    num: 14, slug: 'calc1-rules', level: 'calc1',
    title: 'Calculus 1: Product, Quotient & Chain Rules',
    blurb: 'Derivatives of e^x, ln x, sin and cos, and how to differentiate products and functions inside functions.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Know the derivatives of $e^x$, $\ln x$, $\sin x$ and $\cos x$.</li>
<li>Use the product and quotient rules, and explain why the product rule has two terms.</li>
<li>Use the chain rule on a function inside a function.</li>
</ul>
<h2>Hook</h2>
<p>Real formulas are built from pieces. A video file's size is (bitrate) × (time), and both might be changing. A trailer's stopping distance depends on speed, which depends on time. To differentiate these, you need rules for how the pieces combine. With these three rules, you can differentiate almost any formula you'll meet.</p>
<h2>Intuition before symbols</h2>
<p><strong>Product rule.</strong> Picture a rectangle with width $f$ and height $g$, so its area is $fg$. Now let both grow a little. The area gains a strip along the top (width $f$ times the change in height) and a strip along the side (height $g$ times the change in width). Two strips, so two terms. The tiny corner piece is so small it disappears in the limit.</p>
<p><strong>Chain rule.</strong> Rates multiply through a chain. If a feed auger turns 3 times per crank and each turn moves 2 pounds, each crank moves $3\times2=6$ pounds. For $f(g(x))$: the outer function's rate (evaluated at the inner value) times the inner function's rate.</p>
<h2>Formal ideas</h2>
<p><strong>Basic derivatives</strong> (angles in radians):</p>
$$\frac{d}{dx}e^x=e^x,\quad \frac{d}{dx}\ln x=\frac1x,\quad \frac{d}{dx}\sin x=\cos x,\quad \frac{d}{dx}\cos x=-\sin x.$$
<p>$e^x$ is its own derivative. That is what makes $e$ special: a quantity growing at a rate equal to its size.</p>
<p><strong>Product rule:</strong> $(fg)'=f'g+fg'$.</p>
<p><strong>Quotient rule:</strong> $\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$. Memory aid: "low d-high minus high d-low, over low squared."</p>
<p><strong>Chain rule:</strong> $\dfrac{d}{dx}f(g(x))=f'(g(x))\cdot g'(x)$. Call $g$ the <em>inner</em> function and $f$ the <em>outer</em>. Differentiate the outer, leave the inner alone inside it, then multiply by the derivative of the inner.</p>
<div class="example"><h3>Worked example 1: product rule</h3>
<p>Differentiate $y=x^2\sin x$.</p>
<ol class="steps">
<li>It is a product of $f=x^2$ and $g=\sin x$. Find each derivative: $f'=2x$, $g'=\cos x$.</li>
<li>Plug into $f'g+fg'$: $y'=2x\sin x+x^2\cos x$.</li>
<li>Sanity check: two terms, each with one piece differentiated and one left alone. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: chain rule</h3>
<p>Differentiate $y=(3x+1)^5$ and find $y'$ at $x=0$.</p>
<ol class="steps">
<li>Spot the layers. Inner: $u=3x+1$. Outer: $u^5$.</li>
<li>Derivative of the outer, with the inner left inside: $5(3x+1)^4$.</li>
<li>Times the derivative of the inner: $3$. So $y'=15(3x+1)^4$.</li>
<li>At $x=0$: $15(1)^4=15$.</li>
<li>Why not just $5(3x+1)^4$? Because the inside changes 3 times as fast as $x$. The chain rule accounts for that speed-up.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>$(fg)'=f'g'$.</strong> Wrong. Test it: $x\cdot x=x^2$ has derivative $2x$, but $1\cdot1=1$.</li>
<li><strong>Forgetting the inner derivative.</strong> $\frac{d}{dx}\sin(4x)=4\cos(4x)$, not $\cos(4x)$.</li>
<li><strong>Sign in the quotient rule.</strong> The top is $f'g-fg'$, in that order. Swapping flips the sign.</li>
<li><strong>Sign of $\cos$'s derivative.</strong> $\frac{d}{dx}\cos x=-\sin x$. At $x=0$, cosine is at its peak and starting to fall, so the slope just after is negative.</li>
</ul></div>
<ul class="takeaways"><li>$(e^x)'=e^x$, $(\ln x)'=1/x$, $(\sin x)'=\cos x$, $(\cos x)'=-\sin x$.</li><li>Product: $f'g+fg'$. Quotient: $(f'g-fg')/g^2$.</li><li>Chain: outer derivative (inner left in) × inner derivative.</li></ul>
`,
    problems: [
      { id: 'math-n14-chain', title: 'Chain rule at a point', kind: 'numeric',
        gen(r) {
          const a = r.int(2, 5), b = r.int(-3, 3) || 1, n = r.int(2, 4), x0 = r.pick([0, 1, -1]);
          const inner = a * x0 + b, d = n * inner ** (n - 1) * a;
          return {
            prompt: String.raw`Let $y=(${lin(a, b)})^{${n}}$. Use the chain rule to find $y'$ at $x=${x0}$. Enter the value.`,
            answers: [ans('d', "y'", d, '')],
            hints: [String.raw`Inner: $u=${lin(a, b)}$, with $u'=${a}$. Outer: $u^{${n}}$.`, String.raw`$y'=${n}(${lin(a, b)})^{${n - 1}}\cdot${a}$. Now substitute $x=${x0}$.`],
            solution: String.raw`<ol class="steps"><li>Outer derivative, inner left in: $${n}(${lin(a, b)})^{${n - 1}}$.</li><li>Times inner derivative ${a}: $y'=${n * a}(${lin(a, b)})^{${n - 1}}$.</li><li>At $x=${x0}$ the inner is ${inner}: $y'=${n * a}\cdot${pr(inner)}^{${n - 1}}=${d}$.</li></ol>`,
          };
        } },
      { id: 'math-n14-product', title: 'Product rule at a point', kind: 'numeric',
        gen(r) {
          const n = r.int(1, 3), x0 = n === 1 ? r.pick([0, 1, 2]) : r.pick([1, 2]);
          // y = x^n e^x ; y' = n x^{n-1} e^x + x^n e^x
          const d = (n * x0 ** (n - 1) + x0 ** n) * Math.exp(x0);
          return {
            prompt: String.raw`Let $y=${n === 1 ? 'x' : 'x^{' + n + '}'}e^{x}$. Use the product rule to find $y'$ at $x=${x0}$. Enter the value as a decimal.`,
            answers: [ans('d', "y'", d, '')],
            hints: [String.raw`Pieces: $f=${n === 1 ? 'x' : 'x^{' + n + '}'}$ with $f'=${n === 1 ? '1' : n + 'x^{' + (n - 1) + '}'}$, and $g=e^x$ with $g'=e^x$.`, String.raw`$y'=f'g+fg'$. Then put in $x=${x0}$ (and $e^0=1$).`],
            solution: String.raw`<ol class="steps"><li>$y'=${n === 1 ? '1\\cdot ' : n === 2 ? '2x' : n + 'x^{' + (n - 1) + '}'}${n === 1 ? '' : ''}e^x+${n === 1 ? 'x' : 'x^{' + n + '}'}e^x$.</li><li>At $x=${x0}$: $(${n * x0 ** (n - 1)}+${x0 ** n})e^{${x0}}$.</li><li>$\approx${fmt(d)}$.</li></ol>`,
          };
        } },
      { id: 'math-n14-quotient', title: 'Quotient rule at a point', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 5), b = r.int(1, 6), x0 = r.int(0, 3);
          // y = (a x)/(x + b); y' = (a(x+b) - a x)/(x+b)^2 = a b/(x+b)^2
          const d = a * b / (x0 + b) ** 2;
          return {
            prompt: String.raw`Let $y=\dfrac{${a === 1 ? '' : a}x}{x+${b}}$. Use the quotient rule to find $y'$ at $x=${x0}$. Enter the value as a fraction or decimal.`,
            answers: [ans('d', "y'", d, '')],
            hints: [String.raw`Top $f=${a === 1 ? '' : a}x$, $f'=${a}$. Bottom $g=x+${b}$, $g'=1$.`, String.raw`$y'=\dfrac{f'g-fg'}{g^2}$. Simplify the top before substituting.`],
            solution: String.raw`<ol class="steps"><li>$y'=\dfrac{${a}(x+${b})-${a}x\cdot1}{(x+${b})^2}=\dfrac{${a * b}}{(x+${b})^2}$.</li><li>At $x=${x0}$: $\dfrac{${a * b}}{${(x0 + b) ** 2}}\approx${fmt(d)}$.</li></ol>`,
          };
        } },
      { id: 'math-n14-mc', title: 'Concept check: derivative rules', kind: 'mc',
        gen: mcPool([
          { q: 'Why does the product rule have two terms?', correct: 'When both factors change, the "area" grows along two edges', wrong: ['It is a typo that stuck', 'Because there are two variables', 'To make the answer bigger'], why: 'The rectangle picture: one strip from each changing side.' },
          { q: '$\\dfrac{d}{dx}\\sin(5x)$ equals…', correct: '$5\\cos(5x)$', wrong: ['$\\cos(5x)$', '$5\\cos x$', '$-5\\cos(5x)$'], why: 'Chain rule: outer cos(5x), times inner derivative 5.' },
          { q: 'Which function is its own derivative?', correct: '$e^x$', wrong: ['$x^2$', '$\\ln x$', '$\\sin x$'], why: 'That is what makes e special.' },
          { q: '$\\dfrac{d}{dx}\\ln x$ equals…', correct: '$1/x$', wrong: ['$\\ln x$', '$e^x$', '$x$'], why: 'A basic derivative to memorize.' },
          { q: 'Is $(fg)\'=f\'g\'$ true?', correct: 'No; test x·x: the derivative is 2x, but 1·1 = 1', wrong: ['Yes, always', 'Only for polynomials', 'Only when f = g'], why: 'The correct rule is f′g + fg′.' },
        ]) },
    ],
  },
  {
    num: 15, slug: 'calc1-implicit-related', level: 'calc1',
    title: 'Calculus 1: Implicit Differentiation & Related Rates',
    blurb: 'Differentiate equations that are not solved for y, and connect rates that change together.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Differentiate an equation implicitly and find $dy/dx$.</li>
<li>Set up and solve a related-rates problem in clear steps.</li>
</ul>
<h2>Hook</h2>
<p>Water flows into a round stock tank. You know the flow rate. How fast is the water level rising? Or a ladder slides down the barn wall. How fast does the top drop when the bottom slides out? In each case two quantities are tied by a formula, and as one changes the other must too. Related rates tie their speeds together.</p>
<h2>Intuition before symbols</h2>
<p>Some curves aren't written as "$y=$ something." A circle, $x^2+y^2=25$, mixes $x$ and $y$. You can still find slopes. Just differentiate both sides, remembering that $y$ is secretly a function of $x$. Every time you differentiate something with $y$ in it, the chain rule tacks on a $\frac{dy}{dx}$.</p>
<p>Related rates is the same move with time. If two quantities are linked by an equation at every moment, then their rates of change are linked too. Differentiate the equation with respect to time $t$ and every quantity that changes gets its own rate.</p>
<h2>Formal ideas</h2>
<p><strong>Implicit differentiation:</strong> differentiate both sides with respect to $x$. Use $\frac{d}{dx}y^n=ny^{n-1}\frac{dy}{dx}$ (chain rule). Then solve for $\frac{dy}{dx}$.</p>
<p><strong>Related rates recipe:</strong></p>
<ol>
<li>Draw a picture and name the changing quantities.</li>
<li>Write the equation that links them (area, Pythagoras, volume…).</li>
<li>Differentiate both sides with respect to $t$. Rates appear as $\frac{dx}{dt}$, $\frac{dr}{dt}$, etc. Read $\frac{dr}{dt}$ as "how fast $r$ is changing, per unit of time."</li>
<li><strong>Only now</strong> plug in the numbers for the moment you care about, then solve.</li>
</ol>
<div class="example"><h3>Worked example 1: slope of a circle</h3>
<p>Find the slope of $x^2+y^2=25$ at the point $(3,4)$.</p>
<ol class="steps">
<li>Differentiate both sides with respect to $x$: $2x+2y\frac{dy}{dx}=0$. The $\frac{dy}{dx}$ appears because $y$ depends on $x$. The right side is a constant, so its derivative is 0.</li>
<li>Solve: $\frac{dy}{dx}=-\frac{x}{y}$.</li>
<li>At $(3,4)$: slope $=-3/4$.</li>
<li>Check with a picture: at $(3,4)$ you're on the upper right of the circle, where it slopes downward. Negative makes sense.</li>
</ol></div>
<div class="example"><h3>Worked example 2: spreading spill</h3>
<p>A circular spill of milk spreads so its radius grows at 0.5 cm per second. How fast is its area growing when the radius is 10 cm?</p>
<ol class="steps">
<li>Quantities: radius $r$ and area $A$, both changing with time.</li>
<li>Link: $A=\pi r^2$.</li>
<li>Differentiate with respect to $t$: $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$ (chain rule: $r$ depends on $t$).</li>
<li>Plug in the moment: $r=10$, $\frac{dr}{dt}=0.5$. $\frac{dA}{dt}=2\pi(10)(0.5)=10\pi\approx31.4$ cm² per second.</li>
<li>Why does it depend on $r$? A bigger circle has a longer edge, so the same outward creep adds more area.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Plugging in numbers too early.</strong> If you set $r=10$ before differentiating, $r$ looks constant and its rate vanishes. Differentiate first.</li>
<li><strong>Forgetting the chain-rule factor.</strong> $\frac{d}{dx}y^2=2y\frac{dy}{dx}$, not $2y$.</li>
<li><strong>Losing the sign.</strong> If something is shrinking, its rate is negative. Write it that way.</li>
</ul></div>
<ul class="takeaways"><li>Implicit: differentiate everything; each $y$ term gets a $\frac{dy}{dx}$.</li><li>Related rates: link, differentiate in $t$, then substitute.</li><li>Rates of shrinking quantities are negative.</li></ul>
`,
    problems: [
      { id: 'math-u6-rate', title: 'Related rate: growing circle', kind: 'numeric',
        gen(r) {
          const rr = r.pick([2, 3, 4, 5, 8, 10]), dr = r.pick([0.1, 0.2, 0.5, 1]);
          const dA = 2 * Math.PI * rr * dr;
          return {
            prompt: String.raw`A circular spill's radius grows at ${dr} cm per second. How fast is its area growing at the moment the radius is ${rr} cm? Enter $dA/dt$ in square centimeters per second.`,
            answers: [ans('dA', 'dA/dt', dA, 'cm²/s')],
            hints: [String.raw`Link the quantities: $A=\pi r^2$.`, String.raw`Differentiate with respect to time first: $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$. Then substitute.`],
            solution: String.raw`<ol class="steps"><li>$A=\pi r^2$, so $\frac{dA}{dt}=2\pi r\frac{dr}{dt}$.</li><li>$=2\pi(${rr})(${dr})\approx${fmt(dA)}$ cm² per second.</li></ol>`,
          };
        } },
      { id: 'math-n15-implicit', title: 'Slope of a circle (implicit)', kind: 'numeric',
        gen(r) {
          const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]);
          const sx = r.sign(), sy = r.sign();
          const x = sx * a, y = sy * b;
          return {
            prompt: String.raw`The curve $x^2+y^2=${c * c}$ is a circle. Use implicit differentiation to find the slope $\frac{dy}{dx}$ at the point $(${x}, ${y})$. Enter the slope as a fraction or decimal.`,
            answers: [ans('m', '\\frac{dy}{dx}', -x / y, '')],
            hints: [String.raw`Differentiate both sides: $2x+2y\frac{dy}{dx}=0$.`, String.raw`So $\frac{dy}{dx}=-x/y$. Substitute carefully with signs.`],
            solution: String.raw`<ol class="steps"><li>$2x+2y\,y'=0\Rightarrow y'=-x/y$.</li><li>At $(${x},${y})$: $y'=-${pr(x)}/${pr(y)}=${fmt(-x / y)}$.</li></ol>`,
          };
        } },
      { id: 'math-n15-ladder', title: 'Related rate: sliding ladder', kind: 'numeric',
        gen(r) {
          const [x, y, L] = r.pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15]]);
          const dx = r.pick([0.5, 1, 1.5, 2]);
          const dy = -x * dx / y;
          return {
            prompt: String.raw`A ${L}-foot ladder leans against a barn wall. The bottom slides away from the wall at ${dx} ft per second. How fast is the top moving when the bottom is ${x} ft from the wall? Enter $dy/dt$ in feet per second (negative means moving down).`,
            answers: [ans('dy', 'dy/dt', dy, 'ft/s')],
            hints: [String.raw`Link: $x^2+y^2=${L}^2$. When $x=${x}$, find $y$ first: $y=${y}$.`, String.raw`Differentiate in $t$: $2x\frac{dx}{dt}+2y\frac{dy}{dt}=0$, then solve for $\frac{dy}{dt}$.`],
            solution: String.raw`<ol class="steps"><li>$x^2+y^2=${L * L}$; at $x=${x}$, $y=${y}$.</li><li>$x\frac{dx}{dt}+y\frac{dy}{dt}=0\Rightarrow\frac{dy}{dt}=-\frac{x}{y}\frac{dx}{dt}$.</li><li>$=-\frac{${x}}{${y}}(${dx})=${fmt(dy)}$ ft/s. Negative: the top slides down.</li></ol>`,
          };
        } },
      { id: 'math-n15-mc', title: 'Concept check: implicit and related rates', kind: 'mc',
        gen: mcPool([
          { q: 'In implicit differentiation, why does $\\frac{d}{dx}(y^2)$ equal $2y\\frac{dy}{dx}$?', correct: 'y depends on x, so the chain rule adds dy/dx', wrong: ['It is a special rule only for circles', 'Because y is a constant', 'It should just be 2y'], why: 'y is an inner function of x.' },
          { q: 'In a related-rates problem, when should you plug in the numbers for "the moment"?', correct: 'After differentiating', wrong: ['Before differentiating', 'Never', 'Only at the very start'], why: 'Plugging in early makes changing quantities look constant.' },
          { q: 'A balloon is losing air. Its rate $dV/dt$ is…', correct: 'negative', wrong: ['positive', 'zero', 'undefined'], why: 'Volume is decreasing.' },
          { q: 'For a circle, the same outward creep of the radius adds more area when the circle is bigger. Why?', correct: 'dA/dt = 2πr·dr/dt grows with r: a longer edge', wrong: ['Area does not depend on radius', 'Because π changes', 'It adds less area'], why: 'The circumference 2πr is the "edge" being pushed out.' },
        ]) },
    ],
  },
  {
    num: 16, slug: 'calc1-curve-sketch', level: 'calc1',
    title: 'Calculus 1: What Derivatives Say About Shape',
    blurb: 'Increasing vs. decreasing, peaks and valleys, and concavity, read straight from f′ and f″.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use the sign of $f'$ to tell where $f$ rises and falls.</li>
<li>Find critical points and classify them as local maxima or minima.</li>
<li>Use $f''$ to describe concavity and find inflection points.</li>
</ul>
<h2>Hook</h2>
<p>A solar panel's output rises through the morning, peaks, and falls. A goat kid's growth rate is fastest early, then slows. You can see these stories in a graph, but often all you have is a formula. Derivatives let you sketch the shape of a graph and find its peaks without plotting a hundred points. This also proves the vertex formula from Unit 1.</p>
<h2>Intuition before symbols</h2>
<p>If the slope is positive, you're walking uphill. If it's negative, downhill. At the top of a hill or the bottom of a valley, the ground is flat for an instant: slope zero. So peaks and valleys hide where $f'=0$.</p>
<p>The <strong>second derivative</strong> is the rate of change of the slope. If the slope is increasing, the curve bends upward like a cup (concave up). If the slope is decreasing, it bends downward like a frown (concave down). An <strong>inflection point</strong> is where the bending switches.</p>
<h2>Formal ideas</h2>
<p><strong>Second derivative:</strong> $f''(x)$ ("f double prime") is the derivative of $f'(x)$.</p>
<ul>
<li>$f'>0$ on an interval: $f$ is increasing there. $f'<0$: decreasing.</li>
<li>A <strong>critical point</strong> is an $x$ where $f'(x)=0$ (or $f'$ is undefined).</li>
<li><strong>First derivative test:</strong> if $f'$ changes from $+$ to $-$ at a critical point, it's a local max. From $-$ to $+$, a local min.</li>
<li><strong>Second derivative test:</strong> at a critical point, $f''>0$ means a local min (cup), $f''<0$ means a local max (frown). If $f''=0$, the test gives no answer.</li>
<li>$f''>0$: concave up. $f''<0$: concave down. An inflection point is where $f''$ changes sign.</li>
</ul>
<div class="example"><h3>Worked example 1: proving the vertex formula</h3>
<p>Show the vertex of $y=ax^2+bx+c$ is at $x=-b/(2a)$.</p>
<ol class="steps">
<li>The vertex is the turning point, where the slope is zero.</li>
<li>$y'=2ax+b$. Set it to zero: $2ax+b=0$.</li>
<li>Solve: $x=-b/(2a)$. That's the formula from Unit 1, now with a reason.</li>
<li>$y''=2a$. If $a>0$, $y''>0$: a cup, so it's a minimum. If $a<0$, a maximum. ✓</li>
</ol></div>
<div class="example"><h3>Worked example 2: a cubic</h3>
<p>Find and classify the critical points of $f(x)=x^3-3x^2$, and find its inflection point.</p>
<ol class="steps">
<li>$f'(x)=3x^2-6x=3x(x-2)$. Critical points: $x=0$ and $x=2$.</li>
<li>$f''(x)=6x-6$.</li>
<li>At $x=0$: $f''=-6<0$, a frown, so a local max. $f(0)=0$.</li>
<li>At $x=2$: $f''=6>0$, a cup, so a local min. $f(2)=8-12=-4$.</li>
<li>Inflection: $f''=0$ at $x=1$, and $f''$ switches from negative to positive there. So the bending flips at $x=1$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Assuming every $f'=0$ point is a max or min.</strong> $y=x^3$ has $f'(0)=0$ but just flattens and keeps rising. Check the sign change.</li>
<li><strong>Mixing up the second derivative test.</strong> Cup (positive) holds water at the bottom: minimum. Frown (negative): maximum.</li>
<li><strong>Calling $f''=0$ an inflection point automatically.</strong> The sign of $f''$ must actually change.</li>
</ul></div>
<ul class="takeaways"><li>Sign of $f'$: uphill or downhill.</li><li>Peaks and valleys live where $f'=0$; check with a sign change or $f''$.</li><li>Sign of $f''$: cup or frown.</li></ul>
`,
    problems: [
      { id: 'math-n16-localmin', title: 'Locate a local minimum', kind: 'numeric',
        gen(r) {
          const p = r.int(-3, 2), q = p + r.int(1, 4);
          // f'(x) = 6(x-p)(x-q)  =>  f = 2x^3 - 3(p+q)x^2 + 6pq x ; local max at p, local min at q
          const B = -3 * (p + q), C = 6 * p * q;
          return {
            prompt: String.raw`Let $f(x)=${polyS([2, B, C, 0])}$. It has one local maximum and one local minimum. Find the $x$-value of the local minimum. Enter $x$.`,
            answers: [ans('x', 'x', q, '')],
            hints: [String.raw`Peaks and valleys are where the slope is zero. Set $f'(x)=${polyS([6, 2 * B, C])}=0$ and solve (factor out 6 first).`, String.raw`Then check $f''(x)=${lin(12, 2 * B)}$ at each answer: positive means a cup, which is a minimum.`],
            solution: String.raw`<ol class="steps"><li>$f'(x)=${polyS([6, 2 * B, C])}=6(${polyS([1, -(p + q), p * q])})=6(${lin(1, -p)})(${lin(1, -q)})$.</li><li>Critical points: $x=${p}$ and $x=${q}$.</li><li>$f''(x)=${lin(12, 2 * B)}$. $f''(${q})=${12 * q + 2 * B}>0$ (cup), so the local minimum is at $x=${q}$. ($f''(${p})=${12 * p + 2 * B}<0$ is the maximum.)</li></ol>`,
          };
        } },
      { id: 'math-n16-inflect', title: 'Find an inflection point', kind: 'numeric',
        gen(r) {
          const a = r.pick([1, 2, -1, 3]), b = r.pick([-9, -6, -3, 3, 6, 9]), c = r.int(-5, 5);
          const xi = -b / (3 * a);
          return {
            prompt: String.raw`Find the $x$-coordinate of the inflection point of $f(x)=${polyS([a, b, c, 1])}$, where the curve switches between cup and frown. Enter $x$ as a fraction or decimal.`,
            answers: [ans('x', 'x', xi, '')],
            hints: ['Inflection points are where the second derivative changes sign.', String.raw`$f''(x)=${6 * a}x${plus(2 * b)}$. Set it to zero.`],
            solution: String.raw`<ol class="steps"><li>$f'(x)=${polyS([3 * a, 2 * b, c])}$.</li><li>$f''(x)=${lin(6 * a, 2 * b)}$; zero at $x=${fmt(xi)}$.</li><li>$f''$ is linear, so it truly changes sign there. Inflection at $x=${fmt(xi)}$.</li></ol>`,
          };
        } },
      { id: 'math-n16-mc', title: 'Concept check: shape', kind: 'mc',
        gen: mcPool([
          { q: 'If $f\'(x)>0$ on an interval, then on that interval $f$ is…', correct: 'increasing', wrong: ['decreasing', 'concave up', 'zero'], why: 'Positive slope means uphill.' },
          { q: 'At a critical point, $f\'\'=4$. What is it?', correct: 'A local minimum', wrong: ['A local maximum', 'An inflection point', 'Not enough information'], why: 'Positive second derivative: cup shape, bottom point.' },
          { q: '$f(x)=x^3$ has $f\'(0)=0$. Is $x=0$ a max or min?', correct: 'Neither; the slope is positive on both sides', wrong: ['A maximum', 'A minimum', 'Both'], why: 'f′ = 3x² does not change sign at 0.' },
          { q: 'What does $f\'\'(x)<0$ tell you about the graph?', correct: 'It is concave down (bending like a frown)', wrong: ['It is decreasing', 'It is negative', 'It has a minimum there'], why: 'f″ describes bending, not height or direction.' },
          { q: 'Solar output rises, then falls. At the peak, the derivative is…', correct: '0', wrong: ['positive', 'negative', 'undefined'], why: 'A smooth peak has a flat tangent.' },
        ]) },
    ],
  },
  {
    num: 17, slug: 'calc1-optimization', level: 'calc1',
    title: 'Calculus 1: Optimization',
    blurb: 'Find the best design (most area, least cost, most revenue) by setting a derivative to zero.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Turn a word problem into one function of one variable.</li>
<li>Find the maximum or minimum with the derivative and confirm it.</li>
<li>Explain the answer in the problem's own words and units.</li>
</ul>
<h2>Hook</h2>
<p>You have 200 feet of fencing to build a goat pen along the side of the barn, so the barn wall is one side for free. What shape gives the goats the most room? Or: at what price should you sell turkeys to bring in the most money? These "best possible" questions are optimization. They're why engineers learn calculus.</p>
<h2>Intuition before symbols</h2>
<p>Picture trying a few pen designs. A long skinny pen has almost no area. A short stubby pen also has little. Somewhere in between is the best one. As you change the design, the area rises, peaks, and falls. At the peak, a tiny change in the design barely changes the area. That's exactly "derivative equals zero."</p>
<h2>Formal ideas</h2>
<p><strong>The recipe:</strong></p>
<ol>
<li><strong>Draw and name.</strong> Sketch it. Give each length a letter.</li>
<li><strong>Objective.</strong> Write the thing to maximize or minimize (area, cost…).</li>
<li><strong>Constraint.</strong> Write the limit you must obey (total fence, fixed volume…).</li>
<li><strong>Reduce.</strong> Use the constraint to rewrite the objective with one variable.</li>
<li><strong>Differentiate, set to zero, solve.</strong></li>
<li><strong>Confirm</strong> it's a max or min (second derivative or endpoints), then answer in words.</li>
</ol>
<div class="example"><h3>Worked example 1: goat pen against a barn</h3>
<p>200 ft of fence makes three sides of a rectangle; the barn is the fourth. Maximize the area.</p>
<ol class="steps">
<li>Name: let $x$ be each side touching the barn (there are two), and $y$ the side parallel to the barn.</li>
<li>Objective: area $A=xy$.</li>
<li>Constraint: fence used is $2x+y=200$, so $y=200-2x$.</li>
<li>Reduce: $A(x)=x(200-2x)=200x-2x^2$. Now there's one variable.</li>
<li>Differentiate: $A'(x)=200-4x$. Set to zero: $x=50$.</li>
<li>Confirm: $A''=-4<0$, a frown, so it's a max. Then $y=200-100=100$.</li>
<li>Answer in words: make the side along the barn 100 ft and the two ends 50 ft each, for 5000 square feet.</li>
</ol></div>
<div class="example"><h3>Worked example 2: pricing</h3>
<p>At a price of $p$ dollars per turkey, you expect to sell $120-2p$ turkeys. What price brings in the most revenue? (Made-up demand numbers, for practice only.)</p>
<ol class="steps">
<li>Objective: revenue = price × number sold. $R(p)=p(120-2p)=120p-2p^2$.</li>
<li>$R'(p)=120-4p=0$ gives $p=30$.</li>
<li>$R''=-4<0$, so it's a max. At 30 dollars you'd sell 60 turkeys, for 1800 dollars.</li>
<li>Why not charge more? Each price increase loses more buyers than it gains per sale past this point.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Differentiating before reducing to one variable.</strong> $A=xy$ has two letters. Use the constraint first.</li>
<li><strong>Stopping at $x$.</strong> The question usually wants the dimensions or the best value. Answer what was asked.</li>
<li><strong>Not checking it's really a max.</strong> Setting $A'=0$ finds flat spots, which could be a min. Check $A''$ or test endpoints.</li>
</ul></div>
<ul class="takeaways"><li>Objective + constraint → one-variable function.</li><li>Best point: derivative equals zero; confirm with $f''$.</li><li>Answer in words and units.</li></ul>
`,
    problems: [
      { id: 'math-n17-pen', title: 'Pen against a barn: best area', kind: 'numeric',
        gen(r) {
          const L = r.pick([80, 120, 160, 200, 240, 300, 400]);
          const Amax = L * L / 8;
          return {
            prompt: String.raw`You have ${L} feet of fence to build a rectangular pen against a barn wall, so only three sides need fence (two ends and one long side). What is the largest area the pen can have? Enter the area in square feet.`,
            answers: [ans('A', 'A', Amax, 'ft²')],
            hints: [String.raw`Let each end be $x$. Then the long side is $${L}-2x$, and $A(x)=x(${L}-2x)$.`, String.raw`Set $A'(x)=${L}-4x=0$, find $x$, then compute the area.`],
            solution: String.raw`<ol class="steps"><li>$A(x)=${L}x-2x^2$.</li><li>$A'(x)=${L}-4x=0\Rightarrow x=${L / 4}$ ft; long side $${L / 2}$ ft.</li><li>$A''=-4<0$, so a max: $A=${L / 4}\times${L / 2}=${fmt(Amax)}$ ft².</li></ol>`,
          };
        } },
      { id: 'math-n17-price', title: 'Best price for revenue', kind: 'numeric',
        gen(r) {
          const a = r.pick([60, 80, 100, 120, 150, 200]), b = r.pick([1, 2, 4, 5]);
          const p = a / (2 * b);
          return {
            prompt: String.raw`At a price of $p$ dollars, a farm stand expects to sell $${a}-${b === 1 ? '' : b}p$ items. Revenue is price times number sold. Find the price that gives the most revenue. Enter $p$ in dollars.`,
            answers: [ans('p', 'p', p, 'dollars')],
            hints: [String.raw`Revenue: $R(p)=p(${a}-${b === 1 ? '' : b}p)=${a}p-${b}p^2$.`, String.raw`Set $R'(p)=${a}-${2 * b}p=0$.`],
            solution: String.raw`<ol class="steps"><li>$R(p)=${a}p-${b}p^2$.</li><li>$R'(p)=${a}-${2 * b}p=0\Rightarrow p=${fmt(p)}$.</li><li>$R''=-${2 * b}<0$, so this is a maximum: price ${fmt(p)} dollars.</li></ol>`,
          };
        } },
      { id: 'math-n17-mc', title: 'Concept check: optimization', kind: 'mc',
        gen: mcPool([
          { q: 'Why is the derivative zero at the best design?', correct: 'At a peak, a tiny change in the design barely changes the result', wrong: ['Because the area is zero there', 'Because calculus requires it', 'It is not zero there'], why: 'A smooth peak is flat for an instant.' },
          { q: 'Area is $A=xy$ with the constraint $2x+y=100$. What should you do before differentiating?', correct: 'Use the constraint to write A in terms of one variable', wrong: ['Differentiate xy directly', 'Set x = y', 'Set A = 100'], why: 'You need one variable to take an ordinary derivative.' },
          { q: 'You found $A\'(x)=0$ at $x=25$ and $A\'\'(25)=-4$. This is…', correct: 'a maximum', wrong: ['a minimum', 'an inflection point', 'not a critical point'], why: 'Negative second derivative: frown shape, top point.' },
          { q: 'After finding the best $x$, what is left to do?', correct: 'Answer the actual question in words and units', wrong: ['Nothing', 'Take another derivative', 'Set x to zero'], why: 'The question may ask for area, both dimensions, or a price.' },
        ]) },
    ],
  },
  {
    num: 18, slug: 'calc1-applications', level: 'calc1',
    title: 'Calculus 1: Linearization & L\u2019Hôpital\u2019s Rule',
    blurb: 'Approximate with the tangent line, and use derivatives to settle tricky 0/0 limits.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Build the tangent-line approximation and use it to estimate a value.</li>
<li>Use L'Hôpital's rule on $0/0$ and $\infty/\infty$ limits, and know when it doesn't apply.</li>
</ul>
<h2>Hook</h2>
<p>Engineers estimate in their heads all the time. "If I add 2% more load, how much more does the beam sag?" The tangent line gives a fast, good-enough answer near a known point. That idea is behind small-angle formulas in physics and the linear models in circuits. L'Hôpital's rule handles limits like $\frac{\sin x}{x}$, which show up when you study waves and signals.</p>
<h2>Intuition before symbols</h2>
<p>Zoom in on a smooth curve and it looks straight. So near a point you know, you can pretend the curve <em>is</em> its tangent line. Start at the known value and add (slope × how far you moved). The closer you stay, the better the estimate.</p>
<p>For a $0/0$ limit, both top and bottom are heading to zero. The question is which one gets there faster. Near the point, each one acts like its tangent line, so compare their <em>slopes</em>. That's L'Hôpital's rule.</p>
<h2>Formal ideas</h2>
<p><strong>Linearization at $a$:</strong></p>
$$L(x)=f(a)+f'(a)(x-a).$$
<p>For $x$ near $a$, $f(x)\approx L(x)$. In words: known value, plus slope times the step.</p>
<p><strong>L'Hôpital's rule:</strong> if $\displaystyle\lim_{x\to a}\frac{f(x)}{g(x)}$ gives $\frac00$ or $\frac{\infty}{\infty}$, then</p>
$$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$
<p>(as long as the right side exists). Differentiate the top and the bottom <em>separately</em>. This is not the quotient rule.</p>
<div class="example"><h3>Worked example 1: estimate a square root</h3>
<p>Estimate $\sqrt{26}$ without a calculator.</p>
<ol class="steps">
<li>Pick a nearby point you know: $\sqrt{25}=5$. So $f(x)=\sqrt x$ and $a=25$.</li>
<li>Slope: $f'(x)=\frac{1}{2\sqrt x}$, so $f'(25)=\frac{1}{10}=0.1$.</li>
<li>Step: from 25 to 26 is 1.</li>
<li>$L(26)=5+0.1(1)=5.1$. The true value is $5.0990\ldots$, very close.</li>
</ol></div>
<div class="example"><h3>Worked example 2: L'Hôpital</h3>
<p>Find $\displaystyle\lim_{x\to0}\frac{\sin(3x)}{x}$.</p>
<ol class="steps">
<li>Check the form: $\sin0=0$ and the bottom is 0. It's $\frac00$, so the rule applies.</li>
<li>Differentiate top and bottom separately: top $\to3\cos(3x)$ (chain rule), bottom $\to1$.</li>
<li>New limit: $\frac{3\cos0}{1}=3$.</li>
<li>Intuition: near 0, $\sin(3x)\approx3x$ (its tangent line), so the ratio is about $3x/x=3$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Using the quotient rule for L'Hôpital.</strong> Differentiate top and bottom separately.</li>
<li><strong>Applying L'Hôpital when it isn't $0/0$ or $\infty/\infty$.</strong> $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$ by substitution. L'Hôpital would wrongly give 1.</li>
<li><strong>Linearizing far from the base point.</strong> The tangent line drifts away from the curve as you move further out.</li>
</ul></div>
<ul class="takeaways"><li>Near $a$: $f(x)\approx f(a)+f'(a)(x-a)$.</li><li>L'Hôpital: for $0/0$ or $\infty/\infty$, compare derivatives of top and bottom.</li><li>Always check the form first.</li></ul>
`,
    problems: [
      { id: 'math-u6-lin', title: 'Tangent-line estimate of a square root', kind: 'numeric',
        gen(r) {
          const a = r.pick([4, 9, 16, 25, 36, 49, 64, 81, 100]), h = r.pick([-2, -1, 1, 2, 3]);
          const s = Math.sqrt(a), est = s + h / (2 * s);
          return {
            prompt: String.raw`Use the tangent line to $f(x)=\sqrt{x}$ at $x=${a}$ to estimate $\sqrt{${a + h}}$. Enter your linear estimate (not the calculator value).`,
            answers: [ans('y', 'L', est, '', { rel: 0.002 })],
            hints: [String.raw`Known value: $\sqrt{${a}}=${s}$. Slope: $f'(x)=\frac{1}{2\sqrt x}$, so $f'(${a})=\frac{1}{${2 * s}}$.`, String.raw`$L=${s}+\frac{1}{${2 * s}}\cdot(${h})$.`],
            solution: String.raw`<ol class="steps"><li>$f(${a})=${s}$, $f'(${a})=1/${2 * s}$.</li><li>Step: $${a + h}-${a}=${h}$.</li><li>$L=${s}+${pr(h)}/${2 * s}\approx${fmt(est, 5)}$. (Calculator: ${fmt(Math.sqrt(a + h), 5)}.)</li></ol>`,
          };
        } },
      { id: 'math-n18-lhopital', title: 'Limit with L\u2019Hôpital', kind: 'numeric',
        gen(r) {
          const k = r.int(2, 9), m = r.int(1, 5);
          const kind = r.pick(['sin', 'exp']);
          const top = kind === 'sin' ? String.raw`\sin(${k}x)` : String.raw`e^{${k}x}-1`;
          return {
            prompt: String.raw`Evaluate $\displaystyle\lim_{x\to0}\frac{${top}}{${m === 1 ? '' : m}x}$. It has the form $0/0$. Enter the value of the limit as a fraction or decimal.`,
            answers: [ans('L', 'L', k / m, '')],
            hints: ['Differentiate the top and the bottom separately (not the quotient rule).', kind === 'sin' ? String.raw`Top: $${k}\cos(${k}x)$. Bottom: $${m}$. Then let $x\to0$.` : String.raw`Top: $${k}e^{${k}x}$. Bottom: $${m}$. Then let $x\to0$.`],
            solution: String.raw`<ol class="steps"><li>Check: top and bottom are both 0 at $x=0$.</li><li>Derivatives: top $${kind === 'sin' ? k + String.raw`\cos(` + k + 'x)' : k + 'e^{' + k + 'x}'}$, bottom $${m}$.</li><li>At $x=0$: $${k}/${m}=${fmt(k / m)}$.</li></ol>`,
          };
        } },
      { id: 'math-u6-mc', title: 'Concept check: approximations and limits', kind: 'mc',
        gen: mcPool([
          { q: 'The linearization $L(x)=f(a)+f\'(a)(x-a)$ is…', correct: 'the tangent line at a, used as a local stand-in for f', wrong: ['the secant line through two far points', 'the area under f', 'the inverse of f'], why: 'Zoomed in, the curve looks like its tangent.' },
          { q: 'When does L\u2019Hôpital\u2019s rule apply?', correct: 'When substitution gives 0/0 or ∞/∞', wrong: ['To any fraction', 'Only to polynomials', 'Whenever the answer is 0'], why: 'It is only for those indeterminate forms.' },
          { q: 'In L\u2019Hôpital\u2019s rule, you…', correct: 'differentiate the top and bottom separately', wrong: ['use the quotient rule', 'multiply top and bottom', 'differentiate only the top'], why: 'f′/g′, not (f/g)′.' },
          { q: 'A tangent-line estimate gets worse when…', correct: 'you move far from the base point', wrong: ['you stay very close', 'the slope is positive', 'f(a) is large'], why: 'Curves bend away from their tangent lines over distance.' },
        ]) },
    ],
  },
  {
    num: 19, slug: 'calc1-integrals-ftc', level: 'calc1',
    title: 'Calculus 1: Antiderivatives & the Fundamental Theorem',
    blurb: 'Undo a derivative, add up tiny pieces, and see why those two ideas are the same thing.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find antiderivatives of simple functions and explain the $+C$.</li>
<li>Interpret a definite integral as accumulated change (or area).</li>
<li>Use the Fundamental Theorem of Calculus to evaluate a definite integral.</li>
</ul>
<h2>Hook</h2>
<p>The water meter on the farm's well shows the flow <em>rate</em>, in gallons per minute, changing all day. How many gallons were pumped in total? You know the rate and want the total. That's the reverse of a derivative. And it's how you'd get total solar energy from a power curve, or distance from a speedometer.</p>
<h2>Intuition before symbols</h2>
<p>If the flow were constant, total = rate × time. It isn't constant, so chop the day into tiny time slices. In each slice the rate is nearly constant, so each slice adds rate × (tiny time). Add up all the slices. On a graph of rate vs. time, each slice is a thin rectangle, and the total is the <strong>area under the curve</strong>.</p>
<p>Here's the surprise. If you can find a function whose derivative is the rate (an <strong>antiderivative</strong>), the total is just its change from start to finish. Adding up all the tiny changes gives the overall change. That's the Fundamental Theorem.</p>
<h2>Formal ideas</h2>
<p><strong>Antiderivative:</strong> $F$ is an antiderivative of $f$ if $F'(x)=f(x)$.</p>
<p><strong>Indefinite integral:</strong> $\displaystyle\int f(x)\,dx=F(x)+C$. The long S, $\int$, is an old-style "S" for "sum." The $dx$ marks the variable (a tiny slice of $x$). The $C$ is any constant, because constants vanish when you differentiate, so we can't know which one was there.</p>
<p><strong>Power rule for integrals:</strong> $\displaystyle\int x^n\,dx=\frac{x^{n+1}}{n+1}+C$ for $n\ne-1$. Raise the power by one, divide by the new power. (Check by differentiating!) Also $\int e^x\,dx=e^x+C$ and $\int\frac1x\,dx=\ln|x|+C$ (the bars are absolute value, so the log never sees a negative number).</p>
<p><strong>Definite integral:</strong> $\displaystyle\int_a^b f(x)\,dx$ is the total accumulation from $x=a$ to $x=b$: the signed area under the curve (area below the axis counts as negative).</p>
<p><strong>Fundamental Theorem of Calculus:</strong> if $F'=f$, then</p>
$$\int_a^b f(x)\,dx=F(b)-F(a).$$
<div class="example"><h3>Worked example 1: an antiderivative</h3>
<p>Find $\int(6x^2+4)\,dx$.</p>
<ol class="steps">
<li>Term by term. For $6x^2$: raise the power to 3, divide by 3: $6\cdot\frac{x^3}{3}=2x^3$.</li>
<li>For $4$ (which is $4x^0$): $4x$.</li>
<li>Add $C$: $2x^3+4x+C$.</li>
<li>Check by differentiating: $6x^2+4$ ✓. This check takes seconds; always do it.</li>
</ol></div>
<div class="example"><h3>Worked example 2: total water pumped</h3>
<p>A pump's rate is $r(t)=2t+3$ gallons per minute, for $t$ from 0 to 10 minutes. How much water is pumped?</p>
<ol class="steps">
<li>Total = $\int_0^{10}(2t+3)\,dt$.</li>
<li>Antiderivative: $F(t)=t^2+3t$. (No $C$ needed; it would cancel in $F(b)-F(a)$.)</li>
<li>$F(10)-F(0)=(100+30)-0=130$ gallons.</li>
<li>Check with geometry: the graph is a trapezoid with heights 3 and 23 over width 10. Area $=10\cdot\frac{3+23}{2}=130$ ✓.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li><strong>Forgetting to divide by the new power.</strong> $\int x^3\,dx=\frac{x^4}{4}+C$, not $x^4$.</li>
<li><strong>Dropping $+C$ on indefinite integrals.</strong> There's a whole family of answers.</li>
<li><strong>Subtracting in the wrong order.</strong> It's $F(b)-F(a)$: top limit minus bottom limit.</li>
</ul></div>
<ul class="takeaways"><li>Integrate = undo the derivative; add $+C$.</li><li>Definite integral = total accumulation (signed area).</li><li>FTC: $\int_a^b f\,dx=F(b)-F(a)$. Differentiation and accumulation are inverse processes.</li></ul>
<p class="small muted">Next: Calculus 2 (Unit 20 onward) builds techniques for harder integrals and applications.</p>
`,
    problems: [
      { id: 'math-n19-anti', title: 'Power rule for antiderivatives', kind: 'numeric',
        gen(r) {
          const n = r.int(1, 5), k = n + 1, c = k * r.int(1, 4);
          return {
            prompt: String.raw`An antiderivative of $${c}x^{${n}}$ has the form $Ax^{${k}}+C$. Find the coefficient $A$. Enter $A$.`,
            answers: [ans('A', 'A', c / k, '')],
            hints: ['Raise the power by one, then divide by the new power.', String.raw`$\int ${c}x^{${n}}\,dx=${c}\cdot\frac{x^{${k}}}{${k}}+C$.`],
            solution: String.raw`<ol class="steps"><li>New power: ${k}.</li><li>$A=${c}/${k}=${fmt(c / k)}$.</li><li>Check: $\frac{d}{dx}\left(${fmt(c / k)}x^{${k}}\right)=${c}x^{${n}}$ ✓</li></ol>`,
          };
        } },
      { id: 'math-n19-ftc', title: 'Definite integral with the FTC', kind: 'numeric',
        gen(r) {
          const a = r.int(1, 4), b = r.int(0, 6), lo = r.int(0, 2), hi = lo + r.int(1, 4);
          // ∫ (2a t + b) dt = a t^2 + b t
          const F = (t) => a * t * t + b * t, total = F(hi) - F(lo);
          return {
            prompt: String.raw`A pump's flow rate is $r(t)=${lin(2 * a, b, 't')}$ gallons per minute. Use the Fundamental Theorem of Calculus to find the total water pumped from $t=${lo}$ to $t=${hi}$ minutes. Enter the total in gallons.`,
            answers: [ans('V', 'V', total, 'gal')],
            hints: [String.raw`Find an antiderivative: $F(t)=${polyS([a, b, 0], 't')}$.`, String.raw`Total $=F(${hi})-F(${lo})$.`],
            solution: String.raw`<ol class="steps"><li>$F(t)=${polyS([a, b, 0], 't')}$ (check: $F'(t)=${lin(2 * a, b, 't')}$).</li><li>$F(${hi})=${F(hi)}$, $F(${lo})=${F(lo)}$.</li><li>Total $=${F(hi)}-${F(lo)}=${total}$ gallons.</li></ol>`,
          };
        } },
      { id: 'math-n19-mc', title: 'Concept check: integrals', kind: 'mc',
        gen: mcPool([
          { q: 'Why does an indefinite integral include $+C$?', correct: 'Constants disappear when you differentiate, so any constant could have been there', wrong: ['C stands for calculus', 'To make the answer bigger', 'It is optional decoration'], why: 'x² + 5 and x² − 2 both have derivative 2x.' },
          { q: 'You know a flow rate in gallons per minute over time. The definite integral gives…', correct: 'the total gallons pumped', wrong: ['the flow rate at one instant', 'the average time', 'the slope of the rate graph'], why: 'Integrating a rate gives accumulated change.' },
          { q: 'The Fundamental Theorem says $\\int_a^b f(x)\,dx$ equals…', correct: '$F(b)-F(a)$ where $F\'=f$', wrong: ['$f(b)-f(a)$', '$F(a)-F(b)$', "$f'(b)-f'(a)$"], why: 'Total change of the antiderivative from a to b.' },
          { q: '$\\int x^4\,dx$ equals…', correct: '$\\dfrac{x^5}{5}+C$', wrong: ['$4x^3+C$', '$x^5+C$', '$\\dfrac{x^4}{4}+C$'], why: 'Raise the power by one and divide by the new power.' },
          { q: 'What does the symbol $\\int$ originally stand for?', correct: 'A long S, for "sum"', wrong: ['Integer', 'Slope', 'Infinity'], why: 'An integral adds up infinitely many tiny pieces.' },
        ]) },
    ],
  },
];

module.exports = units;
