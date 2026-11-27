'use strict';
const { fmt, qty, ans, mcPool } = require('../../helpers');
const dia = require('./diagrams');

module.exports = [
  {
    num: 1, slug: 'binary-boolean', title: 'Binary Numbers & Boolean Basics',
    blurb: 'Bits, place values, binary↔decimal, and AND/OR/NOT — the alphabet of digital systems.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Convert between binary and decimal by place value, and explain why the weights are powers of 2.</li>
<li>Find how many bits an unsigned number needs, and the unsigned range of $n$ bits.</li>
<li>Evaluate AND, OR, and NOT, and remember that Boolean $+$ means OR, not ordinary plus.</li>
</ul>
<h2>Hook</h2>
<p>Trail cameras, a barn waterer, and the computer on your desk all “think” in bits: on or off, yes or no. Everything else in a digital system is just patterns of those bits.</p>
<h2>Intuition</h2>
<p>A decimal number like 13 means 1 ten and 3 ones. Binary uses twos instead of tens. Each place is worth twice the place to its right: $1, 2, 4, 8, 16, \ldots$</p>
<p>Why twice? A bit has only two choices, 0 or 1. Once a place is full (it already holds a 1), the next larger value has to be twice as big, just as ten is ten times one in decimal.</p>
<p>An $n$-bit unsigned number can make $2^n$ different patterns, from all zeros to all ones. So the range is $0$ through $2^n-1$. Eight bits can count from 0 to 255.</p>
<h2>Formal ideas</h2>
<p>A <strong>bit</strong> is a binary digit, 0 or 1. The rightmost bit is the ones place (weight $2^0=1$). The next bit has weight $2^1=2$, then $4$, $8$, and so on. To convert a binary pattern to decimal, add the weights of the bits that are 1.</p>
<p>Later we will group bits in sets of four and write each group as one <strong>hex</strong> digit (0–9, then A–F). That is only a shorthand: $1101_2$ is the hex digit D, and both mean 13. We stay with binary in this unit so the place values feel solid first. Signed numbers (two’s complement) wait until a later unit, after hex and bytes are comfortable.</p>
<div class="example"><h3>Worked example: binary to decimal</h3>
<p>Convert $1101_2$ to decimal. Write the weight above each bit, then add only the 1s.</p>
<ol class="steps">
<li>Weights, right to left: $1$, $2$, $4$, $8$. The bits are $1\,1\,0\,1$.</li>
<li>Rightmost bit: $1\times 1=1$. Next: $0\times 2=0$. Next: $1\times 4=4$. Leftmost: $1\times 8=8$.</li>
<li>Total: $8+4+0+1=13$. So $1101_2=13_{10}$.</li>
<li>How many bits do we need to write 13 with no leading zeros? The pattern is $1101$, so 4 bits. (Three bits only reach $111_2=7$, which is too small.)</li>
</ol></div>
<h2>Boolean operations</h2>
<p>Boolean algebra is the algebra of true and false. In hardware, true is usually 1 (high, on) and false is 0 (low, off).</p>
<p><strong>AND</strong> ($A\cdot B$ or $A\wedge B$) is 1 only if both inputs are 1. Think of two gates on the same path: both must be open.</p>
<p><strong>OR</strong> ($A+B$ or $A\vee B$) is 1 if either input is 1 (or both). One open gate is enough.</p>
<p><strong>NOT</strong> ($\bar A$ or $\neg A$) flips a bit: 0 becomes 1, and 1 becomes 0. Read $\bar A$ as “not A.”</p>
<p>The plus sign is the trap. In Boolean algebra, $A+B$ means OR, not arithmetic plus. $1+1$ is still 1, not 2.</p>
<table class="tbl"><thead><tr><th>Op</th><th>Symbol</th><th>Meaning</th></tr></thead><tbody>
<tr><td>AND</td><td>$\cdot$ or $\wedge$</td><td>1 only if both inputs are 1</td></tr>
<tr><td>OR</td><td>$+$ or $\vee$</td><td>1 if either input is 1</td></tr>
<tr><td>NOT</td><td>bar or $\neg$</td><td>Flips 0↔1</td></tr>
</tbody></table>
<div class="example"><h3>Worked example: AND, OR, NOT</h3>
<p>Let $A=1$ and $B=0$.</p>
<ol class="steps">
<li>AND: both must be 1, but $B$ is 0, so $A\cdot B=0$.</li>
<li>OR: $A$ is already 1, so $A+B=1$.</li>
<li>NOT: $\bar A=0$ and $\bar B=1$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Reading $1000_2$ as “one thousand.” Fix: write the weights over the bits. That pattern is $8$, not $1000_{10}$.</li>
<li>Treating Boolean $+$ as $1+1=2$. Fix: say “OR” whenever you see Boolean plus. $1$ OR $1$ is still $1$.</li>
<li>Forgetting that a 0 still occupies a place when you count bits. Fix: $00101$ as an unsigned number with leading zeros is the same value as $101$, but it is being stored in 5 bits, whose range is $0$ to $31$.</li>
</ul></div>
<ul class="takeaways"><li>Binary weights are powers of 2 — add the weights where the bit is 1.</li><li>Unsigned $n$-bit range: $0$ to $2^n-1$.</li><li>AND, OR, NOT are the primitives; Boolean $+$ means OR.</li></ul>
`,
    problems: [
      { id: 'dig-u1-bin2dec', title: 'Binary to decimal', kind: 'numeric',
        gen(r) {
          const n = r.int(5, 31); const bin = n.toString(2);
          return {
            prompt: String.raw`Convert the binary number $${bin}_2$ to decimal. Enter the decimal value.`,
            answers: [ans('n', 'N', n, '')],
            hints: [
              'Write the place weights over the bits, right to left: 1, 2, 4, 8, 16, … Then add the weights where the bit is 1.',
            ],
            solution: String.raw`<ol class="steps"><li>The bits of ${bin} have weights that are powers of 2, starting at 1 on the right.</li><li>Adding the weights of the 1s gives $${bin}_2=${n}_{10}$.</li></ol>`,
          };
        } },
      { id: 'dig-u1-dec2bin-bits', title: 'Bits needed for N', kind: 'numeric',
        gen(r) {
          const n = r.pick([5, 6, 7, 9, 10, 12, 14, 15, 17, 20, 25, 31]);
          const bits = n.toString(2).length;
          return {
            prompt: String.raw`How many bits are needed to represent ${n} as an unsigned binary integer with no leading zeros? Enter the bit count.`,
            answers: [ans('b', 'b', bits, '')],
            hints: ['Convert to binary and count the digits. If $2^{k-1}\\le N\\le 2^k-1$, you need $k$ bits.'],
            solution: String.raw`<ol class="steps"><li>${n} in binary is ${n.toString(2)} (no leading zeros).</li><li>That pattern has ${bits} bits.</li></ol>`,
          };
        } },
      { id: 'dig-u1-range', title: 'Unsigned range', kind: 'numeric',
        gen(r) {
          const n = r.pick([3, 4, 5, 6, 8]);
          return {
            prompt: String.raw`What is the maximum unsigned integer value that fits in ${n} bits? Enter that maximum.`,
            answers: [ans('m', 'M', 2 ** n - 1, '')],
            hints: ['There are $2^n$ patterns, starting at 0, so the largest is $2^n-1$. All ones in $n$ bits.'],
            solution: String.raw`<ol class="steps"><li>$n=${n}$ bits can make $2^{${n}}=${2 ** n}$ patterns.</li><li>They run from 0 to $2^{${n}}-1=${2 ** n - 1}$.</li></ol>`,
          };
        } },
      { id: 'dig-u1-bool', title: 'Evaluate AND/OR', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 1), B = r.int(0, 1);
          const mode = r.pick(['and', 'or']);
          const v = mode === 'and' ? (A & B) : (A | B);
          const sym = mode === 'and' ? '\\cdot' : '+';
          const name = mode === 'and' ? 'AND' : 'OR';
          return {
            prompt: String.raw`Given $A=${A}$ and $B=${B}$, evaluate $A ${sym} B$ (Boolean ${name}, not arithmetic). Enter 0 or 1.`,
            answers: [ans('y', 'Y', v, '')],
            hints: [mode === 'and' ? 'AND is 1 only if both inputs are 1.' : 'OR is 1 if either input is 1 (or both). Boolean plus is not 1+1=2.'],
            solution: String.raw`<ol class="steps"><li>${name}: ${mode === 'and' ? 'both must be 1.' : 'either 1 is enough. Remember $1+1=1$ in Boolean algebra.'}</li><li>$A ${sym} B=${v}$.</li></ol>`,
          };
        } },
      { id: 'dig-u1-mc', title: 'Concepts: binary & Boolean', kind: 'mc',
        gen: mcPool([
          { q: 'A bit can be…', correct: '0 or 1', wrong: ['any integer', 'only 1', 'a float'], why: 'A bit is a binary digit: two choices, 0 or 1.' },
          { q: 'In Boolean algebra, A+B means…', correct: 'OR', wrong: ['arithmetic sum always', 'AND', 'exclusive divide'], why: 'The plus sign means OR. 1 OR 1 is still 1, not 2.' },
          { q: '8-bit unsigned max is…', correct: '255', wrong: ['128', '256', '127'], why: '2^8−1 = 255 (all eight bits 1). 256 is 2^8, which needs a ninth bit. 127 is the 8-bit two’s-complement maximum, a later idea.' },
          { q: 'Why are binary place weights powers of 2?', correct: 'Each bit has two choices, so the next place is worth twice as much', wrong: ['Computers cannot add 10', 'Hex requires it', 'Voltage is always 2 V'], why: 'Same reason decimal places are powers of 10: the base is the number of digit choices.' },
        ]) },
    ],
  },
  {
    num: 2, slug: 'gates-truth', title: 'Logic Gates & Truth Tables',
    blurb: 'NAND, NOR, XOR, truth tables, and reading gate schematics.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Build a truth table for AND, OR, XOR, and NAND, and explain why every input combination gets its own row.</li>
<li>Evaluate XOR and NAND for given inputs, and say what each gate is detecting.</li>
<li>Explain why NAND (or NOR) is called functionally complete.</li>
</ul>
<h2>Hook</h2>
<p>A logic gate is a tiny decision box. A <strong>truth table</strong> is the complete list of those decisions — no hidden cases. If you can fill the table, you know what the chip will do.</p>
<h2>Intuition</h2>
<p>For two inputs there are four possible pairs: 00, 01, 10, and 11. Why four? Each input has two choices, so $2\times 2=4$. For $n$ inputs you need $2^n$ rows. Leave a row out, and you have not finished defining the gate.</p>
<p>XOR (exclusive OR, $A\oplus B$) is 1 when the inputs <em>differ</em>. OR would also be 1 when both are 1; XOR is not. That “difference detector” is how a half adder will later make a sum bit.</p>
<p>NAND is simply NOT of AND: invert the AND result. NAND(1,1) is 0; every other two-input row is 1. NOR is NOT of OR.</p>
<p>NAND (and NOR) is <strong>functionally complete</strong>: you can rebuild NOT, AND, and OR from NAND alone, and therefore any Boolean function. That is why chips are often packed with NAND gates even when the drawing shows mixed symbols.</p>
<h2>Formal ideas</h2>
<p>A truth table lists every input combination and the output. XOR: $A\oplus B=1$ iff $A\neq B$. NAND: $\overline{A\cdot B}$. NOR: $\overline{A+B}$.</p>
<table class="tbl"><thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th><th>NAND</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
</tbody></table>
<div class="example"><h3>Worked example: a truth-table trace</h3>
<p>Show that $F=A\cdot\bar B + \bar A\cdot B$ is exactly XOR, by filling every row.</p>
<ol class="steps">
<li>$A=0,B=0$: both products have a 0, so $F=0$. Inputs match, so XOR is 0 too.</li>
<li>$A=0,B=1$: $\bar A\cdot B=1$, so $F=1$. Inputs differ — XOR is 1.</li>
<li>$A=1,B=0$: $A\cdot\bar B=1$, so $F=1$. Again they differ.</li>
<li>$A=1,B=1$: both products are 0, so $F=0$. Inputs match — XOR is 0.</li>
</ol>
<p>All four rows agree, so the expression is XOR. This is the habit: do not skip a row, even if it “looks obvious.”</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Mixing XOR with OR. Fix: check the $A=1,B=1$ row. OR is 1; XOR is 0.</li>
<li>Leaving a row out of a truth table. Fix: count $2^n$ rows before you start filling.</li>
<li>Reading the NAND bar as applying to each input separately ($\bar A\cdot\bar B$) instead of to the AND. Fix: NAND is “AND first, then invert the result.” $\bar A\cdot\bar B$ is a different function (NOR, actually, by De Morgan).</li>
</ul></div>
<ul class="takeaways"><li>A truth table has $2^n$ rows for $n$ inputs — fill them all.</li><li>XOR is 1 when inputs differ.</li><li>NAND and NOR can rebuild every other gate.</li></ul>
`,
    problems: [
      { id: 'dig-u2-xor', title: 'XOR value', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 1), B = r.int(0, 1);
          return {
            prompt: String.raw`Given $A=${A}$ and $B=${B}$, find $A\oplus B$ (XOR). Enter 0 or 1.`,
            answers: [ans('y', 'Y', A ^ B, '')],
            hints: ['XOR is 1 when the two inputs are different, and 0 when they are the same.'],
            solution: String.raw`<ol class="steps"><li>Compare the inputs: they ${A === B ? 'match, so XOR is 0' : 'differ, so XOR is 1'}.</li><li>$A\oplus B=${A ^ B}$.</li></ol>`,
          };
        } },
      { id: 'dig-u2-nand', title: 'NAND value', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 1), B = r.int(0, 1);
          const v = +(!(A && B));
          return {
            prompt: String.raw`Given $A=${A}$ and $B=${B}$, evaluate NAND $\overline{A\cdot B}$. Enter 0 or 1.`,
            answers: [ans('y', 'Y', v, '')],
            hints: ['AND the inputs first, then invert that single result. NAND is 0 only when both inputs are 1.'],
            solution: String.raw`<ol class="steps"><li>AND first: $A\cdot B=${A & B}$.</li><li>Invert: $\overline{A\cdot B}=${v}$.</li></ol>`,
          };
        } },
      { id: 'dig-u2-rows', title: 'Truth-table rows', kind: 'numeric',
        gen(r) {
          const n = r.pick([2, 3, 4, 5]);
          return {
            prompt: String.raw`A truth table has ${n} input variables. How many rows does it need? Enter the row count.`,
            answers: [ans('r', 'R', 2 ** n, '')],
            hints: ['Each input has 2 choices, so $n$ inputs give $2^n$ combinations, and each combination is one row.'],
            solution: String.raw`<ol class="steps"><li>Every input is 0 or 1, independently.</li><li>Rows $=2^{${n}}=${2 ** n}$.</li></ol>`,
          };
        } },
      { id: 'dig-u2-mc', title: 'Concepts: gates', kind: 'mc',
        gen: mcPool([
          { q: 'XOR is 1 when…', correct: 'inputs differ', wrong: ['both 1 only', 'both 0 only', 'never'], why: 'Exclusive OR detects difference. Both-1 is the row that separates XOR from ordinary OR.' },
          { q: 'NAND(1,1) equals…', correct: '0', wrong: ['1', 'Z', 'X'], why: 'AND(1,1)=1, then invert to 0. Every other two-input NAND row is 1.' },
          { q: 'Functionally complete gate (alone)…', correct: 'NAND (or NOR)', wrong: ['AND alone', 'buffer alone', 'wire alone'], why: 'NAND (or NOR) can build NOT, AND, and OR, and therefore any Boolean function. AND alone cannot make a NOT.' },
          { q: 'Why must a 3-input truth table have 8 rows?', correct: 'Each input has 2 choices, so there are 2×2×2 = 8 combinations', wrong: ['Gates only have 8 pins', 'Hex requires 8', 'XOR is 8 by definition'], why: '2^n rows. Leaving one out means the function is not fully specified.' },
        ]) },
    ],
  },
  {
    num: 3, slug: 'combinational', title: 'Combinational Building Blocks',
    blurb: 'Adders, muxes, decoders — outputs depend only on current inputs.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain what “combinational” means, and why a half adder’s sum and carry look like XOR and AND.</li>
<li>Find the sum and carry of a half adder, and say when you need a full adder instead.</li>
<li>Count select bits for a mux and output lines for a decoder, and explain why those counts are powers of two.</li>
</ul>
<h2>Hook</h2>
<p>When you add a column of decimal digits, you write a sum digit and maybe carry a 1 to the next column. A <strong>half adder</strong> does the same job for one column of binary. Chips are full of these little blocks, plus switches (muxes) and expanders (decoders).</p>
<h2>Intuition</h2>
<p><strong>Combinational</strong> logic has no memory. The outputs are about the inputs <em>right now</em>, not about what happened yesterday. If you need to remember a count or a state, that is the next unit’s flip-flops.</p>
<p>A half adder takes two bits, $A$ and $B$, and produces a sum bit $S$ and a carry bit $C$. Why XOR and AND? In binary, $1+1$ is $10_2$: you write 0 in this column and carry a 1 to the next. The sum bit is XOR, which is 0 here because the two inputs are the same. The carry bit is AND, which is 1 because both inputs are 1. The other three input pairs match ordinary addition the same way.</p>
<p>A <strong>full adder</strong> also takes a carry-in from the column on the right, so it has three inputs. An $n$-bit ripple adder is just full adders chained, carry to the next column, the way you add on paper.</p>
<p>A <strong>multiplexer (mux)</strong> is a switch: it selects one of several inputs using select bits. A 4-to-1 mux needs 2 select bits because 2 bits can name 4 choices (00, 01, 10, 11). In general a $2^k$-to-1 mux needs $k$ select lines.</p>
<p>A <strong>decoder</strong> is the opposite idea: an $n$-bit code lights exactly one of $2^n$ output lines (one-hot). A 3-to-8 decoder has 8 outputs.</p>
<h2>Formal ideas</h2>
<p>Half adder: $S=A\oplus B$, $C=A\cdot B$. Full adder inputs: $A$, $B$, and carry-in $C_\mathrm{in}$.</p>
<p>Mux: $2^k$ inputs need $k$ select bits. Decoder: $n$ inputs, $2^n$ outputs.</p>
<div class="example"><h3>Worked example: half-adder trace</h3>
<p>Inputs $A=1$, $B=1$.</p>
<ol class="steps">
<li>Sum bit: $S=A\oplus B=0$, because the inputs match.</li>
<li>Carry bit: $C=A\cdot B=1$, because both are 1.</li>
<li>Together that is the two-bit result $10_2=2_{10}$, which is exactly $1+1$. The carry is the “next column.”</li>
</ol>
<p>A 4-to-1 mux: four data inputs, so it needs $\log_2 4=2$ select bits. An 8-to-1 mux needs 3, not 8. The select bus names a choice; it is not one wire per input.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Giving a half adder a carry-in. Fix: two inputs only. The block with carry-in is a full adder.</li>
<li>Thinking a mux adds its inputs. Fix: a mux selects; an adder adds. They are different boxes.</li>
<li>Off-by-one on select bits (claiming an 8-to-1 mux needs 8 select lines). Fix: $k$ bits name $2^k$ things, so 8 inputs need $k=3$.</li>
</ul></div>
<ul class="takeaways"><li>Combinational = no stored state; outputs follow today’s inputs.</li><li>Half adder: XOR for the sum bit, AND for the carry.</li><li>Mux selects (select bits $=\log_2$ of the input count); a decoder expands a code into one-hot lines.</li></ul>
`,
    problems: [
      { id: 'dig-u3-half-sum', title: 'Half-adder sum', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 1), B = r.int(0, 1);
          return {
            prompt: String.raw`For a half adder with inputs $A=${A}$ and $B=${B}$, find the sum bit $S$. Enter 0 or 1.`,
            answers: [ans('S', 'S', A ^ B, '')],
            hints: ['The sum bit is XOR: 1 when the two bits differ, 0 when they are the same (including 1+1, which carries instead).'],
            solution: String.raw`<ol class="steps"><li>$S=A\oplus B$.</li><li>$S=${A ^ B}$. (The carry, if you need it, would be $A\cdot B=${A & B}$.)</li></ol>`,
          };
        } },
      { id: 'dig-u3-half-carry', title: 'Half-adder carry', kind: 'numeric',
        gen(r) {
          const A = r.int(0, 1), B = r.int(0, 1);
          return {
            prompt: String.raw`For a half adder with inputs $A=${A}$ and $B=${B}$, find the carry bit $C$. Enter 0 or 1.`,
            answers: [ans('C', 'C', A & B, '')],
            hints: ['The carry is AND: you only carry a 1 when both bits in this column are 1.'],
            solution: String.raw`<ol class="steps"><li>$C=A\cdot B$.</li><li>$C=${A & B}$.</li></ol>`,
          };
        } },
      { id: 'dig-u3-mux-sel', title: 'Mux select bits', kind: 'numeric',
        gen(r) {
          const k = r.pick([2, 3, 4]); const inputs = 2 ** k;
          return {
            prompt: String.raw`A ${inputs}-to-1 multiplexer needs how many select bits? Enter the number of select lines.`,
            answers: [ans('k', 'k', k, '')],
            hints: ['$k$ select bits can name $2^k$ inputs. So take $\\log_2$ of the input count. An 8-to-1 mux needs 3, not 8.'],
            solution: String.raw`<ol class="steps"><li>$2^{k}=${inputs}$, so $k=${k}$.</li><li>Those $k$ bits name one of the ${inputs} data inputs.</li></ol>`,
          };
        } },
      { id: 'dig-u3-dec-out', title: 'Decoder outputs', kind: 'numeric',
        gen(r) {
          const n = r.pick([2, 3, 4]);
          return {
            prompt: String.raw`An ${n}-to-$2^{n}$ decoder has how many output lines? Enter the count.`,
            answers: [ans('o', 'O', 2 ** n, '')],
            hints: ['An $n$-bit code can name $2^n$ one-hot lines, so there are $2^n$ outputs.'],
            solution: String.raw`<ol class="steps"><li>$n=${n}$ inputs encode $2^{${n}}$ patterns.</li><li>The decoder has ${2 ** n} output lines, one per pattern.</li></ol>`,
          };
        } },
      { id: 'dig-u3-mc', title: 'Concepts: combinational', kind: 'mc',
        gen: mcPool([
          { q: 'Combinational logic…', correct: 'has outputs determined only by current inputs', wrong: ['always stores past inputs', 'needs a clock by definition', 'cannot use XOR'], why: 'No memory. If yesterday’s input can change today’s output, the block is sequential, not combinational.' },
          { q: 'Full adder inputs…', correct: 'A, B, and carry-in', wrong: ['only A', 'clock and reset only', 'eight bits always'], why: 'A full adder adds this column plus the carry from the column to the right. A half adder has only A and B.' },
          { q: 'Why does a 4-to-1 mux need 2 select bits, not 4?', correct: '2 bits can already name 4 choices (00, 01, 10, 11)', wrong: ['Muxes never use binary', 'One select wire can name four inputs', 'Decoders replace the select bits'], why: 'k bits name 2^k things. Extra select wires would be unused codes, not a requirement.' },
          { q: 'The half-adder carry bit is 1 when…', correct: 'both input bits are 1', wrong: ['the inputs differ', 'either input is 1', 'the sum bit is 1'], why: 'Carry is AND. Difference is the XOR/sum story, not the carry.' },
        ]) },
    ],
  },
  {
    num: 4, slug: 'sequential', title: 'Latches, Flip-Flops & Counters',
    blurb: 'Memory elements, edge-triggered FFs, and simple binary counters.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain how a D flip-flop remembers one bit, and why it updates on a clock edge rather than continuously.</li>
<li>Trace a binary counter for a few clocks, including wrap-around, and relate the period to $2^N$.</li>
<li>Say what setup time is for, in plain words.</li>
</ul>
<h2>Hook</h2>
<p>A barn-door timer, or a 3-bit counter counting trailer-axle pulses, has to remember what happened. Combinational logic cannot do that by itself. <strong>Sequential</strong> logic has state: outputs depend on inputs <em>and</em> history.</p>
<h2>Intuition</h2>
<p>A <strong>D flip-flop</strong> is a one-bit memory with a clock. On the capturing edge of the clock (usually the rising edge), $Q$ becomes whatever $D$ is at that instant, and then $Q$ holds until the next edge — even if $D$ wiggles in between. Why a clock? So a whole chip can update together, instead of each gate racing the others.</p>
<p>That “update only at the edge” idea is what <strong>edge-triggered</strong> means. A latch (level-sensitive) is a close cousin that is open for a whole half-cycle; we will stay with flip-flops here.</p>
<p>Chain $N$ flip-flops as a <strong>binary counter</strong> and you get $2^N$ distinct states. After $2^N$ clocks it wraps back to the start. A 3-bit counter has period 8: $000,001,010,\ldots,111$, then $000$ again.</p>
<p><strong>Setup time</strong> is a deadline. $D$ has to be settled and still for a short window just before the clock edge, like signing a form before the notary stamps it. If you change $D$ at the last instant, $Q$ may come out as garbage (metastability). Hold time is a similar window just after the edge.</p>
<h2>Formal ideas</h2>
<p>A D flip-flop stores one bit: $Q$ follows $D$ at the capturing clock edge and holds otherwise. An $N$-bit register is $N$ flip-flops side by side. An $N$-bit binary counter has period $2^N$. After $k$ clocks from 0, the value is $k \bmod 2^N$.</p>
<div class="example"><h3>Worked example: counter trace</h3>
<p>A 3-bit binary counter starts at $000$. What does it show after 5 clocks? After 8?</p>
<ol class="steps">
<li>Each clock adds 1, in binary: $000\to 001\to 010\to 011\to 100\to 101$. After 5 clocks the bits are $101_2=5$.</li>
<li>There are $2^3=8$ patterns, so after 8 clocks it wraps to $000$. After 8, 16, 24, … it is back at 0. After 13 clocks it would show $13 \bmod 8=5$ again.</li>
</ol></div>
<div class="example"><h3>Worked example: a timing trace</h3>
<p>Watch one flip-flop. The clock is a square wave. $D$ changes in between edges. $Q$ should move only at a rising edge.</p>
` + dia.timingTrace([
  { name: 'CLK', bits: '01010101' },
  { name: 'D', bits: '00110011' },
  { name: 'Q', bits: '00001111' },
], 'clock, D, and Q for an edge-triggered D flip-flop') + String.raw`
<ol class="steps">
<li>Read the diagram left to right. Rising clock edges are the 0-to-1 climbs of CLK.</li>
<li>At the first rising edge, $D$ is still 0, so $Q$ stays 0.</li>
<li>At the second rising edge, $D$ has already been 1 for a while, so $Q$ becomes 1 and holds — even later, when $D$ falls, $Q$ does not follow until another edge.</li>
<li>If $Q$ had tracked $D$ continuously, this would not be a flip-flop. That is the whole idea of edge triggering.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking $Q$ follows $D$ all the time. Fix: $Q$ is allowed to change at the clock edge, then it holds. Look at a timing trace, not just a schematic symbol.</li>
<li>Forgetting that a counter wraps. Fix: after $2^N$ states you are back at 0. Use remainder: $k \bmod 2^N$.</li>
<li>Mixing “number of flip-flops” with “number of states.” Fix: $N$ bits give $2^N$ states, not $N$ states. Three flip-flops remember eight patterns.</li>
</ul></div>
<ul class="takeaways"><li>A D flip-flop stores one bit and updates on a clock edge.</li><li>An $N$-bit counter has period $2^N$ and wraps with $\bmod 2^N$.</li><li>$D$ must be stable around the edge (setup and hold), or $Q$ may be wrong.</li></ul>
`,
    problems: [
      { id: 'dig-u4-period', title: 'Counter period', kind: 'numeric',
        gen(r) {
          const n = r.pick([2, 3, 4, 5, 8]);
          return {
            prompt: String.raw`An ${n}-bit binary counter returns to its start after how many distinct states? Enter the period.`,
            answers: [ans('p', 'P', 2 ** n, '')],
            hints: ['$N$ bits can make $2^N$ patterns, so the counter’s period is $2^N$ clocks.'],
            solution: String.raw`<ol class="steps"><li>$N=${n}$ flip-flops store ${n} bits.</li><li>Period $=2^{${n}}=${2 ** n}$ distinct states, then it wraps.</li></ol>`,
          };
        } },
      { id: 'dig-u4-state', title: 'Counter value after k clocks', kind: 'numeric',
        gen(r) {
          const n = r.pick([3, 4]); const k = r.int(1, 2 ** n + 5);
          const v = k % (2 ** n);
          return {
            prompt: String.raw`An ${n}-bit binary counter starts at 0. After ${k} clock pulses, what decimal value does it show? Enter the value.`,
            answers: [ans('v', 'v', v, '')],
            hints: [`It wraps every $2^{n}=${2 ** n}$ counts. The value is $k \\bmod 2^{n}$.`],
            solution: String.raw`<ol class="steps"><li>The counter has $2^{${n}}=${2 ** n}$ states, starting at 0.</li><li>After ${k} clocks: $${k} \bmod ${2 ** n}=${v}$.</li></ol>`,
          };
        } },
      { id: 'dig-u4-bits-store', title: 'Bits in register', kind: 'numeric',
        gen(r) {
          const w = r.pick([4, 8, 16, 32]);
          return {
            prompt: String.raw`A ${w}-bit register is made of ${w} D flip-flops side by side. How many bits does it store? Enter the width.`,
            answers: [ans('b', 'b', w, '')],
            hints: ['Each D flip-flop stores one bit, so the width of the register is the bit count it stores.'],
            solution: String.raw`<p>One flip-flop per bit, so the register stores ${w} bits.</p>`,
          };
        } },
      { id: 'dig-u4-mc', title: 'Concepts: sequential', kind: 'mc',
        gen: mcPool([
          { q: 'A D flip-flop…', correct: 'captures D on a clock edge and holds Q', wrong: ['is purely combinational', 'never needs a clock', 'only stores when D=0'], why: 'Edge-triggered memory. Q does not follow D between edges.' },
          { q: 'Sequential logic…', correct: 'depends on history/state', wrong: ['ignores past always', 'forbids clocks', 'is only analog'], why: 'State is remembered history. Combinational logic has no state.' },
          { q: 'A 3-bit binary counter has how many distinct states?', correct: '8', wrong: ['3', '6', '9'], why: '2^3 = 8, not 3. N flip-flops give 2^N patterns.' },
          { q: 'If D changes in the middle of a clock period, Q of an edge-triggered D flip-flop…', correct: 'stays at its old value until the next capturing edge', wrong: ['follows D immediately', 'resets to 0', 'becomes XOR of D and the clock'], why: 'That is the point of edge triggering. A timing trace should show Q holding between edges.' },
        ]) },
    ],
  },
  {
    num: 5, slug: 'hex-twos', title: 'Hex, Bytes & Two’s Complement',
    blurb: 'Hex shorthand, byte size, and signed integers with two’s complement.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Read and write hexadecimal as a shorthand for groups of 4 bits, and convert a short hex value to decimal.</li>
<li>Relate bytes to bits (1 byte = 8 bits = 2 hex digits).</li>
<li>Encode and decode two’s-complement values, and explain why invert-then-add-1 works.</li>
</ul>
<h2>Hook</h2>
<p>Binary is honest but long. The pattern $11010110$ is hard to read on a page; the hex form D6 is the same 8 bits. And we still need a way to store negative amounts — a temperature below zero, or a count that went down. Two’s complement is how almost every chip does that.</p>
<h2>Intuition</h2>
<p>We will learn hex first, as a short way to write bits, and only then learn two’s complement, which reuses those bits to store negative numbers. Each idea has a why, and we will not rush the vocabulary.</p>
<h3>Hexadecimal, slowly</h3>
<p>A <strong>hexadecimal</strong> (base 16) digit is a shorthand for four bits, sometimes called a nibble. Why four? Four bits make $2^4=16$ patterns, and hex has 16 digits, so one digit covers every 4-bit pattern exactly.</p>
<p>The digits are $0$–$9$, then $A=10$, $B=11$, $C=12$, $D=13$, $E=14$, $F=15$. $F$ is $1111_2$. $A$ is $1010_2$. You do not need a new kind of number — hex is only a writing system for the same integers you already know.</p>
<p>Place values in hex are powers of 16. The ones place is $16^0=1$. The next digit is worth $16$. Then $256$, and so on.</p>
<div class="example"><h3>Worked example: hex to decimal</h3>
<p>Convert $\mathrm{0x}2A$ to decimal, then to bits.</p>
<ol class="steps">
<li>$A$ is the ones place: $A=10$.</li>
<li>$2$ is the sixteens place: $2\times 16=32$.</li>
<li>Add: $32+10=42$. So $\mathrm{0x}2A=42_{10}$.</li>
<li>Bits: $2$ is $0010$, $A$ is $1010$, so the byte is $0010\,1010_2$. Same quantity, three writings.</li>
</ol></div>
<p>A <strong>byte</strong> is 8 bits, which is exactly two hex digits. That is why memory and file sizes are so often counted in bytes. Three bytes are 24 bits; 4 bytes are 32 bits.</p>
<h2>Formal ideas</h2>
<h3>Why we need a signed representation</h3>
<p>Unsigned 8-bit values run from 0 to 255. There is no pattern left for $-1$. <strong>Two’s complement</strong> reuses the same 8 bits so that roughly the upper half of the patterns means negative.</p>
<p>A useful picture is a wrapping odometer. Count up: $\ldots, 253, 254, 255$, then back to $0$. Step <em>back</em> from 0 and you land on 255. So 255 is a natural code for $-1$. 254 is $-2$, and so on. That wrapping story is two’s complement.</p>
<p>The usual recipe to negate a number: invert every bit, then add 1. Why the extra 1? Inverting alone (ones’ complement) gives two zeros, $+0$ and $-0$. Adding 1 makes $x$ and $-x$ add up to $2^n$, which drops off the end and becomes $0$ in $n$ bits. So $x+(-x)=0$, as it should.</p>
<p>The leftmost bit (MSB) is the sign bit: 0 for $\ge 0$, and 1 for negative. It is still a place value, though — it is worth $-2^{n-1}$, not “just a minus sign glued on.”</p>
<div class="example"><h3>Worked example: encode $-5$ in 8 bits</h3>
<ol class="steps">
<li>Start with $+5$: $00000101_2$.</li>
<li>Invert every bit: $11111010_2$.</li>
<li>Add 1: $11111011_2$. That is the 8-bit two’s-complement code for $-5$.</li>
<li>Check: add $+5$ and this pattern: $00000101+11111011=1\,00000000$. The leading 1 falls off the 8-bit end, leaving $00000000$. They really do cancel.</li>
</ol></div>
<div class="example"><h3>Worked example: read a signed pattern</h3>
<p>Interpret $11111111$ as 8-bit two’s complement.</p>
<ol class="steps">
<li>The MSB is 1, so the value is negative.</li>
<li>Negate it to see the magnitude: invert $00000000$, add 1, get $00000001$. So the value is $-1$.</li>
<li>Or use the wrap story: $11111111$ is one step before $00000000$, hence $-1$. (If this had been unsigned, the same bits would mean 255. Always ask “signed or unsigned?” first.)</li>
</ol></div>
<p>Range: $n$-bit two’s complement runs from $-2^{n-1}$ to $2^{n-1}-1$. For 8 bits that is $-128$ to $+127$. Why one extra negative? Zero takes a non-negative pattern, and there is one leftover pattern $1000\ldots0$, which is $-2^{n-1}$.</p>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Reading a signed $11111111$ as 255. Fix: ask first, “is this unsigned or two’s complement?” Same bits, different meanings.</li>
<li>Inverting the bits but forgetting to add 1. Fix: check that $x+(-x)$ wraps to 0. If it wraps to all ones, you stopped at ones’ complement.</li>
<li>Thinking hex changes the value. Fix: $\mathrm{0x}2A$, $42$, and $00101010_2$ are the same quantity in three writings.</li>
<li>Mixing up the maxima: 8-bit signed max is 127, not 255 or 128. Fix: the positive side only goes to $2^{n-1}-1$.</li>
</ul></div>
<ul class="takeaways"><li>One hex digit = 4 bits; two hex digits = one byte = 8 bits.</li><li>Two’s complement negate: invert, then add 1. Check by adding to the original and seeing a wrap to 0.</li><li>MSB is the sign; $n$-bit range is $-2^{n-1}$ to $2^{n-1}-1$.</li></ul>
`,
    problems: [
      { id: 'dig-u5-hex', title: 'Hex to decimal', kind: 'numeric',
        gen(r) {
          const n = r.int(10, 255);
          const hex = n.toString(16).toUpperCase();
          return {
            prompt: String.raw`Convert hexadecimal $\mathrm{0x}${hex}$ to decimal. Enter the decimal value.`,
            answers: [ans('n', 'N', n, '')],
            hints: ['Each hex digit is a place in base 16. For two digits: (high digit)×16 + (low digit). A=10, B=11, …, F=15.'],
            solution: String.raw`<ol class="steps"><li>Write $\mathrm{0x}${hex}$ in base 16.</li><li>The value is ${n} in decimal. (It is the same number as the 8-bit pattern ${n.toString(2).padStart(8, '0')}.)</li></ol>`,
          };
        } },
      { id: 'dig-u5-bytes', title: 'Bits in N bytes', kind: 'numeric',
        gen(r) {
          const b = r.pick([1, 2, 4, 8]);
          return {
            prompt: String.raw`How many bits are in ${b} byte(s)? Enter the bit count.`,
            answers: [ans('x', 'x', b * 8, '')],
            hints: ['One byte is 8 bits, which is also two hex digits. Multiply the byte count by 8.'],
            solution: String.raw`<ol class="steps"><li>1 byte = 8 bits.</li><li>${b}×8=${b * 8} bits.</li></ol>`,
          };
        } },
      { id: 'dig-u5-tmax', title: 'Two’s complement max', kind: 'numeric',
        gen(r) {
          const n = r.pick([4, 5, 8]);
          return {
            prompt: String.raw`In ${n}-bit two’s complement, what is the largest positive integer? Enter that maximum.`,
            answers: [ans('m', 'M', 2 ** (n - 1) - 1, '')],
            hints: ['The MSB is the sign. The positive side goes up to $2^{n-1}-1$, not $2^n-1$ (that would be unsigned).'],
            solution: String.raw`<ol class="steps"><li>Range is $-2^{${n}-1}$ to $2^{${n}-1}-1$.</li><li>Largest positive: $2^{${n - 1}}-1=${2 ** (n - 1) - 1}$.</li></ol>`,
          };
        } },
      { id: 'dig-u5-twos', title: 'Decode a two’s-complement pattern', kind: 'numeric',
        gen(r) {
          const n = r.pick([4, 5, 8]);
          const min = -(2 ** (n - 1));
          const max = 2 ** (n - 1) - 1;
          const val = r.int(min, max);
          const bits = (val < 0 ? val + 2 ** n : val).toString(2).padStart(n, '0');
          return {
            prompt: String.raw`The ${n}-bit two’s-complement pattern ${bits} represents what signed integer? Enter the signed value (include a minus sign if it is negative).`,
            answers: [ans('v', 'v', val, '')],
            hints: [
              'If the leftmost bit is 0, the value is the ordinary unsigned reading. If it is 1, the value is negative: invert, add 1, then attach a minus sign. Or use: unsigned reading minus $2^n$ when the MSB is 1.',
            ],
            solution: String.raw`<ol class="steps"><li>MSB of ${bits} is ${bits[0]}, so the value is ${val < 0 ? 'negative' : 'non-negative'}.</li><li>The signed integer is ${val}.</li></ol>`,
          };
        } },
      { id: 'dig-u5-mc', title: 'Concepts: hex & signed', kind: 'mc',
        gen: mcPool([
          { q: 'One hex digit represents…', correct: '4 bits', wrong: ['8 bits', '1 bit', '16 bits'], why: 'A nibble. 2^4 = 16 patterns, and hex has 16 digits. A byte is two hex digits, hence 8 bits.' },
          { q: 'In two’s complement, MSB=1 means…', correct: 'the value is negative', wrong: ['always zero', 'unsigned only', 'overflow forever'], why: 'The sign bit. The same pattern would be a large unsigned number, so always ask which encoding is in use.' },
          { q: 'To negate in two’s complement you…', correct: 'invert the bits, then add 1', wrong: ['invert only', 'just flip the sign bit', 'subtract 1, then invert'], why: 'Invert-plus-one makes x and −x wrap to 0. Invert-only is ones’ complement and gives two zeros.' },
          { q: '0x2A, 42, and 00101010₂ are…', correct: 'the same quantity written three ways', wrong: ['three different numbers', 'only equal in 16-bit mode', 'meaningless without a clock'], why: 'Hex is a shorthand for bits, not a different value.' },
        ]) },
    ],
  },
  {
    num: 6, slug: 'fsm-timing', title: 'Finite State Machines & Timing Intro',
    blurb: 'Mealy/Moore idea, state counting, and a gentle timing constraint.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe an FSM as named states plus transition rules, and contrast Moore and Mealy outputs.</li>
<li>Find the minimum number of bits needed to encode a given number of states, and explain the rounding-up.</li>
<li>Add $t_{\mathrm{clk}\to q}$, $t_{\mathrm{logic}}$, and $t_{\mathrm{setup}}$ to get a minimum clock period, and say why each term is there.</li>
</ul>
<h2>Hook</h2>
<p>A barn-door opener, or a traffic light, is a little machine with named states (open, closing, closed). It only changes when a rule and a clock say so. That is a <strong>finite state machine (FSM)</strong>: sequential logic with a story, not just a bag of flip-flops.</p>
<h2>Intuition</h2>
<p>An FSM has a finite list of states, rules for how to move from one state to the next (often on an input plus a clock), and outputs. Design in that order: name the states, draw the arrows, encode the states in bits, then build next-state logic and output logic around flip-flops.</p>
<p><strong>Moore</strong> outputs depend only on the current state. The red lamp is on because we are in state RED. <strong>Mealy</strong> outputs can also look at the current input. Mealy can react a little sooner, but the output may glitch when the input does, so it is a bit messier to reason about.</p>
<p>Why the bit count rounds up: 1 bit names only 2 states. 3 states therefore need 2 bits ($2^2=4\ge 3$), with one spare code left over. 5 states need 3 bits, not 2, because 2 bits only name 4 patterns. The formula is $\lceil\log_2 S\rceil$.</p>
<h2>Formal ideas</h2>
<p>Minimum state bits: $\lceil\log_2 S\rceil$ for $S$ states.</p>
<p>A rough timing budget between flip-flops: the clock period must satisfy $T_{\mathrm{clk}}\ge t_{\mathrm{clk}\to q}+t_{\mathrm{logic}}+t_{\mathrm{setup}}$.</p>
<p>Why those three terms, in order:</p>
<ol class="steps">
<li>$t_{\mathrm{clk}\to q}$ is how long after an edge the flip-flop’s $Q$ is actually valid.</li>
<li>$t_{\mathrm{logic}}$ is how long the combinational next-state logic then needs to compute a new $D$.</li>
<li>$t_{\mathrm{setup}}$ is the “sit still” window $D$ needs before the <em>next</em> edge.</li>
</ol>
<p>If the clock is too fast, the next edge stamps $D$ before it is ready, and the machine can jump to a nonsense state.</p>
` + dia.timingBudget() + String.raw`
<div class="example"><h3>Worked example: encoding states</h3>
<p>A traffic light with states G, Y, and R.</p>
<ol class="steps">
<li>$S=3$ states. One bit only names 2 states, so 1 bit is not enough.</li>
<li>Two bits name 4 patterns, and $4\ge 3$, so 2 bits are enough (one spare code).</li>
<li>In a formula: $\lceil\log_2 3\rceil=2$.</li>
</ol></div>
<div class="example"><h3>Worked example: a timing budget</h3>
<p>$t_{\mathrm{clk}\to q}=2\ \text{ns}$, $t_{\mathrm{logic}}=5\ \text{ns}$, $t_{\mathrm{setup}}=1\ \text{ns}$.</p>
<ol class="steps">
<li>The three pieces sit end to end between edges, so $T_{\mathrm{clk}}\ge 2+5+1=8\ \text{ns}$.</li>
<li>If the clock period is 8 ns, there is no leftover slack. If you are given a 10 ns period, the slack is $10-8=2\ \text{ns}$ — a little cushion.</li>
<li>A 6 ns period would be too small: the setup window would overlap the logic, and the next state could be sampled early.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using $\lfloor\log_2 S\rfloor$ and claiming 5 states fit in 2 bits. Fix: 2 bits name only 4 patterns. Always check $2^k\ge S$.</li>
<li>Adding only two of the three delays. Fix: name each piece — clock-to-Q, logic, setup — then add all three.</li>
<li>Mixing period (ns) with frequency (MHz). Fix: they are reciprocals, with a unit conversion. This unit asks for the period unless a problem says otherwise.</li>
</ul></div>
<ul class="takeaways"><li>FSM = named states + transitions + outputs (Moore: state only; Mealy: state and inputs).</li><li>Bits to encode $=\lceil\log_2 S\rceil$; check $2^k\ge S$.</li><li>$T_{\mathrm{clk}}$ must cover $t_{\mathrm{clk}\to q}+t_{\mathrm{logic}}+t_{\mathrm{setup}}$.</li></ul>
`,
    problems: [
      { id: 'dig-u6-encode', title: 'Bits to encode states', kind: 'numeric',
        gen(r) {
          const s = r.pick([3, 4, 5, 6, 7, 8, 9, 16]);
          const bits = Math.ceil(Math.log2(s));
          return {
            prompt: String.raw`What is the minimum number of bits needed to encode ${s} distinct FSM states? Enter the bit count.`,
            answers: [ans('b', 'b', bits, '')],
            hints: ['You need the smallest $k$ with $2^k\\ge S$, which is $\\lceil\\log_2 S\\rceil$. Check by powers of two: 2, 4, 8, 16, …'],
            solution: String.raw`<ol class="steps"><li>Find the smallest $k$ with $2^k\ge ${s}$.</li><li>$k=${bits}$, because $2^{${bits}}=${2 ** bits}$ ${2 ** bits >= s ? 'is enough' : ''} and one fewer bit would name only ${2 ** (bits - 1)} patterns.</li></ol>`,
          };
        } },
      { id: 'dig-u6-period', title: 'Min clock period', kind: 'numeric',
        gen(r) {
          const cq = r.pick([1, 2]), logic = r.pick([3, 4, 5, 6]), su = r.pick([1, 2]);
          return {
            prompt: String.raw`Given $t_{\mathrm{clk}\to q}=${qty(cq, 'ns')}$, $t_{\mathrm{logic}}=${qty(logic, 'ns')}$, and $t_{\mathrm{setup}}=${qty(su, 'ns')}$, find the minimum clock period $T_{\mathrm{clk}}$ in nanoseconds. Enter $T_{\mathrm{clk}}$.`,
            answers: [ans('T', 'T', cq + logic + su, 'ns')],
            hints: ['The three delays sit end to end between clock edges: $T_{\\mathrm{clk}}\\ge t_{\\mathrm{clk}\\to q}+t_{\\mathrm{logic}}+t_{\\mathrm{setup}}$. Add all three.'],
            solution: String.raw`<ol class="steps"><li>Clock-to-Q, then logic, then setup: ${cq}+${logic}+${su}.</li><li>$T_{\mathrm{clk}}=${cq + logic + su}\ \text{ns}$.</li></ol>`,
            svg: dia.timingBudget({ cq: qty(cq, 'ns'), logic: qty(logic, 'ns'), su: qty(su, 'ns') }),
          };
        } },
      { id: 'dig-u6-slack', title: 'Timing slack', kind: 'numeric',
        gen(r) {
          const cq = r.pick([1, 2]), logic = r.pick([3, 4, 5]), su = r.pick([1, 2]);
          const need = cq + logic + su;
          const T = need + r.pick([1, 2, 3, 4]);
          return {
            prompt: String.raw`A design has $t_{\mathrm{clk}\to q}=${qty(cq, 'ns')}$, $t_{\mathrm{logic}}=${qty(logic, 'ns')}$, and $t_{\mathrm{setup}}=${qty(su, 'ns')}$. The clock period is ${qty(T, 'ns')}. How many nanoseconds of slack remain ($T_{\mathrm{clk}}$ minus the required sum)? Enter the slack in ns.`,
            answers: [ans('s', 's', T - need, 'ns')],
            hints: ['Required period is the sum of the three delays. Slack is how much longer the actual period is than that sum.'],
            solution: String.raw`<ol class="steps"><li>Required: $${cq}+${logic}+${su}=${need}\ \text{ns}$.</li><li>Slack: $${T}-${need}=${T - need}\ \text{ns}$. Positive slack means the period is long enough.</li></ol>`,
          };
        } },
      { id: 'dig-u6-mc', title: 'Concepts: FSM & timing', kind: 'mc',
        gen: mcPool([
          { q: 'Moore outputs depend on…', correct: 'current state', wrong: ['only future inputs', 'the PCB color', 'RNG'], why: 'Moore: output is a function of state. Mealy also looks at the current input.' },
          { q: 'If T_clk is too small…', correct: 'setup may fail / wrong values captured', wrong: ['power always drops to zero', 'FSMs become combinational', 'hex turns into decimal'], why: 'The next edge can stamp D before the logic has finished. The machine may enter a nonsense state.' },
          { q: 'Five FSM states need at least how many bits?', correct: '3', wrong: ['2', '5', '1'], why: '2 bits name only 4 patterns. 2^3 = 8 ≥ 5, so 3 bits. Always check 2^k ≥ S.' },
          { q: 'Why does the minimum period add clk-to-Q, logic, and setup?', correct: 'Those three delays happen in sequence between one clock edge and the next', wrong: ['They are the same delay counted three times', 'Only setup matters if the clock is periodic', 'Flip-flops do not have a clock-to-Q delay'], why: 'Q becomes valid after clk-to-Q, logic then computes D, and D must sit still for setup before the next edge.' },
        ]) },
    ],
  },
];
