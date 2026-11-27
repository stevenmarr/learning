'use strict';
const { buildTrack } = require('../../lib/trackContent');
const { fmt, ans, mcPool, qty } = require('../../helpers');
const { byId: reg } = require('../registry');

const units = [
  {
    num: 1, slug: 'atoms-moles', title: 'Atoms, Moles & Molar Mass',
    blurb: 'Atomic identity, Avogadro’s number, and converting grams ↔ moles — the counting unit of chemistry.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain what a mole is, in the same sense as a dozen — a counting unit.</li>
<li>Use mass, moles, and molar mass together, with every symbol defined before you use it.</li>
<li>Check whether an answer is a sensible size before you move on.</li>
</ul>
<h2>Hook</h2>
<p>On Sandy Boots Farm, feed and water-treatment chemicals are weighed in grams. Chemists still need to know how many particles are in the bag. The particles are far too small to count one by one, so we need a fair counting unit.</p>
<h2>Intuition</h2>
<p>A dozen always means 12, whether you are counting eggs or bolts. A <strong>mole</strong> is the same idea with a much larger number: $6.022\times 10^{23}$ particles. That number is called Avogadro’s number. It is huge because atoms are tiny. One mole of water molecules is only about 18 grams — a small sip — but it still contains $6.022\times 10^{23}$ molecules.</p>
<p><strong>Molar mass</strong> is the mass of one mole of a substance. We write it $M$, with units of grams per mole (g/mol). If you have more grams of the same substance, you have more moles. If the particles themselves are heavier, the same number of grams is fewer moles.</p>
<h2>Formal idea</h2>
<p>The working equation is</p>
<p>$$n=m/M$$</p>
<p>Each symbol means one thing:</p>
<ul>
<li>$n$ is the amount of substance, in moles (mol).</li>
<li>$m$ is the mass, in grams (g).</li>
<li>$M$ is the molar mass, in grams per mole (g/mol).</li>
</ul>
<p>You can rearrange the same idea: $m=nM$ and $M=m/n$. Keep the units in the picture. Grams divided by grams-per-mole leaves moles. That is how you know you divided the right way.</p>
<div class="example"><h3>Worked example</h3>
<p>You have 36 g of water. The molar mass of water is 18 g/mol. How many moles of water is that?</p>
<ol class="steps">
<li>Name what you have and what you want. You have mass $m=36\ \text{g}$. You want amount $n$ in moles. You are given $M=18\ \text{g/mol}$.</li>
<li>Choose the form that solves for $n$: $n=m/M$.</li>
<li>Substitute, with units: $n=36\ \text{g}\,/\,18\ \text{g/mol}=2\ \text{mol}$.</li>
<li>Sense-check: 36 g is twice 18 g, so you should have twice one mole. 2 mol is a sensible size.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Dividing the wrong way: $M/m$ instead of $m/M$. Fix: write the units. Grams divided by grams-per-mole gives moles. The other way does not.</li>
<li>Treating molar mass as a mass. $M$ is grams <em>per mole</em>, not a bag weight by itself.</li>
<li>Dropping the unit. A bare “2” could be grams or moles. Write $2\ \text{mol}$.</li>
</ul></div>
<ul class="takeaways">
<li>A mole is a counting unit, like a dozen, for particles.</li>
<li>$n=m/M$, with $m$ in grams and $M$ in g/mol.</li>
<li>If the units do not cancel to what you wanted, you used the wrong form.</li>
</ul>
`,
    problems: [
      { id: 'chem-u1-n', title: 'Grams to moles', kind: 'numeric',
        gen(r) {
          const M = r.pick([18, 28, 32, 44, 58.5]);
          const g = r.pick([M, 2 * M, 0.5 * M, 3 * M]);
          const n = g / M;
          return {
            prompt: String.raw`A sample has a mass of ${qty(g, 'g')}. The molar mass of the substance is ${qty(M, 'g/mol')}. Find the amount of substance $n$ in moles using $n=m/M$. Enter $n$ in moles.`,
            answers: [ans('n', 'n', n, 'mol')],
            hints: [
              String.raw`Amount in moles is mass divided by molar mass: $n=m/M$.`,
              String.raw`Divide ${qty(g, 'g')} by ${qty(M, 'g/mol')}. The grams cancel and leave moles.`,
            ],
            solution: String.raw`<ol class="steps"><li>$n=m/M$.</li><li>$n=${fmt(g)}\,/\,${fmt(M)}=${fmt(n)}\ \text{mol}$.</li><li>Sense-check: the mass is ${fmt(n)} times the mass of one mole, so ${fmt(n)} mol is the right size.</li></ol>`,
          };
        } },
      { id: 'chem-u1-m', title: 'Moles to grams', kind: 'numeric',
        gen(r) {
          const M = r.pick([18, 40, 44, 98]);
          const n = r.pick([0.5, 1, 2, 2.5]);
          const m = n * M;
          return {
            prompt: String.raw`You have ${qty(n, 'mol')} of a substance whose molar mass is ${qty(M, 'g/mol')}. Find the mass $m$ in grams using $m=nM$. Enter $m$ in grams.`,
            answers: [ans('m', 'm', m, 'g')],
            hints: [
              String.raw`Mass is amount times molar mass: $m=nM$.`,
              String.raw`Multiply ${qty(n, 'mol')} by ${qty(M, 'g/mol')}. Moles cancel and leave grams.`,
            ],
            solution: String.raw`<ol class="steps"><li>$m=nM$.</li><li>$m=${fmt(n)}\times ${fmt(M)}=${fmt(m)}\ \text{g}$.</li></ol>`,
          };
        } },
      { id: 'chem-u1-mmass', title: 'Find molar mass', kind: 'numeric',
        gen(r) {
          const M = r.pick([18, 28, 32, 40, 44, 64]);
          const n = r.pick([0.5, 1, 2, 2.5, 4]);
          const m = n * M;
          return {
            prompt: String.raw`A sample has a mass of ${qty(m, 'g')} and contains ${qty(n, 'mol')} of the substance. Find the molar mass $M$ in grams per mole using $M=m/n$. Enter $M$ in g/mol.`,
            answers: [ans('M', 'M', M, 'g/mol')],
            hints: [
              String.raw`Molar mass is mass divided by amount: $M=m/n$.`,
              'The unit should come out in g/mol if you divided grams by moles.',
            ],
            solution: String.raw`<ol class="steps"><li>$M=m/n$.</li><li>$M=${fmt(m)}\,/\,${fmt(n)}=${fmt(M)}\ \text{g/mol}$.</li></ol>`,
          };
        } },
      { id: 'chem-u1-mc', title: 'Concept check: moles', kind: 'mc',
        gen: mcPool([
          { q: 'One mole of any kind of atom contains which of the following?', correct: 'Avogadro’s number of atoms', wrong: ['one gram of atoms, always', 'one liter of atoms, always', 'exactly 12 atoms'], why: 'A mole is a counting unit: $6.022\\times 10^{23}$ particles, whatever those particles are.', hints: ['A mole is like a dozen: it counts particles. It is not a mass or a volume by itself.'] },
          { q: 'Molar mass is typically reported in which units?', correct: 'g/mol', wrong: ['mol/g only', 'newtons', 'hertz'], why: 'Molar mass $M$ is the mass of one mole, so the units are grams per mole.', hints: ['Ask: mass of how much substance? Of one mole.'] },
          { q: 'You have 36 g of a substance with molar mass 18 g/mol. Why is the amount 2 mol, not 0.5 mol?', correct: 'You divide mass by molar mass, $n=m/M=36/18=2$', wrong: ['You divide molar mass by mass, $M/m=18/36=0.5$', 'Moles always equal the mass in grams', 'You subtract: $36-18=18$ mol'], why: 'Grams divided by grams-per-mole leaves moles. The 0.5 value is the reciprocal, from dividing the wrong way.', hints: ['Write the units. Which division cancels to mol?'] },
          { q: 'Why do chemists use the mole instead of counting atoms one by one?', correct: 'atoms are far too small and numerous to count individually', wrong: ['a mole is easier to weigh than a gram', 'Avogadro’s number is only used for gases', 'moles cancel the need for units'], why: 'The mole is a counting unit sized for particles that are too small to count by hand.', hints: ['Think about how many atoms are in even a sip of water.'] },
        ]) },
    ],
  },
  {
    num: 2, slug: 'stoich', title: 'Balanced Equations & Stoichiometry',
    blurb: 'Atom conservation, mole ratios from coefficients, and limiting reactants.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Read a balanced equation as a mole recipe, not as decoration.</li>
<li>Use coefficients as mole ratios to find how much product you can make.</li>
<li>Find the limiting reactant — the ingredient that runs out first — and use it to cap how much product you can make.</li>
</ul>
<h2>Hook</h2>
<p>Ammonia, $\mathrm{N_2}+3\mathrm{H_2}\to 2\mathrm{NH_3}$, is a building block of fertilizer. If a factory has plenty of nitrogen gas but not enough hydrogen, the reaction still stops. Baking works the same way: when the eggs run out, leftover flour cannot make more cake.</p>
<h2>Intuition</h2>
<p>Atoms are not created or destroyed in an ordinary chemical reaction. A <strong>balanced equation</strong> is the bookkeeping that makes the atom count match on both sides. The large numbers in front of the formulas are <strong>coefficients</strong>. They tell you the mole ratio — the recipe written in moles.</p>
<p>The <strong>limiting reactant</strong> is the reactant that runs out first. It sets the maximum product you can make. The other reactant is in excess: some of it will be left over. Always convert to moles before you compare. Grams mislead you, because different molecules have different masses.</p>
<h2>Formal idea</h2>
<p>For $\mathrm{N_2}+3\mathrm{H_2}\to 2\mathrm{NH_3}$:</p>
<ul>
<li>1 mol of $\mathrm{N_2}$ reacts with 3 mol of $\mathrm{H_2}$.</li>
<li>Those 3 mol of $\mathrm{H_2}$ produce 2 mol of $\mathrm{NH_3}$.</li>
<li>The mole ratio you need is the coefficient of what you want, divided by the coefficient of what you have. From hydrogen to ammonia, if nitrogen is in excess: $n(\mathrm{NH_3})=\dfrac{2}{3}n(\mathrm{H_2})$.</li>
</ul>
<p>To find the limiter:</p>
<ol>
<li>Convert every given mass to moles ($n=m/M$).</li>
<li>Pick one product. Ask how much of it each reactant could make if that reactant were used up.</li>
<li>The reactant that makes the smaller amount of product is the limiter. Compute the product from that amount.</li>
</ol>
<div class="example"><h3>Worked example</h3>
<p>You start with 2.0 mol of $\mathrm{N_2}$ and 3.0 mol of $\mathrm{H_2}$. How much $\mathrm{NH_3}$ can you make?</p>
<ol class="steps">
<li>From nitrogen alone: the ratio is 2 mol $\mathrm{NH_3}$ per 1 mol $\mathrm{N_2}$, so 2.0 mol $\mathrm{N_2}$ could make $4.0\ \text{mol}$ of $\mathrm{NH_3}$.</li>
<li>From hydrogen alone: the ratio is 2 mol $\mathrm{NH_3}$ per 3 mol $\mathrm{H_2}$, so 3.0 mol $\mathrm{H_2}$ could make $2.0\ \text{mol}$ of $\mathrm{NH_3}$.</li>
<li>Hydrogen gives the smaller product, so $\mathrm{H_2}$ is limiting. The most ammonia you can make is $2.0\ \text{mol}$.</li>
<li>Sense-check: the recipe wants 3 mol $\mathrm{H_2}$ for every 1 mol $\mathrm{N_2}$. For 2 mol $\mathrm{N_2}$ you would need 6 mol $\mathrm{H_2}$, but you only have 3 mol. Hydrogen must run out first.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Changing subscripts to “balance” an equation (turning $\mathrm{H_2O}$ into $\mathrm{H_2O_2}$). That invents a different substance. Fix: change only the coefficients — the numbers in front.</li>
<li>Comparing grams directly to decide which reactant limits. Fix: convert to moles, then use the coefficient ratio.</li>
<li>Using the leftover (excess) reactant to compute product. Fix: the product amount comes from the limiter.</li>
</ul></div>
<ul class="takeaways">
<li>Balance atoms first; change coefficients, not subscripts.</li>
<li>Coefficients are mole ratios.</li>
<li>The limiting reactant caps how much product you can make.</li>
</ul>
`,
    problems: [
      { id: 'chem-u2-ratio', title: 'Mole ratio product', kind: 'numeric',
        gen(r) {
          const nH2 = r.pick([1.5, 3, 4.5, 6, 7.5, 9, 12]);
          const nNH3 = (2 / 3) * nH2;
          return {
            prompt: String.raw`The balanced equation is $\mathrm{N_2}+3\mathrm{H_2}\to 2\mathrm{NH_3}$. Nitrogen is in excess. You start with ${qty(nH2, 'mol')} of $\mathrm{H_2}$. How many moles of $\mathrm{NH_3}$ can form? Enter the amount of $\mathrm{NH_3}$ in moles.`,
            answers: [ans('n', 'n', nNH3, 'mol')],
            hints: [
              'The coefficients 3 and 2 are a mole ratio: 3 mol of H₂ make 2 mol of NH₃.',
              String.raw`Multiply the given moles of $\mathrm{H_2}$ by $\frac{2}{3}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>The ratio of $\mathrm{NH_3}$ to $\mathrm{H_2}$ is $2/3$.</li><li>$n(\mathrm{NH_3})=\frac{2}{3}\times ${fmt(nH2)}=${fmt(nNH3)}\ \text{mol}$.</li></ol>`,
          };
        } },
      { id: 'chem-u2-limit', title: 'Which limits? (numeric code)', kind: 'numeric',
        gen(r) {
          const nH2 = r.pick([2, 4, 6]), nO2 = r.pick([1, 2, 3, 5]);
          const needO2 = nH2 / 2;
          const code = nO2 < needO2 - 1e-9 ? 2 : 1;
          return {
            prompt: String.raw`The balanced equation is $2\mathrm{H_2}+\mathrm{O_2}\to 2\mathrm{H_2O}$. You start with ${qty(nH2, 'mol')} of $\mathrm{H_2}$ and ${qty(nO2, 'mol')} of $\mathrm{O_2}$. The limiter is the reactant that would run out first. Enter 1 if $\mathrm{H_2}$ limits, or enter 2 if $\mathrm{O_2}$ limits.`,
            answers: [ans('c', 'c', code, '')],
            hints: [
              String.raw`The recipe uses 1 mol of $\mathrm{O_2}$ for every 2 mol of $\mathrm{H_2}$, so the $\mathrm{O_2}$ needed is $n(\mathrm{H_2})/2$.`,
              String.raw`Compare the $\mathrm{O_2}$ you have (${qty(nO2, 'mol')}) with the ${qty(needO2, 'mol')} of $\mathrm{O_2}$ that ${qty(nH2, 'mol')} of $\mathrm{H_2}$ would require.`,
            ],
            solution: String.raw`<ol class="steps"><li>${fmt(nH2)} mol of $\mathrm{H_2}$ would need ${fmt(needO2)} mol of $\mathrm{O_2}$.</li><li>Available $\mathrm{O_2}$ is ${fmt(nO2)} mol.</li><li>${code === 2 ? String.raw`You have less $\mathrm{O_2}$ than you need, so $\mathrm{O_2}$ limits. Enter 2.` : String.raw`You have enough $\mathrm{O_2}$, so $\mathrm{H_2}$ runs out first. Enter 1.`}</li></ol>`,
          };
        } },
      { id: 'chem-u2-grams', title: 'Grams of product', kind: 'numeric',
        gen(r) {
          const mH2 = r.pick([3, 6, 9, 12, 15, 18, 24]);
          const nH2 = mH2 / 2;
          const nNH3 = (2 / 3) * nH2;
          const mNH3 = nNH3 * 17;
          return {
            prompt: String.raw`The balanced equation is $\mathrm{N_2}+3\mathrm{H_2}\to 2\mathrm{NH_3}$. Nitrogen is in excess. You start with ${qty(mH2, 'g')} of $\mathrm{H_2}$. Use ${qty(2, 'g/mol')} as the molar mass of $\mathrm{H_2}$ and ${qty(17, 'g/mol')} as the molar mass of $\mathrm{NH_3}$. Find the mass of $\mathrm{NH_3}$ that can form, in grams. Enter the mass in grams.`,
            answers: [ans('m', 'm', mNH3, 'g')],
            hints: [
              String.raw`First convert the hydrogen mass to moles: $n=m/M$.`,
              String.raw`Then use the $2/3$ mole ratio to get moles of $\mathrm{NH_3}$, and finish with $m=nM$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$n(\mathrm{H_2})=${fmt(mH2)}/2.00=${fmt(nH2)}\ \text{mol}$.</li><li>$n(\mathrm{NH_3})=\frac{2}{3}\times ${fmt(nH2)}=${fmt(nNH3)}\ \text{mol}$.</li><li>$m(\mathrm{NH_3})=${fmt(nNH3)}\times 17.0=${fmt(mNH3)}\ \text{g}$.</li></ol>`,
          };
        } },
      { id: 'chem-u2-mc', title: 'Concept check: stoich', kind: 'mc',
        gen: mcPool([
          { q: 'When you balance a chemical equation, what are you allowed to change?', correct: 'coefficients, not the subscripts inside formulas', wrong: ['the identity of the elements, as needed', 'Avogadro’s number', 'the molar mass of each compound'], why: 'Subscripts define the substance. $\\mathrm{H_2O}$ is water; $\\mathrm{H_2O_2}$ is a different compound. Only the numbers in front may change.', hints: ['Balancing is bookkeeping of the same molecules, not inventing new ones.'] },
          { q: 'The limiting reactant is which of the following?', correct: 'the reactant that is used up first and that caps the amount of product', wrong: ['always the product of the reaction', 'always the reactant with the largest molar mass', 'the reactant that is leftover as excess'], why: 'The limiter is the bottleneck: once it is gone, no more product can form.', hints: ['Think about running out of eggs while baking, with flour still in the bowl.'] },
          { q: 'Why should you convert grams to moles before deciding which reactant limits?', correct: 'mole ratios come from coefficients; grams compare unequal particle masses', wrong: ['grams cannot be measured in a lab', 'molar mass is the same for every substance', 'the limiter is always the sample with the smaller mass'], why: 'A gram of $\\mathrm{H_2}$ is many more moles than a gram of $\\mathrm{O_2}$. The recipe is written in moles, so compare moles.', hints: ['Coefficients say “3 mol to 1 mol,” not “3 g to 1 g.”'] },
          { q: 'In $\\mathrm{N_2}+3\\mathrm{H_2}\\to 2\\mathrm{NH_3}$, what does the coefficient 3 tell you?', correct: '3 mol of $\\mathrm{H_2}$ react for each 1 mol of $\\mathrm{N_2}$', wrong: ['each hydrogen molecule contains 3 atoms', 'the molar mass of hydrogen is 3 g/mol', 'you must start with exactly 3 grams of hydrogen'], why: 'The large number in front is a mole ratio, not a subscript and not a mass.', hints: ['Coefficients sit in front of a formula and scale the whole formula in moles.'] },
        ]) },
    ],
  },
  {
    num: 3, slug: 'periodic-bonding', title: 'Electrons, Periodic Trends & Bonding',
    blurb: 'Valence electrons, ionic vs covalent bonding, and electronegativity as a tug-of-war.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe ionic and covalent bonding as two answers to what valence electrons do.</li>
<li>Use electronegativity as a tug-of-war: equal sharing, unequal sharing, or transfer.</li>
<li>State the usual periodic trends for atomic radius and electronegativity, and explain why they happen.</li>
</ul>
<h2>Hook</h2>
<p>Table salt on the farm table and rust on a trailer hitch are both chemical compounds, but they are built differently. Salt is a lattice of ions. Rust is a network of shared electrons around iron and oxygen. The difference starts with the outer electrons.</p>
<h2>Intuition</h2>
<p><strong>Valence electrons</strong> are the electrons in the outermost shell. They are the ones that meet other atoms. A useful teaching rule — not a law of nature, but a good first guide for many main-group atoms — is the octet idea: atoms often end up with eight valence electrons, because that arrangement is unusually stable.</p>
<p>Metals, on the left side of the table, hold their valence electrons loosely. They tend to give those electrons up and become positive ions. Nonmetals, on the right, hold electrons tightly. They tend to take or share electrons. When a metal and a nonmetal meet, electrons often transfer. That is an <strong>ionic</strong> bond, and the ions stick together by attraction. When two nonmetals meet, neither usually wins outright, so they <strong>share</strong> a pair: a <strong>covalent</strong> bond.</p>
<p>Sharing is not always fair. <strong>Electronegativity</strong> is how hard an atom tugs on shared electrons. If one atom tugs much harder, the pair sits closer to it. That is a <strong>polar covalent</strong> bond — a lopsided tug-of-war, with a partial negative charge on the stronger tugger.</p>
<h2>Formal idea</h2>
<p>For main-group elements in the usual teaching picture:</p>
<ul>
<li>The group number (in the common 1–18 table, for groups 1, 2, and 13–18) tells you the valence count: Na has 1, C has 4, O has 6, Cl has 7, and so on.</li>
<li><strong>Ionic bonding:</strong> electron transfer, forming cations (positive) and anions (negative), packed in a lattice.</li>
<li><strong>Covalent bonding:</strong> a shared electron pair between nuclei.</li>
<li><strong>Formal charge</strong> on an atom in a Lewis structure is a bookkeeping tool. Start with the valence count for the free atom. Subtract the nonbonding electrons you drew on it. Then subtract one electron for each bond (half of each shared pair). A better Lewis structure usually has formal charges closer to zero.</li>
</ul>
<p>Trends, and the why: as you move right across a period, the nucleus has more protons, but a new shell is not added. The atom is pulled in tighter (smaller radius) and tugs harder on electrons (higher electronegativity). It also becomes harder to remove an electron (higher ionization energy). As you move down a group, a new shell is added, so the atom gets larger and the outer electrons are held more loosely.</p>
<div class="example"><h3>Worked example</h3>
<p>Is NaCl ionic or covalent? What about $\mathrm{O_2}$?</p>
<ol class="steps">
<li>Sodium is a metal with one valence electron. Chlorine is a nonmetal with seven. Sodium can reach a stable shell by giving that one electron away; chlorine can complete an octet by taking it. The result is $\mathrm{Na^+}$ and $\mathrm{Cl^-}$ in a lattice. That is ionic.</li>
<li>Oxygen is a nonmetal. In $\mathrm{O_2}$, two identical atoms tug equally, so they share two pairs (a double bond). That is covalent, and not polar, because the tug-of-war is a tie.</li>
<li>A middle case: $\mathrm{H_2O}$. Oxygen tugs harder than hydrogen, so the O–H bonds are polar covalent. That partial charge is later why water molecules stick to each other.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Calling every compound “ionic” if it is a solid. Sugar is a solid and is covalent. Fix: look at the elements — metal with nonmetal, or two nonmetals — not at the state.</li>
<li>Thinking polar means ionic. Polar covalent is still sharing, just uneven sharing. Ionic is a transfer, not a share.</li>
<li>Memorizing trends without the why. If you remember “more pull from the nucleus across a period,” the radius and electronegativity trends come with it.</li>
</ul></div>
<ul class="takeaways">
<li>Valence electrons are the ones that bond.</li>
<li>Ionic is transfer; covalent is sharing; polar covalent is uneven sharing.</li>
<li>Trends follow nuclear pull across a period and added shells down a group.</li>
</ul>
`,
    problems: [
      { id: 'chem-u3-valence', title: 'Valence electron count', kind: 'numeric',
        gen(r) {
          const atom = r.pick([
            { name: 'a neutral sodium (Na) atom', v: 1 },
            { name: 'a neutral magnesium (Mg) atom', v: 2 },
            { name: 'a neutral boron (B) atom', v: 3 },
            { name: 'a neutral carbon (C) atom', v: 4 },
            { name: 'a neutral nitrogen (N) atom', v: 5 },
            { name: 'a neutral oxygen (O) atom', v: 6 },
            { name: 'a neutral fluorine (F) atom', v: 7 },
            { name: 'a neutral chlorine (Cl) atom', v: 7 },
          ]);
          return {
            prompt: String.raw`In the usual main-group teaching picture, how many valence electrons does ${atom.name} have? Enter the number of valence electrons (an integer).`,
            answers: [ans('v', 'v', atom.v, '')],
            hints: [
              'Valence electrons are the outer-shell electrons that participate in bonding.',
              'For these main-group atoms, the count matches the familiar group pattern: Na has 1, C has 4, O has 6, F and Cl have 7.',
            ],
            solution: String.raw`<p>${atom.name.charAt(0).toUpperCase() + atom.name.slice(1)} has ${atom.v} valence electron${atom.v === 1 ? '' : 's'} in the teaching picture used in this unit.</p>`,
          };
        } },
      { id: 'chem-u3-formal', title: 'Formal charge', kind: 'numeric',
        gen(r) {
          const ex = r.pick([
            { v: 6, nb: 6, b: 1 },
            { v: 6, nb: 4, b: 2 },
            { v: 4, nb: 0, b: 4 },
            { v: 5, nb: 2, b: 3 },
            { v: 5, nb: 0, b: 4 },
            { v: 7, nb: 6, b: 1 },
            { v: 4, nb: 2, b: 3 },
            { v: 6, nb: 2, b: 3 },
          ]);
          const fc = ex.v - ex.nb - ex.b;
          return {
            prompt: String.raw`In a Lewis structure, an atom has ${ex.v} valence electrons in the free atom, ${ex.nb} nonbonding electrons drawn on it, and ${ex.b} bonds. Formal charge equals (valence electrons) minus (nonbonding electrons) minus (number of bonds). Enter the formal charge. Use a negative sign if the charge is negative, and enter 0 if it is zero.`,
            answers: [ans('fc', 'fc', fc, '', { abs: 0.1 })],
            hints: [
              'Formal charge = valence − nonbonding electrons − number of bonds.',
              String.raw`Compute ${ex.v} − ${ex.nb} − ${ex.b}.`,
            ],
            solution: String.raw`<ol class="steps"><li>Formal charge $= ${ex.v}-${ex.nb}-${ex.b}$.</li><li>The formal charge is $${fc}$.</li></ol>`,
          };
        } },
      { id: 'chem-u3-mc', title: 'Concept check: bonding', kind: 'mc',
        gen: mcPool([
          { q: 'NaCl is best described, as a first picture, as which of the following?', correct: 'ionic (a lattice of Na⁺ and Cl⁻)', wrong: ['a covalent network like diamond', 'a metal alloy only', 'a mixture of two noble gases'], why: 'Sodium is a metal and chlorine is a nonmetal. The valence electron transfers, and the ions pack in a lattice.', hints: ['Ask what each element does with its valence electrons: give, take, or share.'] },
          { q: 'A covalent bond is formed when atoms do which of the following?', correct: 'share a pair of electrons', wrong: ['always fully transfer electrons from one atom to the other', 'attract each other only by gravity', 'require superconductivity'], why: 'Covalent bonding is sharing. Transfer is the ionic picture.', hints: ['Two nonmetals usually cannot steal electrons outright, so they share.'] },
          { q: 'A polar covalent bond means which of the following?', correct: 'unequal sharing because the atoms differ in electronegativity', wrong: ['that no electrons are present', 'that the compound must be an ionic crystal', 'that nuclear fusion is occurring'], why: 'The shared pair sits closer to the atom that tugs harder. That is still sharing, not a full transfer.', hints: ['Polar means a lopsided tug-of-war, not a different kind of particle.'] },
          { q: 'Across a period (left to right), atomic radius generally does which of the following, and why?', correct: 'decreases, because the nucleus has more protons and a new shell is not added, so the cloud is pulled in', wrong: ['always increases, because more electrons are added in a new shell', 'becomes infinite', 'is unrelated to electrons'], why: 'A new shell is not added across a period, but the nucleus has more protons, so the cloud is pulled in.', hints: ['Same shell, stronger nuclear pull. What should happen to the size?'] },
        ]) },
    ],
  },

  {
    num: 4, slug: 'imf-states', title: 'Intermolecular Forces & States of Matter',
    blurb: 'Why water is weird: hydrogen bonding, boiling points, gas laws, and solid/liquid/gas particle pictures.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell intramolecular bonds apart from intermolecular forces, and use that to explain boiling points.</li>
<li>Describe solids, liquids, and gases with a particle picture.</li>
<li>Use Boyle’s law and the ideal gas law, with every symbol defined and temperature in kelvin.</li>
</ul>
<h2>Hook</h2>
<p>A propane tank on a cold morning at Sandy Boots Farm tells two stories at once. Pressure falls when the tank is cold, and there is less gas left after a long use. Water, meanwhile, is still a liquid in the trough when similarly small molecules have long since become gases. Both stories are about how particles push on walls — and how they stick to each other.</p>
<h2>Intuition</h2>
<p>A covalent bond holds a molecule together from the inside. That is an <strong>intramolecular</strong> force, and it is strong. <strong>Intermolecular forces</strong> (IMFs) are the weaker attractions <em>between</em> one molecule and the next. They are why a liquid has a surface, and why a solid holds its shape. To boil a liquid, you do not typically break the bonds inside the molecules. You give the molecules enough energy to escape their neighbors.</p>
<p>Stronger IMFs mean you must add more energy to pull molecules apart, so the boiling point is higher. <strong>Hydrogen bonding</strong> is a particularly strong IMF. It happens when hydrogen is attached to nitrogen, oxygen, or fluorine, and is attracted to a lone pair on a nearby N, O, or F. Water is a small molecule, but it hydrogen-bonds so well that it boils far higher than you would guess from its size alone.</p>
<p>In a gas, the particles are far apart. Most of the container is empty space, so a gas is easy to compress. Pressure is the result of particles hitting the walls. If you shrink the volume, they hit more often, and the pressure rises. If you add more particles or speed them up (higher temperature), the pressure also rises.</p>
<h2>Formal idea</h2>
<p>For an ideal gas — a teaching model that works well at modest pressure and high enough temperature —</p>
<p>$$PV=nRT$$</p>
<p>Each symbol means one thing:</p>
<ul>
<li>$P$ is pressure. In these problems we will use atmospheres (atm).</li>
<li>$V$ is volume, in liters (L).</li>
<li>$n$ is the amount of gas, in moles (mol).</li>
<li>$T$ is the absolute temperature, in kelvin (K). Convert from Celsius by adding 273. Never put a Celsius temperature into $PV=nRT$.</li>
<li>$R$ is the gas constant. We will use $R=0.0821\ \text{L·atm/(mol·K)}$, so the units match $P$ in atm and $V$ in L.</li>
</ul>
<p><strong>Boyle’s law</strong> (fixed $n$ and $T$): $P_1V_1=P_2V_2$. Pressure and volume move in opposite directions.</p>
<p><strong>Charles’s law</strong> (fixed $n$ and $P$): $V_1/T_1=V_2/T_2$, with $T$ in kelvin. Volume and temperature rise together.</p>
<div class="example"><h3>Worked example 1 — why water is “weird”</h3>
<p>Why does water boil at $100^\circ\mathrm{C}$ when similarly small molecules, such as methane, are gases at room temperature?</p>
<ol class="steps">
<li>Both are small covalent molecules. The difference is not “water has stronger bonds inside the molecule.”</li>
<li>Each water molecule can hydrogen-bond to its neighbors (O–H interacting with a nearby O). Methane ($\mathrm{CH_4}$) cannot; it has only weak attractions.</li>
<li>So it takes more energy to send water molecules into the gas phase. That is why the boiling point is high for such a small molecule.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — a gas-law calculation</h3>
<p>A cylinder holds 2.00 mol of gas at 1.00 atm and 300 K. What is the volume in liters? Use $R=0.0821\ \text{L·atm/(mol·K)}$.</p>
<ol class="steps">
<li>We want $V$. Rearrange $PV=nRT$ to $V=nRT/P$.</li>
<li>Check units: $T$ is already in kelvin. $P$ is in atm. $R$ matches those units.</li>
<li>$V=2.00\times 0.0821\times 300\,/\,1.00=49.3\ \text{L}$.</li>
<li>Sense-check: one mole at about room temperature and 1 atm occupies roughly 25 L (near the familiar 22.4 L at $0^\circ\mathrm{C}$). Two moles should be about 50 L. 49.3 L is in the right neighborhood.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Calling hydrogen bonding a covalent bond inside the water molecule. The O–H bond inside one water molecule is covalent. Hydrogen bonding is the attraction <em>between</em> molecules. Fix: ask “inside one molecule, or between two?”</li>
<li>Putting Celsius into $PV=nRT$ or into Charles’s law. Fix: add 273 first so the temperature is in kelvin.</li>
<li>Forgetting that Boyle’s law needs constant temperature and amount. If the tank warms up, $P_1V_1=P_2V_2$ is not enough by itself.</li>
</ul></div>
<ul class="takeaways">
<li>IMFs are attractions between molecules, not the bonds inside one molecule.</li>
<li>Hydrogen bonding helps explain water’s high boiling point.</li>
<li>$PV=nRT$, with $T$ in kelvin and a matching $R$.</li>
</ul>
`,
    problems: [
      { id: 'chem-u4-boyle', title: 'Boyle’s law', kind: 'numeric',
        gen(r) {
          const P1 = r.pick([1, 2, 2.5, 4, 5]);
          const V1 = r.pick([2, 4, 5, 8, 10, 12]);
          const P2 = r.pick([1, 2, 2.5, 4, 5, 8].filter((p) => p !== P1));
          const V2 = P1 * V1 / P2;
          return {
            prompt: String.raw`A gas is held at constant temperature and constant amount. It occupies ${qty(V1, 'L')} at ${qty(P1, 'atm')}. The pressure is then changed to ${qty(P2, 'atm')}. Using Boyle’s law, $P_1V_1=P_2V_2$, find the new volume $V_2$ in liters. Enter $V_2$ in liters.`,
            answers: [ans('V', 'V_2', V2, 'L')],
            hints: [
              String.raw`Boyle’s law at fixed $n$ and $T$ is $P_1V_1=P_2V_2$, so $V_2=P_1V_1/P_2$.`,
              'If the pressure rises, the volume should fall, and the other way around.',
            ],
            solution: String.raw`<ol class="steps"><li>$V_2=P_1V_1/P_2$.</li><li>$V_2=${fmt(P1)}\times ${fmt(V1)}\,/\,${fmt(P2)}=${fmt(V2)}\ \text{L}$.</li><li>Sense-check: pressure went from ${fmt(P1)} atm to ${fmt(P2)} atm, so the volume should ${P2 > P1 ? 'decrease' : 'increase'}. It does.</li></ol>`,
          };
        } },
      { id: 'chem-u4-ideal', title: 'Ideal gas law', kind: 'numeric',
        gen(r) {
          const n = r.pick([1, 1.5, 2, 2.5]);
          const T = r.pick([250, 273, 300, 350]);
          const P = r.pick([0.8, 1, 1.2, 1.5, 2]);
          const R = 0.0821;
          const V = n * R * T / P;
          return {
            prompt: String.raw`An ideal gas sample contains ${qty(n, 'mol')} at a pressure of ${qty(P, 'atm')} and a temperature of ${qty(T, 'K')}. Using $PV=nRT$ with $R=0.0821$ L·atm/(mol·K), find the volume $V$ in liters. Enter $V$ in liters.`,
            answers: [ans('V', 'V', V, 'L')],
            hints: [
              String.raw`Solve $PV=nRT$ for volume: $V=nRT/P$.`,
              'The temperature is already in kelvin, so you can substitute directly. Use R = 0.0821 L·atm/(mol·K).',
            ],
            solution: String.raw`<ol class="steps"><li>$V=nRT/P$.</li><li>$V=${fmt(n)}\times 0.0821\times ${fmt(T)}\,/\,${fmt(P)}=${fmt(V)}\ \text{L}$.</li></ol>`,
          };
        } },
      { id: 'chem-u4-charles', title: 'Charles’s law', kind: 'numeric',
        gen(r) {
          const V1 = r.pick([2, 3, 4, 5, 6]);
          const C1 = r.pick([0, 27, 77, 127]);
          const C2 = r.pick([0, 27, 77, 127, 227].filter((c) => c !== C1));
          const T1 = C1 + 273;
          const T2 = C2 + 273;
          const V2 = V1 * T2 / T1;
          return {
            prompt: String.raw`A gas is held at constant pressure and constant amount. It occupies ${qty(V1, 'L')} at ${qty(C1, '°C')}. The temperature is then changed to ${qty(C2, '°C')}. Using Charles’s law, $V_1/T_1=V_2/T_2$, find the new volume $V_2$ in liters. Convert both temperatures to kelvin first by adding 273. Enter $V_2$ in liters.`,
            answers: [ans('V', 'V_2', V2, 'L')],
            hints: [
              'Celsius cannot go into Charles’s law. Convert first: kelvin = Celsius + 273.',
              String.raw`$V_2=V_1\times (T_2/T_1)$, using the kelvin temperatures.`,
            ],
            solution: String.raw`<ol class="steps"><li>$T_1=${fmt(C1)}+273=${fmt(T1)}\ \text{K}$, and $T_2=${fmt(C2)}+273=${fmt(T2)}\ \text{K}$.</li><li>$V_2=${fmt(V1)}\times ${fmt(T2)}/${fmt(T1)}=${fmt(V2)}\ \text{L}$.</li><li>Sense-check: the kelvin temperature ${T2 > T1 ? 'rose' : 'fell'}, so the volume should ${T2 > T1 ? 'rise' : 'fall'} too.</li></ol>`,
          };
        } },
      { id: 'chem-u4-mc', title: 'Concept check: IMFs and gases', kind: 'mc',
        gen: mcPool([
          { q: 'Hydrogen bonding is which of the following?', correct: 'an intermolecular attraction involving H attached to N, O, or F', wrong: ['a nuclear bond', 'the same thing as a C–C single bond inside a molecule', 'gravity between planets'], why: 'Hydrogen bonding is an IMF: an attraction between molecules, not a covalent bond inside one molecule and not a nuclear force.', hints: ['Ask whether the attraction is inside one molecule or between two molecules.'] },
          { q: 'For comparable molecules, stronger IMFs usually mean which of the following?', correct: 'a higher boiling point', wrong: ['a lower molar mass, always', 'that a liquid phase cannot exist', 'zero vapor pressure at every temperature'], why: 'You must add more energy to pull more strongly attracted molecules apart, so the boiling point is higher.', hints: ['Boiling is molecules escaping their neighbors, not breaking the bonds inside a molecule.'] },
          { q: 'During a pure ice-to-water plateau on a heating curve, what happens?', correct: 'temperature stays nearly constant while energy is used to break the solid structure', wrong: ['temperature must rise sharply the whole time', 'mass disappears', 'IMFs become nuclear bonds'], why: 'The added energy goes into loosening the solid, not into raising the temperature, until the phase change is complete.', hints: ['Think about why a glass of ice water stays near 0 °C until the ice is gone.'] },
          { q: 'Why must temperature be in kelvin in $PV=nRT$ and in Charles’s law?', correct: 'those laws use absolute temperature, which starts at absolute zero; Celsius would give the wrong ratios and could even be zero or negative', wrong: ['kelvin values are always smaller and easier', 'Celsius cannot be measured in a lab', 'R only works if you ignore units'], why: 'Volume is proportional to absolute temperature. 0 °C is not “zero thermal energy,” and a negative Celsius temperature would make a nonsense negative volume.', hints: ['What would $V/T$ mean if $T$ were $0^\\circ\\mathrm{C}$?'] },
        ]) },
    ],
  },
  {
    num: 5, slug: 'organic-groups', title: 'Organic Chemistry: Carbon & Functional Groups',
    blurb: 'Carbon frameworks, isomers, and functional groups that dictate reactivity patterns.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain why carbon can build long chains, rings, and branches.</li>
<li>Recognize the main functional groups and say what each one tends to do.</li>
<li>Define isomers: same formula, different arrangement — and why that can change the properties.</li>
</ul>
<h2>Hook</h2>
<p>Feed, fat, wood, diesel, and many veterinary medicines are carbon compounds. Organic chemistry is the chemistry of carbon frameworks. Once you can see the framework and its decorations, a huge set of molecules stops looking like a pile of unrelated names.</p>
<h2>Intuition</h2>
<p>Carbon has four valence electrons and typically forms four bonds. Think of it as a connector with four hands. Those hands can hold hydrogen, other carbons, or more distinctive groups of atoms. Because carbon bonds strongly to itself, it can form chains, branches, and rings — a scaffold.</p>
<p>A <strong>functional group</strong> is a repeating pattern of atoms attached to that scaffold. The group is where a lot of the chemistry happens. An alcohol (an $-\mathrm{OH}$ group on carbon) makes a molecule more water-friendly, because the $-\mathrm{OH}$ can hydrogen-bond. A carboxylic acid ($-\mathrm{COOH}$) can donate a proton, so the molecule behaves as an acid. Learn the groups, and you can predict the personality of a molecule you have never seen before.</p>
<p><strong>Isomers</strong> have the same molecular formula but a different arrangement. Same parts, different build — like two Lego models from the same bricks. The arrangement can change the boiling point, the shape, and the way the molecule reacts.</p>
<h2>Formal idea</h2>
<p>In ordinary teaching compounds, carbon forms four bonds. Common groups:</p>
<ul>
<li><strong>Alkane:</strong> only C–C and C–H single bonds. Relatively unreactive. The name often ends in -ane.</li>
<li><strong>Alkene:</strong> a C=C double bond. The extra pair of electrons in that double bond — often called the pi pair — sits above and below the bond axis and is a reactive site.</li>
<li><strong>Alcohol:</strong> $-\mathrm{OH}$ attached to a carbon that has only single bonds (not on a C=O carbon).</li>
<li><strong>Haloalkane:</strong> a halogen (F, Cl, Br, or I) attached to carbon.</li>
<li><strong>Carbonyl:</strong> a $\mathrm{C=O}$ group. In an aldehyde, at least one hydrogen is on that carbon; in a ketone, two carbons are.</li>
<li><strong>Carboxylic acid:</strong> $-\mathrm{COOH}$ (a carbonyl and an $-\mathrm{OH}$ on the same carbon).</li>
<li><strong>Amine:</strong> a nitrogen with a lone pair, often written $-\mathrm{NH_2}$ when it has two hydrogens.</li>
</ul>
<p>The same group tends to undergo the same kind of reaction on many different molecules. That is the organizing idea of organic chemistry: patterns, not a unique story for every molecule.</p>
<div class="example"><h3>Worked example</h3>
<p>Ethanol is $\mathrm{CH_3CH_2OH}$. Acetic acid (the acid in vinegar) is $\mathrm{CH_3COOH}$. What groups do they have, and why do they behave differently?</p>
<ol class="steps">
<li>Both have a two-carbon chain. The difference is the decoration at the end.</li>
<li>Ethanol has an $-\mathrm{OH}$ on a carbon that is not a carbonyl. That is an alcohol. It can hydrogen-bond, and it mixes with water, but it is not a strong proton donor in the way carboxylic acids are.</li>
<li>Acetic acid has $-\mathrm{COOH}$. That is a carboxylic acid. The proton on that $-\mathrm{OH}$ is much more willing to leave, because the leftover negative charge is shared across the two oxygens. That is why vinegar is acidic and ethanol is not used as an acid.</li>
<li>Same two carbons, different group, different personality.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Calling every molecule with oxygen an alcohol. $-\mathrm{OH}$ on a carbonyl carbon is part of a carboxylic acid, not a simple alcohol. Fix: look at what else is attached to that carbon.</li>
<li>Thinking isomers are just “the same molecule written twice.” If the connections (or, later, the spatial arrangement) differ, the properties can differ a lot — including safety and biological effect.</li>
<li>Memorizing group names without a job for each group. Fix: attach one sentence to each name (“alkene: reactive pi bond,” “carboxylic acid: can donate a proton”).</li>
</ul></div>
<ul class="takeaways">
<li>Carbon’s four bonds, and its ability to bond to itself, build the scaffold.</li>
<li>Functional groups are the repeating decorations that predict reactivity.</li>
<li>Isomers share a formula but not necessarily a behavior.</li>
</ul>
`,
    problems: [
      { id: 'chem-u5-mmass', title: 'Alkane molar mass', kind: 'numeric',
        gen(r) {
          const nC = r.pick([1, 2, 3, 4, 5, 6, 8]);
          const nH = 2 * nC + 2;
          const M = 12 * nC + 1 * nH;
          const name = { 1: 'methane, $\\mathrm{CH_4}$', 2: 'ethane, $\\mathrm{C_2H_6}$', 3: 'propane, $\\mathrm{C_3H_8}$', 4: 'butane, $\\mathrm{C_4H_{10}}$', 5: 'pentane, $\\mathrm{C_5H_{12}}$', 6: 'hexane, $\\mathrm{C_6H_{14}}$', 8: 'octane, $\\mathrm{C_8H_{18}}$' }[nC];
          return {
            prompt: String.raw`An alkane has the formula $\mathrm{C}_{${nC}}\mathrm{H}_{${nH}}$ (${name}). Using 12.0 g/mol for each carbon and 1.00 g/mol for each hydrogen, find the molar mass $M$ in grams per mole. Enter $M$ in g/mol.`,
            answers: [ans('M', 'M', M, 'g/mol')],
            hints: [
              String.raw`Add the mass of every atom: $M=12.0\times(\text{number of C})+1.00\times(\text{number of H})$.`,
              String.raw`This molecule has ${nC} carbon atoms and ${nH} hydrogen atoms.`,
            ],
            solution: String.raw`<ol class="steps"><li>$M=12.0\times ${nC}+1.00\times ${nH}$.</li><li>$M=${fmt(M)}\ \text{g/mol}$.</li></ol>`,
          };
        } },
      { id: 'chem-u5-moles', title: 'Moles of an organic compound', kind: 'numeric',
        gen(r) {
          const compound = r.pick([
            { name: 'ethanol ($\\mathrm{C_2H_5OH}$)', M: 46 },
            { name: 'methanol ($\\mathrm{CH_3OH}$)', M: 32 },
            { name: 'acetic acid ($\\mathrm{CH_3COOH}$)', M: 60 },
            { name: 'propane ($\\mathrm{C_3H_8}$)', M: 44 },
            { name: 'acetone ($\\mathrm{C_3H_6O}$)', M: 58 },
          ]);
          const n = r.pick([0.25, 0.5, 1, 1.5, 2]);
          const m = n * compound.M;
          return {
            prompt: String.raw`A sample of ${compound.name} has a mass of ${qty(m, 'g')}. The molar mass is ${qty(compound.M, 'g/mol')}. Find the amount of substance $n$ in moles using $n=m/M$. Enter $n$ in moles.`,
            answers: [ans('n', 'n', n, 'mol')],
            hints: [
              String.raw`This is the same mole relationship as in Unit 1: $n=m/M$.`,
              String.raw`Divide ${qty(m, 'g')} by ${qty(compound.M, 'g/mol')}.`,
            ],
            solution: String.raw`<ol class="steps"><li>$n=m/M=${fmt(m)}/${fmt(compound.M)}=${fmt(n)}\ \text{mol}$.</li></ol>`,
          };
        } },
      { id: 'chem-u5-mc', title: 'Functional group ID', kind: 'mc',
        gen: mcPool([
          { q: 'An −OH group on a carbon that is not part of a carbonyl typically indicates which functional group?', correct: 'an alcohol', wrong: ['always a metal', 'a noble gas', 'only a salt lattice'], why: 'That pattern is an alcohol. If the same −OH sits on a carbonyl carbon, the group is a carboxylic acid instead.', hints: ['Match the decoration to the group name, and notice what else is on that carbon.'] },
          { q: 'A C=C double bond marks which of the following?', correct: 'an alkene', wrong: ['an alkane, which has no pi bond', 'a carboxylic acid in every case', 'sodium chloride'], why: 'The C=C is the alkene group. The extra (pi) electron pair is a common reactive site.', hints: ['Alkanes have only single bonds. A double bond is a different group.'] },
          { q: 'The −COOH group is which of the following?', correct: 'a carboxylic acid group', wrong: ['an alkane', 'metallic sodium', 'a photon'], why: 'A carbonyl and an −OH on the same carbon make a carboxylic acid, which can donate a proton.', hints: ['Vinegar’s acetic acid is the everyday example of this group.'] },
          { q: 'Isomers have which of the following in common?', correct: 'the same molecular formula but a different structure', wrong: ['different molecular formulas, always', 'identical connectivity, always', 'no carbon'], why: 'Same count of each atom, different arrangement. The properties can still differ a lot.', hints: ['Think of two different Lego builds from the same bricks.'] },
        ]) },
    ],
  },

  {
    num: 6, slug: 'organic-reactions', title: 'Organic Reaction Patterns',
    blurb: 'Addition, substitution, and acid–base — mechanism stories about where the electrons go.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell addition, substitution, elimination, and acid–base apart by what happens to the bonds.</li>
<li>Follow a short mechanism story: electrons flow from a rich source to a poor sink.</li>
<li>Predict the pattern from the functional group — for example, an alkene often adds across the double bond.</li>
</ul>
<h2>Hook</h2>
<p>There are far too many named reactions to memorize as a list. A better question is: what do the electrons want? If you can see which part of a molecule is electron-rich and which part is electron-hungry, you can often guess the first move.</p>
<h2>Intuition</h2>
<p>Electrons are not people, and they do not have feelings. Still, a reliable picture helps: electron pairs flow from places that have a lot of electron density toward places that are short of it. Chemists call the source a <strong>nucleophile</strong> (“nucleus-loving,” because it is attracted to a positive or electron-poor site) and the destination an <strong>electrophile</strong> (“electron-loving”).</p>
<p>We draw that flow with a <strong>curved arrow</strong>. The arrow starts at the electron pair (a lone pair or a bond) and points to where the pair will end up. The arrow tracks electrons, not atoms. If you remember only one grammar rule, remember that.</p>
<p>Four useful verbs:</p>
<ul>
<li><strong>Addition:</strong> atoms add across a pi bond. The double bond becomes a single bond, and two new groups attach. Alkenes do this often.</li>
<li><strong>Substitution:</strong> one group replaces another on a carbon. The carbon’s bond count stays the same.</li>
<li><strong>Elimination:</strong> the molecule loses atoms and forms a new pi bond — roughly the reverse of addition.</li>
<li><strong>Acid–base:</strong> a proton ($\mathrm{H^+}$) moves. Carboxylic acids can donate one; amines, with a lone pair on nitrogen, can accept one.</li>
</ul>
<h2>Formal idea</h2>
<p>Here is the teaching-level story of adding $\mathrm{HBr}$ to an alkene, such as ethene $\mathrm{H_2C=CH_2}$.</p>
<ol>
<li>The C=C double bond has a pi cloud — a pair of electrons sitting above and below the carbon–carbon axis. That pair is a source. The hydrogen in $\mathrm{H–Br}$ is electron-poor, because bromine tugs the bonding pair toward itself. That hydrogen is a sink.</li>
<li>The pi electrons reach for the proton and form a new $\mathrm{C–H}$ bond. The $\mathrm{H–Br}$ bond breaks, and those electrons stay with bromine as a lone pair, making $\mathrm{Br^-}$.</li>
<li>The other carbon of the old double bond is now short of electrons: a <strong>carbocation</strong> (a carbon with only three bonds and a positive charge). It is very electron-hungry.</li>
<li>Bromide has lone pairs. It donates a pair to the empty orbital on the carbocation and forms a $\mathrm{C–Br}$ bond.</li>
</ol>
<p>Net result: $\mathrm{H}$ and $\mathrm{Br}$ have added across the double bond. The pi bond is gone. Two new single bonds have formed. That is addition.</p>
<p>Why this order? Electrons start at the rich site (the pi bond) and end at the poor site (the proton, then the carbocation). If you try to start the first arrow at the proton, you are writing the story backward.</p>
<div class="example"><h3>Worked example</h3>
<p>Classify each process, and say what the electrons are doing.</p>
<ol class="steps">
<li>$\mathrm{H_2C=CH_2}+\mathrm{HBr}\to\mathrm{CH_3CH_2Br}$. This is addition. The pi pair takes the proton; bromide then captures the carbocation, as in the story above.</li>
<li>A haloalkane reacts and the halogen is replaced by an $-\mathrm{OH}$ group, with no new double bond. That is substitution. A nucleophile donates a pair to carbon, and the halogen leaves with the old bonding pair.</li>
<li>Acetic acid, $\mathrm{CH_3COOH}$, in water donates its acidic proton. That is acid–base. The electrons in the $\mathrm{O–H}$ bond stay with oxygen; water (or another base) uses a lone pair to form a bond to the proton.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Starting a curved arrow at an atom, or at the destination. Fix: start at the electron pair that is moving.</li>
<li>Calling every change “addition.” If a group is swapped and the carbon still has four single bonds, it is substitution. If a double bond appears and atoms leave, it is elimination.</li>
<li>Thinking this page is a lab procedure. Organic reactions need training, ventilation, and supervision. This unit teaches ideas, not unsupervised experiments.</li>
</ul></div>
<ul class="takeaways">
<li>Classify a reaction by what happens to the bonds and groups.</li>
<li>Electrons flow from a rich source to a poor sink; curved arrows track the pairs.</li>
<li>The functional group often predicts the verb: alkenes add; carboxylic acids can donate a proton.</li>
</ul>
`,
    problems: [
      { id: 'chem-u6-addn', title: 'Addition stoichiometry', kind: 'numeric',
        gen(r) {
          const nAlkene = r.pick([0.25, 0.5, 1, 1.5, 2, 3]);
          return {
            prompt: String.raw`Ethene reacts with $\mathrm{HBr}$ in a one-to-one addition: $\mathrm{C_2H_4}+\mathrm{HBr}\to\mathrm{C_2H_5Br}$. You start with ${qty(nAlkene, 'mol')} of ethene and excess $\mathrm{HBr}$. If the addition goes to completion, how many moles of $\mathrm{C_2H_5Br}$ form? Enter the amount in moles.`,
            answers: [ans('n', 'n', nAlkene, 'mol')],
            hints: [
              'The balanced addition is one mole of alkene to one mole of product.',
              'Excess HBr means the alkene is the limiter, so the product moles match the alkene moles.',
            ],
            solution: String.raw`<ol class="steps"><li>The mole ratio of $\mathrm{C_2H_5Br}$ to $\mathrm{C_2H_4}$ is $1:1$.</li><li>Ethene limits, so $n(\mathrm{C_2H_5Br})=${fmt(nAlkene)}\ \text{mol}$.</li></ol>`,
          };
        } },
      { id: 'chem-u6-grams', title: 'Mass of addition product', kind: 'numeric',
        gen(r) {
          const n = r.pick([0.5, 1, 1.5, 2]);
          const Malk = 28;
          const Mprod = 109;
          const mAlk = n * Malk;
          const mProd = n * Mprod;
          return {
            prompt: String.raw`Ethene adds $\mathrm{HBr}$ in a $1:1$ mole ratio to give $\mathrm{C_2H_5Br}$. You start with ${qty(mAlk, 'g')} of ethene and excess $\mathrm{HBr}$. Use ${qty(28, 'g/mol')} as the molar mass of ethene and ${qty(109, 'g/mol')} as the molar mass of $\mathrm{C_2H_5Br}$. If the addition goes to completion, what mass of $\mathrm{C_2H_5Br}$ forms? Enter the mass in grams.`,
            answers: [ans('m', 'm', mProd, 'g')],
            hints: [
              String.raw`Convert the ethene mass to moles first: $n=m/M$.`,
              'The 1:1 addition means moles of product equal moles of ethene. Then convert product moles back to grams.',
            ],
            solution: String.raw`<ol class="steps"><li>$n(\mathrm{C_2H_4})=${fmt(mAlk)}/28.0=${fmt(n)}\ \text{mol}$.</li><li>The $1:1$ ratio gives $n(\mathrm{C_2H_5Br})=${fmt(n)}\ \text{mol}$.</li><li>$m=${fmt(n)}\times 109=${fmt(mProd)}\ \text{g}$.</li></ol>`,
          };
        } },
      { id: 'chem-u6-mc', title: 'Reaction pattern check', kind: 'mc',
        gen: mcPool([
          { q: 'Adding HBr across a C=C double bond is typically which kind of reaction?', correct: 'an addition reaction', wrong: ['nuclear fission', 'only a phase change (sublimation)', 'a metal displacement in the alkali-metal sense only'], why: 'The pi bond opens and two new groups attach. That is the addition pattern in the HBr-and-alkene story.', hints: ['Ask what happened to the double bond, and whether two new groups appeared.'] },
          { q: 'In organic chemistry, substitution means which of the following?', correct: 'one group replaces another', wrong: ['the molecule vanishes', 'only a phase change occurs', 'the speed of light doubles'], why: 'A group is swapped and the carbon’s bond count stays the same. That is different from addition, which opens a pi bond.', hints: ['Has something been swapped, or has something been added across a double bond?'] },
          { q: 'Carboxylic acids in water typically do which of the following?', correct: 'can donate a proton (act as acids)', wrong: ['always behave as strong bases like NaOH', 'contain no hydrogen at all', 'act as metallic conductors only'], why: 'The −COOH group can give up its acidic proton. The leftover charge is shared across the two oxygens.', hints: ['Look at the group’s job: what can −COOH do with a proton?'] },
          { q: 'A curved arrow in a mechanism is meant to track which of the following?', correct: 'electron pair movement, from source to sink', wrong: ['the order of farm chores', 'only GPS relativistic corrections', 'Boolean XOR operations'], why: 'The arrow starts at an electron pair (a lone pair or a bond) and points to where that pair will go. It does not start at the destination atom.', hints: ['Ask where the arrow begins: at the electrons that are moving, or at the atom they will arrive at?'] },
        ]) },
    ],
  },
  {
    num: 7, slug: 'acids-equilibrium', title: 'Acids, Bases, pH & Equilibrium',
    blurb: 'Proton transfer, the pH scale, and equilibrium constants as a picture of balance — not of speed.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe acids and bases by what they do with protons.</li>
<li>Compute pH from $[\mathrm{H^+}]$ and the reverse, knowing that each pH step of 1 is a tenfold change.</li>
<li>Write a simple equilibrium constant and see it as a balance, not as “the reaction finished.”</li>
</ul>
<h2>Hook</h2>
<p>Vinegar in the kitchen, citrus, and the acidity of silage are all stories about how many hydrogen ions are in the water around the molecules. A related idea shows up whenever a reaction does not “go to completion”: it settles at a balance. That balance is equilibrium.</p>
<h2>Intuition</h2>
<p>In water, an <strong>acid</strong> is a substance that donates a proton ($\mathrm{H^+}$). A <strong>base</strong> is a substance that accepts a proton. “Strong” in this setting does not mean dangerous by itself. It means the acid (or base) is fully ionized in water. Hydrochloric acid is a typical strong acid in teaching problems: essentially every molecule hands its proton to water, so the hydrogen-ion concentration equals the acid concentration you mixed.</p>
<p>Those concentrations span a huge range, so chemists use a compressed scale called <strong>pH</strong>. A smaller pH means more $\mathrm{H^+}$ — more acidic. Each time pH drops by 1, $[\mathrm{H^+}]$ becomes ten times larger. Pure water, at teaching level, sits near pH 7. Lemon juice is much lower. Soap solutions are higher (basic).</p>
<p><strong>Equilibrium</strong> is what happens when a reversible reaction settles down. The forward and reverse processes still occur, but the amounts stop changing. The equilibrium constant $K$ is a snapshot of that balance. A large $K$ means products are favored. A small $K$ means reactants are favored. $K$ does not tell you how fast the system gets there.</p>
<h2>Formal idea</h2>
<p>Hydrogen-ion concentration $[\mathrm{H^+}]$ is measured in moles per liter (mol/L). The pH is</p>
<p>$$\mathrm{pH}=-\log_{10}[\mathrm{H^+}]$$</p>
<p>The symbol $\log_{10}$ is the base-10 logarithm: it answers “10 to what power gives this number?” So if $[\mathrm{H^+}]=0.010=10^{-2}\ \text{mol/L}$, then $\mathrm{pH}=2$. Going the other way, $[\mathrm{H^+}]=10^{-\mathrm{pH}}$.</p>
<p>A <strong>monoprotic</strong> acid can donate one proton per molecule. For a strong monoprotic acid, at teaching level and not extremely dilute, $[\mathrm{H^+}]$ equals the acid’s molarity. We are ignoring the tiny extra $\mathrm{H^+}$ that water itself provides, which only matters when the acid is extremely dilute.</p>
<p>For a simple equilibrium $\mathrm{a\,A}+\mathrm{b\,B}\rightleftharpoons\mathrm{c\,C}+\mathrm{d\,D}$,</p>
<p>$$K=\dfrac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}$$</p>
<p>Each $[\ ]$ is a concentration in mol/L, raised to the coefficient from the balanced equation. Pure solids and liquids are left out of this teaching form of $K$. We will not need that wrinkle in these problems.</p>
<div class="example"><h3>Worked example 1 — pH</h3>
<p>A strong acid is prepared at $0.010\ \text{mol/L}$. What is the pH?</p>
<ol class="steps">
<li>The acid is strong, so $[\mathrm{H^+}]=0.010\ \text{mol/L}$.</li>
<li>$0.010=10^{-2}$, so $\mathrm{pH}=-\log_{10}(10^{-2})=2$.</li>
<li>Sense-check: pH 2 is acidic (below 7), which is what we want. pH 12 would be a sign that we dropped the minus sign.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — equilibrium</h3>
<p>For $\mathrm{A}\rightleftharpoons\mathrm{B}$, measurements at equilibrium give $[\mathrm{A}]=0.20\ \text{mol/L}$ and $[\mathrm{B}]=0.80\ \text{mol/L}$. Find $K$.</p>
<ol class="steps">
<li>The law for this equation is $K=[\mathrm{B}]/[\mathrm{A}]$. There are no extra coefficients.</li>
<li>$K=0.80/0.20=4.0$. $K$ is often written without units in this teaching form.</li>
<li>Sense-check: there is more B than A at equilibrium, so $K$ should be larger than 1. It is.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Forgetting the minus in $\mathrm{pH}=-\log_{10}[\mathrm{H^+}]$. That turns an acid into a nonsense basic value. Fix: acidic solutions have pH below 7 in this teaching picture.</li>
<li>Thinking pH 3 is “a little more acidic” than pH 4. It is ten times more $[\mathrm{H^+}]$.</li>
<li>Treating $K$ as a rate. $K$ is about position (which side is favored), not about speed.</li>
<li>Putting the reactants on top of the $K$ fraction. Fix: products over reactants, each raised to its coefficient.</li>
</ul></div>
<ul class="takeaways">
<li>Acids donate protons; bases accept them.</li>
<li>$\mathrm{pH}=-\log_{10}[\mathrm{H^+}]$. A drop of 1 on the pH scale is a tenfold rise in $[\mathrm{H^+}]$.</li>
<li>$K$ is products over reactants at equilibrium. It is not a speed.</li>
</ul>
`,
    problems: [
      { id: 'chem-u7-ph', title: 'pH from [H+]', kind: 'numeric',
        gen(r) {
          const c = r.pick([0.1, 0.01, 0.001, 0.0001, 0.05, 0.02]);
          const pH = -Math.log10(c);
          return {
            prompt: String.raw`A strong acid that donates one proton per molecule is prepared at ${qty(c, 'mol/L')}. At this teaching level, $[\mathrm{H^+}]$ equals that concentration. Find the pH using $\mathrm{pH}=-\log_{10}[\mathrm{H^+}]$. Enter the pH (a number; no unit).`,
            answers: [ans('pH', '\\mathrm{pH}', pH, '')],
            hints: [
              String.raw`Because the acid is strong, $[\mathrm{H^+}]=${qty(c, 'mol/L')}$.`,
              String.raw`pH is the negative base-10 log of that concentration. For example, $0.010=10^{-2}$ has pH $2$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$[\mathrm{H^+}]=${fmt(c)}\ \text{mol/L}$.</li><li>$\mathrm{pH}=-\log_{10}(${fmt(c)})=${fmt(pH)}$.</li><li>The value is below 7, so it is acidic, as expected.</li></ol>`,
          };
        } },
      { id: 'chem-u7-h', title: '[H+] from pH', kind: 'numeric',
        gen(r) {
          const pH = r.pick([1, 2, 3, 4]);
          const c = 10 ** (-pH);
          return {
            prompt: String.raw`A solution has $\mathrm{pH}=${fmt(pH)}$. Using $[\mathrm{H^+}]=10^{-\mathrm{pH}}$, find the hydrogen-ion concentration in mol/L. Enter $[\mathrm{H^+}]$ in mol/L.`,
            answers: [ans('H', '[\\mathrm{H^+}]', c, 'mol/L')],
            hints: [
              String.raw`$[\mathrm{H^+}]=10^{-\mathrm{pH}}$. Here that is $10^{${-pH}}$.`,
              'pH 3 means $0.001$ mol/L, pH 2 means $0.01$ mol/L, and so on. Each step of 1 is a factor of 10.',
            ],
            solution: String.raw`<ol class="steps"><li>$[\mathrm{H^+}]=10^{-${fmt(pH)}}=${fmt(c)}\ \text{mol/L}$.</li></ol>`,
          };
        } },
      { id: 'chem-u7-keq', title: 'Equilibrium constant', kind: 'numeric',
        gen(r) {
          const kind = r.pick(['simple', 'squared', 'twoside']);
          if (kind === 'simple') {
            const A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]);
            const B = r.pick([0.2, 0.4, 0.5, 0.8, 1.0]);
            const K = B / A;
            return {
              prompt: String.raw`For the equilibrium $\mathrm{A}\rightleftharpoons\mathrm{B}$, the equilibrium concentrations are $[\mathrm{A}]=${qty(A, 'mol/L')}$ and $[\mathrm{B}]=${qty(B, 'mol/L')}$. Using $K=[\mathrm{B}]/[\mathrm{A}]$, find $K$. Enter $K$ (no unit in this teaching form).`,
              answers: [ans('K', 'K', K, '')],
              hints: [
                String.raw`Products over reactants: $K=[\mathrm{B}]/[\mathrm{A}]$.`,
                'If [B] is larger than [A], K should come out larger than 1.',
              ],
              solution: String.raw`<ol class="steps"><li>$K=${fmt(B)}/${fmt(A)}=${fmt(K)}$.</li></ol>`,
            };
          }
          if (kind === 'squared') {
            const A = r.pick([0.1, 0.2, 0.25, 0.5]);
            const B = r.pick([0.04, 0.08, 0.1, 0.2]);
            const K = B / (A * A);
            return {
              prompt: String.raw`For the equilibrium $2\mathrm{A}\rightleftharpoons\mathrm{B}$, the equilibrium concentrations are $[\mathrm{A}]=${qty(A, 'mol/L')}$ and $[\mathrm{B}]=${qty(B, 'mol/L')}$. Using $K=[\mathrm{B}]/[\mathrm{A}]^2$, find $K$. Enter $K$ (no unit in this teaching form).`,
              answers: [ans('K', 'K', K, '')],
              hints: [
                String.raw`The coefficient 2 on $\mathrm{A}$ becomes an exponent: $K=[\mathrm{B}]/[\mathrm{A}]^2$.`,
                String.raw`Square ${qty(A, 'mol/L')} first, then divide ${qty(B, 'mol/L')} by that square.`,
              ],
              solution: String.raw`<ol class="steps"><li>$[\mathrm{A}]^2=(${fmt(A)})^2=${fmt(A * A)}$.</li><li>$K=${fmt(B)}/${fmt(A * A)}=${fmt(K)}$.</li></ol>`,
            };
          }
          const A = r.pick([0.1, 0.2, 0.4]);
          const B = r.pick([0.1, 0.2, 0.5]);
          const C = r.pick([0.2, 0.4, 0.8]);
          const D = r.pick([0.2, 0.4, 0.8]);
          const K = (C * D) / (A * B);
          return {
            prompt: String.raw`For the equilibrium $\mathrm{A}+\mathrm{B}\rightleftharpoons\mathrm{C}+\mathrm{D}$, the equilibrium concentrations are $[\mathrm{A}]=${qty(A, 'mol/L')}$, $[\mathrm{B}]=${qty(B, 'mol/L')}$, $[\mathrm{C}]=${qty(C, 'mol/L')}$, and $[\mathrm{D}]=${qty(D, 'mol/L')}$. Using $K=[\mathrm{C}][\mathrm{D}]/([\mathrm{A}][\mathrm{B}])$, find $K$. Enter $K$ (no unit in this teaching form).`,
            answers: [ans('K', 'K', K, '')],
            hints: [
              'Products over reactants: multiply the two product concentrations, then divide by the product of the two reactant concentrations.',
              'Each coefficient here is 1, so there are no exponents other than 1.',
            ],
            solution: String.raw`<ol class="steps"><li>$K=(${fmt(C)}\times ${fmt(D)})\,/\,(${fmt(A)}\times ${fmt(B)})=${fmt(K)}$.</li></ol>`,
          };
        } },
      { id: 'chem-u7-mc', title: 'Concept check: pH and equilibrium', kind: 'mc',
        gen: mcPool([
          { q: 'In water, an acid is best described as a substance that does which of the following?', correct: 'donates a proton (H⁺)', wrong: ['always donates a neutron', 'is defined only by tasting sour, with no ion picture', 'accepts a proton and nothing else'], why: 'The teaching definition here is proton transfer: acids donate $\\mathrm{H^+}$, bases accept it.', hints: ['What particle moves in the acid–base picture used in this unit?'] },
          { q: 'A solution of pH 3 is related to a solution of pH 4 in which way?', correct: 'it has ten times the [H⁺] of the pH 4 solution', wrong: ['it is slightly less acidic, by about 1%', 'it has half the [H⁺]', 'pH and [H⁺] are the same number'], why: 'Each drop of 1 on the pH scale is a tenfold rise in $[\mathrm{H^+}]$, because pH is a base-10 log scale.', hints: ['pH is a logarithm. A difference of 1 is a factor of 10, not a factor of 1.'] },
          { q: 'The equilibrium constant K tells you which of the following?', correct: 'which side is favored when the system has settled (position, not speed)', wrong: ['how many seconds the reaction takes', 'the molar mass of the product', 'whether the compound is organic'], why: 'A large $K$ means products are favored at equilibrium. It does not say how fast the system arrives.', hints: ['Separate the questions “how far?” and “how fast?”'] },
          { q: 'For A ⇌ B, the correct teaching expression for K is which of the following?', correct: 'K = [B]/[A]', wrong: ['K = [A]/[B]', 'K = [A] + [B]', 'K = [A] × [B]'], why: 'Products over reactants. For this one-to-one case that is simply $[B]/[A]$.', hints: ['Which side of the equation belongs on top of the K fraction?'] },
        ]) },
    ],
  },
];

module.exports = buildTrack(reg.get('chemistry'), units);
