'use strict';
const { fmt, qty, ans, mcPool } = require('../../helpers');
const sch = require('./schematics');

module.exports = [
  {
    num: 1, slug: 'charge-current-voltage', title: 'Charge, Current, Voltage & Ohm',
    blurb: 'Build Ohm’s law from charge, current, and voltage — with language you can say out loud.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Say what current, voltage, and resistance mean in plain words, and why we need all three.</li>
<li>Use $V=IR$ and $P=VI=I^2R=V^2/R$ with every symbol defined and with matching units.</li>
<li>Catch common slips: swapping $V$ and $I$, dropping units, or talking about voltage at a single point.</li>
</ul>
<h2>Hook</h2>
<p>At Sandy Boots Farm, a barn light, a phone charger in the truck, and the John Deere starter look nothing alike. Each story still uses the same three ideas: how much charge moves, how hard it is pushed, and how much the path resists.</p>
<h2>Intuition before symbols</h2>
<p>Think of electric charge as a crowd of tiny carriers in a wire.</p>
<p><strong>Current</strong> is how many coulombs walk past a doorway each second. A bigger crowd per second is a bigger current. That is why a starter motor draws a much larger current than a barn night-light.</p>
<p><strong>Voltage</strong> is not “strength at a point.” It is a difference: how much energy each coulomb gains or loses between two points. A 12 V battery gives each coulomb 12 joules of energy to spend on the trip from the + terminal to the − terminal.</p>
<p><strong>Resistance</strong> is how hard the hallway makes the walk. A thin, long, or poorly conducting path is a larger resistance, so the same voltage produces less current.</p>
<h2>Formal ideas</h2>
<p><strong>Current</strong> $I$ is charge per time: $I=\Delta Q/\Delta t$. $I$ is in amperes (A), $\Delta Q$ is the charge that passed, in coulombs (C), and $\Delta t$ is the time interval in seconds (s). One ampere means one coulomb per second. Conventional current is the direction a positive charge would move.</p>
<p><strong>Voltage</strong> $V$ is energy per charge between two points. The volt (V) is one joule per coulomb. You always need a reference: “12 V across the lamp” means the two lamp terminals differ by 12 V.</p>
<p><strong>Ohm’s law</strong> (for an ohmic resistor, whose resistance $R$ stays constant): $V=IR$. Rearranged, $I=V/R$ and $R=V/I$. $R$ is in ohms ($\Omega$). The why: a larger push $V$, or an easier path (smaller $R$), means more coulombs per second.</p>
<p><strong>Power</strong> $P$ is energy per second, in watts (W). Why $P=VI$: each coulomb drops $V$ joules, and $I$ coulombs pass each second, so the energy per second is $V\times I$. In a resistor you can rewrite that as $P=I^2R=V^2/R$. All three expressions must agree.</p>
` + sch.ohmLoop({ V: '12 V', R: '4 Ω', I: 'I' }) + String.raw`
<p>The sketch is the loop we will use in the example: a source voltage on the left, one resistor, and a single current $I$ around the loop.</p>
<div class="example"><h3>Worked example</h3>
<p>A resistor has $12\ \text{V}$ across it and $R=4\ \Omega$. Find the current and the power.</p>
<ol class="steps">
<li>Why we divide: Ohm’s law says $I=V/R$. Voltage is joules per coulomb; resistance is how many volts you need per ampere. So $I=12/4=3\ \text{A}$.</li>
<li>Power from the definition: $P=VI=12\times 3=36\ \text{W}$. That is the energy the resistor turns into heat each second.</li>
<li>Check another way: $P=I^2R=3^2\times 4=36\ \text{W}$. Same number, so the algebra is consistent.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Writing $R=I/V$ instead of $R=V/I$. Fix: say it out loud — “ohms are volts per amp.” If you already built the fraction upside down, take the reciprocal.</li>
<li>Giving a bare number with no unit. Fix: write $3\ \text{A}$, not just $3$. Units often catch a swapped formula before you do.</li>
<li>Talking about voltage “at a point” with no second reference. Fix: name both ends, or say “with respect to ground.”</li>
</ul></div>
<ul class="takeaways"><li>$I=\Delta Q/\Delta t$ — coulombs per second.</li><li>$V=IR$; check power two ways.</li><li>Say the units out loud when you check.</li></ul>
`,
    problems: [
      { id: 'cir-u1-current', title: 'Current from charge', kind: 'numeric',
        gen(r) {
          const Q = r.step(0.5, 20, 0.5), t = r.step(0.2, 5, 0.2);
          return {
            prompt: String.raw`A charge of ${qty(Q, 'C')} flows past a point in ${qty(t, 's')}. Find the current $I$ in amperes. Enter $I$.`,
            answers: [ans('I', 'I', Q / t, 'A')],
            hints: [
              String.raw`Current is charge per time: $I=\Delta Q/\Delta t$.`,
              'Divide the charge in coulombs by the time in seconds. The result is amperes.',
            ],
            solution: String.raw`<ol class="steps"><li>Why this formula: $I$ counts coulombs per second, so $I=\Delta Q/\Delta t$.</li><li>$I=${fmt(Q)}/${fmt(t)}=${fmt(Q / t)}\ \text{A}$.</li></ol>`,
          };
        } },
      { id: 'cir-u1-ohm', title: 'Ohm: find I', kind: 'numeric',
        gen(r) {
          const V = r.pick([5, 9, 12, 15, 24]), R = r.pick([2, 3, 4, 5, 6, 8, 10]);
          return {
            prompt: String.raw`A resistor of ${qty(R, 'Ω')} has ${qty(V, 'V')} across it. Find the current $I$ using Ohm’s law ($I=V/R$). Enter $I$ in amperes.`,
            answers: [ans('I', 'I', V / R, 'A')],
            hints: [String.raw`Ohm’s law rearranged for current is $I=V/R$. A larger $R$ makes $I$ smaller.`],
            solution: String.raw`<ol class="steps"><li>The same voltage is across this one resistor, so $I=V/R$.</li><li>$I=${V}/${R}=${fmt(V / R)}\ \text{A}$.</li></ol>`,
            svg: sch.ohmLoop({ V: qty(V, 'V'), R: qty(R, 'Ω'), I: 'I' }),
          };
        } },
      { id: 'cir-u1-ohm-r', title: 'Ohm: find R', kind: 'numeric',
        gen(r) {
          const V = r.step(3, 48, 1), I = r.step(0.1, 4, 0.1);
          return {
            prompt: String.raw`A device draws ${qty(I, 'A')} with ${qty(V, 'V')} across it. Find the resistance $R$ in ohms. Enter $R$ (decimal or fraction OK).`,
            answers: [ans('R', 'R', V / I, 'Ω')],
            hints: [String.raw`$R=V/I$, not $I/V$. Ohms are volts per amp.`],
            solution: String.raw`<ol class="steps"><li>Ohm’s law solved for resistance: $R=V/I$.</li><li>$R=${V}/${fmt(I)}=${fmt(V / I)}\ \Omega$.</li></ol>`,
          };
        } },
      { id: 'cir-u1-power', title: 'Power in a resistor', kind: 'numeric',
        gen(r) {
          const V = r.pick([5, 9, 12, 24]), R = r.pick([4, 6, 8, 10, 12]);
          return {
            prompt: String.raw`A resistor of ${qty(R, 'Ω')} has ${qty(V, 'V')} across it. Find the power $P$ in watts. Enter $P$.`,
            answers: [ans('P', 'P', V * V / R, 'W')],
            hints: [String.raw`A direct route is $P=V^2/R$. You can also find $I=V/R$ first, then use $P=VI$. Both must match.`],
            solution: String.raw`<ol class="steps"><li>$P=V^2/R=${V}^2/${R}=${fmt(V * V / R)}\ \text{W}$.</li><li>Check: $I=${V}/${R}=${fmt(V / R)}\ \text{A}$, then $P=VI=${fmt(V * (V / R))}\ \text{W}$.</li></ol>`,
          };
        } },
      { id: 'cir-u1-mc', title: 'Concepts: V, I, R', kind: 'mc',
        gen: mcPool([
          { q: 'A volt is…', correct: 'joule per coulomb (energy per charge)', wrong: ['coulomb per second', 'newton only', 'ohm times farad'], why: 'Voltage is energy per charge between two points. A coulomb per second is an ampere, not a volt.' },
          { q: 'If voltage doubles and resistance stays fixed, current…', correct: 'doubles', wrong: ['halves', 'stays the same', 'becomes zero'], why: 'Ohm: I = V/R. Double V, same R, and I doubles.' },
          { q: 'Power in a resistor can be written as…', correct: 'P = I²R = V²/R = VI', wrong: ['only VI for capacitors always', 'never related to heat', 'equal to capacitance C'], why: 'P = VI is energy per second. For a resistor the other two forms are the same quantity rewritten with Ohm’s law.' },
          { q: 'Why must voltage name two points?', correct: 'Voltage is a difference in energy per charge, so it needs a reference', wrong: ['A single point already has a unique voltage in nature', 'Current cannot exist otherwise', 'Resistors ignore the second terminal'], why: 'Voltage is energy per charge between two points. “12 V at the post” is unfinished until you name the other post or ground.' },
        ]) },
    ],
  },
  {
    num: 2, slug: 'series-parallel', title: 'Series & Parallel Circuits',
    blurb: 'Combine resistors, build voltage dividers, and reduce mixed networks step by step.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Build $R_\mathrm{eq}$ for series resistors and for two (or more) parallel resistors, and explain why those rules differ.</li>
<li>Use a voltage divider and know which resistor’s voltage you are finding.</li>
<li>Reduce a simple series–parallel network in the right order.</li>
</ul>
<h2>Hook</h2>
<p>String lights that go dark when one bulb dies are a series story: one path, one break, the current stops. Household outlets, and the receptacles along a barn wall, are a parallel story: one lamp can go off and the others still see the full voltage.</p>
<h2>Intuition</h2>
<p><strong>Series</strong> is one hallway. The same current has to walk through every resistor, so the resistances add. The source voltage is shared among them.</p>
<p><strong>Parallel</strong> is side doors between the same two floors. Every branch sees the same voltage. More doors make the overall path easier, so $R_\mathrm{eq}$ shrinks — it is always smaller than the smallest branch.</p>
` + sch.seriesLoop() + sch.parallelPair() + String.raw`
<p><strong>A voltage divider</strong> is just two series resistors across a source. The bottom resistor’s share of the voltage is its fraction of the total resistance. Why a fraction? The same current $I$ flows through both, so the drops are $I R_1$ and $I R_2$, and the bottom drop over the total drop is $R_2/(R_1+R_2)$.</p>
` + sch.divider() + String.raw`
<h2>Formal ideas</h2>
<p>Series: same current $I$ through each resistor, $R_\mathrm{eq}=\sum R_i$.</p>
<p>Parallel (two): same voltage $V$ across each, $R_\mathrm{eq}=\dfrac{R_1 R_2}{R_1+R_2}$. For more branches, $1/R_\mathrm{eq}=\sum(1/R_i)$.</p>
<p>Divider (top $R_1$, bottom $R_2$, source $V_s$): $V_2=V_s\dfrac{R_2}{R_1+R_2}$ is the voltage across the bottom resistor. The kΩ units cancel in the ratio, so you can leave both resistors in kΩ.</p>
<div class="example"><h3>Worked example</h3>
<p>Source $V_s=12\ \text{V}$, top $R_1=3\ \text{k}\Omega$, bottom $R_2=1\ \text{k}\Omega$. Find the voltage across the bottom resistor.</p>
<ol class="steps">
<li>These two are in series, so $R_\mathrm{eq}=3+1=4\ \text{k}\Omega$.</li>
<li>The bottom share is $R_2$ over the total: $V_2=12\cdot\frac{1}{4}=3\ \text{V}$.</li>
<li>Check with current. $I=V_s/R_\mathrm{eq}=12/4=3\ \text{mA}$ (because we used kΩ). Then $V_2=I R_2=3\ \text{mA}\times 1\ \text{k}\Omega=3\ \text{V}$. Same answer, so the ratio was applied to the right resistor.</li>
</ol></div>
<div class="example"><h3>Worked example: mixed network</h3>
<p>$R_1$ is in series with the parallel pair $R_2\parallel R_3$. Reduce inside-out: the parallel “island” first, then add the series resistor.</p>
` + sch.mixedNetwork() + String.raw`
<ol class="steps">
<li>Suppose $R_1=8\ \Omega$, $R_2=6\ \Omega$, $R_3=3\ \Omega$.</li>
<li>Parallel first: $R_{23}=\frac{6\cdot 3}{6+3}=2\ \Omega$. Why smaller than 3? The extra branch around $R_3$ makes the path easier.</li>
<li>Then add the series piece: $R_\mathrm{eq}=8+2=10\ \Omega$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Adding parallel resistors like series (that overestimates $R_\mathrm{eq}$). Fix: ask “did I add a path?” If yes, $R_\mathrm{eq}$ must drop. For two equal resistors, the pair is half of one of them.</li>
<li>Putting the top resistor in the numerator when you wanted the bottom voltage. Fix: the resistor you are measuring goes in the numerator of $V=V_s R/(R_\mathrm{total})$.</li>
<li>Adding a series resistor before reducing a parallel island. Fix: circle the parallel pocket, replace it with one number, then walk out.</li>
</ul></div>
<ul class="takeaways"><li>Series adds; parallel shrinks.</li><li>Divider voltage is a resistance ratio — the resistor you want is in the numerator.</li><li>Reduce inside-out: parallel pockets first.</li></ul>
`,
    problems: [
      { id: 'cir-u2-series', title: 'Series Req', kind: 'numeric',
        gen(r) {
          const a = r.int(100, 900), b = r.int(100, 900);
          return {
            prompt: String.raw`Two resistors ${qty(a, 'Ω')} and ${qty(b, 'Ω')} are connected in series. Find the equivalent resistance $R_\mathrm{eq}$ in ohms. Enter $R_\mathrm{eq}$.`,
            answers: [ans('Req', 'R_\\mathrm{eq}', a + b, 'Ω')],
            hints: ['Series is one path, so the resistances add: $R_\\mathrm{eq}=R_1+R_2$.'],
            solution: String.raw`<ol class="steps"><li>One hallway: $R_\mathrm{eq}=R_1+R_2$.</li><li>$R_\mathrm{eq}=${a}+${b}=${a + b}\ \Omega$.</li></ol>`,
            svg: sch.seriesLoop({ R1: qty(a, 'Ω'), R2: qty(b, 'Ω') }),
          };
        } },
      { id: 'cir-u2-parallel2', title: 'Parallel Req', kind: 'numeric',
        gen(r) {
          const R1 = r.pick([2, 3, 4, 6, 8, 10]), R2 = r.pick([2, 3, 4, 6, 8, 12]);
          const Req = R1 * R2 / (R1 + R2);
          return {
            prompt: String.raw`Two resistors ${qty(R1, 'Ω')} and ${qty(R2, 'Ω')} are in parallel. Find $R_\mathrm{eq}$ in ohms. Enter $R_\mathrm{eq}$ (decimal OK).`,
            answers: [ans('Req', 'R_\\mathrm{eq}', Req, 'Ω')],
            hints: [String.raw`Two in parallel: $R_\mathrm{eq}=R_1 R_2/(R_1+R_2)$. The result must be smaller than both $R_1$ and $R_2$.`],
            solution: String.raw`<ol class="steps"><li>$R_\mathrm{eq}=\frac{${R1}\cdot${R2}}{${R1}+${R2}}=${fmt(Req)}\ \Omega$.</li><li>Check: this is smaller than both ${R1} and ${R2}, which a parallel pair must be.</li></ol>`,
            svg: sch.parallelPair({ R1: qty(R1, 'Ω'), R2: qty(R2, 'Ω') }),
          };
        } },
      { id: 'cir-u2-divider', title: 'Voltage divider', kind: 'numeric',
        gen(r) {
          const Vs = r.pick([5, 9, 12, 15, 24]), R1 = r.pick([1, 2, 3, 4, 5, 6]), R2 = r.pick([1, 2, 3, 4, 5, 6]);
          const V2 = Vs * R2 / (R1 + R2);
          return {
            prompt: String.raw`A voltage divider has source ${qty(Vs, 'V')}, top resistor $R_1$ of ${qty(R1, 'kΩ')}, and bottom resistor $R_2$ of ${qty(R2, 'kΩ')}. Find the voltage $V_2$ across the bottom resistor. Enter $V_2$ in volts.`,
            answers: [ans('V2', 'V_2', V2, 'V')],
            hints: [String.raw`$V_2=V_s R_2/(R_1+R_2)$. The bottom resistor goes in the numerator. The kΩ units cancel in the ratio.`],
            solution: String.raw`<ol class="steps"><li>We want the drop across $R_2$, so $R_2$ is in the numerator.</li><li>$V_2=${Vs}\cdot\frac{${R2}}{${R1}+${R2}}=${fmt(V2)}\ \text{V}$.</li></ol>`,
            svg: sch.divider({ V: qty(Vs, 'V'), R1: 'R1=' + qty(R1, 'kΩ'), R2: 'R2=' + qty(R2, 'kΩ'), V2: 'V2' }),
          };
        } },
      { id: 'cir-u2-mixed', title: 'Series–parallel Req', kind: 'numeric',
        gen(r) {
          const R1 = r.pick([4, 6, 8, 10]), R2 = r.pick([4, 6, 8, 12]), R3 = r.pick([4, 6, 8, 12]);
          const Req = R1 + R2 * R3 / (R2 + R3);
          return {
            prompt: String.raw`Resistor $R_1$ of ${qty(R1, 'Ω')} is in series with the parallel combination of $R_2$ of ${qty(R2, 'Ω')} and $R_3$ of ${qty(R3, 'Ω')}. Find $R_\mathrm{eq}$ in ohms. Enter $R_\mathrm{eq}$.`,
            answers: [ans('Req', 'R_\\mathrm{eq}', Req, 'Ω')],
            hints: ['Reduce the parallel pair first, then add the series $R_1$.'],
            solution: String.raw`<ol class="steps"><li>Parallel island: $\frac{${R2}\cdot${R3}}{${R2}+${R3}}=${fmt(R2 * R3 / (R2 + R3))}\ \Omega$.</li><li>Add series $R_1$: $R_\mathrm{eq}=${R1}+${fmt(R2 * R3 / (R2 + R3))}=${fmt(Req)}\ \Omega$.</li></ol>`,
            svg: sch.mixedNetwork({ R1: qty(R1, 'Ω'), R2: qty(R2, 'Ω'), R3: qty(R3, 'Ω') }),
          };
        } },
      { id: 'cir-u2-current-series', title: 'Series current', kind: 'numeric',
        gen(r) {
          const Vs = r.pick([9, 12, 15, 24]), R1 = r.pick([2, 3, 4]), R2 = r.pick([2, 4, 6]);
          const I = Vs / (R1 + R2);
          return {
            prompt: String.raw`A ${qty(Vs, 'V')} source drives ${qty(R1, 'Ω')} and ${qty(R2, 'Ω')} in series. Find the current $I$ through both resistors. Enter $I$ in amperes.`,
            answers: [ans('I', 'I', I, 'A')],
            hints: [String.raw`Series share one current: $I=V_s/(R_1+R_2)$.`],
            solution: String.raw`<ol class="steps"><li>One current around the loop: $I=V_s/(R_1+R_2)$.</li><li>$I=${Vs}/(${R1}+${R2})=${fmt(I)}\ \text{A}$.</li></ol>`,
            svg: sch.seriesLoop({ V: qty(Vs, 'V'), R1: qty(R1, 'Ω'), R2: qty(R2, 'Ω') }),
          };
        } },
      { id: 'cir-u2-mc', title: 'Concepts: series & parallel', kind: 'mc',
        gen: mcPool([
          { q: 'Two 10 Ω resistors in parallel have Req…', correct: '5 Ω', wrong: ['20 Ω', '10 Ω', '0 Ω'], why: 'Equal parallels: each new equal branch halves the pair, so R/2 = 5 Ω. Adding them as series would give the wrong 20 Ω.' },
          { q: 'Resistors in series share the same…', correct: 'current', wrong: ['voltage always', 'power always', 'zero resistance'], why: 'One path, so one current. Voltages add and usually differ.' },
          { q: 'In a divider, a larger bottom resistor (vs the top) means…', correct: 'a larger share of Vs appears across the bottom', wrong: ['zero voltage on the bottom', 'infinite current always', 'the source disappears'], why: 'V2/Vs = R2/(R1+R2). Grow R2 and that fraction grows toward 1.' },
          { q: 'Why does adding a parallel branch lower Req?', correct: 'You added another path for current, so the overall path is easier', wrong: ['Voltage is forced to zero', 'Series rules still add the new resistor', 'Current is forbidden in the new branch'], why: 'More doors between the same two floors make the hallway easier, not harder.' },
        ]) },
    ],
  },
  {
    num: 3, slug: 'kirchhoff', title: 'Kirchhoff’s Laws',
    blurb: 'KCL and KVL — charge conservation at nodes and energy around loops.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Apply KCL: currents into a node balance currents out, and explain why that must be true.</li>
<li>Apply KVL: signed voltage drops around a loop sum to zero, and explain why.</li>
<li>Find a resistor’s voltage once the loop current is known.</li>
</ul>
<h2>Hook</h2>
<p>If charge piled up forever at a wire junction, something would eventually arc. Kirchhoff’s current law (KCL) is the accountant for charge. Kirchhoff’s voltage law (KVL) is the accountant for energy around a closed path — the same idea as walking a loop on a hillside and ending at the same height you started.</p>
<h2>Intuition</h2>
<p><strong>KCL:</strong> in steady state, what flows into a junction must leave it. Charge is not created or destroyed at an ordinary node. Draw arrows. If your guessed direction is wrong, the math returns a negative number. Keep the magnitude and flip the meaning — the circuit is not “impossible.”</p>
` + sch.kclNode({ a: 'Ia in', b: 'Ib in', c: 'Ic out', x: 'Ix out' }) + String.raw`
<p><strong>KVL:</strong> walk around a loop summing “ups” and “downs” of potential. You return to the same point, so the net change in energy per charge is zero. That is why the drops around a loop must cancel the rises.</p>
` + sch.seriesLoop({ V: 'Vs', R1: 'R1', R2: 'R2' }) + String.raw`
<h2>Formal ideas</h2>
<p>KCL at a node: $\sum I_\mathrm{in}=\sum I_\mathrm{out}$, or $\sum I=0$ with a consistent sign convention (for example, currents leaving as positive).</p>
<p>KVL around a loop: $\sum V=0$ with a consistent walk. A common choice: count a rise when you walk through a source from − to +, and count a drop $IR$ when you walk through a resistor in the direction of its current.</p>
<div class="example"><h3>Worked example</h3>
<p>Single loop: $V_s=24\ \text{V}$, with $R_1=3\ \Omega$ and $R_2=5\ \Omega$ in series. Find the current and the drop on $R_2$, then check KVL.</p>
<ol class="steps">
<li>One current, so $R_\mathrm{eq}=3+5=8\ \Omega$ and $I=24/8=3\ \text{A}$. Why divide: the whole 24 V is spent across 8 Ω.</li>
<li>The drop on $R_2$ is $V_2=I R_2=3\times 5=15\ \text{V}$. We use this resistor’s own current and its own $R$.</li>
<li>KVL check, walking from the source’s + terminal: $24- I R_1- I R_2=24-9-15=0$. The books balance, so the signs and the current are consistent.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Forgetting a current that leaves the node. Fix: draw every wire, label every arrow, then write “in = out” before you solve.</li>
<li>Mixing rise and drop signs on a KVL walk. Fix: pick a direction, stick to it, and check that the algebraic sum is 0 after you have $I$.</li>
<li>Using $V=IR$ with the wrong resistor’s current. Fix: name the current in that branch first. In a single series loop there is only one $I$, but that habit still matters later.</li>
</ul></div>
<ul class="takeaways"><li>KCL ↔ charge cannot pile up at a node.</li><li>KVL ↔ you return to the same potential.</li><li>A negative current means “opposite your arrow,” not “the law failed.”</li></ul>
`,
    problems: [
      { id: 'cir-u3-kcl', title: 'KCL at a node', kind: 'numeric',
        gen(r) {
          const a = r.step(1, 8, 0.5), b = r.step(1, 8, 0.5), c = r.step(0.5, 5, 0.5);
          return {
            prompt: String.raw`At a node, currents ${qty(a, 'A')} and ${qty(b, 'A')} enter, while ${qty(c, 'A')} leaves along with an unknown current $I_x$ (also leaving). Find $I_x$ in amperes. Enter $I_x$.`,
            answers: [ans('Ix', 'I_x', a + b - c, 'A')],
            hints: ['KCL: total current in equals total current out, so $I_x=(a+b)-c$.'],
            solution: String.raw`<ol class="steps"><li>In = out, so $${fmt(a)}+${fmt(b)}=${fmt(c)}+I_x$.</li><li>$I_x=${fmt(a)}+${fmt(b)}-${fmt(c)}=${fmt(a + b - c)}\ \text{A}$.</li></ol>`,
            svg: sch.kclNode({ a: qty(a, 'A'), b: qty(b, 'A'), c: qty(c, 'A'), x: 'Ix' }),
          };
        } },
      { id: 'cir-u3-kvl-loop', title: 'KVL loop current', kind: 'numeric',
        gen(r) {
          const Vs = r.pick([9, 12, 15, 24]), R1 = r.pick([2, 3, 4, 5]), R2 = r.pick([2, 3, 4, 6]);
          return {
            prompt: String.raw`A single loop has a ${qty(Vs, 'V')} source and series resistors ${qty(R1, 'Ω')} and ${qty(R2, 'Ω')}. Find the loop current $I$ in amperes. Enter $I$.`,
            answers: [ans('I', 'I', Vs / (R1 + R2), 'A')],
            hints: [String.raw`KVL around the loop gives $V_s-I R_1-I R_2=0$, so $I=V_s/(R_1+R_2)$.`],
            solution: String.raw`<ol class="steps"><li>KVL: $V_s=I(R_1+R_2)$.</li><li>$I=${Vs}/(${R1}+${R2})=${fmt(Vs / (R1 + R2))}\ \text{A}$.</li></ol>`,
            svg: sch.seriesLoop({ V: qty(Vs, 'V'), R1: qty(R1, 'Ω'), R2: qty(R2, 'Ω') }),
          };
        } },
      { id: 'cir-u3-drop', title: 'Voltage across R2', kind: 'numeric',
        gen(r) {
          const Vs = r.pick([12, 15, 24]), R1 = r.pick([1, 2, 3, 4]), R2 = r.pick([2, 3, 4, 5]), R3 = r.pick([1, 2, 3]);
          const I = Vs / (R1 + R2 + R3);
          return {
            prompt: String.raw`Three series resistors ${qty(R1, 'Ω')}, ${qty(R2, 'Ω')}, and ${qty(R3, 'Ω')} are driven by ${qty(Vs, 'V')}. Find the voltage across the middle resistor $R_2$. Enter $V_{R2}$ in volts.`,
            answers: [ans('V2', 'V_2', I * R2, 'V')],
            hints: ['First find the one series current $I=V_s/\\sum R$. Then $V_{R2}=I R_2$ uses only the middle resistor.'],
            solution: String.raw`<ol class="steps"><li>$I=${Vs}/(${R1}+${R2}+${R3})=${fmt(I)}\ \text{A}$.</li><li>The middle drop is $V_{R2}=I R_2=${fmt(I)}\times${R2}=${fmt(I * R2)}\ \text{V}$.</li></ol>`,
          };
        } },
      { id: 'cir-u3-kcl-in', title: 'KCL find entering current', kind: 'numeric',
        gen(r) {
          const out1 = r.step(1, 6, 0.5), out2 = r.step(1, 6, 0.5), inn = r.step(0.5, 4, 0.5);
          const Ix = out1 + out2 - inn;
          return {
            prompt: String.raw`At a node, one known current ${qty(inn, 'A')} enters, and currents ${qty(out1, 'A')} and ${qty(out2, 'A')} leave. An unknown current $I_x$ also enters. Find $I_x$ in amperes. Enter $I_x$.`,
            answers: [ans('Ix', 'I_x', Ix, 'A')],
            hints: ['Total current in equals total current out. The unknown is one of the currents that enter.'],
            solution: String.raw`<ol class="steps"><li>In = out: $${fmt(inn)}+I_x=${fmt(out1)}+${fmt(out2)}$.</li><li>$I_x=${fmt(out1)}+${fmt(out2)}-${fmt(inn)}=${fmt(Ix)}\ \text{A}$.</li></ol>`,
          };
        } },
      { id: 'cir-u3-mc', title: 'Concepts: Kirchhoff', kind: 'mc',
        gen: mcPool([
          { q: 'KCL is a statement about conserving…', correct: 'charge', wrong: ['energy', 'spin', 'money'], why: 'If charge does not pile up at a node, currents in must equal currents out. Energy around a loop is KVL, not KCL.' },
          { q: 'KVL is a statement about conserving…', correct: 'energy (around a closed path)', wrong: ['charge', 'mass', 'bits'], why: 'Returning to the same point means the net change in energy per charge is zero.' },
          { q: 'If KCL gives $I=-2$ A for your drawn arrow…', correct: '2 A flows opposite the arrow you drew', wrong: ['the circuit is impossible', 'charge is destroyed', 'voltage is zero everywhere'], why: 'The sign encodes direction. Flip the arrow in your mind and keep 2 A.' },
          { q: 'Why do the IR drops in a series loop have to add up to the source voltage?', correct: 'You return to the same potential, so the rises and drops must cancel', wrong: ['KCL forbids more than one resistor', 'Power is always zero in a resistor', 'Current is different in each series resistor'], why: 'KVL is a closed-path energy balance. In a single loop the source rise equals the sum of the resistor drops.' },
        ]) },
    ],
  },
  {
    num: 4, slug: 'rc-first-order', title: 'Capacitors & RC Transients',
    blurb: 'Time constant τ = RC, charging and discharging exponentials.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Compute the time constant $\tau=RC$ with consistent units, and say what $\tau$ means.</li>
<li>Evaluate capacitor voltage while charging or discharging at $t=\tau$, and explain the 63% / 37% figures.</li>
<li>Explain why about $5\tau$ means “basically settled.”</li>
</ul>
<h2>Hook</h2>
<p>A capacitor is a temporary bucket for charge. With a resistor in the path, the bucket fills or empties on a predictable schedule — not instantly, and not forever. That is why a camera flash can store energy and then dump it, and why a simple delay can hold a farm-gate solenoid for a beat before it moves.</p>
<h2>Intuition</h2>
<p>Large $R$ or large $C$ means a sluggish circuit (a large time constant $\tau$). Charging starts fast and levels off toward the source. Discharging starts fast and fades toward zero.</p>
<p>Why not instantly? To change a capacitor’s voltage you have to add or remove charge. The resistor limits the current, so the voltage can only change at a finite pace. That is also why capacitor voltage cannot jump suddenly when the current is finite.</p>
` + sch.rcLoop() + String.raw`
<p>At one time constant ($t=\tau$), you have covered about 63% of the journey toward the final value. Charging from 0 toward $V_s$, that means $v\approx 0.63\,V_s$. Discharging from $V_0$ toward 0, about 37% of $V_0$ is still left — which is the same idea, because you have covered 63% of the trip down.</p>
<h2>Formal ideas</h2>
<p>Time constant: $\tau=RC$. Here $R$ is in ohms, $C$ is in farads, and $\tau$ comes out in seconds. Convert first: $1\ \text{k}\Omega=10^3\ \Omega$ and $1\ \mu\text{F}=10^{-6}\ \text{F}$.</p>
<p>Charging toward $V_s$ from $0$: $v(t)=V_s(1-e^{-t/\tau})$. At $t=\tau$: $v=V_s(1-e^{-1})\approx 0.632\,V_s$.</p>
<p>Discharging from $V_0$: $v(t)=V_0 e^{-t/\tau}$. At $t=\tau$: $v=V_0 e^{-1}\approx 0.368\,V_0$.</p>
<p>After about $5\tau$, $e^{-5}\approx 0.007$, so you are within roughly 1% of the final value. For most practical work, that is “settled.”</p>
<div class="example"><h3>Worked example</h3>
<p>$R=10\ \text{k}\Omega$, $C=100\ \mu\text{F}$. The capacitor charges from 0 V toward $12\ \text{V}$. Find $\tau$ and the voltage at $t=\tau$.</p>
<ol class="steps">
<li>Convert: $R=10\times10^3=10^4\ \Omega$, $C=100\times10^{-6}=10^{-4}\ \text{F}$.</li>
<li>$\tau=RC=10^4\cdot 10^{-4}=1\ \text{s}$. One second is the natural time scale of this pair.</li>
<li>At $t=\tau=1\ \text{s}$, $v=12(1-e^{-1})\approx 12\times 0.632=7.58\ \text{V}$. It is not 12 V yet — the last part of the climb is slow.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Forgetting to convert kΩ and µF before multiplying. Fix: write $R$ in ohms and $C$ in farads, then multiply. A quick check: $10\ \text{k}\Omega$ and $100\ \mu\text{F}$ should feel like a $\tau$ near 1 s, not 1000 s or $10^{-6}\ \text{s}$.</li>
<li>Using the charging formula while the capacitor is discharging. Fix: ask “what is it heading toward?” Toward a source from 0 → $V_s(1-e^{-t/\tau})$. Toward 0 from $V_0$ → $V_0 e^{-t/\tau}$.</li>
<li>Thinking capacitor voltage can jump instantly with only finite current. Fix: remember $i=C\,dv/dt$. A jump in $v$ would need infinite $i$.</li>
</ul></div>
<ul class="takeaways"><li>$\tau=RC$ sets the speed — convert units first.</li><li>At $t=\tau$: about 63% charged, or about 37% left discharging.</li><li>About $5\tau$ is settled for practical work.</li></ul>
`,
    problems: [
      { id: 'cir-u4-tau', title: 'Find τ = RC', kind: 'numeric',
        gen(r) {
          const Rk = r.pick([1, 2, 10, 22, 47]), Cu = r.pick([10, 47, 100, 220]);
          const tau = Rk * 1e3 * Cu * 1e-6;
          return {
            prompt: String.raw`An RC circuit has resistance ${qty(Rk, 'kΩ')} and capacitance ${qty(Cu, 'µF')}. Find the time constant $\tau=RC$ in seconds. Enter $\tau$.`,
            answers: [ans('tau', '\\tau', tau, 's')],
            hints: ['Convert kΩ to ohms and µF to farads, then multiply. $1\\ \\text{k}\\Omega=10^3\\ \\Omega$ and $1\\ \\mu\\text{F}=10^{-6}\\ \\text{F}$.'],
            solution: String.raw`<ol class="steps"><li>$R=${Rk}\times10^3\ \Omega$, $C=${Cu}\times10^{-6}\ \text{F}$.</li><li>$\tau=RC=${fmt(tau)}\ \text{s}$.</li></ol>`,
            svg: sch.rcLoop({ R: qty(Rk, 'kΩ'), C: qty(Cu, 'µF') }),
          };
        } },
      { id: 'cir-u4-charge', title: 'Charging voltage at t = τ', kind: 'numeric',
        gen(r) {
          const Vs = r.pick([5, 9, 12]), tau = r.pick([0.5, 1, 2]);
          const v = Vs * (1 - Math.exp(-1));
          return {
            prompt: String.raw`A capacitor charges toward ${qty(Vs, 'V')} with time constant $\tau=${qty(tau, 's')}$ (starting from 0 V). Find the capacitor voltage at time $t=\tau$. Enter $v$ in volts.`,
            answers: [ans('v', 'v', v, 'V')],
            hints: [String.raw`At $t=\tau$, $v=V_s(1-e^{-1})\approx 0.632\,V_s$. You do not need the number of seconds — “at $t=\tau$” already fixes the fraction.`],
            solution: String.raw`<ol class="steps"><li>Charging from 0 toward $V_s$, at one time constant: $v=V_s(1-e^{-1})$.</li><li>$v=${Vs}(1-e^{-1})=${fmt(v)}\ \text{V}$.</li></ol>`,
          };
        } },
      { id: 'cir-u4-discharge', title: 'Discharge voltage at t = τ', kind: 'numeric',
        gen(r) {
          const V0 = r.pick([5, 9, 12, 20]);
          const v = V0 * Math.exp(-1);
          return {
            prompt: String.raw`A capacitor starts at ${qty(V0, 'V')} and discharges through a resistor. Find its voltage at time $t=\tau$. Enter $v$ in volts.`,
            answers: [ans('v', 'v', v, 'V')],
            hints: [String.raw`Discharging toward 0: $v=V_0 e^{-1}\approx 0.368\,V_0$. About 37% of the starting voltage is still left.`],
            solution: String.raw`<ol class="steps"><li>The final value is 0, so $v=V_0 e^{-t/\tau}$.</li><li>At $t=\tau$, $v=${V0}e^{-1}=${fmt(v)}\ \text{V}$.</li></ol>`,
          };
        } },
      { id: 'cir-u4-pct', title: 'Percent left after τ', kind: 'numeric',
        gen(r) {
          return {
            prompt: String.raw`During a capacitor discharge, about what percent of the initial voltage remains at $t=\tau$? Enter an integer percent (e.g. 37 for about 37%).`,
            answers: [ans('p', 'p', 37, '%', { abs: 2 })],
            hints: [String.raw`$e^{-1}\approx 0.368$, so about 37% remains. The other 63% of the trip down is already done.`],
            solution: String.raw`<p>Discharging leaves $e^{-1}\approx 0.368$ of $V_0$, which is about $37\%$.</p>`,
          };
        } },
      { id: 'cir-u4-mc', title: 'Concepts: RC', kind: 'mc',
        gen: mcPool([
          { q: 'After about 5τ of charging toward a DC source…', correct: 'the capacitor is ~99% of its final voltage', wrong: ['still at 50%', 'still at 0%', 'oscillating forever'], why: 'e^{-5} ≈ 0.007, so you are within about 1% of the final value. That is “settled” for practical work.' },
          { q: 'If you double both R and C…', correct: 'τ becomes 4× larger', wrong: ['τ ×2', 'τ unchanged', 'τ /2'], why: 'τ = RC. Double each factor and the product is four times as large, so the circuit is four times slower.' },
          { q: 'Capacitor voltage with finite current…', correct: 'cannot jump instantly', wrong: ['must jump every second', 'is always zero', 'equals R always'], why: 'i = C dv/dt. A jump in v would require infinite current.' },
          { q: 'At t = τ while charging from 0 toward Vs, the voltage is about…', correct: '63% of Vs', wrong: ['37% of Vs', '100% of Vs', '0'], why: 'v = Vs(1−e^{-1}) ≈ 0.632 Vs. The 37% figure is what remains when discharging, not the charging height.' },
        ]) },
    ],
  },
  {
    num: 5, slug: 'thevenin', title: 'Thévenin Equivalents',
    blurb: 'Replace a linear network at a port with Vth and Rth — then load it.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Treat a linear two-terminal port as $V_\mathrm{th}$ in series with $R_\mathrm{th}$, and say what each number means.</li>
<li>Find the loaded voltage $V_L$ with a divider, and explain why the load makes the port voltage sag.</li>
<li>Find $R_\mathrm{th}$ from $V_\mathrm{oc}/I_\mathrm{sc}$ when those two measurements are known.</li>
</ul>
<h2>Hook</h2>
<p>You do not always need every resistor inside a gadget — only how that gadget behaves at two terminals. A camera battery pack, or an accessory plugged into a trailer socket, is a “port”: you care about the open-circuit voltage and how much the voltage sags when you attach a load. Thévenin’s theorem packs the whole linear mess into two numbers.</p>
<h2>Intuition</h2>
<p>$V_\mathrm{th}$ is the open-circuit voltage you would measure with nothing attached. It is the “unloaded” height.</p>
<p>$R_\mathrm{th}$ is how stiff the port is — the series resistance that explains the sag when you attach a load. A small $R_\mathrm{th}$ means a stiff source: the voltage barely droops. A large $R_\mathrm{th}$ means a soft source.</p>
<p>Loading is just another voltage divider: $R_\mathrm{th}$ on top, $R_L$ on the bottom. That is why $V_L$ is always less than $V_\mathrm{th}$ for a finite load (the source spends some voltage on its own $R_\mathrm{th}$).</p>
` + sch.theveninLoad() + String.raw`
<h2>Formal ideas</h2>
<p>Equivalent: $V_\mathrm{th}$ in series with $R_\mathrm{th}$. Here $V_\mathrm{th}$ is in volts and $R_\mathrm{th}$ is in ohms.</p>
<p>Loaded: $V_L=V_\mathrm{th}\dfrac{R_L}{R_\mathrm{th}+R_L}$. $R_L$ is the load resistance you attach at the port.</p>
<p>Also: $R_\mathrm{th}=V_\mathrm{oc}/I_\mathrm{sc}$, the open-circuit voltage over the short-circuit current. Why this works: a short is $R_L=0$, so the whole $V_\mathrm{th}$ is across $R_\mathrm{th}$ and $I_\mathrm{sc}=V_\mathrm{th}/R_\mathrm{th}$.</p>
<p>From a schematic (lab skill): to find $R_\mathrm{th}$, zero the independent sources — replace an independent voltage source with a short (0 V) and an independent current source with an open (0 A) — then find the equivalent resistance at the port.</p>
<p>Maximum average power to a resistive load happens when $R_L=R_\mathrm{th}$. In that matched case the divider is half and half, so $V_L=V_\mathrm{th}/2$.</p>
<div class="example"><h3>Worked example</h3>
<p>$V_\mathrm{th}=10\ \text{V}$, $R_\mathrm{th}=2\ \text{k}\Omega$, $R_L=2\ \text{k}\Omega$. Find the load voltage.</p>
<ol class="steps">
<li>This is a divider: $V_L=10\cdot\frac{2}{2+2}=5\ \text{V}$.</li>
<li>The load equals $R_\mathrm{th}$, so this is a matched load. Half of the Thévenin voltage appears on $R_L$. The other 5 V is dropped on $R_\mathrm{th}$ itself.</li>
<li>Check: $I=10/(2+2)=2.5\ \text{mA}$, then $V_L=I R_L=5\ \text{V}$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Leaving a voltage source as an open when computing $R_\mathrm{th}$. Fix: an ideal independent voltage source is 0 V, which is a short, not a break.</li>
<li>Forgetting $R_\mathrm{th}$ in the divider when a load is attached, and reporting $V_L=V_\mathrm{th}$. Fix: the source always “eats” some voltage on $R_\mathrm{th}$ unless $R_L$ is huge.</li>
<li>Confusing $V_\mathrm{th}$ (open-circuit) with the loaded $V_L$. Fix: measure or compute $V_\mathrm{th}$ with the load removed.</li>
</ul></div>
<ul class="takeaways"><li>Two numbers model a linear port: $V_\mathrm{th}$ and $R_\mathrm{th}$.</li><li>A load makes a divider with $R_\mathrm{th}$ — that is the sag.</li><li>$R_\mathrm{th}=V_\mathrm{oc}/I_\mathrm{sc}$.</li></ul>
`,
    problems: [
      { id: 'cir-u5-vl', title: 'Loaded Thévenin voltage', kind: 'numeric',
        gen(r) {
          const Vth = r.pick([5, 9, 10, 12]), Rth = r.pick([1, 2, 3, 4]), RL = r.pick([1, 2, 3, 4]);
          const VL = Vth * RL / (Rth + RL);
          return {
            prompt: String.raw`A Thévenin source of ${qty(Vth, 'V')} with $R_\mathrm{th}$ of ${qty(Rth, 'kΩ')} drives a load $R_L$ of ${qty(RL, 'kΩ')}. Find the load voltage $V_L$. Enter $V_L$ in volts.`,
            answers: [ans('VL', 'V_L', VL, 'V')],
            hints: [String.raw`$V_L=V_\mathrm{th} R_L/(R_\mathrm{th}+R_L)$. The load is the bottom of the divider. The kΩ units cancel.`],
            solution: String.raw`<ol class="steps"><li>The port and load form a divider with $R_\mathrm{th}$ on top and $R_L$ on the bottom.</li><li>$V_L=${Vth}\cdot\frac{${RL}}{${Rth}+${RL}}=${fmt(VL)}\ \text{V}$.</li></ol>`,
            svg: sch.theveninLoad({ V: qty(Vth, 'V'), Rth: qty(Rth, 'kΩ'), RL: qty(RL, 'kΩ'), VL: 'VL' }),
          };
        } },
      { id: 'cir-u5-rth', title: 'Rth from Voc and Isc', kind: 'numeric',
        gen(r) {
          const Voc = r.pick([6, 10, 12]), Isc = r.pick([0.002, 0.005, 0.01]);
          return {
            prompt: String.raw`A linear port has open-circuit voltage ${qty(Voc, 'V')} and short-circuit current ${qty(Isc, 'A')}. Find $R_\mathrm{th}=V_\mathrm{oc}/I_\mathrm{sc}$. Enter $R_\mathrm{th}$ in ohms.`,
            answers: [ans('R', 'R_\\mathrm{th}', Voc / Isc, 'Ω')],
            hints: [String.raw`A short is $R_L=0$, so the whole open-circuit voltage sits across $R_\mathrm{th}$ and $I_\mathrm{sc}=V_\mathrm{oc}/R_\mathrm{th}$. Solve for $R_\mathrm{th}$.`],
            solution: String.raw`<ol class="steps"><li>$R_\mathrm{th}=V_\mathrm{oc}/I_\mathrm{sc}$ because $I_\mathrm{sc}=V_\mathrm{th}/R_\mathrm{th}$ and $V_\mathrm{th}=V_\mathrm{oc}$.</li><li>$R_\mathrm{th}=${Voc}/${Isc}=${fmt(Voc / Isc)}\ \Omega$.</li></ol>`,
          };
        } },
      { id: 'cir-u5-match', title: 'Matched-load voltage', kind: 'numeric',
        gen(r) {
          const Vth = r.pick([8, 10, 12, 20]);
          return {
            prompt: String.raw`For maximum power transfer to a resistive load, $R_L=R_\mathrm{th}$. If $V_\mathrm{th}$ is ${qty(Vth, 'V')}, what is $V_L$ on that matched load? Enter $V_L$ in volts.`,
            answers: [ans('VL', 'V_L', Vth / 2, 'V')],
            hints: ['When $R_L=R_\\mathrm{th}$, the divider is half and half, so $V_L=V_\\mathrm{th}/2$.'],
            solution: String.raw`<ol class="steps"><li>Matched means $R_L=R_\mathrm{th}$, so $\frac{R_L}{R_\mathrm{th}+R_L}=\frac{1}{2}$.</li><li>$V_L=V_\mathrm{th}/2=${fmt(Vth / 2)}\ \text{V}$.</li></ol>`,
          };
        } },
      { id: 'cir-u5-mc', title: 'Concepts: Thévenin', kind: 'mc',
        gen: mcPool([
          { q: 'When computing Rth, an independent voltage source is replaced by…', correct: 'a short circuit (0 V ideal)', wrong: ['an open circuit', 'a capacitor', 'a random resistor'], why: 'Zero voltage is a short. An open would be a zero current source, not a zero voltage source.' },
          { q: 'Maximum power to a resistive load occurs when…', correct: 'RL = Rth', wrong: ['RL = 0', 'RL = ∞', 'RL = Rth/100'], why: 'A matched load. RL = 0 takes lots of current but zero voltage, so zero power.' },
          { q: 'Vth equals…', correct: 'the open-circuit port voltage', wrong: ['always the loaded voltage', 'always zero', 'the short-circuit current'], why: 'Definition: measure with the load removed.' },
          { q: 'Why does attaching a finite load make the port voltage sag below Vth?', correct: 'Some of Vth is dropped across Rth itself in the divider', wrong: ['KCL fails at the load', 'The source voltage becomes zero', 'Open-circuit voltage is undefined'], why: 'VL = Vth RL/(Rth+RL) is less than Vth whenever RL is finite.' },
        ]) },
    ],
  },
  {
    num: 6, slug: 'ac-rms', title: 'AC Sinusoids & RMS',
    blurb: 'Peak vs RMS, period and frequency, and average power in a resistor.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Convert sine peak voltage to RMS, $V_\mathrm{rms}=V_p/\sqrt{2}$, and explain what RMS is for.</li>
<li>Relate frequency and period: $T=1/f$.</li>
<li>Compute average resistor power using RMS: $P=V_\mathrm{rms}^2/R$.</li>
</ul>
<h2>Hook</h2>
<p>A barn outlet is labeled “120 V,” but a scope shows a swinging sine — not a flat line. That label is an <strong>RMS</strong> number: a fair way to compare AC to the DC voltage that would heat a resistor the same way. Without that idea, “120 V AC” and “120 V DC” would not be comparable.</p>
<h2>Intuition</h2>
<p>Peak $V_p$ is the tip of the sine — as high as the wave ever goes (in one polarity). The ordinary average of a pure sine over a full cycle is zero, because the positive and negative halves cancel. That average is useless for heating: the resistor gets hot on both halves.</p>
<p>RMS is a special “heating average.” You square the wave (so negatives become positive), average that, then take the square root. For a sine, the result is about 70.7% of peak. So the peak is larger than the number printed on the outlet.</p>
` + sch.sineMarks() + String.raw`
<h2>Formal ideas</h2>
<p>Sine: $V_\mathrm{rms}=V_p/\sqrt{2}\approx 0.707\,V_p$. Also $V_p=\sqrt{2}\,V_\mathrm{rms}$. $V_p$ is the peak voltage in volts; $V_\mathrm{rms}$ is the RMS voltage in volts.</p>
<p>Period and frequency: $T=1/f$. $T$ is the time for one cycle, in seconds; $f$ is the number of cycles per second, in hertz (Hz). A 60 Hz supply has $T=1/60\approx 0.0167\ \text{s}$.</p>
<p>Average power in a resistor: $P=V_\mathrm{rms}^2/R=I_\mathrm{rms}^2 R=V_\mathrm{rms} I_\mathrm{rms}$. Why RMS and not peak: RMS was defined so that this $P$ matches the DC heating formula.</p>
<div class="example"><h3>Worked example</h3>
<p>A sine has peak $V_p=170\ \text{V}$ (a typical peak near a 120 V RMS US outlet). Find RMS, then the average power in $40\ \Omega$, then the period at $60\ \text{Hz}$.</p>
<ol class="steps">
<li>$V_\mathrm{rms}=170/\sqrt{2}\approx 120\ \text{V}$. This is the number you would compare to a 120 V battery for heating.</li>
<li>Across $R=40\ \Omega$: $P=V_\mathrm{rms}^2/R\approx 120^2/40=360\ \text{W}$. If you had used 170 V by mistake, you would overestimate the heat by a factor of 2.</li>
<li>$f=60\ \text{Hz}$ means 60 cycles each second, so $T=1/60\approx 0.0167\ \text{s}$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using peak in $P=V^2/R$ instead of RMS. Fix: if the label or the problem says “120 V AC,” that is already RMS. Convert a peak to RMS before you compute power.</li>
<li>Thinking the ordinary average of a sine is the RMS value. Fix: the ordinary average of a full sine is 0. RMS is the heating average, not the signed average.</li>
<li>Confusing period (seconds) with frequency (hertz). Fix: they are reciprocals. A larger $f$ means a shorter $T$.</li>
</ul></div>
<ul class="takeaways"><li>Outlet labels are RMS, not peak.</li><li>Sine: $V_\mathrm{rms}=V_p/\sqrt{2}$.</li><li>Power in a resistor uses RMS, because RMS is defined for heating.</li></ul>
`,
    problems: [
      { id: 'cir-u6-rms', title: 'Peak to RMS', kind: 'numeric',
        gen(r) {
          const Vp = r.pick([10, 17, 170, 311]);
          return {
            prompt: String.raw`A sine wave has peak voltage ${qty(Vp, 'V')}. Find the RMS voltage $V_\mathrm{rms}=V_p/\sqrt{2}$. Enter $V_\mathrm{rms}$ in volts.`,
            answers: [ans('V', 'V_\\mathrm{rms}', Vp / Math.SQRT2, 'V')],
            hints: [String.raw`For a sine, divide the peak by $\sqrt{2}$ (about 1.414). The RMS value is smaller than the peak.`],
            solution: String.raw`<ol class="steps"><li>Heating average for a sine: $V_\mathrm{rms}=V_p/\sqrt{2}$.</li><li>$V_\mathrm{rms}=${Vp}/\sqrt{2}=${fmt(Vp / Math.SQRT2)}\ \text{V}$.</li></ol>`,
            svg: sch.sineMarks(),
          };
        } },
      { id: 'cir-u6-p', title: 'AC power in a resistor', kind: 'numeric',
        gen(r) {
          const V = r.pick([12, 24, 120]), R = r.pick([10, 20, 40, 100]);
          return {
            prompt: String.raw`An AC voltage of ${qty(V, 'V')} RMS is across a ${qty(R, 'Ω')} resistor. Find the average power $P=V_\mathrm{rms}^2/R$. Enter $P$ in watts.`,
            answers: [ans('P', 'P', V * V / R, 'W')],
            hints: [String.raw`The voltage is already RMS, so use it directly in $P=V^2/R$. Do not multiply by $\sqrt{2}$ first.`],
            solution: String.raw`<ol class="steps"><li>The given voltage is RMS, which is what the heating formula wants.</li><li>$P=${V}^2/${R}=${fmt(V * V / R)}\ \text{W}$.</li></ol>`,
          };
        } },
      { id: 'cir-u6-f', title: 'Period from frequency', kind: 'numeric',
        gen(r) {
          const f = r.pick([50, 60, 100, 1000]);
          return {
            prompt: String.raw`A signal has frequency ${qty(f, 'Hz')}. Find the period $T=1/f$ in seconds. Enter $T$.`,
            answers: [ans('T', 'T', 1 / f, 's')],
            hints: [String.raw`Period is the time for one cycle: $T=1/f$. Frequency in hertz is cycles per second.`],
            solution: String.raw`<ol class="steps"><li>$T$ and $f$ are reciprocals.</li><li>$T=1/${f}=${fmt(1 / f)}\ \text{s}$.</li></ol>`,
          };
        } },
      { id: 'cir-u6-peak', title: 'RMS to peak', kind: 'numeric',
        gen(r) {
          const Vrms = r.pick([12, 24, 120]);
          const Vp = Vrms * Math.SQRT2;
          return {
            prompt: String.raw`A sine wave is labeled ${qty(Vrms, 'V')} RMS. Find the peak voltage $V_p=\sqrt{2}\,V_\mathrm{rms}$. Enter $V_p$ in volts.`,
            answers: [ans('Vp', 'V_p', Vp, 'V')],
            hints: [String.raw`Peak is larger than RMS for a sine: multiply RMS by $\sqrt{2}$.`],
            solution: String.raw`<ol class="steps"><li>Invert $V_\mathrm{rms}=V_p/\sqrt{2}$ to get $V_p=\sqrt{2}\,V_\mathrm{rms}$.</li><li>$V_p=\sqrt{2}\cdot${Vrms}=${fmt(Vp)}\ \text{V}$.</li></ol>`,
          };
        } },
      { id: 'cir-u6-mc', title: 'Concepts: AC & RMS', kind: 'mc',
        gen: mcPool([
          { q: 'For a sine wave, Vrms / Vp is about…', correct: '0.707', wrong: ['1', '2', '0'], why: '1/√2 ≈ 0.707. Peak is larger than RMS, so the ratio is less than 1.' },
          { q: 'A wall outlet labeled “120 V AC” usually means…', correct: '120 V RMS', wrong: ['120 V peak always', '120 V average of a sine (0)', 'pure DC'], why: 'Standard labeling uses RMS so that 120 V AC heats a resistor like 120 V DC would.' },
          { q: 'Average power in a resistor from AC should use…', correct: 'RMS voltage (or RMS current)', wrong: ['peak voltage alone in V²/R without converting', 'the average of the sine (0) as if it heated', 'only frequency'], why: 'RMS is the heating equivalent. The signed average of a sine is 0 and would wrongly predict no heat.' },
          { q: 'Why is the ordinary average of a full sine a bad power number?', correct: 'The positive and negative halves cancel, but both halves still heat the resistor', wrong: ['A sine has no peak', 'Frequency is undefined', 'Resistors ignore voltage'], why: 'Heating depends on v², which is always positive. RMS keeps that information; the signed average throws it away.' },
        ]) },
    ],
  },
];
