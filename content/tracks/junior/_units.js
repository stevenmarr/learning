'use strict';
const { fmt, qty, ans, mcPool } = require('../../helpers');

module.exports = [
  {
    num: 1, slug: 'jh-fractions-ratios', title: 'Fractions, Equivalents & Ratios',
    blurb: 'Fair shares of treats, paint, and songs — equal parts, equivalent names, and ratios.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain a fraction as equal parts of a whole.</li>
<li>Build equivalent fractions and simplify them.</li>
<li>Use a ratio to share a total fairly.</li>
</ul>
<h2>Hook</h2>
<p>Picture a tray of peanut-butter dog biscuits, a cup of blue and yellow paint you want to turn green, or a four-beat measure in a song you are learning. If the pieces are not equal, the share is not fair — and the mix or the rhythm will feel “off.” Fractions and ratios are the language of fair shares and honest mixes.</p>
<h2>Intuition</h2>
<p>A fraction is a name for “this many of those equal pieces.” Cut one biscuit into 4 equal pieces and a puppy eats 3 of them. The puppy ate three-fourths of the biscuit. We write that $\frac{3}{4}$.</p>
<p>The <strong>denominator</strong> (the bottom number) tells how many equal pieces the whole was cut into. The <strong>numerator</strong> (the top number) tells how many of those pieces you are talking about. If the pieces are not equal, it is not a fraction of that whole — it is just a messy pile.</p>
<p><strong>Equivalent fractions</strong> are different names for the same amount. Half a cup of blue paint is the same as two-fourths of that cup. You only cut each half in two. The name changed; the amount of paint did not.</p>
<p>A <strong>ratio</strong> compares two counts: “2 scoops of grain for every 3 scoops of hay” is the ratio $2:3$. The ratio does not yet say how big the pile is. It only says how the pile is shared.</p>
<h2>Formal idea</h2>
<p>The fraction $\frac{a}{b}$ (read “$a$ over $b$”) means $a$ equal parts when the whole is divided into $b$ equal parts. The denominator $b$ cannot be zero — you cannot cut a whole into zero pieces.</p>
<p>To write an equivalent fraction, multiply or divide the numerator and the denominator by the <em>same</em> nonzero number. To simplify, divide top and bottom by a common factor until they share no factor bigger than $1$.</p>
<p>A ratio $a:b$ compares quantity $a$ to quantity $b$. The total number of parts is $a+b$. If you share a total $T$, the first share is $\dfrac{a}{a+b}\times T$ and the second is $\dfrac{b}{a+b}\times T$.</p>
<div class="example"><h3>Worked example 1: a fraction of a bag</h3>
<p>A 12-treat bag of puppy biscuits is on the counter. You want to give the farm dogs $\frac{2}{3}$ of the bag after a walk. How many treats is that?</p>
<ol class="steps">
<li>The whole bag is 12 treats, split into 3 equal groups: $12\div 3=4$ treats in each group.</li>
<li>You want 2 of those groups: $2\times 4=8$ treats.</li>
<li>Check with the formula: $\frac{2}{3}\times 12=8$. Same answer. Give 8 treats, and 4 stay in the bag.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a ratio share</h3>
<p>You mix chicken feed with a grain-to-grit ratio of $2:3$, and you have 10 scoops to mix. How many scoops should be grain?</p>
<ol class="steps">
<li>Total parts: $2+3=5$. The 10 scoops are five equal parts.</li>
<li>Each part is $10\div 5=2$ scoops.</li>
<li>Grain gets 2 parts: $2\times 2=4$ scoops. Grit gets 3 parts: $3\times 2=6$ scoops.</li>
<li>Check: $4+6=10$. The ratio $4:6$ simplifies to $2:3$. Good.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Changing only the top or only the bottom when you rename a fraction. $\frac{1}{2}$ is not $\frac{1}{4}$. Multiply <em>both</em> parts by 2 to get $\frac{2}{4}$.</li>
<li>Treating the ratio $2:3$ as “2 out of 3.” It is 2 out of $2+3=5$ parts.</li>
<li>Adding denominators when you meant to add fractions. $\frac{1}{2}+\frac{1}{3}$ is not $\frac{2}{5}$. (If you ever add fractions, you first give them the same denominator. This unit focuses on parts of a whole and equivalent names.)</li>
</ul></div>
<ul class="takeaways">
<li>Equal parts make a fair share.</li>
<li>Equivalent fractions are new names for the same amount.</li>
<li>A ratio $a:b$ shares a total into $a+b$ parts.</li>
</ul>
`,
    problems: [
      { id: 'jh-u1-eq', title: 'Equivalent fraction', kind: 'numeric',
        gen(r){
          const a=r.pick([1,2,3,4]); const den=a*2; const k=r.pick([2,3,4,5]);
          return {
            prompt: String.raw`A paint mix uses $\frac{${a}}{${den}}$ of a cup of blue. That same amount can be written as a fraction with denominator ${den*k}. What numerator belongs on top? Enter the missing numerator.`,
            answers:[ans('n','n',a*k,'')],
            hints:[
              'Equivalent fractions are the same amount with a new name.',
              String.raw`The new denominator is ${k} times as big, so multiply the old numerator by ${k} too.`,
            ],
            solution: String.raw`<p>Multiply the top and the bottom by ${k}.</p><ol class="steps"><li>Bottom: ${den}\times${k}=${den*k}.</li><li>Top: ${a}\times${k}=${a*k}.</li></ol><p>So $\frac{${a}}{${den}}=\frac{${a*k}}{${den*k}}$.</p>`,
          };
        } },
      { id: 'jh-u1-of', title: 'Fraction of a quantity', kind: 'numeric',
        gen(r){
          const n=r.pick([1,2,3]), d=r.pick([2,3,4,5]), total=d*r.pick([4,6,8,10]);
          const ansV=(n/d)*total;
          return {
            prompt: String.raw`A bag holds ${qty(total,'puppy treats')}. You give the dogs $\frac{${n}}{${d}}$ of the bag. How many treats is that? Enter the number of treats.`,
            answers:[ans('x','x',ansV,'')],
            hints:[
              String.raw`Split ${total} into ${d} equal groups, then take ${n} of those groups.`,
              String.raw`You can also multiply: $\frac{${n}}{${d}}\times${total}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>${total}\div${d}=${total/d} treats in each equal group.</li><li>Take ${n} groups: ${n}\times${total/d}=${fmt(ansV)} treats.</li></ol>`,
          };
        } },
      { id: 'jh-u1-ratio', title: 'Ratio parts', kind: 'numeric',
        gen(r){
          const a=r.int(2,5), b=r.int(2,5), parts=a+b, total=r.pick([parts*2,parts*3,parts*4]);
          const shareA=total*(a/parts);
          return {
            prompt: String.raw`You mix a color with blue and yellow in the ratio ${a}:${b} (blue:yellow). If you make ${qty(total,'spoonfuls')} of paint in all, how many spoonfuls are blue? Enter the number of blue spoonfuls.`,
            answers:[ans('g','g',shareA,'')],
            hints:[
              String.raw`Add the parts first: ${a}+${b}=${parts} equal parts in the whole mix.`,
              String.raw`Blue gets ${a} of those ${parts} parts, so multiply ${total} by ${a}/${parts}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Total parts: ${a}+${b}=${parts}.</li><li>Each part is ${total}\div${parts}=${total/parts} spoonfuls.</li><li>Blue gets ${a} parts: ${a}\times${total/parts}=${fmt(shareA)} spoonfuls.</li></ol>`,
          };
        } },
      { id: 'jh-u1-mc', title: 'Concepts: fractions & ratios', kind: 'mc',
        gen: mcPool([
          {q:'A dozen farm-fresh eggs is 12 eggs. What is 1/2 of a dozen?',correct:'6 eggs',wrong:['2 eggs','12 eggs','24 eggs'],why:'Half means 2 equal groups. 12÷2=6, so 1/2 of 12 is 6 eggs.',hints:['A dozen is 12. Half is one of two equal groups.']},
          {q:'The ratio 2:3 (grain:hay) compares two quantities as…',correct:'two parts grain and three parts hay (five parts in all)',wrong:['only a subtraction problem','two out of three scoops, with nothing left','a speed, like miles per hour'],why:'A ratio a:b has a+b total parts. 2:3 means 2 of 5 parts are grain, not 2 of 3.',hints:['Add the two numbers in the ratio to get the total number of parts.']},
          {q:'Which fraction is 3/6 written in simplest form?',correct:'1/2',wrong:['3/3','6/3','2/6'],why:'3 and 6 share a common factor of 3. Divide top and bottom by 3 to get 1/2.',hints:['Find a number that divides both 3 and 6.']},
          {q:'A four-beat measure of a song is the whole. A note that lasts 2 beats is what fraction of the measure?',correct:'1/2',wrong:['2/2','1/4','4/2'],why:'The whole measure has 4 equal beats. 2 of those 4 beats is 2/4, which simplifies to 1/2.',hints:['The denominator is the number of beats in the whole measure.']},
          {q:'To write a fraction equivalent to 1/2 with a denominator of 8, you should…',correct:'multiply the top and the bottom by 4, to get 4/8',wrong:['multiply only the bottom by 4, to get 1/8','add 6 to the bottom, to get 1/8','add 1/2 and 8'],why:'Whatever you do to the denominator, do to the numerator. 8 is 4 times 2, so 1×4=4 over 8.',hints:['Ask: what did I multiply 2 by to get 8? Do the same to the 1.']},
        ]) },
    ],
  },
  {
    num: 2, slug: 'jh-percent-proportion', title: 'Percent, Decimals & Proportions',
    blurb: 'Percent means per hundred; scale a recipe, a drawing, or a mix with a proportion.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Move among percents, decimals, and fractions.</li>
<li>Find a percent of a number.</li>
<li>Solve a proportion to scale a recipe or a drawing.</li>
</ul>
<h2>Hook</h2>
<p>A sketch pad is “25% used,” a song is “50% learned,” and a puppy-biscuit recipe that serves 4 needs to serve 10. Percent and proportion let you scale a mix without guessing — in the studio, in the kitchen, or in the coop.</p>
<h2>Intuition</h2>
<p><strong>Percent</strong> means “per hundred.” If 25 of 100 sketch-pad pages are used, that is 25%. The same idea works for any size whole: 25% is a quarter of it, because 25 out of 100 is one-fourth.</p>
<p>A <strong>decimal</strong> is another name for the same amount. 25% is 0.25. You move the decimal point two places left when you go from a percent to a decimal, because you are dividing by 100.</p>
<p>A <strong>proportion</strong> says two ratios are equal. If 2 cups of flour make biscuits for 4 people, then some unknown number of cups, call it $x$, makes biscuits for 10 people. The two “cups per person” stories must match: $\frac{2}{4}=\frac{x}{10}$.</p>
<h2>Formal idea</h2>
<p>$p\%$ means $\frac{p}{100}$, which is the decimal $p\div 100$. To find $p\%$ of a number $N$, compute $\frac{p}{100}\times N$ (the word “of” is a hint to multiply).</p>
<p>A proportion $\frac{a}{b}=\frac{c}{d}$ is true when the cross products are equal: $a\cdot d=b\cdot c$. You can use that to solve for an unknown part. (Never cross-multiply a sum or a single fraction that is not set equal to another ratio.)</p>
<div class="example"><h3>Worked example 1: a percent of a number</h3>
<p>A carton holds 40 eggs. You find that 15% of them are cracked. How many eggs are cracked?</p>
<ol class="steps">
<li>Write 15% as a decimal: $15\div 100=0.15$.</li>
<li>Take 15% of 40: $0.15\times 40=6$.</li>
<li>Check with a fraction: $\frac{15}{100}\times 40=\frac{15\times 40}{100}=\frac{600}{100}=6$. Six eggs are cracked.</li>
</ol></div>
<div class="example"><h3>Worked example 2: scale a recipe</h3>
<p>A dog-biscuit recipe uses 2 cups of flour to serve 4 dogs. How many cups do you need for 10 dogs?</p>
<ol class="steps">
<li>The two ratios must be equal: $\frac{2}{4}=\frac{x}{10}$.</li>
<li>Cross-multiply: $2\times 10=4\times x$, so $20=4x$.</li>
<li>Divide both sides by 4: $x=5$ cups.</li>
<li>Sense check: 10 dogs is $2.5$ times as many as 4 dogs, and $2\times 2.5=5$ cups. Same answer.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Forgetting to divide by 100. “15% of 40” is not $15\times 40=600$ eggs. 15% is 0.15, not 15.</li>
<li>Moving the decimal the wrong way. 8% is 0.08, not 0.8 (that would be 80%) and not 8.0.</li>
<li>Setting up a proportion with the pieces in a mixed order — cups over people must stay cups over people on both sides.</li>
</ul></div>
<ul class="takeaways">
<li>Percent means per 100. To get a decimal, divide by 100.</li>
<li>“Of” often means multiply.</li>
<li>In a proportion, keep the same units on top and the same units on the bottom, then cross-multiply.</li>
</ul>
`,
    problems: [
      { id: 'jh-u2-pct', title: 'Percent of a number', kind: 'numeric',
        gen(r){
          const p=r.pick([10,15,20,25,40,50]), N=r.pick([20,40,60,80,100]);
          return {
            prompt: String.raw`A sketch pad has ${qty(N,'sheets')}. You have already used ${p}% of the pad. How many sheets have you used? Enter the number of sheets.`,
            answers:[ans('x','x',(p/100)*N,'')],
            hints:[
              String.raw`${p}% means ${p} per 100, or the decimal ${fmt(p/100)}.`,
              String.raw`Multiply that decimal by ${N}.`,
            ],
            solution: String.raw`<ol class="steps"><li>${p}% = ${p}\div 100=${fmt(p/100)}.</li><li>${fmt(p/100)}\times${N}=${fmt((p/100)*N)} sheets.</li></ol>`,
          };
        } },
      { id: 'jh-u2-prop', title: 'Scale a recipe', kind: 'numeric',
        gen(r){
          const cups=r.pick([2,3,4]), serves=r.pick([4,6,8]), want=r.pick([10,12,16]);
          const x=cups*want/serves;
          return {
            prompt: String.raw`A puppy-biscuit recipe uses ${qty(cups,'cups')} of flour to serve ${serves} dogs. How many cups of flour do you need to serve ${want} dogs? Enter the number of cups.`,
            answers:[ans('c','c',x,'cups')],
            hints:[
              String.raw`Set up the proportion (cups)/(dogs) = (cups)/(dogs): ${cups}/${serves} = x/${want}.`,
              'Cross-multiply, then divide to isolate the unknown.',
            ],
            solution: String.raw`<ol class="steps"><li>$\frac{${cups}}{${serves}}=\frac{x}{${want}}$.</li><li>${cups}\times${want}=${serves}\times x, so ${cups*want}=${serves}x.</li><li>$x=${fmt(x)}$ cups.</li></ol>`,
          };
        } },
      { id: 'jh-u2-dec', title: 'Percent → decimal', kind: 'numeric',
        gen(r){
          const p=r.pick([5,8,12,25,37,50,75]);
          return {
            prompt: String.raw`A choir has learned ${p}% of a new song. Write that percent as a decimal number. Enter the decimal (for example, 0.25 for 25%).`,
            answers:[ans('d','d',p/100,'')],
            hints:[
              'Percent means per 100, so divide the percent number by 100.',
              'You can also move the decimal point two places to the left. 8% becomes 0.08, not 0.8.',
            ],
            solution: String.raw`<p>${p}\div 100=${fmt(p/100)}. (If the percent is a whole number like ${p}, there is a decimal point after it: ${p}.00, then slide two places left.)</p>`,
          };
        } },
      { id: 'jh-u2-mc', title: 'Concepts: percent', kind: 'mc',
        gen: mcPool([
          {q:'50% of a bag of treats means…',correct:'half of the bag, which is the decimal 0.5',wrong:['twice the bag','none of the bag','exactly 50 treats, no matter how big the bag is'],why:'Percent is per 100. 50 out of 100 is one-half, and 50÷100=0.5. It is not a fixed count of 50 unless the whole bag happens to be 100.',hints:['50 per 100 is the same as 1 per 2.']},
          {q:'If a/b = c/d, cross-multiplying gives…',correct:'a×d = b×c',wrong:['a+b = c+d','a×b = c×d','a÷d = b÷c, always, even if the proportion is set up backwards'],why:'Two ratios are equal when the cross products are equal: a times d equals b times c.',hints:['Each side of the proportion is a fraction. Cross products multiply “diagonally.”']},
          {q:'Which decimal is equal to 8%?',correct:'0.08',wrong:['0.8','8','0.008'],why:'8÷100=0.08. 0.8 would be 80%, and 8 would be 800%.',hints:['Move the decimal two places left, and fill a zero if you need a placeholder.']},
          {q:'“25% of 40 sheets” is computed by…',correct:'multiplying 0.25 times 40, which is 10 sheets',wrong:['adding 25 and 40','dividing 25 by 40','subtracting 25 from 40'],why:'“Of” means multiply. 25% is 0.25, and 0.25×40=10.',hints:['Change the percent to a decimal, then multiply by the whole.']},
        ]) },
    ],
  },
  {
    num: 3, slug: 'jh-integers-order', title: 'Integers, Order of Operations & Expressions',
    blurb: 'Number lines, below-freezing mornings, and PEMDAS so every expression has one fair answer.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Place integers on a number line and add with negatives.</li>
<li>Explain absolute value as distance from zero.</li>
<li>Evaluate an expression with the agreed order of operations.</li>
</ul>
<h2>Hook</h2>
<p>An East Texas winter morning can sit below freezing, a puppy can wander three steps past the porch and then four steps back, and a practice rhythm can ask you to “clap twice, then add a rest.” Negative numbers and order of operations keep those stories honest, so everyone who works the same problem gets the same answer.</p>
<h2>Intuition</h2>
<p>Think of a <strong>number line</strong> painted along the porch. Zero is the door. Walking right is positive. Walking left is negative. If a puppy starts at $-5$ (five steps left of the door) and then trots 8 steps toward the yard, the puppy ends at $3$. You can think: “start at $-5$, move 8 to the right.”</p>
<p><strong>Absolute value</strong> is not a personality trait of a number. It is a distance. $|-7|=7$ because $-7$ is 7 steps from zero, and $|7|=7$ too. Distance is never negative.</p>
<p>Why do we need an <strong>order of operations</strong>? If everyone does $3+4\times 2$ in a different order, one person gets 14 and another gets 11. Songs have a beat so players stay together. Math has an order so calculators, teachers, and you stay together.</p>
<h2>Formal idea</h2>
<p><strong>Integers</strong> are the whole numbers and their opposites: $\ldots,-2,-1,0,1,2,\ldots$</p>
<p>The absolute value $|x|$ is the distance from $x$ to 0 on the number line, so $|x|$ is never negative.</p>
<p><strong>Order of operations</strong> (often remembered as PEMDAS):</p>
<ol>
<li><strong>P</strong>arentheses (and other grouping symbols) first.</li>
<li><strong>E</strong>xponents next.</li>
<li><strong>M</strong>ultiply and <strong>D</strong>ivide, from left to right — they share a rung, like two singers on the same harmony.</li>
<li><strong>A</strong>dd and <strong>S</strong>ubtract, from left to right — also a shared rung.</li>
</ol>
<p>So $3+4\times 2=3+8=11$, not 14. The multiplication is done before the addition.</p>
<div class="example"><h3>Worked example 1: order of operations</h3>
<p>Evaluate $3+4\times 2$.</p>
<ol class="steps">
<li>Scan for parentheses: none. Scan for exponents: none.</li>
<li>Multiply and divide next: $4\times 2=8$. The expression is now $3+8$.</li>
<li>Add: $3+8=11$.</li>
</ol>
<p>If you wanted “add first,” you would have to write parentheses: $(3+4)\times 2=14$. The parentheses are how you change the default order.</p></div>
<div class="example"><h3>Worked example 2: a cold morning and a walk</h3>
<p>The water trough reads $-5^\circ\mathrm{C}$ at dawn. By midmorning it has warmed by $8$ degrees. What is the new reading? Then find $|-7|$ for a different thermometer that shows $-7^\circ\mathrm{C}$.</p>
<ol class="steps">
<li>Temperature change: start at $-5$ and add $8$. On the number line, move 8 steps right from $-5$: you land on $3$. So $-5+8=3$.</li>
<li>Absolute value: $|-7|$ is the distance from $-7$ to 0, which is 7. The thermometer is 7 degrees away from zero, on the cold side.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Adding before multiplying because the plus sign appears first when you read left to right. The agreed order is not “left to right no matter what.” It is PEMDAS, with multiply/divide together, then add/subtract together.</li>
<li>Thinking absolute value “cancels a minus and then you keep going with a negative.” $|-7|$ is 7, not $-7$.</li>
<li>When you add a negative and a positive, guessing the sign. Use the number line, or ask: which distance is larger? The sign of the answer matches the number that is farther from zero.</li>
</ul></div>
<ul class="takeaways">
<li>Negatives live to the left of zero. Adding a positive moves right.</li>
<li>Absolute value is distance from zero, so it is never negative.</li>
<li>Multiply and divide before you add and subtract, unless parentheses say otherwise.</li>
</ul>
`,
    problems: [
      { id: 'jh-u3-pemdas', title: 'PEMDAS', kind: 'numeric',
        gen(r){
          const a=r.int(2,6), b=r.int(2,5), c=r.int(1,4); const v=a+b*c;
          return {
            prompt: String.raw`A practice rhythm is written as the expression ${a}+${b}\times${c}. Evaluate it using the order of operations. Enter the value.`,
            answers:[ans('v','v',v,'')],
            hints:[
              'Multiplication and division happen before addition and subtraction.',
              String.raw`First compute ${b}\times${c}, then add ${a}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Multiply first: ${b}\times${c}=${b*c}.</li><li>Then add: ${a}+${b*c}=${v}.</li></ol><p>(If you added first you would get ${(a+b)*c}, which is a different expression: $(${a}+${b})\times${c}$.)</p>`,
          };
        } },
      { id: 'jh-u3-neg', title: 'Integer sum', kind: 'numeric',
        gen(r){
          const a=-r.int(2,10), b=r.int(3,12);
          return {
            prompt: String.raw`At dawn the goat-water thermometer reads ${a} degrees Celsius. It then rises by ${b} degrees. What is the new temperature in degrees Celsius? Enter the new temperature (this may be negative, zero, or positive).`,
            answers:[ans('s','s',a+b,'')],
            hints:[
              String.raw`Start at ${a} on a number line and move ${b} steps to the right.`,
              'If the rise is bigger than the distance down to zero, the new reading will be positive.',
            ],
            solution: String.raw`<ol class="steps"><li>Compute ${a}+${b}.</li><li>From ${a}, moving ${b} right lands at ${a+b}.</li></ol><p>The new temperature is ${a+b} degrees Celsius.</p>`,
          };
        } },
      { id: 'jh-u3-abs', title: 'Absolute value', kind: 'numeric',
        gen(r){
          const x=-r.int(1,20);
          return {
            prompt: String.raw`A puppy wanders to the point ${x} on a number line painted along the porch (0 is the door, and negative numbers are to the left). How many steps from the door is the puppy? Enter the absolute value $|${x}|$ (a nonnegative number).`,
            answers:[ans('a','a',Math.abs(x),'')],
            hints:[
              'Absolute value is distance from zero, not “the same number with a minus stuck on it.”',
              'Distance is never negative.',
            ],
            solution: String.raw`<p>$|${x}|$ is the distance from ${x} to 0, which is ${Math.abs(x)} steps. Distance cannot be negative, so the answer is ${Math.abs(x)}.</p>`,
          };
        } },
      { id: 'jh-u3-mc', title: 'Concepts: integers & order', kind: 'mc',
        gen: mcPool([
          {q:'In the expression 2+3×4, you should…',correct:'multiply first, and get 14',wrong:['add first, and get 20','square first','ignore the × and just add 2 and 3 and 4'],why:'Multiply and divide before you add and subtract. 3×4=12, then 2+12=14. Adding first would be the different expression (2+3)×4.',hints:['PEMDAS: multiplication sits on a higher rung than addition.']},
          {q:'The absolute value |-3| equals…',correct:'3',wrong:['-3','0','1/3'],why:'Absolute value is distance from zero. -3 is 3 units from 0, so |-3|=3, not -3.',hints:['Ask “how far from zero?” not “what is the opposite?”']},
          {q:'Which of these is a true statement about integers?',correct:'-2 is less than 0, and 0 is less than 2',wrong:['-2 is greater than 2 because it looks longer','negative numbers are not real temperatures','absolute value can be negative if the input is negative'],why:'On the number line, numbers increase as you move right: … -2, -1, 0, 1, 2 … Absolute value is a distance, so it is never negative.',hints:['Smaller integers sit farther left on the number line.']},
          {q:'To make “add 3 and 4 first, then multiply by 2” you must write…',correct:'(3+4)×2',wrong:['3+4×2, which already means add first','3+4+2','3×4×2'],why:'Parentheses are how you override the default order. Without them, 3+4×2 multiplies first.',hints:['If you want a lower-rung operation done early, group it.']},
        ]) },
    ],
  },
  {
    num: 4, slug: 'jh-geo-measure', title: 'Area, Perimeter, Volume & Units',
    blurb: 'Pens, canvases, tanks, and scale drawings — measuring length, space, and packed space.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Find perimeter and area of rectangles and area of triangles.</li>
<li>Find the volume of a box-shaped tank or bin.</li>
<li>Keep length, area, and volume units straight, including a simple scale drawing.</li>
</ul>
<h2>Hook</h2>
<p>A dog pen needs enough fence (that is perimeter). A canvas needs enough painted surface (that is area). A water trough needs enough room inside (that is volume). A scale drawing of the pen on a sketchbook page uses the same ideas, just shrunk by a ratio.</p>
<h2>Intuition</h2>
<p><strong>Perimeter</strong> is the walk around the edge. If you walked a rectangular pen with a measuring wheel, you would add the four sides — or add length and width once and double that, because opposite sides match.</p>
<p><strong>Area</strong> is the space of the floor or the page. Imagine tiling a canvas with 1-foot by 1-foot squares. A 10-by-6 canvas takes 60 of those squares, so the area is 60 square feet. Square units ($ \mathrm{ft}^2 $) remind you that two lengths were multiplied.</p>
<p>A <strong>triangle</strong> is like a rectangle cut in half along the diagonal (for a triangle that uses the same base and height). So its area is half of base times height.</p>
<p><strong>Volume</strong> is how much fits inside a 3-D box: layers of area stacked up. A trough 2 ft long, 1 ft wide, and 1 ft tall holds 2 cubic feet of water. Cubic units ($ \mathrm{ft}^3 $) mean three lengths were multiplied.</p>
<h2>Formal idea</h2>
<p>For a rectangle with length $L$ and width $W$:</p>
<p>$A=L\times W$ (area) and $P=2(L+W)$ (perimeter).</p>
<p>For a triangle with base $b$ and height $h$ (the height is perpendicular to the base): $A=\frac{1}{2}bh$.</p>
<p>For a rectangular box (a “rectangular prism”) with length $L$, width $W$, and height $H$: $V=LWH$.</p>
<p>On a <strong>scale drawing</strong>, a length on paper stands for a longer length in real life. If 1 inch on the page stands for 4 feet in the yard, a side that is 3 inches on the page is $3\times 4=12$ feet in the yard. Scale is a ratio; it does not change the shape, only the size.</p>
<p>Unit conversions: $1\ \mathrm{yd}=3\ \mathrm{ft}$, so $1\ \mathrm{yd}^2=9\ \mathrm{ft}^2$ (3×3), and $1\ \mathrm{yd}^3=27\ \mathrm{ft}^3$ (3×3×3).</p>
<div class="example"><h3>Worked example 1: a rectangular pen</h3>
<p>A rectangular dog pen is 10 ft by 6 ft. Find the area and the perimeter (fence length with no gate).</p>
<ol class="steps">
<li>Area: $A=10\times 6=60$ square feet. That is the grass inside the fence.</li>
<li>Perimeter: $P=2(10+6)=2\times 16=32$ feet. That is the fence around the edge.</li>
<li>Notice the units: area is $\mathrm{ft}^2$, perimeter is $\mathrm{ft}$. They are not interchangeable. A 32-foot fence does not mean a 32-square-foot pen.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a trough and a triangle flap</h3>
<p>A box-shaped water trough measures $2\times 1\times 1$ ft. A triangular coop vent has base 8 in and height 6 in. Find the trough volume and the vent area.</p>
<ol class="steps">
<li>Volume: $V=2\times 1\times 1=2$ cubic feet.</li>
<li>Triangle area: $A=\frac{1}{2}\times 8\times 6=24$ square inches.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Mixing perimeter and area — adding the sides when you wanted the space inside, or multiplying when you wanted the walk around.</li>
<li>Forgetting the $\frac{1}{2}$ on a triangle, or using a slanted side as the height. Height must be perpendicular to the base.</li>
<li>Writing $\mathrm{ft}$ for an area or $\mathrm{ft}^2$ for a volume. Name the unit that matches the number of dimensions you multiplied.</li>
<li>On a scale drawing, adding the scale instead of multiplying. If 1 in stands for 4 ft, 3 in stands for 12 ft, not 7 ft.</li>
</ul></div>
<ul class="takeaways">
<li>Perimeter is the distance around. Area is the space inside a 2-D shape. Volume is the space inside a 3-D box.</li>
<li>Rectangle: $A=LW$, $P=2(L+W)$. Triangle: $A=\frac12 bh$. Box: $V=LWH$.</li>
<li>Scale drawings use a ratio. Always label units.</li>
</ul>
`,
    problems: [
      { id: 'jh-u4-area', title: 'Pen area', kind: 'numeric',
        gen(r){
          const L=r.int(4,14), W=r.int(3,10);
          return {
            prompt: String.raw`A rectangular dog pen (or a rectangular canvas) is ${qty(L,'ft')} long and ${qty(W,'ft')} wide. Find the area in square feet. Enter the area.`,
            answers:[ans('A','A',L*W,'ft²')],
            hints:[
              'Area of a rectangle is length times width.',
              'The unit is square feet, because two lengths were multiplied.',
            ],
            solution: String.raw`<ol class="steps"><li>$A=L\times W=${L}\times${W}=${L*W}$.</li><li>The area is ${L*W} square feet.</li></ol>`,
          };
        } },
      { id: 'jh-u4-perim', title: 'Fence length', kind: 'numeric',
        gen(r){
          const L=r.int(5,15), W=r.int(4,12);
          return {
            prompt: String.raw`A rectangular dog pen is ${qty(L,'ft')} long and ${qty(W,'ft')} wide. You want to fence all four sides with no gate. Find the perimeter in feet. Enter the perimeter.`,
            answers:[ans('P','P',2*(L+W),'ft')],
            hints:[
              'Perimeter is the distance around: add all four sides, or use P=2(L+W).',
              String.raw`First add length and width: ${L}+${W}=${L+W}. Then double that.`,
            ],
            solution: String.raw`<ol class="steps"><li>$L+W=${L}+${W}=${L+W}$.</li><li>$P=2\times${L+W}=${2*(L+W)}$ feet of fence.</li></ol>`,
          };
        } },
      { id: 'jh-u4-vol', title: 'Tank volume', kind: 'numeric',
        gen(r){
          const L=r.int(2,5), W=r.int(1,3), H=r.int(1,3);
          return {
            prompt: String.raw`A box-shaped water trough measures ${qty(L,'ft')} long, ${qty(W,'ft')} wide, and ${qty(H,'ft')} tall. Find the volume in cubic feet. Enter the volume.`,
            answers:[ans('V','V',L*W*H,'ft³')],
            hints:[
              'Volume of a rectangular box is length times width times height.',
              'The unit is cubic feet, because three lengths were multiplied.',
            ],
            solution: String.raw`<ol class="steps"><li>$V=LWH=${L}\times${W}\times${H}=${L*W*H}$.</li><li>The trough holds ${L*W*H} cubic feet.</li></ol>`,
          };
        } },
      { id: 'jh-u4-tri', title: 'Triangle area', kind: 'numeric',
        gen(r){
          const b=r.int(4,12), h=r.int(3,10);
          return {
            prompt: String.raw`A triangular pennant for the barn door has base ${qty(b,'in')} and height ${qty(h,'in')} (the height is perpendicular to the base). Find the area in square inches. Enter the area.`,
            answers:[ans('A','A',0.5*b*h,'')],
            hints:[
              'Triangle area is one-half of base times height.',
              'Do not forget the 1/2, and do not use a slanted side as the height.',
            ],
            solution: String.raw`<ol class="steps"><li>$A=\frac{1}{2}bh=\frac{1}{2}\times${b}\times${h}$.</li><li>First ${b}\times${h}=${b*h}, then half of that is ${fmt(0.5*b*h)} square inches.</li></ol>`,
          };
        } },
      { id: 'jh-u4-mc', title: 'Concepts: measure', kind: 'mc',
        gen: mcPool([
          {q:'Perimeter measures…',correct:'the distance around a shape',wrong:['the space inside a shape','how heavy something is','temperature'],why:'Perimeter is a length — the walk around the edge. Area is the space inside.',hints:['Think of a fence, not the grass.']},
          {q:'ft² is a unit of…',correct:'area',wrong:['length','volume','time'],why:'Square units mean two lengths were multiplied, so they measure area. Cubic units measure volume.',hints:['Count the dimensions: 2 for area, 3 for volume.']},
          {q:'A scale drawing uses 1 inch on the page to stand for 4 feet in the yard. A pen side that is 3 inches on the page is how long in the yard?',correct:'12 feet',wrong:['7 feet','3 feet','4 feet'],why:'Scale is a ratio: each inch stands for 4 feet, so 3 inches stand for 3×4=12 feet, not 3+4=7.',hints:['Multiply the paper length by the scale factor.']},
          {q:'The height of a triangle, in the area formula, must be…',correct:'perpendicular (at a right angle) to the base you chose',wrong:['any slanted side you like','always the longest side','measured in cubic units'],why:'The formula A=(1/2)bh uses the perpendicular height. A slanted side would over-count the area.',hints:['Height is the straight-up distance from the base to the opposite corner.']},
        ]) },
    ],
  },
  {
    num: 5, slug: 'jh-science-method', title: 'Science Habits: Observe, Measure & Test',
    blurb: 'Question, hypothesize, run a fair test, and record — curiosity with a notebook.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell a fair test from an unfair one.</li>
<li>Name the independent, dependent, and controlled variables in a simple experiment.</li>
<li>Find a mean (average) and a change (difference) from measured data.</li>
</ul>
<h2>Hook</h2>
<p>On a farm, curiosity is not optional. Why is one hen hanging back? Do the dogs drink more after a long walk? Does a painting dry faster in the sun or in the shade? Science is organized curiosity: you ask a question, you try one careful change, and you write down what happened so you are not relying on memory.</p>
<h2>Intuition</h2>
<p>A <strong>fair test</strong> is a test that tries to change only one thing, so you can tell what caused the result. If you move the chickens into the shade <em>and</em> give them a new kind of feed <em>and</em> change how many birds are in the pen, you will not know which change mattered.</p>
<p>Three names help you keep the story straight:</p>
<ul>
<li>The <strong>independent variable</strong> is the one thing you choose to change. (Shade or sun. Walk or no walk.)</li>
<li>The <strong>dependent variable</strong> is what you measure to see the effect. (Cups of water drunk in a day. How long the paint stays tacky.)</li>
<li><strong>Controlled variables</strong> are the things you keep the same on purpose, so they do not sneak in and confuse the result. (Same number of animals, same feed, same bowl size.)</li>
</ul>
<p>A <strong>hypothesis</strong> is a testable “I think… because…” It is not a guess you have to defend forever. If the data disagree, you revise the idea. Being wrong once is still data.</p>
<p>Measurements need <strong>units</strong>, and when you can, <strong>repeats</strong>. One odd day of weather should not decide the whole question. The <strong>mean</strong> (average) of several trials is a way to summarize a list: add the numbers, then divide by how many numbers you added.</p>
<h2>Formal idea</h2>
<p>Mean of $n$ measurements $x_1,x_2,\ldots,x_n$:</p>
<p>$\text{mean}=\dfrac{x_1+x_2+\cdots+x_n}{n}$.</p>
<p>A change, or difference, is $\Delta = \text{after}-\text{before}$ (for example, how many millimeters a seedling grew). The triangle symbol $\Delta$ (delta) just means “change in.”</p>
<div class="example"><h3>Worked example: a fair test with a table</h3>
<p><strong>Question:</strong> Do the farm dogs drink more water on days they get a long walk?</p>
<p><strong>Hypothesis:</strong> They will drink more after a long walk, because they used more energy and got warmer.</p>
<p><strong>Independent variable:</strong> walk (long walk vs. a quiet day at home). <strong>Dependent variable:</strong> cups of water drunk that day. <strong>Controlled:</strong> the same dogs, the same bowls, the same kind of food, and (as much as you can) similar weather.</p>
<p>Here are three quiet-day measurements and three walk-day measurements, in cups:</p>
<table class="tbl"><thead><tr><th>Kind of day</th><th>Trial 1</th><th>Trial 2</th><th>Trial 3</th><th>Mean</th></tr></thead><tbody>
<tr><td>Quiet day</td><td>4</td><td>5</td><td>3</td><td>4</td></tr>
<tr><td>Walk day</td><td>6</td><td>7</td><td>5</td><td>6</td></tr>
</tbody></table>
<ol class="steps">
<li>Quiet-day mean: $(4+5+3)\div 3=12\div 3=4$ cups.</li>
<li>Walk-day mean: $(6+7+5)\div 3=18\div 3=6$ cups.</li>
<li>The walk-day mean is 2 cups higher. That supports the hypothesis in this tiny set of trials — but it is not “proof forever.” More days, and careful notes about weather, would make the claim stronger.</li>
</ol>
<p>Notice what would have made this unfair: giving the dogs salty treats only on walk days, or measuring with a leaky bowl only on quiet days.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Changing two things at once and then claiming you know which one mattered.</li>
<li>Mixing up independent and dependent: the independent variable is what <em>you</em> change; the dependent variable is what you <em>measure</em>.</li>
<li>Skipping units, or trusting one trial as if it were a pattern.</li>
<li>Forgetting that “I was wrong” is useful. The notebook is for what happened, not for protecting a guess.</li>
</ul></div>
<ul class="takeaways">
<li>Observe, ask, hypothesize, test, record, and revise.</li>
<li>A fair test changes one main variable and keeps the others steady.</li>
<li>The mean summarizes repeats: add, then divide by the count. A change is after minus before.</li>
</ul>
`,
    problems: [
      { id: 'jh-u5-mean', title: 'Average of trials', kind: 'numeric',
        gen(r){
          const a=r.int(4,10), b=r.int(4,10), c=r.int(4,10);
          return {
            prompt: String.raw`You measure how many minutes a watercolor wash stays damp in three trials: ${a}, ${b}, and ${c} minutes. Find the mean (average) in minutes. Enter the mean.`,
            answers:[ans('m','m',(a+b+c)/3,'min')],
            hints:[
              'Add the three trial results, then divide by 3.',
              String.raw`The sum is ${a}+${b}+${c}=${a+b+c}. Now divide that sum by 3.`,
            ],
            solution: String.raw`<ol class="steps"><li>Sum: ${a}+${b}+${c}=${a+b+c}.</li><li>Mean: ${a+b+c}\div 3=${fmt((a+b+c)/3)} minutes.</li></ol>`,
          };
        } },
      { id: 'jh-u5-delta', title: 'Change in measurement', kind: 'numeric',
        gen(r){
          const before=r.int(20,40), after=before+r.int(2,15);
          return {
            prompt: String.raw`A sunflower seedling in the garden was ${qty(before,'mm')} tall in the morning and ${qty(after,'mm')} tall the next day. How many millimeters did it grow? Enter the change in height.`,
            answers:[ans('d','\\Delta',after-before,'mm')],
            hints:[
              'A change is after minus before.',
              String.raw`Compute ${after}-${before}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Change = after − before = ${after}-${before}=${after-before}.</li><li>The seedling grew ${after-before} mm.</li></ol>`,
          };
        } },
      { id: 'jh-u5-mc', title: 'Scientific habits', kind: 'mc',
        gen: mcPool([
          {q:'A fair test usually changes…',correct:'one main variable while keeping other conditions as steady as you can',wrong:['everything at once on purpose','nothing ever','only your opinion, with no measurements'],why:'If you change several things at once, you cannot tell which change caused the result.',hints:['Ask: will I know what made the difference?']},
          {q:'Writing results down matters because…',correct:'memory fades, and patterns are easier to see on paper',wrong:['science forbids notes','goats read journals','only adults may write'],why:'A notebook turns a feeling (“I think they drank more”) into evidence you can check later.',hints:['What happens to a number you never write down?']},
          {q:'The dependent variable is…',correct:'what you measure as the outcome',wrong:['always temperature, in every experiment','what you never change','the title of the hypothesis and nothing else'],why:'The dependent variable depends on the change you made. It is the outcome you measure — cups of water, minutes of drying, millimeters of growth.',hints:['Independent = what you change. Dependent = what you measure.']},
          {q:'In a test of “does shade change how much water chickens drink,” a controlled variable could be…',correct:'the kind of feed and the number of birds, kept the same in both pens',wrong:['the amount of water drunk, because that is what you change on purpose','the weather on two totally different kinds of days, ignored on purpose','every variable, including the shade itself'],why:'You change shade (independent) and measure water drunk (dependent). Feed and flock size should stay the same, or they will confuse the result.',hints:['Controlled variables are the ones you work to keep equal.']},
        ]) },
    ],
  },
  {
    num: 6, slug: 'jh-rates-data', title: 'Rates, Time & Farm Math Missions',
    blurb: 'Miles per hour, eggs per day, practice minutes, and elapsed time — rates that keep a day on track.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use distance = rate × time when a rate is steady.</li>
<li>Find a unit rate (an amount per 1 unit).</li>
<li>Work elapsed time and simple “how many in all” missions, with units on every answer.</li>
</ul>
<h2>Hook</h2>
<p>A John Deere tractor rolls down the lane at a steady speed, hens fill a basket over a few days, and a choir practice starts at 4:00 and runs for 75 minutes. Rates and elapsed time turn those everyday stories into numbers you can plan with — so you know when to start chores, how much feed to scoop, and whether you will be back before dark.</p>
<h2>Intuition</h2>
<p>A <strong>rate</strong> compares two different kinds of units: miles per hour, eggs per day, scoops per bird, beats per minute. The word “per” is a hint that you are dividing: eggs per day means eggs divided by days.</p>
<p>A <strong>unit rate</strong> has a 1 in the “per” part: 8 eggs per 1 day, 3 miles per 1 hour. Unit rates make comparing easy, because both sides have been scaled to “one.”</p>
<p>If a rate stays steady, the distance (or the amount done) is just the rate times the time. Walking 3 miles per hour for 2 hours is $3\times 2=6$ miles. The same pattern works for “scoops per bird times number of birds.”</p>
<p>Clock time is a little special because an hour has 60 minutes, not 100. If you start at 4:00 and work 75 minutes, that is 1 hour and 15 minutes, so the clock reads 5:15. The minute hand sits at 15.</p>
<h2>Formal idea</h2>
<p>When rate $r$ is steady, $\text{distance}=r\times t$ (and also $r=\text{distance}/t$, and $t=\text{distance}/r$), with matching units.</p>
<p>A unit rate is $\dfrac{\text{amount}}{\text{number of units}}$, written as “amount per 1 unit.”</p>
<p>To find a clock time after a duration, you can convert everything to minutes, add, then write hours and leftover minutes (minutes leftover = total minutes modulo 60, when you started on the hour).</p>
<div class="example"><h3>Worked example 1: distance and a unit rate</h3>
<p>You walk the lane at 3 miles per hour for 2 hours. In another week you collect 24 eggs in 3 days. Find the walk distance and the egg unit rate.</p>
<ol class="steps">
<li>Distance: $d=rt=3\times 2=6$ miles.</li>
<li>Unit rate: $24$ eggs in $3$ days is $24\div 3=8$ eggs per day.</li>
</ol></div>
<div class="example"><h3>Worked example 2: chores and the clock</h3>
<p>Each of 8 birds gets 5 scoops of feed. Chores start at 4:00 and last 75 minutes. How many scoops in all, and what minute number (0–59) does the clock show when you finish?</p>
<ol class="steps">
<li>Scoops: $5\times 8=40$ scoops.</li>
<li>75 minutes is 1 hour and 15 minutes, because $75=60+15$. Starting at 4:00, you finish at 5:15. The minute hand is at 15.</li>
<li>A shortcut when you start on the hour: the minute number is the remainder when duration is divided by 60. $75\div 60$ is 1 hour with remainder 15.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Dividing the wrong way for a unit rate (days per egg instead of eggs per day). Ask: “What am I trying to say per <em>one</em> of something?”</li>
<li>Treating 75 minutes as 1 hour and 15 minutes… then writing 5:75 on the clock. There is no 75 on the clock face. Trade 60 minutes for 1 hour.</li>
<li>Dropping units. “8” could be eggs, hours, or miles. Label the answer.</li>
<li>Using $d=rt$ when the rate is not steady (a tractor that stops in the driveway is not going 3 mph the whole time).</li>
</ul></div>
<ul class="takeaways">
<li>A rate compares different units. A unit rate is “per 1.”</li>
<li>When the rate is steady, amount = rate × time.</li>
<li>An hour has 60 minutes. Label every answer.</li>
</ul>
`,
    problems: [
      { id: 'jh-u6-dist', title: 'Distance = rate × time', kind: 'numeric',
        gen(r){
          const rate=r.pick([2,3,4,5]), t=r.pick([2,3,4]);
          return {
            prompt: String.raw`A tractor rolls down the lane at a steady ${qty(rate,'mph')} for ${qty(t,'hours')}. How many miles does it travel? Enter the distance in miles.`,
            answers:[ans('d','d',rate*t,'mi')],
            hints:[
              'When the rate is steady, distance = rate × time.',
              String.raw`Multiply ${rate} miles per hour by ${t} hours.`,
            ],
            solution: String.raw`<ol class="steps"><li>$d=rt=${rate}\times${t}=${rate*t}$.</li><li>The tractor travels ${rate*t} miles.</li></ol>`,
          };
        } },
      { id: 'jh-u6-unitrate', title: 'Unit rate', kind: 'numeric',
        gen(r){
          const eggs=r.pick([12,18,24,30]), days=r.pick([2,3,4,5]);
          return {
            prompt: String.raw`You collected ${qty(eggs,'eggs')} in ${qty(days,'days')}. Find the unit rate in eggs per day. Enter the rate (decimals or fractions are fine).`,
            answers:[ans('r','r',eggs/days,'eggs/day')],
            hints:[
              'A unit rate is the amount per 1 day, so divide the number of eggs by the number of days.',
              String.raw`${eggs}\div${days} is the number of eggs for each one day.`,
            ],
            solution: String.raw`<ol class="steps"><li>Unit rate = total eggs ÷ days = ${eggs}\div${days}=${fmt(eggs/days)}.</li><li>That is ${fmt(eggs/days)} eggs per day.</li></ol>`,
          };
        } },
      { id: 'jh-u6-feed', title: 'Feed scoops', kind: 'numeric',
        gen(r){
          const scoops=r.int(2,5), birds=r.int(4,14);
          return {
            prompt: String.raw`Each bird in the coop gets ${qty(scoops,'scoops')} of feed, and you are feeding ${qty(birds,'birds')}. How many scoops do you need in all? Enter the total number of scoops.`,
            answers:[ans('t','T',scoops*birds,'')],
            hints:[
              'This is a rate (scoops per bird) times a number of birds.',
              String.raw`Multiply ${scoops} by ${birds}.`,
            ],
            solution: String.raw`<ol class="steps"><li>${scoops} scoops per bird × ${birds} birds = ${scoops*birds} scoops.</li></ol>`,
          };
        } },
      { id: 'jh-u6-time', title: 'Elapsed minutes', kind: 'numeric',
        gen(r){
          const start=r.pick([8,9,10,4]), dur=r.pick([45,60,75,90]);
          const hrs=Math.floor(dur/60), rem=dur%60;
          const endClock=start+hrs+':'+String(rem).padStart(2,'0');
          let split;
          if (hrs===0) {
            split=`${dur} minutes is less than one full hour, so the clock stays in the ${start}:00 hour and the minute hand is at ${rem}.`;
          } else if (rem===0) {
            split=`${dur} minutes is exactly ${hrs} hour${hrs===1?'':'s'}, so the clock lands on ${start+hrs}:00 and the minute number is 0.`;
          } else {
            split=`${dur} minutes is ${hrs} hour${hrs===1?'':'s'} and ${rem} minutes, because ${dur} = ${hrs} × 60 + ${rem}. Starting at ${start}:00, that is ${endClock}.`;
          }
          return {
            prompt: String.raw`Choir practice (or chores) starts at ${start}:00 and lasts ${qty(dur,'minutes')}. When you finish, what minute number does the clock show? Enter a number from 0 through 59 (enter 0 if you finish exactly on an hour).`,
            answers:[ans('m','m',rem,'')],
            hints:[
              'An hour has 60 minutes. Find the remainder when the duration is divided by 60.',
              String.raw`If the duration is ${dur} minutes, subtract 60 as many times as you can without going negative. What is left is the minute number.`,
            ],
            solution: `<ol class="steps"><li>${split}</li><li>The minute number to enter is ${rem}.</li></ol>`,
          };
        } },
      { id: 'jh-u6-mc', title: 'Concepts: rates', kind: 'mc',
        gen: mcPool([
          {q:'A unit rate has…',correct:'1 in the “per” part (an amount per 1 unit)',wrong:['no units at all','only fractions greater than 1','a negative time'],why:'“Per day” means per 1 day. 24 eggs in 3 days is the unit rate 8 eggs per 1 day.',hints:['Unit here means “one,” not “inches versus centimeters.”']},
          {q:'If a steady rate doubles and the time stays the same, the distance…',correct:'doubles',wrong:['halves','stays the same','becomes zero'],why:'Distance = rate × time. If time is unchanged and the rate becomes twice as big, the product becomes twice as big.',hints:['Look at d = r×t and change only r.']},
          {q:'A practice that starts at 4:00 and lasts 75 minutes ends at…',correct:'5:15',wrong:['4:75','5:75','3:15'],why:'75 minutes is 1 hour and 15 minutes. There is no 75 on the clock; you trade 60 minutes for 1 hour. 4:00 plus 1 hour 15 minutes is 5:15.',hints:['Split 75 into 60 + 15.']},
          {q:'“Miles per hour” is a rate because it…',correct:'compares two different units (miles and hours) by dividing',wrong:['is just a single count of miles','has to be a percent','cannot be used with a tractor'],why:'A rate compares different units. Miles per hour is miles divided by hours.',hints:['Listen for the word “per.”']},
        ]) },
    ],
  },
  {
    num: 7, slug: 'jh-equations', title: 'Expressions & One-Step Equations',
    blurb: 'Write a pattern with a letter, then undo an operation to find the unknown.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Write and evaluate a simple expression with a letter standing for a number.</li>
<li>Solve a one-step equation by doing the inverse operation to both sides.</li>
<li>Check a solution by substituting it back into the original equation.</li>
</ul>
<h2>Hook</h2>
<p>You pack treat bags for a puppy party: each bag gets 3 biscuits, and then you tuck 2 extra biscuits into the box for the hosts. If there are 5 bags, how many biscuits is that? If you used 17 biscuits in all, how many bags did you pack? An expression describes the pattern. An equation lets you work backwards to an unknown.</p>
<h2>Intuition</h2>
<p>A letter like $n$ or $x$ is just a labeled empty box. It stands for a number you might change, or a number you have not found yet. The expression $3n+2$ says: “take 3 biscuits per bag, then add 2 extras.” If $n=5$, you do the arithmetic: $3\times 5+2=17$.</p>
<p>An <strong>equation</strong> is a balanced scale. $3n+2=17$ says the left side and the right side are the same amount. To find $n$, you undo the operations, in reverse order, and you do the same thing to both sides so the scale stays balanced.</p>
<p><strong>Inverse operations</strong> undo each other, the way wiping a brush clean undoes a dip of paint, or the way a rest undoes a clap in a counting game:</p>
<ul>
<li>Addition and subtraction undo each other.</li>
<li>Multiplication and division undo each other.</li>
</ul>
<p>If someone added 4, you subtract 4 from both sides. If someone multiplied by 5, you divide both sides by 5. That is a one-step equation: only one operation is hiding the unknown.</p>
<h2>Formal idea</h2>
<p>To evaluate an expression, replace the letter with a number and use the order of operations.</p>
<p>If $x+a=b$, then $x=b-a$. If $x-a=b$, then $x=b+a$. If $ax=b$ (with $a\neq 0$), then $x=\frac{b}{a}$. If $\frac{x}{a}=b$ (with $a\neq 0$), then $x=ab$.</p>
<p>A solution is a number that makes the equation true. Always substitute your answer back in and check.</p>
<div class="example"><h3>Worked example 1: evaluate an expression</h3>
<p>Each treat bag gets 3 biscuits, plus 2 extras in the box: $3n+2$. Evaluate this when $n=5$ bags.</p>
<ol class="steps">
<li>Replace $n$ with 5: $3(5)+2$.</li>
<li>Multiply first: $15+2$.</li>
<li>Add: $17$ biscuits. That is the total.</li>
</ol></div>
<div class="example"><h3>Worked example 2: solve a one-step equation</h3>
<p>A sketch has some stickers already on the page, and then you add 4 more. Now there are 11 stickers. How many were there at the start? The equation is $x+4=11$.</p>
<ol class="steps">
<li>The 4 was added, so undo it by subtracting 4 from both sides: $x+4-4=11-4$.</li>
<li>That simplifies to $x=7$.</li>
<li>Check: $7+4=11$. True, so 7 is the solution.</li>
</ol>
<p>A second style: five identical paint tubes weigh 20 ounces in all (the box is not counted). $5t=20$. Divide both sides by 5: $t=4$. Each tube is 4 ounces. Check: $5\times 4=20$.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Doing the inverse to only one side. The scale tips. Whatever you do, do it to both sides.</li>
<li>Using the same operation instead of the inverse — adding 4 again when you needed to subtract 4.</li>
<li>Skipping the check. A quick substitution catches arithmetic slips.</li>
<li>Writing $3n+2$ and then adding $3+2$ first. The expression is “3 times $n$, then plus 2,” so multiply first unless parentheses say otherwise.</li>
</ul></div>
<ul class="takeaways">
<li>A letter is a stand-in for a number. Evaluate by substituting, then follow PEMDAS.</li>
<li>An equation is a balance. Undo with the inverse operation on both sides.</li>
<li>Check by putting your answer back into the original equation.</li>
</ul>
`,
    problems: [
      { id: 'jh-u7-eval', title: 'Evaluate an expression', kind: 'numeric',
        gen(r){
          const a=r.int(2,6), b=r.int(1,8), n=r.int(2,8);
          const v=a*n+b;
          return {
            prompt: String.raw`Each goodie bag gets ${a} dog biscuits, and then you add ${b} extra biscuits to the box. That total is the expression ${a}n+${b}, where $n$ is the number of bags. If $n=${n}$, how many biscuits are there in all? Enter the total.`,
            answers:[ans('v','v',v,'')],
            hints:[
              String.raw`Replace n with ${n}, then multiply before you add.`,
              String.raw`First compute ${a}\times${n}, then add ${b}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Substitute: ${a}(${n})+${b}.</li><li>Multiply: ${a*n}+${b}.</li><li>Add: ${v} biscuits.</li></ol>`,
          };
        } },
      { id: 'jh-u7-solve-add', title: 'Solve by subtracting', kind: 'numeric',
        gen(r){
          const a=r.int(3,12), x=r.int(4,15), b=x+a;
          return {
            prompt: String.raw`A sketch already has some stickers on it. You add ${a} more, and now there are ${b} stickers. Let $x$ be the number that were there at the start, so $x+${a}=${b}$. Find $x$. Enter the value of $x$.`,
            answers:[ans('x','x',x,'')],
            hints:[
              'Undo addition by subtracting the same number from both sides.',
              String.raw`Compute ${b}-${a}, then check that your answer plus ${a} equals ${b}.`,
            ],
            solution: String.raw`<ol class="steps"><li>$x+${a}=${b}$.</li><li>Subtract ${a} from both sides: $x=${b}-${a}=${x}$.</li><li>Check: ${x}+${a}=${b}. True.</li></ol>`,
          };
        } },
      { id: 'jh-u7-solve-mul', title: 'Solve by dividing', kind: 'numeric',
        gen(r){
          const a=r.int(2,8), x=r.int(3,12), b=a*x;
          return {
            prompt: String.raw`${a} identical tubes of paint weigh ${qty(b,'ounces')} in all (ignore the box). Let $t$ be the weight of one tube, so ${a}t=${b}$. Find $t$ in ounces. Enter the weight of one tube.`,
            answers:[ans('t','t',x,'oz')],
            hints:[
              'Undo multiplication by dividing both sides by the same number.',
              String.raw`Divide ${b} by ${a}. Then check by multiplying your answer by ${a}.`,
            ],
            solution: String.raw`<ol class="steps"><li>${a}t=${b}.</li><li>Divide both sides by ${a}: $t=${b}\div${a}=${x}$.</li><li>Check: ${a}\times${x}=${b}. True. Each tube is ${x} ounces.</li></ol>`,
          };
        } },
      { id: 'jh-u7-mc', title: 'Concepts: expressions & equations', kind: 'mc',
        gen: mcPool([
          {q:'The expression 3n+2 means…',correct:'multiply n by 3, then add 2',wrong:['add 3 and 2, then multiply by n','add 3 and n, then add 2','ignore n and just add 3+2'],why:'A number next to a letter means multiplication. Then plus 2 is added after, because multiplication comes before addition.',hints:['Read it as “three n, plus two,” and follow PEMDAS.']},
          {q:'To solve x+7=12, you should…',correct:'subtract 7 from both sides, so x=5',wrong:['add 7 to both sides, so x=19','subtract 7 from only the left side','multiply both sides by 7'],why:'Addition is undone by subtraction, and you must do it to both sides to keep the equation balanced. 12-7=5, and 5+7=12 checks.',hints:['What operation is happening to x? Do the inverse to both sides.']},
          {q:'To solve 4x=20, you should…',correct:'divide both sides by 4, so x=5',wrong:['subtract 4 from both sides, so x=16','divide only the 20 by 4 and leave the 4x alone','multiply both sides by 4'],why:'Multiplication is undone by division. 20÷4=5, and 4×5=20 checks.',hints:['4x means 4 times x. The inverse of multiplying by 4 is dividing by 4.']},
          {q:'A solution of an equation is…',correct:'a number that makes both sides equal when you substitute it',wrong:['any letter you like','always a negative number','the first number you try, even if the check fails'],why:'“Solve” means find the number that balances the scale. The check — substituting back — is how you know you have it.',hints:['Plug your answer in. Do both sides match?']},
        ]) },
    ],
  },
  {
    num: 8, slug: 'jh-statistics', title: 'Statistics: Mean, Median, Mode & Range',
    blurb: 'Summarize a list — practice minutes, painting scores, puppy weights — with four honest tools.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell a statistical question from a question with one fixed answer.</li>
<li>Find the mean, median, mode, and range of a small data set.</li>
<li>Choose a summary that fits the question you are asking.</li>
</ul>
<h2>Hook</h2>
<p>How many minutes did you practice singing this week? How long were the puppies when they were weighed at the vet? How did the class score a set of watercolor paintings from 1 to 10? One number rarely tells the whole story. Statistics gives you a small toolkit for summarizing a list without pretending every day was the same.</p>
<h2>Intuition</h2>
<p>A <strong>statistical question</strong> is one you expect to have a spread of answers. “How many minutes did each person in the choir practice on Tuesday?” is statistical — people will not all practice the same amount. “How many minutes are in an hour?” is not statistical. There is one agreed answer: 60.</p>
<p>Four summaries come up again and again:</p>
<ul>
<li>The <strong>mean</strong> is the fair-share average: pile the values together, then split the pile equally. It uses every number, so one very large or very small value can pull it.</li>
<li>The <strong>median</strong> is the middle value once the list is in order. Half the data sit at or below it, half sit at or above it. A single wild number does not move the median much.</li>
<li>The <strong>mode</strong> is the value that appears most often. A list can have one mode, more than one mode, or no mode if nothing repeats.</li>
<li>The <strong>range</strong> is a quick look at spread: the largest value minus the smallest. It tells you how stretched out the list is, not where the center is.</li>
</ul>
<h2>Formal idea</h2>
<p>For a list of $n$ numbers:</p>
<p>$\text{mean}=\dfrac{\text{sum of the values}}{n}$.</p>
<p>To find the median, sort the list. If $n$ is odd, the median is the middle value. If $n$ is even, the median is the mean of the two middle values.</p>
<p>The mode is the most frequent value (if there is one). The range is $\text{max}-\text{min}$.</p>
<div class="example"><h3>Worked example 1: an odd-length list</h3>
<p>Five choir members practiced this many minutes: 10, 30, 20, 20, 40. Find the mean, median, mode, and range.</p>
<ol class="steps">
<li>Sort first (you need this for the median): 10, 20, 20, 30, 40.</li>
<li>Mean: $(10+20+20+30+40)\div 5=120\div 5=24$ minutes.</li>
<li>Median: the middle of five values is the third, which is 20 minutes.</li>
<li>Mode: 20 appears twice; every other value appears once. The mode is 20 minutes.</li>
<li>Range: $40-10=30$ minutes.</li>
</ol>
<p>Notice the mean (24) is a little higher than the median (20), because the 40-minute practice pulls the fair share up. Both numbers are useful; they just answer slightly different questions.</p></div>
<div class="example"><h3>Worked example 2: an even-length list</h3>
<p>Four puppies weigh 8, 11, 9, and 12 pounds. Find the median.</p>
<ol class="steps">
<li>Sort: 8, 9, 11, 12.</li>
<li>Two middle values: 9 and 11.</li>
<li>Median: $(9+11)\div 2=10$ pounds.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Finding the median without sorting. The middle of an unsorted list is not the median.</li>
<li>Forgetting that an even-length list has two middle values, which you average.</li>
<li>Calling every list’s most popular number “the average.” Average usually means the mean, and the mode is a different tool.</li>
<li>Reporting the range as if it were a center. A range of 30 minutes is a spread, not a typical practice time.</li>
</ul></div>
<ul class="takeaways">
<li>Statistical questions expect a variety of answers.</li>
<li>Mean = fair share. Median = ordered middle. Mode = most often. Range = max minus min.</li>
<li>Sort before you hunt for the median. Check whether the list has an even or odd count.</li>
</ul>
`,
    problems: [
      { id: 'jh-u8-mean', title: 'Mean of a list', kind: 'numeric',
        gen(r){
          const xs=[r.int(4,9), r.int(4,9), r.int(5,10), r.int(5,10), r.int(6,12)];
          const sum=xs.reduce((a,b)=>a+b,0);
          return {
            prompt: String.raw`Five watercolor paintings were scored ${xs.join(', ')} (out of 12). Find the mean score. Enter the mean (a decimal or a fraction is fine).`,
            answers:[ans('m','m',sum/5,'')],
            hints:[
              'Add all five scores, then divide by 5.',
              String.raw`The sum is ${sum}. Divide that by 5.`,
            ],
            solution: String.raw`<ol class="steps"><li>Sum: ${xs.join('+')}=${sum}.</li><li>Mean: ${sum}\div 5=${fmt(sum/5)}.</li></ol>`,
          };
        } },
      { id: 'jh-u8-median', title: 'Median of a list', kind: 'numeric',
        gen(r){
          const xs=[r.int(8,12), r.int(10,14), r.int(11,16), r.int(12,18), r.int(14,20)];
          const sorted=xs.slice().sort((a,b)=>a-b);
          return {
            prompt: String.raw`Five puppies were weighed at ${xs.join(', ')} pounds (in the order they stepped on the scale). Find the median weight in pounds. Enter the median.`,
            answers:[ans('med','\\mathrm{median}',sorted[2],'lb')],
            hints:[
              'The median is the middle value after the list is put in order.',
              'With five numbers, the median is the third value in the sorted list.',
            ],
            solution: String.raw`<ol class="steps"><li>Sorted: ${sorted.join(', ')}.</li><li>The middle (third) value is ${sorted[2]} pounds.</li></ol>`,
          };
        } },
      { id: 'jh-u8-range', title: 'Range of a list', kind: 'numeric',
        gen(r){
          const xs=[r.int(10,20), r.int(15,25), r.int(20,30), r.int(8,18), r.int(22,35)];
          const lo=Math.min(...xs), hi=Math.max(...xs);
          return {
            prompt: String.raw`A choir’s practice times this week were ${xs.join(', ')} minutes. Find the range of the times in minutes. Enter the range.`,
            answers:[ans('R','\\mathrm{range}',hi-lo,'min')],
            hints:[
              'Range is the largest value minus the smallest value.',
              String.raw`First find the maximum and the minimum in the list, then subtract.`,
            ],
            solution: String.raw`<ol class="steps"><li>Largest: ${hi}. Smallest: ${lo}.</li><li>Range: ${hi}-${lo}=${hi-lo} minutes.</li></ol>`,
          };
        } },
      { id: 'jh-u8-mc', title: 'Concepts: statistics', kind: 'mc',
        gen: mcPool([
          {q:'Which of these is a statistical question?',correct:'How many minutes did each choir member practice on Tuesday?',wrong:['How many minutes are in one hour?','What is 2+3?','What is the name of the first month of the year?'],why:'A statistical question expects a variety of answers. Practice times will differ. Minutes in an hour do not.',hints:['Will different people (or different trials) give different numbers?']},
          {q:'The median of a list is…',correct:'the middle value once the numbers are in order',wrong:['always the mean','the largest minus the smallest','the number that appears first'],why:'Median is an ordered middle, not a fair-share average and not a spread.',hints:['Sort first. Then look at the center of the list.']},
          {q:'The mode of a data set is…',correct:'the value that appears most often (if there is one)',wrong:['always the mean rounded to a whole number','the range divided by 2','the first number you wrote down'],why:'Mode is about frequency — which value shows up the most. A list may have one mode, more than one, or none.',hints:['Look for repeats.']},
          {q:'A very large outlier (one unusually big number) is most likely to…',correct:'pull the mean up more than it pulls the median',wrong:['change the median a lot and leave the mean alone','erase the range','turn the question into a non-statistical one'],why:'The mean uses every value, so a large one tugs it. The median only cares about the ordered middle, so one extreme value usually moves it little (or not at all).',hints:['Which summary “shares” the whole pile, including the odd one?']},
        ]) },
    ],
  },
  {
    num: 9, slug: 'jh-matter', title: 'Matter: Solids, Liquids, Gases & Changes',
    blurb: 'Paint, ice in a trough, steam from a kettle — what matter is, and how it can change.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe solids, liquids, and gases by how they hold shape and fill a container.</li>
<li>Tell a physical change from a chemical change in everyday examples.</li>
<li>Use the idea that mass is conserved when water changes state.</li>
</ul>
<h2>Hook</h2>
<p>A tray of watercolor paint starts wet and ends dry. Ice forms in a water trough on a cold morning, then melts when the sun hits it. A kettle on the stove sends a cloud into the kitchen. All of that is the same kind of “stuff” — matter — rearranging itself. Once you have words for the states and the changes, those everyday scenes stop feeling like magic and start feeling like a pattern you can predict.</p>
<h2>Intuition</h2>
<p><strong>Matter</strong> is anything that takes up space and has mass. A rock, a cup of water, the air in a barn, a dollop of paint, and a puppy all count. Ideas and songs are wonderful, but they are not matter.</p>
<p>A helpful picture (good enough for now) is that matter is made of tiny particles too small to see, and those particles are always in motion:</p>
<ul>
<li>In a <strong>solid</strong>, particles are packed close and stay in place, jiggling. The solid keeps its own shape — a frozen block of ice, a stick of chalk, a dried paint chip.</li>
<li>In a <strong>liquid</strong>, particles are still close but can slide past each other. A liquid takes the shape of its container but keeps its volume — water in a trough, wet paint in a cup, honey on a biscuit.</li>
<li>In a <strong>gas</strong>, particles are far apart and move freely. A gas fills the whole container and can be squeezed. The air in a goat barn, steam above a kettle, the puff you blow to dry a marker line.</li>
</ul>
<p><strong>Temperature</strong> is a measure of how energetically those particles are moving. Heat up ice and the particles can break out of their fixed places: the ice <strong>melts</strong> into liquid water. Heat the water enough and it <strong>evaporates</strong> or <strong>boils</strong> into water vapor, a gas. Cool the vapor and it <strong>condenses</strong> back into liquid (the fog on a cold glass). Cool the liquid enough and it <strong>freezes</strong> into a solid.</p>
<p>Those state changes are <strong>physical changes</strong>: you still have water, just in a new form. You can usually undo them by changing the temperature again. A <strong>chemical change</strong> makes a new substance. A cake baking, wood burning in a stove, or an iron nail rusting are chemical changes. You cannot “unbake” the cake by cooling it.</p>
<p>Here is a quiet but important rule: in a closed system, <strong>mass does not appear or disappear</strong> just because the state changed. If 50 grams of ice melt, you still have 50 grams of water. The water may take a different shape, but the amount of stuff is the same.</p>
<h2>Formal idea</h2>
<p>At everyday pressure, water freezes (and ice melts) at $0^\circ\mathrm{C}$ and water boils at $100^\circ\mathrm{C}$. (Those are properties of water, not of every substance. Paint, wax, and metal melt at their own temperatures.)</p>
<p>Mass conservation for a state change of water: if $m$ grams of ice melt, you get $m$ grams of liquid water. Melting does not “use up” the mass.</p>
<div class="example"><h3>Worked example 1: naming the change</h3>
<p>Ice in the trough melts in the afternoon sun. Is that physical or chemical? What happens to the mass?</p>
<ol class="steps">
<li>The substance is still water, just liquid instead of solid. That is a physical change (melting).</li>
<li>If you started with 50 grams of ice and none splashed out, you have 50 grams of water. The mass stays the same.</li>
<li>If you later find the trough a little lower, some water probably evaporated — another physical change, this time from liquid to gas. The missing water is in the air, not gone from the world.</li>
</ol></div>
<div class="example"><h3>Worked example 2: paint on a page</h3>
<p>You paint a wash of blue and leave it on the porch. Later the paper is dry. What happened?</p>
<ol class="steps">
<li>The liquid part of the paint (the water or other solvent) evaporated into the air. That is a physical change of the solvent.</li>
<li>The color particles stay stuck to the paper as a dry solid film.</li>
<li>This is not the same as baking a cake. You still have water (now in the air) and pigment (on the page). You did not make a brand-new substance the way fire makes ash and smoke.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking “gas” means “gasoline” or “something poisonous.” In science, gas is a state of matter. Air is a mixture of gases.</li>
<li>Believing ice “loses weight” when it melts, as if the cold were a substance that had mass. The mass stays, unless some water leaves the container.</li>
<li>Calling every dramatic change chemical. Melting, freezing, boiling, condensing, and dissolving are usually physical. Look at whether a new substance appeared.</li>
<li>Thinking bubbles in boiling water are “air being created.” Those bubbles are water vapor — the same water, now a gas.</li>
</ul></div>
<ul class="takeaways">
<li>Solids keep their shape. Liquids take a container’s shape and keep their volume. Gases fill the container.</li>
<li>Melting, freezing, evaporating, and condensing are physical changes. Chemical changes make a new substance.</li>
<li>Mass is conserved in a state change: melted ice is still the same amount of water.</li>
</ul>
`,
    problems: [
      { id: 'jh-u9-mass', title: 'Mass after melting', kind: 'numeric',
        gen(r){
          const m=r.pick([20,25,40,50,80,100]);
          return {
            prompt: String.raw`A closed tub on the porch holds ${qty(m,'grams')} of ice and no other material. The ice melts all the way, and no water leaves the tub. What is the mass of the liquid water, in grams? Enter the mass.`,
            answers:[ans('m','m',m,'g')],
            hints:[
              'Melting is a physical change. The water is still there; it just changed state.',
              'In a closed container, mass does not appear or disappear when ice becomes liquid.',
            ],
            solution: String.raw`<ol class="steps"><li>Ice and liquid water are the same substance in two states.</li><li>Nothing left the tub, so the mass is still ${m} grams.</li></ol>`,
          };
        } },
      { id: 'jh-u9-freeze', title: 'Freezing temperature of water', kind: 'numeric',
        gen(r){
          // Keep a generated-looking prompt, but the scientific fact is fixed.
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`On a cold morning you want to know whether the water trough will start to freeze. At everyday pressure, at what temperature in degrees Celsius does liquid water freeze? Enter the temperature (it may be zero).`,
            answers:[ans('t','t',0,'°C')],
            hints:[
              'This is a property of water, not a number you invent from the story.',
              'Water freezes at the same temperature at which ice melts, on the Celsius scale you use in science class.',
            ],
            solution: String.raw`<p>At everyday pressure, water freezes at $0^\circ\mathrm{C}$ (and ice melts at the same temperature). That is why a trough can start to ice over when the reading falls to zero or below.</p>`,
          };
        } },
      { id: 'jh-u9-boil', title: 'Boiling temperature of water', kind: 'numeric',
        gen(r){
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`A kettle of water is heating on the stove at everyday pressure. At what temperature in degrees Celsius does the water boil? Enter the temperature.`,
            answers:[ans('t','t',100,'°C')],
            hints:[
              'Boiling temperature is a property of water at everyday pressure.',
              'On the Celsius scale used in science class, it is a tidy three-digit number.',
            ],
            solution: String.raw`<p>At everyday pressure, water boils at $100^\circ\mathrm{C}$. The bubbles you see are water vapor, not “air being created.”</p>`,
          };
        } },
      { id: 'jh-u9-mc', title: 'Concepts: matter', kind: 'mc',
        gen: mcPool([
          {q:'Which description best fits a liquid, such as water in a trough or wet paint in a cup?',correct:'It takes the shape of its container but keeps its volume.',wrong:['It keeps its own shape, no matter the container.','It always fills the whole room.','It has no mass.'],why:'Liquids flow to take a shape, but 2 cups of water is still 2 cups in a tall jar or a shallow pan. Solids keep their shape; gases fill the container.',hints:['Pour water from a bottle into a bowl. What changes? What stays the same?']},
          {q:'Ice melting in the sun is…',correct:'a physical change: the substance is still water',wrong:['a chemical change, because it looks different','a case where the water’s mass must drop to zero','proof that ice and water are unrelated substances'],why:'A new substance is not created. Ice and liquid water are the same matter in two states, and the change can be undone by freezing.',hints:['Can you get back to ice by cooling? Did a new material appear?']},
          {q:'When a watercolor wash dries on paper, the most accurate science story is…',correct:'the liquid solvent evaporates (a physical change) and the pigment stays on the page',wrong:['the color turns into a gas and leaves','the paper burns in a chemical change every time it dries','mass is created from sunlight'],why:'Drying paint is mostly evaporation of the liquid part. The color particles remain as a dry film. That is not the same as burning.',hints:['Where did the wetness go? Where did the color stay?']},
          {q:'The bubbles in a pot of boiling water are mostly…',correct:'water vapor — the same water, now a gas',wrong:['new air created from nothing','tiny bits of solid ice','holes where matter has been destroyed'],why:'Boiling is a physical change from liquid to gas. The bubbles are water vapor. Mass is not destroyed; the water is moving into the air.',hints:['The water level falls because water is leaving as a gas, not because it is vanishing.']},
        ]) },
    ],
  },
  {
    num: 10, slug: 'jh-energy', title: 'Energy: Motion, Heat, Light & Sound',
    blurb: 'Running puppies, warm porch boards, sunlight, and singing — energy moving and changing form.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe energy as what makes change or motion possible, in plain words.</li>
<li>Give everyday examples of motion, heat, light, and sound energy, including transfers.</li>
<li>Use the idea that energy can change form but is not created from nothing in ordinary events.</li>
</ul>
<h2>Hook</h2>
<p>A puppy sprinting across the yard, porch boards warm in the afternoon, a solar panel on the farm helping with the water setup, a tractor that needs fuel, and your own voice holding a note in a song — those scenes look different, but they are all energy stories. Energy is what lets things happen: move, heat up, light up, or make a sound.</p>
<h2>Intuition</h2>
<p>You cannot hold “an energy” in your hand the way you hold a biscuit, but you can watch what energy does. A rolled ball can knock over a block. A hot mug can warm your fingers. A lamp can light a page. A song can make the air — and a listener — vibrate.</p>
<p>A few everyday forms:</p>
<ul>
<li><strong>Motion energy</strong> (also called kinetic energy) is the energy of something that is moving. A running dog, a spinning trailer wheel, a bouncing ball.</li>
<li><strong>Stored energy</strong> (a simple version of potential energy) is energy that is ready to cause motion or change later. A ball at the top of a ramp, water behind a raised tank, food in a goat, fuel in a tractor.</li>
<li><strong>Heat</strong> is energy transferring because of a temperature difference. Heat flows on its own from a warmer thing to a cooler thing — from the sun-warmed boards into a cooler bare foot, never the other way by itself.</li>
<li><strong>Light</strong> is energy that can travel through space (and through air). Plants on the farm use sunlight to make food. A solar panel catches light and turns it into electrical energy for a pump or a light.</li>
<li><strong>Sound</strong> is energy carried by vibrations. When you sing, your vocal folds start a vibration. That vibration travels through the air to an ear (or to a wall, which can rattle a little). No air, no ordinary sound: that is why space is silent.</li>
</ul>
<p>Energy can <strong>transfer</strong> from one object to another and <strong>change form</strong>. A solar panel is a transfer-and-change device: light energy arrives, electrical energy leaves. A tractor changes stored fuel energy into motion and heat. A drum changes motion (your hand) into sound.</p>
<p>In ordinary events, energy does not appear from nowhere and does not vanish. If a bouncing ball seems to “lose” motion, the energy is usually still around as a little heat and sound. That is a gentle version of conservation of energy — enough for now, and worth treating with care (we are not doing formal physics calculations yet).</p>
<h2>Formal idea</h2>
<p>A steady power of $P$ energy units per hour, running for $t$ hours, delivers $E=P\times t$ energy units. This is the same pattern as “rate times time.” (Later courses give $P$ in watts and $E$ in joules. Here we stay with a simple unit count so the idea is clear.)</p>
<p>Heat flows from higher temperature to lower temperature on its own. Sound needs a medium such as air. Light can travel through empty space, which is why sunlight can reach the farm.</p>
<div class="example"><h3>Worked example 1: a solar story</h3>
<p>A small solar setup charges a battery at 2 energy units per hour for 4 hours of good sun. How many energy units are stored, if we ignore losses for this first model?</p>
<ol class="steps">
<li>This is a rate times a time: $E=2\times 4=8$ energy units.</li>
<li>The form changed: light energy arrived, and stored electrical energy increased in the battery.</li>
<li>In a real system some energy becomes heat in the wires. The “missing” amount is not destroyed; it warmed something. Our 8-unit model is the ideal, no-loss case.</li>
</ol></div>
<div class="example"><h3>Worked example 2: singing and a warm mug</h3>
<p>You sing a long note. Across the table, a mug of cocoa cools. Where is energy moving?</p>
<ol class="steps">
<li>Singing: your body uses stored energy from food. Some becomes motion of your vocal folds, which becomes sound in the air. A little also becomes heat in your throat. You did not create energy from nothing.</li>
<li>The mug: heat flows from the hot cocoa into the cooler air and table. The cocoa’s temperature drops because energy is leaving it, not because “cold is being added.”</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking cold is a substance you pour in. Cold is just less thermal energy. Heat flows out of the warm thing.</li>
<li>Believing sound can travel in outer space the same way it travels in a barn. Sound needs something to vibrate, such as air.</li>
<li>Saying energy is “used up” and gone. In ordinary events it changes form (often into heat that is harder to notice).</li>
<li>Mixing up energy with matter. Light can travel to Earth through space; that does not mean space is full of air.</li>
</ul></div>
<ul class="takeaways">
<li>Energy makes change and motion possible. It can move and change form.</li>
<li>Heat flows from warmer to cooler on its own. Sound is a vibration. Light can travel through space.</li>
<li>In a simple model, energy delivered = rate × time. In real life, some of it usually becomes heat.</li>
</ul>
`,
    problems: [
      { id: 'jh-u10-solar', title: 'Energy from a steady rate', kind: 'numeric',
        gen(r){
          const p=r.pick([2,3,4,5]), t=r.pick([2,3,4,5]);
          return {
            prompt: String.raw`A small solar setup on the farm charges a battery at a steady ${p} energy units per hour for ${qty(t,'hours')} of good sun. In this no-loss model, how many energy units are stored? Enter the number of energy units.`,
            answers:[ans('E','E',p*t,'')],
            hints:[
              'This is a rate times a time, the same pattern as distance = rate × time.',
              String.raw`Multiply ${p} energy units per hour by ${t} hours.`,
            ],
            solution: String.raw`<ol class="steps"><li>$E=P\times t=${p}\times${t}=${p*t}$.</li><li>The battery stores ${p*t} energy units in this simple model.</li></ol>`,
          };
        } },
      { id: 'jh-u10-hours', title: 'Time from energy and rate', kind: 'numeric',
        gen(r){
          const p=r.pick([2,3,4,5]), t=r.pick([2,3,4,6]);
          const E=p*t;
          return {
            prompt: String.raw`A porch lamp uses ${p} energy units per hour. A charged battery holds ${E} energy units. How many hours can the lamp run in this no-loss model? Enter the number of hours.`,
            answers:[ans('t','t',t,'h')],
            hints:[
              'Time = energy ÷ rate, when the rate is steady.',
              String.raw`Divide ${E} by ${p}.`,
            ],
            solution: String.raw`<ol class="steps"><li>$t=E\div P=${E}\div${p}=${t}$.</li><li>The lamp can run ${t} hours in this model.</li></ol>`,
          };
        } },
      { id: 'jh-u10-mc', title: 'Concepts: energy', kind: 'mc',
        gen: mcPool([
          {q:'Heat, on its own, flows…',correct:'from a warmer object to a cooler object',wrong:['from a cooler object to a warmer object','only upward, like smoke','only through metal, never through air'],why:'Heat is energy on the move because of a temperature difference, and the everyday direction is warm toward cool. A mug cools because energy leaves it, not because “cold enters.”',hints:['Think of a hot mug on a cool table. Which way does energy move?']},
          {q:'The sound of a song reaches a listener because…',correct:'vibrations travel through a medium such as air',wrong:['sound is a kind of light','sound can travel just as well through empty space','singing creates new air from nothing'],why:'Sound is vibration. Air (or another medium) carries it. Outer space is silent because there is no air to vibrate.',hints:['What does a drum do to the air?']},
          {q:'A solar panel on a farm is useful because it…',correct:'changes incoming light energy into electrical energy',wrong:['creates energy from nothing','turns sound into ice','makes the sun burn hotter'],why:'The panel is a change-of-form device. Light arrives; electrical energy leaves (with some heat as a loss). Energy is not invented on the roof.',hints:['What form arrives? What form leaves?']},
          {q:'When a bouncing ball finally stops, the most careful energy story is…',correct:'the motion energy has mostly become heat and a little sound, not vanished',wrong:['the energy was destroyed','the ball never had energy','all the energy turned into new matter'],why:'In ordinary events, energy changes form rather than disappearing. Friction and squashing produce heat; impacts produce sound.',hints:['The ball and the floor are a little warmer, and you heard the bounces.']},
        ]) },
    ],
  },
  {
    num: 11, slug: 'jh-life', title: 'Life Science: Needs, Habitats & Life Cycles',
    blurb: 'Dogs, goats, hens, and garden plants — what living things need, where they live, and how they grow.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>List basic needs of living things and connect them to a habitat.</li>
<li>Tell producers from consumers in a simple farm food chain.</li>
<li>Put a familiar life cycle in order and use elapsed days in a life-cycle story.</li>
</ul>
<h2>Hook</h2>
<p>A puppy, a Nubian goat, a hen, and a sunflower in the garden do not look alike. Still, they share a short list of needs, they live in habitats that either meet those needs or fail them, and they each follow a life cycle — a path from start, through growth and (for many species) offspring, onward. Life science is how we talk about that carefully, without turning animals into cartoons.</p>
<h2>Intuition</h2>
<p>Living things, in the everyday sense you can use now, grow, use energy, respond to the world around them, and (as a species) reproduce. A rock can sit in the sun, but it does not eat, grow, or have kids.</p>
<p>The basic needs show up again and again:</p>
<ul>
<li><strong>Food</strong> (a source of energy and building material)</li>
<li><strong>Water</strong></li>
<li><strong>Air</strong> (the gases a body needs — for most farm animals, that includes oxygen)</li>
<li><strong>Space and shelter</strong> that match the animal or plant (shade and a wallow for a Kunekune pig in East Texas heat; a night-locked roost for a turkey; soil, light, and room for a sunflower)</li>
</ul>
<p>A <strong>habitat</strong> is the place that supplies those needs. If the habitat is missing water, or safe shelter from predators, living things struggle — that is why farm chore order starts with water, and why night lockup is not a decoration.</p>
<p><strong>Producers</strong> (plants, and some other organisms) can make their own food using sunlight, in a process called photosynthesis. <strong>Consumers</strong> eat other living things (or food made from them). A simple farm food chain might read: grass or grain $\rightarrow$ hen $\rightarrow$ a fox (if one got in — which is also why you lock the coop). Arrows mean “is eaten by” in the usual classroom style, or “passes energy to.” The energy started as sunlight, captured by the plant.</p>
<p>A <strong>life cycle</strong> is the sequence of stages a living thing goes through. A hen’s egg can be incubated for about 21 days before a chick hatches, then the chick grows into an adult bird that can lay eggs of its own. A sunflower goes from seed to seedling to flowering plant to new seeds. A puppy is born, grows, and may later have puppies. The details differ; the idea of ordered stages does not.</p>
<h2>Formal idea</h2>
<p>Needs must be met by the habitat, or the organism is at risk. Energy in a food chain flows from the Sun to producers to consumers. (This unit does not ask you to memorize long Latin names or draw every organ.)</p>
<p>Elapsed time in a life cycle is ordinary subtraction: days remaining $= \text{total days}-\text{days already passed}$, when the total is a known typical time for that species.</p>
<div class="example"><h3>Worked example 1: needs and habitat</h3>
<p>A turkey has food and water, but the roost is left unlatched at night in coyote country. Which need is failing, and why does it matter?</p>
<ol class="steps">
<li>Food and water are present. The missing piece is safe shelter — a predator-tight night space.</li>
<li>A habitat is not “a pretty view.” It has to cover the needs. For poultry, night lockup is part of shelter.</li>
<li>This is the same idea you will meet in livestock care: animals tell you what they need if you watch, and a skipped latch can end the story.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a chick’s calendar</h3>
<p>Many chicken eggs hatch after about 21 days of incubation. If an egg has been incubating for 8 days, how many days remain, if it follows that typical time?</p>
<ol class="steps">
<li>Days remaining: $21-8=13$ days.</li>
<li>The 21-day figure is a typical time, not a promise for every single egg. Science often uses typical values, then pays attention when a case is different.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking animals need “only food,” and skipping water or shelter. Heat, predators, and dry waterers are habitat failures too.</li>
<li>Putting a consumer at the start of a food chain, as if the energy began with the hen. The usual chain starts with a producer (and, behind that, the Sun).</li>
<li>Drawing food-chain arrows backwards. Be consistent: energy flows toward the eater.</li>
<li>Treating a typical incubation time as a magic guarantee, or inventing a farm’s headcount from a word problem. A number in a practice problem is for the math, not a census of Sandy Boots Farm.</li>
</ul></div>
<ul class="takeaways">
<li>Living things need food, water, air, and a habitat that includes space and shelter.</li>
<li>Producers make food from sunlight. Consumers eat. Energy flows along a food chain.</li>
<li>Life cycles have ordered stages. Typical times (like about 21 days to hatch a chicken egg) let you compute days remaining.</li>
</ul>
`,
    problems: [
      { id: 'jh-u11-days', title: 'Days remaining in incubation', kind: 'numeric',
        gen(r){
          const total=21, passed=r.pick([4,6,8,10,12,14]);
          return {
            prompt: String.raw`Many chicken eggs hatch after about 21 days of incubation. One marked egg has already been incubating for ${qty(passed,'days')}. If it follows that typical time, how many days remain until hatch? Enter the number of days remaining.`,
            answers:[ans('d','d',total-passed,'days')],
            hints:[
              'Days remaining is the typical total minus the days already passed.',
              String.raw`Compute 21-${passed}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Typical total: 21 days.</li><li>Already passed: ${passed} days.</li><li>Remaining: $21-${passed}=${21-passed}$ days.</li></ol>`,
          };
        } },
      { id: 'jh-u11-chain', title: 'Links in a food chain', kind: 'numeric',
        gen(r){
          // 3-link or 4-link chain; count the living links named
          const n=r.pick([3,4]);
          const chain=n===3?'sunlight, grass, and a goat (the goat eats the grass)':'sunlight, a corn plant, a hen, and a fox (each eater feeds on the one before)';
          const living=n===3?2:3; // exclude sunlight
          return {
            prompt: String.raw`A classroom food-chain story includes ${chain}. How many of those named parts are living organisms (do not count sunlight)? Enter the number of living organisms.`,
            answers:[ans('n','n',living,'')],
            hints:[
              'Sunlight is energy, not an organism. Plants and animals are living organisms.',
              'Count only the living things named in the story.',
            ],
            solution: String.raw`<ol class="steps"><li>Sunlight is not a living organism.</li><li>The living organisms named are ${n===3?'grass and the goat':'the corn plant, the hen, and the fox'} — ${living} in all.</li></ol>`,
          };
        } },
      { id: 'jh-u11-mc', title: 'Concepts: life science', kind: 'mc',
        gen: mcPool([
          {q:'Which list best names basic needs of a farm animal such as a dog, a goat, or a hen?',correct:'food, water, air, and suitable space and shelter',wrong:['only friendship, with no water needed','only sunlight, with no food needed','only soil, with no air needed'],why:'Animals are consumers: they need food, water, air, and a habitat that includes space and shelter. Friendship is lovely, but it does not replace a waterer.',hints:['Which need, if skipped for a day, becomes an emergency first?']},
          {q:'In a simple farm food chain, a producer is…',correct:'a plant (or similar organism) that makes its own food using sunlight',wrong:['always a fox','the Sun itself','any animal that runs fast'],why:'Producers make food. The Sun is the energy source, but it is not an organism. Consumers, like hens and goats and foxes, eat food rather than making it from sunlight.',hints:['Who can make food from light?']},
          {q:'A turkey roost left unlatched at night is mainly a failure of…',correct:'shelter (a safe habitat), even if food and water are present',wrong:['photosynthesis','the boiling point of water','the definition of a producer'],why:'Habitat has to include safe shelter. Food and water are not enough if predators can reach the birds.',hints:['Which basic need is about a safe place to live?']},
          {q:'A typical life-cycle statement that is used carefully is…',correct:'many chicken eggs hatch after about 21 days of incubation',wrong:['every living thing skips childhood','plants do not have stages','dogs do not need water if they have food'],why:'Life cycles have ordered stages, and some stages have typical times. “About 21 days” is a typical value, not a magical guarantee for every egg.',hints:['Which sentence describes a real, typical stage time?']},
        ]) },
    ],
  },
  {
    num: 12, slug: 'jh-earth', title: 'Earth & Space: Weather, Seasons, Moon & Stars',
    blurb: 'Why day turns to night, why seasons change, why the Moon’s shape shifts, and why weather matters on a farm.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain day and night with Earth’s rotation, and a year with Earth’s orbit.</li>
<li>Explain seasons with Earth’s tilt, not with a “closer in summer” story.</li>
<li>Describe moon phases as changing views of a sunlit Moon, and tell weather from climate.</li>
</ul>
<h2>Hook</h2>
<p>Why is the lane bright at noon and dark at midnight? Why is East Texas brutal in July — so pigs need shade and wallows — and milder in January? Why does the Moon look like a whole coin one night and a thin smile a week later? And why can a week of rain raise parasite pressure on a pasture? Earth and space science is the big stage those farm-and-studio days sit on.</p>
<h2>Intuition</h2>
<p><strong>Day and night</strong> happen because Earth <strong>rotates</strong> (spins) once a day. When your part of Earth faces the Sun, it is daytime. When it faces away, it is nighttime. The Sun is not circling us like a firefly; we are the ones turning.</p>
<p>A <strong>year</strong> is the time Earth takes to <strong>revolve</strong> (orbit) once around the Sun — about 365 days. That trip, together with a second fact, is what gives us seasons.</p>
<p>The season fact is Earth’s <strong>tilt</strong>. Earth’s axis is tipped (about 23.5 degrees) relative to its path around the Sun. In June, the Northern Hemisphere is tipped toward the Sun: sunlight hits more straight-on, and days are longer, so it is warmer. In December, that hemisphere is tipped away: sunlight is more slanted, days are shorter, and it is cooler. Texas is in the Northern Hemisphere, so July is summer there.</p>
<p>A very common wrong story is “summer happens because Earth is closer to the Sun.” Earth’s orbit is only slightly off a perfect circle, and that small change is <em>not</em> what causes the seasons. If closeness were the cause, the whole planet would have summer at the same time — but when it is summer in Texas, it is winter in much of the Southern Hemisphere.</p>
<p>The <strong>Moon</strong> does not make its own light. Sunlight hits the Moon, and we see the lit part. As the Moon orbits Earth over about a month, we see different amounts of that lit face: new, crescent, quarter, gibbous, full, and back again. A <strong>phase</strong> is a changing view, not the Earth’s shadow covering the Moon. Earth’s shadow on the Moon is a lunar eclipse, which is rarer than the monthly phase cycle.</p>
<p><strong>Stars</strong> (other than the Sun) are distant suns — enormous, glowing, and very far away. They look like pinpoints because of that distance. Planets in our solar system do not make their own light; they reflect the Sun’s.</p>
<p><strong>Weather</strong> is what is happening this hour or this week: a rainstorm, a heat wave, a cold snap. <strong>Climate</strong> is the usual pattern over many years: East Texas is generally warm and can be wet, which is why shade, wallows, and parasite-aware pasture rotation show up in farm planning. Weather can surprise you on a Tuesday. Climate is the long-run backdrop.</p>
<h2>Formal idea</h2>
<p>Earth rotates once per day (day/night) and orbits the Sun once per year (about 365 days). Seasons come from axial tilt, not from a large change in Earth–Sun distance.</p>
<p>The Moon is sunlit; phases are the changing visible fraction of that sunlit side as the Moon orbits Earth. A typical cycle is about 29 to 30 days from new moon to new moon (you do not need a more exact figure here).</p>
<p>In elapsed-time problems, days in $y$ years $\approx 365y$ using the common 365-day model (this course will say so when it uses that model).</p>
<div class="example"><h3>Worked example 1: seasons, not distance</h3>
<p>A friend says, “July is hot at Sandy Boots because Earth is much closer to the Sun in July.” How do you answer?</p>
<ol class="steps">
<li>July is summer in Texas because the Northern Hemisphere is tilted toward the Sun then: more direct sunlight and longer days.</li>
<li>If “closer to the Sun” were the cause, January would not be winter in Texas while it is summer in places south of the equator. The two hemispheres have opposite seasons.</li>
<li>The farm care follows the tilt story too: East Texas summer heat is expected in the climate, so shade and wallows are welfare gear, not a surprise unique to one July afternoon.</li>
</ol></div>
<div class="example"><h3>Worked example 2: a year model and a moon phase</h3>
<p>Using the 365-day model, how many days are in 2 years? And if the Moon looks like a thin crescent, what is the honest explanation?</p>
<ol class="steps">
<li>$2\times 365=730$ days in this model. (Real calendars add leap days; we are using the simple model on purpose.)</li>
<li>A crescent is a phase: you are seeing a small part of the Moon’s sunlit face. It is not that the Moon has “gone dark” as a substance, and it is not automatically an eclipse.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Explaining seasons by Earth being much closer in summer. Use tilt and day length instead.</li>
<li>Thinking the Moon makes its own light, or that every skinny Moon is Earth’s shadow (an eclipse).</li>
<li>Mixing up rotation (spin, which gives day and night) and revolution (orbit, which is the year’s trip).</li>
<li>Treating one storm as “the climate,” or the climate as a promise about tomorrow’s weather. They are related, but they are not the same word.</li>
</ul></div>
<ul class="takeaways">
<li>Rotation makes day and night. Earth’s orbit, plus tilt, makes a year of seasons.</li>
<li>Summer is not “because we are much closer to the Sun.”</li>
<li>Moon phases are changing views of a sunlit Moon. Weather is short-term; climate is the long-run pattern.</li>
</ul>
`,
    problems: [
      { id: 'jh-u12-days', title: 'Days in years', kind: 'numeric',
        gen(r){
          const y=r.pick([2,3,4]);
          return {
            prompt: String.raw`Using the simple 365-day model for a year (ignoring leap days), how many days are there in ${y} years? Enter the number of days.`,
            answers:[ans('d','d',365*y,'days')],
            hints:[
              'In this model, each year has 365 days, so multiply 365 by the number of years.',
              String.raw`Compute 365\times${y}.`,
            ],
            solution: String.raw`<ol class="steps"><li>One year in this model: 365 days.</li><li>${y} years: $365\times${y}=${365*y}$ days.</li></ol>`,
          };
        } },
      { id: 'jh-u12-night', title: 'Hours of a full turn', kind: 'numeric',
        gen(r){
          const turns=r.pick([1,2,3]);
          return {
            prompt: String.raw`Earth takes 24 hours to rotate once (one full spin). How many hours does it take Earth to rotate ${turns} time${turns===1?'':'s'}? Enter the number of hours.`,
            answers:[ans('h','h',24*turns,'h')],
            hints:[
              'One full rotation is 24 hours (one day and night cycle).',
              String.raw`Multiply 24 by ${turns}.`,
            ],
            solution: String.raw`<ol class="steps"><li>One rotation: 24 hours.</li><li>${turns} rotation${turns===1?'':'s'}: $24\times${turns}=${24*turns}$ hours.</li></ol>`,
          };
        } },
      { id: 'jh-u12-mc', title: 'Concepts: earth and space', kind: 'mc',
        gen: mcPool([
          {q:'Day and night happen mainly because Earth…',correct:'rotates (spins) so that a place faces toward the Sun, then away',wrong:['stops going around the Sun at night','the Sun turns off','the Moon blocks the Sun every night'],why:'When your location faces the Sun, it is day. When it faces away, it is night. The Sun does not switch off, and nightly darkness is not an eclipse.',hints:['Are we spinning, or is the Sun blinking?']},
          {q:'The most accurate reason Texas has summer in July is…',correct:'the Northern Hemisphere is tilted toward the Sun then, so sunlight is more direct and days are longer',wrong:['Earth is much closer to the Sun in July, and that is the whole story','the Moon is full every July','weather and climate are the same word'],why:'Seasons come from axial tilt and the orbit, not from a large change in distance. The Southern Hemisphere has winter when Texas has summer.',hints:['If closeness caused seasons, the whole Earth would have summer together. Does it?']},
          {q:'A crescent Moon is best explained as…',correct:'you are seeing only part of the Moon’s sunlit face as the Moon orbits Earth',wrong:['the Moon has stopped reflecting and gone dark as a substance','Earth’s shadow covers the Moon every week (a monthly eclipse)','the Moon makes its own light, but only on one edge'],why:'The Moon is lit by the Sun. Phases are changing views of that lit face. A lunar eclipse (Earth’s shadow) is a different, less frequent event.',hints:['Does the Moon shine on its own, or is it a reflector?']},
          {q:'Weather is to climate as…',correct:'this week’s rain and heat are to the long-run pattern of a place',wrong:['climate is just a synonym for tonight’s forecast','stars are to the Moon’s phases','rotation is to the boiling point of water'],why:'Weather is short-term. Climate is the usual pattern over many years. East Texas heat is a climate backdrop; a single storm is weather.',hints:['Which word is about many years, and which is about this week?']},
        ]) },
    ],
  },
];
