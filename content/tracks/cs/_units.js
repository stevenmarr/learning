'use strict';
const { fmt, qty, ans, mcPool } = require('../../helpers');

module.exports = [
  {
    num: 1, slug: 'comp-thinking', title: 'Computational Thinking',
    blurb: 'Decomposition, patterns, abstraction, and algorithms — think before you type.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Name the four pillars of computational thinking and say what each one is for.</li>
<li>Break a real job into steps, and tell a complete algorithm from a vague wish.</li>
<li>Count the steps in a simple “do this for each item” procedure.</li>
</ul>
<h2>Hook</h2>
<p>Before anyone types a line of code, the watering job at Sandy Boots Farm is already a computer-science problem: several pens, a moisture cutoff, a valve, and a log. The thinking comes first. The syntax can wait.</p>
<h2>Intuition</h2>
<p>Computational thinking is a way of organizing a job so that a person — or later a machine — can carry it out without guessing.</p>
<p><strong>Decomposition</strong> is splitting a hard job into smaller ones you can actually finish. Why it helps: a pile called “water the farm” is paralyzing; “read this pen’s sensor” is not.</p>
<p><strong>Pattern recognition</strong> is noticing that you have seen this structure before. If every pen is checked the same way, you do not invent twelve different procedures.</p>
<p><strong>Abstraction</strong> is hiding detail behind a useful name. “Pen 4” hides the hose layout, the sensor model, and the valve brand. You keep what matters for the decision and set the rest aside — on purpose, not by forgetting.</p>
<p><strong>Algorithms</strong> are finite, unambiguous sequences that eventually stop. “Water the dry pens” is a wish. “For each pen, if moisture is below 30%, open the valve for 2 minutes, then log it” is an algorithm. The why: a machine cannot fill in what you left unsaid, and a procedure that never says when to stop is not finished.</p>
<h2>Formal ideas</h2>
<p>An algorithm must be <strong>finite</strong> (a last step exists), <strong>unambiguous</strong> (two careful readers would do the same thing), and it must <strong>terminate</strong> (it does not loop forever). “Step” here just means one clear action, such as “read a sensor” or “open a valve.”</p>
<div class="example"><h3>Worked example: a watering schedule</h3>
<p>Task: water each of 12 pens if its moisture is below 30%.</p>
<ol class="steps">
<li>Decompose: read the sensor → decide → open the valve if needed → log the result. Those four pieces can be designed and checked one at a time.</li>
<li>Abstract: the name “pen” hides the hose path. That is useful. It would not be useful to hide the moisture cutoff, because the decision needs that number.</li>
<li>The algorithm: for each of the 12 pens, if it is dry, water it for 2 minutes, then write a log line. It stops after the last pen. That is termination.</li>
<li>Count the work, if every pen is visited once: 12 decide-and-act cycles. If each cycle is 1 step after 2 setup steps (fetch the cutoff, open the log), the total is $2+12=14$ steps. You will practice counts like this in the problems.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Jumping to programming syntax before the steps are clear. Fix: write the procedure in ordinary sentences first. If a person could not follow it, a computer cannot either.</li>
<li>Calling something an algorithm when it never says when to stop. Fix: add a last step, or a clear “until” condition that will eventually become true.</li>
<li>Abstracting so hard that you hide a needed detail (for example, which pens have no valve). Fix: ask “does my decision still have the facts it needs?”</li>
</ul></div>
<ul class="takeaways"><li>Think before syntax: decompose, spot patterns, name what matters, then write steps.</li><li>An algorithm is finite, clear, and it terminates.</li><li>Abstraction is a feature — as long as the decision still has the facts it needs.</li></ul>
`,
    problems: [
      { id: 'cs-u1-steps', title: 'Count algorithm steps', kind: 'numeric',
        gen(r) {
          const n = r.int(3, 12);
          return {
            prompt: String.raw`An algorithm does 2 setup steps, then 1 step for each of ${n} items. How many steps in total? Enter the total.`,
            answers: [ans('s', 'S', 2 + n, '')],
            hints: ['Add the setup work to one step per item: total = 2 + (number of items).'],
            solution: String.raw`<ol class="steps"><li>Setup is 2 steps, and it happens once.</li><li>Then one step for each of ${n} items: $2+${n}=${2 + n}$.</li></ol>`,
          };
        } },
      { id: 'cs-u1-decomp', title: 'Even split fraction', kind: 'numeric',
        gen(r) {
          const n = r.pick([3, 4, 5, 6]);
          return {
            prompt: String.raw`A job is split evenly into ${n} subproblems. What percent of the original work is each piece? Enter the percent.`,
            answers: [ans('p', 'p', 100 / n, '%')],
            hints: ['Even split means each piece is $100/n$ percent of the original job.'],
            solution: String.raw`<ol class="steps"><li>Decomposition split the work into ${n} equal pieces.</li><li>Each piece is $100/${n}=${fmt(100 / n)}\%$.</li></ol>`,
          };
        } },
      { id: 'cs-u1-mc', title: 'Concept check: thinking', kind: 'mc',
        gen: mcPool([
          { q: 'Abstraction means…', correct: 'hiding detail behind a useful name/interface', wrong: ['writing longer code', 'avoiding math', 'using a faster computer'], why: 'You keep what the decision needs and hide the rest on purpose. It is not “skip the thinking.”' },
          { q: 'A good algorithm must…', correct: 'be finite, unambiguous, and terminate', wrong: ['use recursion', 'be written in Python', 'never use memory'], why: 'Those three properties are what make a procedure followable by a person or a machine. Language is a later choice.' },
          { q: 'Decomposition is…', correct: 'breaking a problem into smaller parts', wrong: ['sorting data', 'compiling code', 'encrypting input'], why: 'Split a hard job into pieces you can actually finish, then combine them.' },
          { q: 'Why must an algorithm terminate?', correct: 'A procedure that never stops cannot be trusted to produce a finished answer', wrong: ['Computers overheat after 1 second', 'Termination is only for math class', 'Loops are illegal'], why: '“Water the pens” with no last step could run forever. A finished algorithm names when it is done.' },
        ]) },
    ],
  },
  {
    num: 2, slug: 'algorithms', title: 'Algorithms: Search, Sort & Correctness',
    blurb: 'Linear vs binary search, sorting intuition, and checking that a procedure works.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Hand-trace linear search and binary search, and explain why binary search needs a sorted list.</li>
<li>Hand-trace a simple loop and a recursive “smaller copy” process, including the base case.</li>
<li>Say what correctness and termination mean, and why a lucky example is not a proof.</li>
</ul>
<h2>Hook</h2>
<p>Suppose the Cedar Crew ear tags are written in a notebook in numerical order, and you need to find tag 7. You can start at the top and walk down, or you can open to the middle and throw away half the remaining pages at each step. The second idea is faster — but only because the list is ordered.</p>
<h2>Intuition</h2>
<p>An algorithm is a recipe with guarantees, not just “steps that seemed to work once.”</p>
<p><strong>Linear search</strong> checks items one by one. In a list of $n$ items, the worst case is $n$ looks: the thing you want is last, or it is missing.</p>
<p><strong>Binary search</strong> on a <em>sorted</em> list looks at the middle, then throws away the half that cannot contain the target. Why that is legal: if the middle value is too small, every item to the left is also too small, because the list is in order. If the list is unsorted, that move is a lie — you might throw away the very item you wanted. Each step cuts the remaining range in half, so you need about $\log_2 n$ looks (more precisely $\lceil\log_2 n\rceil$ in the usual count).</p>
<p>A <strong>loop</strong> is a repeat-until-done idea: walk through the items, and each time do the same kind of step, maybe updating a running total.</p>
<p>A <strong>recursive</strong> idea solves a problem by solving a smaller copy of the same problem, then combining. It only works if there is a <strong>base case</strong> — the smallest question you answer directly — so the shrinking eventually stops.</p>
<h2>Formal ideas</h2>
<p>Let $n$ be the length of the list. Linear search worst-case comparisons: $n$. Binary search on a sorted list: about $\lceil\log_2 n\rceil$ comparisons. <strong>Correctness</strong> means the procedure always gives the right answer, not just on the example you tried. <strong>Termination</strong> means it always stops.</p>
<div class="example"><h3>Worked example: binary-search hand trace</h3>
<p>Find 7 in the sorted list $[1, 3, 5, 7, 9]$, with indices $0$ through $4$. At each step, $\mathrm{mid}$ is the floor of $(\mathrm{low}+\mathrm{high})/2$ — the middle index, rounded down if there are two middle spots.</p>
<table class="tbl"><thead><tr><th>Step</th><th>low</th><th>high</th><th>mid</th><th>Value at mid</th><th>Action</th></tr></thead><tbody>
<tr><td>1</td><td>0</td><td>4</td><td>2</td><td>5</td><td>7 is larger than 5, so throw away the left half: set low $=3$</td></tr>
<tr><td>2</td><td>3</td><td>4</td><td>3</td><td>7</td><td>Found in 2 steps</td></tr>
</tbody></table>
<ol class="steps">
<li>The first mid is index 2, value 5. Because the list is sorted, 7 cannot be in $[1, 3, 5]$. We keep only the right side.</li>
<li>Now the remaining range is indices 3 to 4. Mid is 3, value 7. Done.</li>
<li>Linear search on the same list would have checked 1, then 3, then 5, then 7 — four looks this time. In the worst case it would check all five.</li>
</ol></div>
<div class="example"><h3>Worked example: a loop trace</h3>
<p>Count how many times 2 appears in $[2, 1, 2, 2]$. Start a counter at 0. Walk left to right; each time you see a 2, add 1.</p>
<ol class="steps">
<li>See 2: counter becomes 1.</li>
<li>See 1: counter stays 1.</li>
<li>See 2: counter becomes 2.</li>
<li>See 2: counter becomes 3. The list has ended, so the loop stops. The answer is 3.</li>
</ol>
<p>Writing the running total in a table like this catches off-by-one slips before you ever touch code.</p></div>
<div class="example"><h3>Worked example: a recursion trace</h3>
<p>Question: how many goats in a line of 4? Recursive idea: 1 (the first goat) plus however many are in the remaining line of 3. A line of 0 goats is 0 — that is the base case, answered directly, so the shrinking stops.</p>
<ol class="steps">
<li>goats(0) = 0 (base case — no further question).</li>
<li>goats(1) = 1 + goats(0) = 1.</li>
<li>goats(2) = 1 + goats(1) = 2.</li>
<li>goats(3) = 1 + goats(2) = 3.</li>
<li>goats(4) = 1 + goats(3) = 4.</li>
</ol>
<p>If you leave out the base case, “how many in the remaining line?” never ends. That is why termination and the base case belong together.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using binary search on an unsorted list. Fix: sort first, or use linear search. Throwing away a half is only legal when order is guaranteed.</li>
<li>Off-by-one when picking mid, or forgetting to move low just past mid (so the range never shrinks). Fix: write the low/mid/high table for a tiny list, like the example.</li>
<li>A recursive idea with no base case. Fix: name the smallest question you can answer immediately, and check that every other question gets strictly smaller.</li>
<li>Treating “it worked on this list” as a proof of correctness. Fix: ask what happens on an empty list, a missing item, or a one-item list.</li>
</ul></div>
<ul class="takeaways"><li>Sorted + binary search beats linear search for large $n$, because each look throws away half.</li><li>Hand-trace loops and recursive “smaller copies” on tiny examples, with a base case so recursion stops.</li><li>Correctness is about every case, not a lucky one.</li></ul>
`,
    problems: [
      { id: 'cs-u2-linear-worst', title: 'Linear search worst case', kind: 'numeric',
        gen(r) {
          const n = r.pick([5, 8, 10, 20, 50]);
          return {
            prompt: String.raw`Using linear search on an unsorted list of ${n} items, how many comparisons are needed in the worst case? Enter the number.`,
            answers: [ans('c', 'c', n, '')],
            hints: ['In the worst case the item is last, or it is missing, so you may have to look at every item: $n$ comparisons.'],
            solution: String.raw`<ol class="steps"><li>Linear search walks one by one and cannot skip.</li><li>Worst case: ${n} comparisons.</li></ol>`,
          };
        } },
      { id: 'cs-u2-binary', title: 'Binary search steps (approx)', kind: 'numeric',
        gen(r) {
          const n = r.pick([8, 16, 32, 64, 128]);
          const steps = Math.ceil(Math.log2(n));
          return {
            prompt: String.raw`About how many steps does binary search need on ${n} sorted items? Enter $\lceil\log_2 n\rceil$.`,
            answers: [ans('s', 's', steps, '')],
            hints: ['Each step halves the remaining range, so the step count is about $\\lceil\\log_2 n\\rceil$. For a power of two, that is exactly the power (8 items → 3 steps).'],
            solution: String.raw`<ol class="steps"><li>$n=${n}$ is a power of 2, and $\log_2 ${n}=${Math.log2(n)}$.</li><li>$\lceil\log_2 n\rceil=${steps}$.</li></ol>`,
          };
        } },
      { id: 'cs-u2-mc', title: 'Concepts: algorithms', kind: 'mc',
        gen: mcPool([
          { q: 'Binary search requires…', correct: 'sorted (ordered) data', wrong: ['random data only', 'no comparisons', 'infinite memory'], why: 'Throwing away a half is only legal if everything on that side is safely too small or too large. Unsorted data does not give you that guarantee.' },
          { q: 'An algorithm that never stops is…', correct: 'incorrect as an algorithm (must terminate)', wrong: ['always optimal', 'called a compiler', 'fine if fast at first'], why: 'Termination is required. A procedure that can run forever does not produce a finished answer.' },
          { q: 'A recursive process needs a base case because…', correct: 'the smaller question must eventually be answered directly, or the process never stops', wrong: ['computers cannot add 1', 'loops are illegal', 'lists cannot be sorted'], why: 'Each recursive step asks a smaller copy of the same question. The base case is the smallest copy, answered without another call.' },
          { q: 'Why is “it worked on this list” not enough for correctness?', correct: 'A lucky example can hide empty lists, missing items, or other failing cases', wrong: ['Examples are illegal in computer science', 'Only binary search can be correct', 'Correctness does not matter if the code is short'], why: 'Correctness means the procedure works for every allowed input, not just the one you tried.' },
        ]) },
      { id: 'cs-u2-swap', title: 'Swaps to sort 2 items', kind: 'numeric',
        gen(r) {
          return {
            prompt: String.raw`The list $[2,1]$ should be sorted ascending using adjacent swaps. What is the minimum number of swaps? Enter that number.`,
            answers: [ans('s', 's', 1, '')],
            hints: ['The two neighbors are out of order. One adjacent swap puts them in order: $[1,2]$.'],
            solution: String.raw`<ol class="steps"><li>$[2,1]$ has one inverted adjacent pair.</li><li>Swap them once: $[1,2]$. Minimum swaps: 1.</li></ol>`,
          };
        } },
      { id: 'cs-u2-recurse', title: 'Recursive calls including the base', kind: 'numeric',
        gen(r) {
          const n = r.int(3, 8);
          return {
            prompt: String.raw`A recursive procedure on a problem of size $n$ does a little work, then calls itself on size $n-1$, and stops at size 0 (the base case, which is one call and no further call). For $n=${n}$, how many calls are made in total, including the base case? Enter the count.`,
            answers: [ans('c', 'c', n + 1, '')],
            hints: ['The sizes visited are $n, n-1, \\ldots, 1, 0$. That is $n+1$ calls, and the last one is the base case.'],
            solution: String.raw`<ol class="steps"><li>Calls happen at sizes ${n}, ${n - 1}, …, 1, and 0.</li><li>That is ${n}+1=${n + 1} calls, including the base case that stops the chain.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 3, slug: 'data-abstraction', title: 'Data, Variables & Abstraction',
    blurb: 'Types, lists vs maps intuition, and APIs as contracts.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use 0-based indexing carefully: explain why the last index of a list of length $n$ is $n-1$.</li>
<li>Choose a list when order and position matter, and a map when you look up by a key.</li>
<li>Describe an API as a contract that hides representation, and say why that hiding helps.</li>
</ul>
<h2>Hook</h2>
<p>Goat IDs can live in a list — first, second, third — or in a map from tag number to name. The same farm facts, two different ways to ask questions. Picking the right shape saves work later.</p>
<h2>Intuition</h2>
<p>A <strong>variable</strong> is a named place that holds a value. A <strong>type</strong> says which operations make sense: you can add two integers, but “add” is a strange thing to do to two names.</p>
<p>A <strong>list</strong> (array) keeps an ordered sequence. In many languages the first item is at index 0, not 1. Why 0? You are counting how many steps you walk from the start. The first item needs 0 steps. If there are $n$ items, the last one is $n-1$ steps from the start — you have already used the indices $0,1,\ldots,n-2$. Index $n$ would be one step past the end, and it is invalid.</p>
<p>A <strong>map</strong> (dictionary) looks up a value by a key, such as tag → name. You do not have to scan the whole list to find one goat, and the key does not have to be a position number.</p>
<p>An <strong>API contract</strong> tells callers what they can rely on (“enqueue this, pop that”) without knowing the insides. Why that helps: the insides can change — a list today, a different structure tomorrow — and the callers keep working, as long as the contract is kept.</p>
<h2>Formal ideas</h2>
<p>For a 0-based list of length $n$, valid indices run from $0$ to $n-1$. Appending $k$ items to a list of length $s$ gives a new length $s+k$.</p>
<p>Use a list when you care about order or “the $i$-th item.” Use a map when you care about “the value for this key.”</p>
<div class="example"><h3>Worked example: last index</h3>
<p>A list holds 5 goat names, 0-based.</p>
<ol class="steps">
<li>The indices in use are 0, 1, 2, 3, and 4. That is five slots.</li>
<li>The last name is at index $5-1=4$, not 5. Asking for index 5 is off the end.</li>
<li>If you then append 2 more names, the length becomes $5+2=7$, and the new last index is 6.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using index $n$ on a list of length $n$. Fix: last index is $n-1$ when counting starts at 0. Say it out loud before you write a loop.</li>
<li>Treating text as a number, or a number as text, without a conversion. Fix: check the type. “12” and 12 are not the same kind of thing.</li>
<li>Assuming a map is “in order.” Fix: a map is for lookup by key. If you need a stable order, keep a list (or a structure that promises order).</li>
</ul></div>
<ul class="takeaways"><li>Types prevent nonsense operations.</li><li>0-based: last index $=$ length $-1$.</li><li>APIs hide representation so callers can rely on a contract, not on the guts.</li></ul>
`,
    problems: [
      { id: 'cs-u3-last-index', title: 'Last index (0-based)', kind: 'numeric',
        gen(r) {
          const n = r.int(3, 20);
          return {
            prompt: String.raw`A 0-based list holds ${n} items. What is the index of the last item? Enter the index.`,
            answers: [ans('i', 'i', n - 1, '')],
            hints: ['The first item is at 0, so the last of $n$ items is at $n-1$. Index $n$ would be past the end.'],
            solution: String.raw`<ol class="steps"><li>Valid indices are $0$ through $${n}-1$.</li><li>The last index is ${n - 1}.</li></ol>`,
          };
        } },
      { id: 'cs-u3-bytes-ascii', title: 'ASCII-ish storage', kind: 'numeric',
        gen(r) {
          const n = r.int(4, 12);
          return {
            prompt: String.raw`You store ${n} characters using 1 byte each. How many bytes are needed? Enter the byte count.`,
            answers: [ans('b', 'b', n, '')],
            hints: ['Each character uses 1 byte in this simple scheme, so the byte count equals the character count.'],
            solution: String.raw`<ol class="steps"><li>1 byte per character, ${n} characters.</li><li>Total: ${n} bytes.</li></ol>`,
          };
        } },
      { id: 'cs-u3-mc', title: 'Concepts: data', kind: 'mc',
        gen: mcPool([
          { q: 'A map/dictionary is best when…', correct: 'you look up values by a key', wrong: ['you only ever need the middle of a sorted array by position and nothing else', 'types are illegal', 'clocks are forbidden'], why: 'A map is key→value. A list is better when you care about position or order.' },
          { q: 'An API contract…', correct: 'tells callers what they can rely on without internals', wrong: ['is only comments nobody reads by law', 'requires assembly', 'forbids functions'], why: 'The interface is the promise. Internals can change if the promise is kept.' },
          { q: 'In a 0-based list of length 10, which index is invalid?', correct: '10', wrong: ['0', '9', '5'], why: 'Valid indices are 0 through 9. Index 10 is one past the end. 0 is the first item, and 9 is the last.' },
          { q: 'Why hide a list’s insides behind “enqueue” and “pop”?', correct: 'Callers can keep working even if the representation changes later', wrong: ['Names make programs slower by law', 'Lists are not allowed to have an order', 'Types become optional'], why: 'That is the abstraction barrier: depend on the contract, not on today’s layout in memory.' },
        ]) },
      { id: 'cs-u3-len', title: 'Length after appends', kind: 'numeric',
        gen(r) {
          const start = r.int(0, 5), add = r.int(2, 8);
          return {
            prompt: String.raw`A list starts with ${start} items and then ${add} items are appended. What is the new length? Enter the length.`,
            answers: [ans('L', 'L', start + add, '')],
            hints: ['Appending adds to the length: new length = old length + number appended.'],
            solution: String.raw`<ol class="steps"><li>Start at ${start}, then add ${add}.</li><li>New length: ${start + add}.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 4, slug: 'complexity', title: 'Efficiency & Big-O Intuition',
    blurb: 'How runtime grows: constant, linear, quadratic, logarithmic — without heavy proofs.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe $O(1)$, $O(\log n)$, $O(n)$, and $O(n^2)$ by what happens when $n$ doubles.</li>
<li>Hand-trace a nested loop and count its iterations, and explain why that count is $n\times n$, not $n+n$.</li>
<li>Use growth as a comparison tool, while remembering that constants still matter for small $n$.</li>
</ul>
<h2>Hook</h2>
<p>Two correct ways to scan a month of farm sensor logs can differ wildly as the log grows. If one method takes four times as long whenever the log doubles, a year of data will hurt. Efficiency is about growth, not about a single lucky timing on a short list.</p>
<h2>Intuition</h2>
<p>Ask one question: if $n$ doubles, what happens to the work?</p>
<p>$O(1)$ — constant: the work stays about the same. Looking at the first item of a list is like this. (A good map lookup is often told as the same story: a fixed number of steps, not growing with $n$.)</p>
<p>$O(\log n)$ — logarithmic: the work grows slowly, because each step throws away a fraction of the remaining problem. Binary search is the example you already traced. Doubling $n$ adds only about one more step.</p>
<p>$O(n)$ — linear: double $n$, and the work roughly doubles. Walking through every item once is linear.</p>
<p>$O(n^2)$ — quadratic: double $n$, and the work becomes about four times as large, because $(2n)^2=4n^2$. Nested loops that pair every item with every item are the usual culprit.</p>
<p>For huge $n$, the dominant term wins. For tiny $n$, a “worse” Big-O with a small constant can still be faster. Big-O is a growth sketch, not a stopwatch reading in milliseconds.</p>
<h2>Formal ideas</h2>
<p>Let $n$ be the input size. If an inner block runs once for every pair $(i,j)$ with $i$ and $j$ each running from 1 to $n$, the body runs $n\times n=n^2$ times. If a linear algorithm takes time $t$ for size $n$, size $2n$ takes about $2t$. If a quadratic algorithm takes time $t$ for size $n$, size $2n$ takes about $4t$.</p>
<div class="example"><h3>Worked example: nested-loop trace</h3>
<p>An outer loop and an inner loop each run $n=3$ times. The inner body prints the pair $(i,j)$.</p>
<ol class="steps">
<li>When $i=1$, $j$ takes 1, 2, 3 — three inner runs.</li>
<li>When $i=2$, $j$ takes 1, 2, 3 — three more.</li>
<li>When $i=3$, $j$ takes 1, 2, 3 — three more. Total: $3\times 3=9$, not $3+3=6$.</li>
<li>If $n$ becomes 6, the count becomes 36, which is $4\times 9$. Doubling $n$ quadrupled the work — the quadratic signature.</li>
</ol></div>
<div class="example"><h3>Worked example: doubling a linear job</h3>
<p>A linear ($O(n)$) scan takes 25 ms for size $n$. About how long for size $2n$? About $50$ ms — it doubles. The same 25 ms for a quadratic job would become about $100$ ms at size $2n$. That gap is why growth order matters as data gets large.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Adding $n+n$ for nested loops instead of multiplying $n\times n$. Fix: draw the grid of $(i,j)$ pairs, as in the example. A $3\times 3$ grid has 9 cells, not 6.</li>
<li>Treating Big-O as the exact time in milliseconds. Fix: it is about growth as $n$ changes, not a promise about one machine on one input.</li>
<li>Claiming $O(n^2)$ is always worse than $O(n)$, even for $n=3$. Fix: constants and setup costs can dominate on tiny inputs. Growth takes over as $n$ gets large.</li>
</ul></div>
<ul class="takeaways"><li>Ask: if $n$ doubles, what happens to the time?</li><li>Nested “for each / for each” is about $n^2$, not $n+n$.</li><li>Prefer better growth when $n$ will be huge; still glance at constants when $n$ is small.</li></ul>
`,
    problems: [
      { id: 'cs-u4-nested', title: 'Nested loop iterations', kind: 'numeric',
        gen(r) {
          const n = r.pick([3, 4, 5, 6, 8, 10]);
          return {
            prompt: String.raw`An outer loop and an inner loop each run ${n} times. How many times does the inner body execute? Enter the count.`,
            answers: [ans('t', 't', n * n, '')],
            hints: ['The inner body runs once for every pair $(i,j)$. That is $n\\times n$, not $n+n$.'],
            solution: String.raw`<ol class="steps"><li>For each of ${n} outer values, the inner loop runs ${n} times.</li><li>Total: $${n}\times${n}=${n * n}$.</li></ol>`,
          };
        } },
      { id: 'cs-u4-double', title: 'Quadratic when n doubles', kind: 'numeric',
        gen(r) {
          const t = r.pick([10, 20, 50]);
          return {
            prompt: String.raw`An $O(n^2)$ algorithm takes ${t} ms for size $n$. About how many ms for size $2n$? Enter the estimate.`,
            answers: [ans('t', 't', 4 * t, 'ms')],
            hints: ['$(2n)^2=4n^2$, so the work is about four times as large. Multiply the old time by 4.'],
            solution: String.raw`<ol class="steps"><li>Quadratic means work scales with $n^2$.</li><li>Size $2n$ ⇒ about $4\times${t}=${4 * t}\\ \text{ms}$.</li></ol>`,
          };
        } },
      { id: 'cs-u4-mc', title: 'Concepts: complexity', kind: 'mc',
        gen: mcPool([
          { q: 'Binary search growth is…', correct: 'O(log n)', wrong: ['O(n²)', 'O(2^n) always', 'O(1) only'], why: 'Each step halves the remaining range, which is logarithmic growth. Doubling n adds only about one step.' },
          { q: 'O(1) means…', correct: 'time stays roughly constant as n grows', wrong: ['instant forever on any machine', 'n²', 'never uses memory'], why: 'Constant growth: the work does not scale with n. It is not a promise that the step is free or instant.' },
          { q: 'If n doubles, an O(n²) algorithm’s work becomes about…', correct: '4 times as large', wrong: ['2 times as large', 'unchanged', 'half as large'], why: '(2n)² = 4n². Linear work would only double; quadratic work quadruples.' },
          { q: 'Why is a nested n-by-n loop about n² steps, not 2n?', correct: 'The inner body runs once for every pair, which fills an n-by-n grid', wrong: ['Loops always run twice and then stop', 'n² is just a nickname for 2n', 'The outer loop does not count'], why: 'A 3-by-3 grid of (i,j) pairs has 9 cells, not 6. Multiply the trip counts.' },
        ]) },
      { id: 'cs-u4-linear-double', title: 'Linear when n doubles', kind: 'numeric',
        gen(r) {
          const t = r.pick([12, 25, 40]);
          return {
            prompt: String.raw`An $O(n)$ algorithm takes ${t} ms for size $n$. About how many ms for size $2n$? Enter the estimate.`,
            answers: [ans('t', 't', 2 * t, 'ms')],
            hints: ['Linear means the work scales with $n$. Double $n$ and the time roughly doubles.'],
            solution: String.raw`<ol class="steps"><li>$O(n)$: work is proportional to $n$.</li><li>Size $2n$ ⇒ about $2\times${t}=${2 * t}\\ \text{ms}$.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 5, slug: 'debug-test', title: 'Debugging, Testing & Errors',
    blurb: 'Reproduce, isolate, fix; unit tests and reading error messages.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Follow a debugging loop: reproduce, read the message, hypothesize, change one thing, retest.</li>
<li>Tell syntax, runtime, and logic errors apart, and say why logic errors are the sneaky ones.</li>
<li>Spot an off-by-one index error, and explain why tests (including empty and one-item cases) catch it sooner.</li>
</ul>
<h2>Hook</h2>
<p>A log that should total the day’s egg counts is quietly doubling one pen. The program still “runs.” That is a logic error, and staring at the whole file is a slow way to find it. A short, repeatable test and a careful look at one index usually get there faster.</p>
<h2>Intuition</h2>
<p>Debugging is a scientific habit, not a talent for staring. The loop is: make the failure happen again (reproduce) → read the error or the wrong output → form one hypothesis → change one thing → retest. Why one change at a time? If you change three things and the bug vanishes, you do not know which change mattered, and you may have added a new bug.</p>
<p>A <strong>test</strong> is an automatic check: given this input, expect that output. Tests catch regressions — things that used to work and then broke when you edited something else. They also document what “right” means.</p>
<p>Three kinds of error:</p>
<ul>
<li><strong>Syntax</strong> — the text is not even a legal program, so it will not run. A missing closer is a typical cause.</li>
<li><strong>Runtime</strong> — it starts, then crashes (for example, asking for an index past the end of a list).</li>
<li><strong>Logic</strong> — it runs and finishes, but the answer is wrong. These are sneaky because nothing obviously “breaks.”</li>
</ul>
<h2>Formal ideas</h2>
<p>In a 0-based list of length $n$, valid indices are $0,1,\ldots,n-1$. A loop that uses $0$ through $n$ inclusive visits index $n$, which is invalid — one off-by-one error. The usual fix is to loop while the index is strictly less than the length, not less than or equal to it.</p>
<div class="example"><h3>Worked example: an off-by-one trace</h3>
<p>A list has length 10. Valid indices are 0 through 9. A loop uses indices 0 through 10 inclusive.</p>
<ol class="steps">
<li>The loop will try 0, 1, …, 9, and also 10.</li>
<li>Index 10 is past the end. That is exactly one invalid index.</li>
<li>Fix: stop at 9, or write “while index $<$ length.” Do not use “index $\le$ length” on a 0-based list.</li>
</ol></div>
<div class="example"><h3>Worked example: tests pin a logic bug</h3>
<p>A function should return the sum of a list, but it was written as a product by mistake.</p>
<ol class="steps">
<li>Useful tests: empty list should give 0 (not 1, which a product-of-nothing sometimes becomes); $[2,3]$ should give 5, not 6.</li>
<li>The empty case, and the $[2,3]$ case, fail in different ways and point at the same bug: this is not a sum.</li>
<li>Why write the empty test at all? Edge cases are where the wrong default hides. A passing test on $[2,3]$ alone would not have been enough if the function had other faults, but a failing “$[2,3]\to 5$” already beats staring.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Rewriting everything when one line is wrong. Fix: reproduce first, then change one thing.</li>
<li>Deleting a test because it failed. Fix: the test is the messenger. Read it, and fix the code or the expectation, not the evidence.</li>
<li>Ignoring the error message. Fix: the first lines often name the file, the line, and the kind of failure. Read them before you guess.</li>
</ul></div>
<ul class="takeaways"><li>Reproduce first; change one thing; retest.</li><li>Logic errors run but lie — tests (including empty and one-item cases) catch them sooner.</li><li>Off-by-one: on a 0-based list of length $n$, index $n$ is invalid.</li></ul>
`,
    problems: [
      { id: 'cs-u5-offby', title: 'Off-by-one length', kind: 'numeric',
        gen(r) {
          const n = r.int(5, 15);
          return {
            prompt: String.raw`A loop uses indices $0$ through ${n} inclusive on a 0-based list of length ${n}. How many of those indices are invalid (≥ length)? Enter the count.`,
            answers: [ans('k', 'k', 1, '')],
            hints: [`Valid indices are 0 through ${n}-1. The loop also visits ${n}, which is equal to the length, so it is out of range. That is one invalid index.`],
            solution: String.raw`<ol class="steps"><li>Valid indices: $0$ through ${n - 1}.</li><li>The loop also uses index ${n}, which is not valid. Invalid count: 1.</li></ol>`,
          };
        } },
      { id: 'cs-u5-tests', title: 'Test cases count', kind: 'numeric',
        gen(r) {
          const edge = r.int(2, 4), norm = r.int(2, 5);
          return {
            prompt: String.raw`You plan ${edge} edge-case tests and ${norm} normal tests. How many test cases total? Enter the total.`,
            answers: [ans('t', 't', edge + norm, '')],
            hints: ['Add the two kinds: total tests = edge-case tests + normal tests. Edge cases (empty, one item, last item) are worth including, not optional flavor.'],
            solution: String.raw`<ol class="steps"><li>${edge} edge cases and ${norm} ordinary cases.</li><li>Total: ${edge + norm} tests.</li></ol>`,
          };
        } },
      { id: 'cs-u5-mc', title: 'Concepts: debug & test', kind: 'mc',
        gen: mcPool([
          { q: 'A logic error…', correct: 'runs but produces wrong results', wrong: ['always prevents compiling', 'is only a hardware fault', 'means the keyboard is broken'], why: 'The program finishes. The answer is just wrong. Syntax errors refuse to run; runtime errors crash along the way.' },
          { q: 'Best first debugging step…', correct: 'reproduce the failure reliably', wrong: ['rewrite everything randomly', 'delete the tests', 'ignore the message'], why: 'If you cannot make it happen again, you cannot tell whether a fix worked.' },
          { q: 'Why include an empty-list test for a “sum of a list” function?', correct: 'Edge cases hide the wrong default, such as returning 1 instead of 0', wrong: ['Empty lists are illegal in principle', 'Tests may only use large data', 'Empty inputs prove the program is quadratic'], why: 'The empty case is where a product-by-mistake, or a forgotten default, often shows up.' },
          { q: 'If a test fails after you edit the code, you should…', correct: 'treat the failure as information and fix the code or the expectation', wrong: ['delete the test so the suite is green', 'ignore it if the demo still “looks fine”', 'rewrite the whole project immediately'], why: 'A failing test is a messenger. Deleting it throws away the evidence.' },
        ]) },
    ],
  },
  {
    num: 6, slug: 'internet-cyber', title: 'Internet, Data & Cyber Awareness',
    blurb: 'Packets, clients/servers, and basic privacy/security hygiene for CS principles.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe clients, servers, and packets, and explain why large messages are split.</li>
<li>Compute a simple transfer time from megabytes and megabits per second, including the ×8 conversion.</li>
<li>Say what HTTPS does and does not guarantee, and name solid password and phishing habits.</li>
</ul>
<h2>Hook</h2>
<p>Fetching a weather report, or sending a clip from a weekend shoot at the farm, looks like “one thing happened.” Underneath, the internet moves that request in <strong>packets</strong> between a <strong>client</strong> (your app) and a <strong>server</strong>. Knowing the difference between a locked pipe and a trustworthy person on the other end will save you pain.</p>
<h2>Intuition</h2>
<p>A <strong>client</strong> asks. A <strong>server</strong> answers. DNS turns a human name into an IP address, the machine number used to route the request.</p>
<p>Why packets? A huge file sent as one blob would hog the wire, and a single error would force you to start over. Small packets can be routed around trouble and resent one at a time. If you must send 8000 bytes in packets of at most 1500 bytes, you need $\lceil 8000/1500\rceil=6$ packets. (Real packets also carry a little addressing overhead; this unit uses a clean “at most this many bytes of payload” model.)</p>
<p><strong>HTTPS</strong> encrypts the data while it travels, so a stranger on the coffee-shop Wi-Fi has a much harder time reading it. It does <em>not</em> vouch for the person or company on the other end. A phishing site can still use HTTPS. The lock means “the pipe is encrypted,” not “this site is honest.”</p>
<p>Passwords: long, unique for each site, stored in a manager when you can. Reusing one word everywhere means one leak opens every door. Phishing is someone tricking you into giving a secret or installing malware — often with urgency and a almost-right link. Backups beat tears.</p>
<h2>Formal ideas</h2>
<p>Minimum packet count: $\lceil \text{size}/\text{max packet size}\rceil$.</p>
<p>Transfer time (ideal, ignoring overhead): convert megabytes to megabits by multiplying by 8 (because 1 byte = 8 bits), then divide by the rate in megabits per second. If you transfer $M$ megabytes at $R$ megabits per second, $t=8M/R$ seconds. Mixing MB (bytes) with Mb (bits) is the classic trap — the letters look alike, the factor of 8 does not.</p>
<div class="example"><h3>Worked example: packets</h3>
<p>Send 5000 bytes in packets of at most 1000 bytes.</p>
<ol class="steps">
<li>$5000/1000=5$ exactly, so 5 packets. If it had been 5001 bytes, you would still need a 6th packet for the leftover byte: always round up, not down.</li>
</ol></div>
<div class="example"><h3>Worked example: transfer time</h3>
<p>Transfer 10 megabytes at 10 megabits per second.</p>
<ol class="steps">
<li>Bits, not bytes: $10\times 8=80$ megabits.</li>
<li>Time: $80/10=8$ seconds. That is an ideal lower bound — real transfers are a bit slower because of overhead and waiting.</li>
<li>If you forgot the $\times 8$ and divided $10/10$, you would report 1 second and be off by a factor of 8.</li>
</ol></div>
<div class="example"><h3>Worked example: a phishing tell</h3>
<p>A page asks for your bank password “to check the weather,” even if the browser shows a lock. That is not meteorology. HTTPS may encrypt the trip to that page, but the page is still the wrong place to type a bank password. Check the sender, the link, and the request itself. Urgency plus a secret is a warning, not a reason to hurry.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Mixing MB (megabytes) with Mb (megabits). Fix: 1 byte = 8 bits, so multiply megabytes by 8 before dividing by a megabits-per-second rate.</li>
<li>Thinking HTTPS means the site is trustworthy. Fix: HTTPS protects the pipe. You still have to trust — or refuse — the other end.</li>
<li>Reusing one password everywhere. Fix: unique passwords, a manager if you can, and skepticism for urgent secret requests.</li>
</ul></div>
<ul class="takeaways"><li>Clients ask, servers answer, and packets carry pieces of the message.</li><li>Transfer time: convert bytes to bits ($\times 8$), then divide by the bit rate.</li><li>HTTPS encrypts the pipe; it does not certify that the other end is honest. Unique passwords and a careful eye for phishing still matter.</li></ul>
`,
    problems: [
      { id: 'cs-u6-packets', title: 'Packet count (toy)', kind: 'numeric',
        gen(r) {
          const size = r.pick([3000, 5000, 8000, 10000]), mtu = r.pick([1000, 1500]);
          const n = Math.ceil(size / mtu);
          return {
            prompt: String.raw`You must send ${size} bytes using packets of at most ${mtu} bytes each. What is the minimum number of packets? Enter the count.`,
            answers: [ans('p', 'p', n, '')],
            hints: ['Divide and round up: $\\lceil \\text{size}/\\text{max}\\rceil$. A leftover partial packet still needs its own packet.'],
            solution: String.raw`<ol class="steps"><li>${size}/${mtu}=${fmt(size / mtu)}, then round up because a leftover still needs a packet.</li><li>Minimum packets: ${n}.</li></ol>`,
          };
        } },
      { id: 'cs-u6-mc', title: 'Concepts: internet & safety', kind: 'mc',
        gen: mcPool([
          { q: 'HTTPS mainly…', correct: 'encrypts data in transit between client and server', wrong: ['guarantees the company is ethical', 'makes PDFs', 'removes the need for passwords forever'], why: 'Transport security. The lock is about the pipe, not about the honesty of the people at the other end.' },
          { q: 'Phishing is…', correct: 'tricking someone into revealing secrets or installing malware', wrong: ['a sorting algorithm', 'a type of RAM', 'compiling with -O3'], why: 'Social engineering, often with urgency and a look-alike link. The technical layer (even HTTPS) does not make the request legitimate.' },
          { q: 'A good password habit…', correct: 'long, unique per site, stored in a manager when possible', wrong: ['reuse one word everywhere', 'email it to strangers', 'share on public Wi-Fi stickers'], why: 'Reuse means one leak opens every account. A manager helps you keep unique secrets without writing them on a monitor.' },
          { q: 'Why multiply megabytes by 8 before dividing by megabits per second?', correct: 'A byte is 8 bits, and the rate is in bits, not bytes', wrong: ['Packets always travel in groups of 8', 'HTTPS requires a factor of 8', 'Servers ignore bits'], why: 'MB and Mb look similar but are off by 8. Forgetting the conversion underestimates the time by a factor of 8.' },
        ]) },
      { id: 'cs-u6-bandwidth', title: 'Transfer time', kind: 'numeric',
        gen(r) {
          const mb = r.pick([10, 20, 50]), mbps = r.pick([5, 10, 25]);
          const sec = mb * 8 / mbps;
          return {
            prompt: String.raw`Transfer ${mb} megabytes at ${mbps} megabits per second. How many seconds does it take? (1 byte = 8 bits). Enter seconds.`,
            answers: [ans('t', 't', sec, 's')],
            hints: ['Convert to megabits first: megabytes $\\times 8$. Then divide by the rate in megabits per second. This is an ideal time, ignoring overhead.'],
            solution: String.raw`<ol class="steps"><li>${mb} megabytes is ${mb * 8} megabits.</li><li>$t=${mb * 8}/${mbps}=${fmt(sec)}\\ \text{s}$ (ideal, no overhead).</li></ol>`,
          };
        } },
    ],
  },
];
