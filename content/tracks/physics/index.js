'use strict';
const { buildTrack } = require('../../lib/trackContent');
const { fmt, qty, ans, mcPool, G } = require('../../helpers');
const { byId: reg } = require('../registry');

const C = 3e8;
const H = 6.626e-34;
const ME = 9.11e-31;
const HC_EV_NM = 1240; // teaching value: E(eV) = 1240 / λ(nm)

const units = [
  {
    num: 1, slug: 'kinematics', title: 'Kinematics in One Dimension',
    blurb: 'Position, velocity, acceleration, and the constant-acceleration equations — the language of motion.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Tell position, velocity, and acceleration apart in plain words, including signs.</li>
<li>Use the three constant-acceleration equations after choosing a positive direction.</li>
<li>Find the time for an object dropped from rest to fall a given height, using $g=9.81\ \mathrm{m/s}^2$.</li>
</ul>
<h2>Hook</h2>
<p>A John Deere rolling down the driveway, a trailer slowing to a stop, a feed bucket dropped from the loft — each is a motion story. Before we talk about forces, we need clean words for the motion itself: where something is, how fast it is going, and how that speed is changing.</p>
<h2>Intuition</h2>
<p><strong>Position</strong> is where the object is along a line you chose (the driveway, a vertical line down from the loft). <strong>Velocity</strong> is how fast it is moving <em>and which way</em>. <strong>Acceleration</strong> is how the velocity is changing.</p>
<p>A steady cruise has constant velocity and zero acceleration. Pressing the accelerator makes velocity grow, so acceleration is not zero. Hitting the brakes also counts as acceleration: the velocity is changing, just in the opposite direction from the motion.</p>
<p>Speed is the size of velocity, with no direction. A speedometer does not tell you whether the tractor is going toward the barn or away from it. In one dimension, direction is just a sign: you pick which way is positive and you stick with it.</p>
<h2>Formal ideas</h2>
<p>Pick an axis and call position $x$, measured in meters (m). <strong>Velocity</strong> is the rate of change of position:</p>
$$v=\frac{dx}{dt}$$
<p>Read $dx/dt$ as “dee-$x$ dee-$t$”: how $x$ changes with time $t$. The unit is meters per second (m/s). <strong>Acceleration</strong> is the rate of change of velocity:</p>
$$a=\frac{dv}{dt}$$
<p>The unit is meters per second squared ($\mathrm{m/s}^2$). If $a$ is constant, three equations do almost every 1-D problem. Here $v_0$ is the velocity at the starting instant, $x_0$ is the starting position, and $\Delta x=x-x_0$ is the displacement:</p>
$$v=v_0+at$$
$$x=x_0+v_0 t+\tfrac12 at^2$$
$$v^2=v_0^2+2a(x-x_0)$$
<p>Why three? Sometimes you know time and want $v$. Sometimes you know distance and do not know time. Pick the equation that contains the unknowns you want and the quantities you have.</p>
<p>Near Earth, free fall has a constant acceleration of size $g=9.81\ \mathrm{m/s}^2$, straight down. If you choose <em>up</em> as positive, then $a=-g$. If you choose <em>down</em> as positive, then $a=+g$. Both are right, as long as every other signed quantity uses the same choice.</p>
<div class="example"><h3>Worked example 1 — speeding up from rest</h3>
<p>A bike starts at rest and accelerates at $2\ \mathrm{m/s}^2$ for $5\ \mathrm{s}$. Find the final velocity and the distance traveled. Take the forward direction as positive.</p>
<ol class="steps">
<li>At rest means $v_0=0$. The acceleration $a=2\ \mathrm{m/s}^2$ is already constant, and $t=5\ \mathrm{s}$.</li>
<li>Final velocity: $v=v_0+at=0+(2)(5)=10\ \mathrm{m/s}$.</li>
<li>Distance (from $x_0=0$): $x=v_0 t+\tfrac12 at^2=0+\tfrac12(2)(5)^2=\tfrac12(2)(25)=25\ \mathrm{m}$.</li>
<li>Sanity check: an average speed of $5\ \mathrm{m/s}$ (halfway from $0$ to $10$) for $5\ \mathrm{s}$ also gives $25\ \mathrm{m}$.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — a dropped bucket</h3>
<p>A feed bucket is dropped from rest and falls $5.00\ \mathrm{m}$ to the floor. How long does the fall last? Use $g=9.81\ \mathrm{m/s}^2$.</p>
<ol class="steps">
<li>Choose down as positive, so the motion and the acceleration have the same sign: $a=g=9.81\ \mathrm{m/s}^2$, $v_0=0$, and $\Delta x=5.00\ \mathrm{m}$.</li>
<li>We do not know the final speed, and we want time, so use $\Delta x=v_0 t+\tfrac12 at^2$. That simplifies to $5.00=\tfrac12(9.81)t^2$.</li>
<li>Then $t^2=5.00/(4.905)$ and $t=\sqrt{1.019}=1.01\ \mathrm{s}$ (three significant figures).</li>
<li>If you had chosen up as positive, you would write $a=-9.81\ \mathrm{m/s}^2$ and $\Delta x=-5.00\ \mathrm{m}$. The algebra gives the same $t$. The signs must travel together.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using a constant-$a$ equation when acceleration is not constant (the derivation assumes a fixed $a$). Fix: check that $a$ really does not change before you reach for $v=v_0+at$.</li>
<li>Changing the positive direction in the middle of a problem. Fix: write “up is positive” (or “down is positive”) once, then give every vector a sign from that choice.</li>
<li>Forgetting to square $t$ in $\tfrac12 at^2$. Fix: compute $t^2$ as its own step.</li>
<li>Treating $g$ as a velocity, or giving it the wrong sign. Fix: $g$ is the <em>size</em> of free-fall acceleration; the sign lives in $a=\pm g$.</li>
</ul></div>
<ul class="takeaways">
<li>Position is where; velocity is how fast and which way; acceleration is how velocity changes.</li>
<li>Pick a positive axis and keep it. Slowing down means $a$ and $v$ have opposite signs.</li>
<li>Three constant-$a$ equations cover $v$, $x$, and the no-time case $v^2$. For free fall, $g=9.81\ \mathrm{m/s}^2$ downward.</li>
</ul>`,
    problems: [
      { id: 'phy-u1-vf', title: 'Final velocity', kind: 'numeric',
        gen(r) {
          const v0 = r.step(0, 10, 1), a = r.step(1, 4, 0.5), t = r.step(2, 8, 1);
          const v = v0 + a * t;
          return {
            prompt: String.raw`A trailer has initial velocity ${qty(v0, 'm/s')} and a constant acceleration of ${qty(a, 'm/s²')} for ${qty(t, 's')}. Find the final velocity $v$. Enter $v$ in m/s.`,
            answers: [ans('v', 'v', v, 'm/s')],
            hints: [
              String.raw`For constant acceleration, $v=v_0+at$. Here $v_0$ is the starting velocity, $a$ is the acceleration, and $t$ is the elapsed time.`,
              'Substitute the three given numbers and keep the units in m/s.',
            ],
            solution: String.raw`<ol class="steps"><li>Use $v=v_0+at$.</li><li>$v=${fmt(v0)}+(${fmt(a)})(${fmt(t)})=${fmt(v)}\ \text{m/s}$.</li></ol>`,
          };
        } },
      { id: 'phy-u1-x', title: 'Displacement under constant a', kind: 'numeric',
        gen(r) {
          const v0 = r.step(0, 8, 1), a = r.step(1, 3, 0.5), t = r.step(2, 6, 1);
          const x = v0 * t + 0.5 * a * t * t;
          return {
            prompt: String.raw`An object starts with velocity ${qty(v0, 'm/s')} and keeps a constant acceleration of ${qty(a, 'm/s²')} for ${qty(t, 's')}. Find the displacement $x$. Use $x=v_0 t+\frac12 a t^2$ with $x_0=0$. Enter $x$ in meters.`,
            answers: [ans('x', 'x', x, 'm')],
            hints: [
              String.raw`The displacement formula for constant $a$ is $x=v_0 t+\frac12 a t^2$. Square $t$ before multiplying by $a/2$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$x=v_0 t+\frac12 a t^2$.</li><li>$x=(${fmt(v0)})(${fmt(t)})+\frac12(${fmt(a)})(${fmt(t)})^2=${fmt(x)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'phy-u1-v2', title: 'Speed from distance', kind: 'numeric',
        gen(r) {
          const v0 = r.pick([0, 2, 4]), a = r.pick([2, 3, 4]), dx = r.pick([8, 9, 18, 32]);
          const v2 = v0 * v0 + 2 * a * dx;
          return {
            prompt: String.raw`An object has initial velocity ${qty(v0, 'm/s')} and constant acceleration ${qty(a, 'm/s²')}. It travels a displacement of ${qty(dx, 'm')}. Find $v^2$ using $v^2=v_0^2+2a\Delta x$. Enter the value of $v^2$ in m²/s² (not $v$ itself).`,
            answers: [ans('v2', 'v^2', v2, 'm²/s²')],
            hints: [
              String.raw`This is the constant-$a$ equation that does not involve time: $v^2=v_0^2+2a\Delta x$. Enter $v^2$, not $v$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$v^2=v_0^2+2a\Delta x=${fmt(v0)}^2+2(${fmt(a)})(${fmt(dx)})=${fmt(v2)}\ \text{m}^2/\text{s}^2$.</li></ol>`,
          };
        } },
      { id: 'phy-u1-fall', title: 'Free-fall time', kind: 'numeric',
        gen(r) {
          const h = r.pick([5, 10, 20, 45]);
          const t = Math.sqrt(2 * h / G);
          return {
            prompt: String.raw`A feed bucket is dropped from rest and falls ${qty(h, 'm')} to the floor. Find the time $t$ to reach the floor. Use $g=9.81\ \mathrm{m/s}^2$ and $h=\frac12 g t^2$. Enter $t$ in seconds.`,
            answers: [ans('t', 't', t, 's')],
            hints: [
              String.raw`Dropped from rest means $v_0=0$. With down as positive, $h=\frac12 g t^2$, so $t=\sqrt{2h/g}$. Use $g=9.81$, not $10$, unless a problem says otherwise.`,
            ],
            solution: String.raw`<ol class="steps"><li>$t=\sqrt{2h/g}=\sqrt{2\cdot${fmt(h)}/9.81}=${fmt(t)}\ \text{s}$.</li></ol>`,
          };
        } },
      { id: 'phy-u1-mc', title: 'Concept check: kinematics', kind: 'mc',
        gen: mcPool([
          { q: 'Acceleration is best described as…', correct: 'the rate of change of velocity', wrong: ['the same thing as velocity', 'speed with no direction', 'position squared'], why: 'By definition, a = dv/dt. Velocity can be constant (cruise) even when speed is large; then a is zero.', hints: ['Ask: is this about where, how fast, or how “how fast” is changing?'] },
          { q: 'You choose up as the positive direction. The acceleration of an object in free fall near Earth is…', correct: 'about −9.81 m/s²', wrong: ['always +9.81 m/s²', 'zero, because “free” means no acceleration', '+1 m/s²'], why: 'The acceleration is downward. With up as positive, a = −g ≈ −9.81 m/s². The sign comes from your axis, not from whether the object is going up or down at that instant.', hints: ['Free-fall acceleration always points down. What sign does “down” have on your axis?'] },
          { q: 'A tractor is moving forward (positive) but slowing down. Its acceleration is…', correct: 'negative (opposite the velocity)', wrong: ['positive, because it is still moving forward', 'zero, because slowing is not acceleration', 'equal to its speed'], why: 'Acceleration is the change in velocity. Losing forward speed means velocity is becoming less positive, so a is negative.', hints: ['Slowing down means a and v have opposite signs.'] },
          { q: 'The three equations v = v₀ + at, x = x₀ + v₀t + ½at², and v² = v₀² + 2aΔx are valid when…', correct: 'acceleration is constant', wrong: ['mass is large', 'you use SI units, even if a is changing', 'time is positive, even if a is changing'], why: 'Each equation is derived by integrating a constant a. If a changes, you must split the motion or use calculus, not these three as-is.', hints: ['What assumption was used to derive the constant-a trio?'] },
        ]) },
    ],
  },
  {
    num: 2, slug: 'newton-laws', title: "Newton's Laws & Force Diagrams",
    blurb: 'Inertia, F=ma with net force, action–reaction — free-body diagrams that match statics habits.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>State Newton’s three laws in plain words, and use $\sum F=ma$ with the <em>net</em> force.</li>
<li>Draw a free-body diagram (FBD) for one object, with every force that acts on it.</li>
<li>Explain why a third-law pair never cancels on a single FBD: the two forces act on two different objects.</li>
</ul>
<h2>Hook</h2>
<p>You pull a feed sled across packed snow. A goat leans on a pen gate, and the gate leans back. The same three ideas cover both stories: things keep their motion unless a <em>net</em> push changes it, the net push sets the acceleration, and forces come in pairs that live on two different bodies.</p>
<h2>Intuition</h2>
<p><strong>Law 1 (inertia).</strong> If the pushes and pulls on an object cancel, its velocity stays constant. That constant can be zero (sitting still) or not (a crate sliding at a steady speed on ice). You do not need a force to “keep motion going.” You need a net force to <em>change</em> it.</p>
<p><strong>Law 2.</strong> A harder net push means more acceleration. A larger mass means less acceleration for the same net push. Mass is “how much stuff,” a measure of how stubborn the motion is. Weight is different: it is the Earth’s pull on that mass.</p>
<p><strong>Law 3.</strong> Forces come in equal-and-opposite pairs, but the two arrows are on two different objects. When the goat pushes the gate, the gate pushes the goat. Those two forces are equal in size. They do not cancel on the goat’s diagram, because only one of them acts on the goat.</p>
<h2>Formal ideas</h2>
<p>The symbol $\sum$ (capital sigma) means “the sum of.” Newton’s second law for one object is</p>
$$\sum\mathbf F=m\mathbf a$$
<p>Here $\sum\mathbf F$ is the vector sum of every force <em>on that object</em> (the net force), $m$ is the mass in kilograms, and $\mathbf a$ is the acceleration. In one dimension you can drop the bold and write $\sum F=ma$, with signs.</p>
<p>A <strong>free-body diagram</strong> shows one object and every force on it as an arrow. Typical arrows: weight $W=mg$ downward, with $g=9.81\ \mathrm{m/s}^2$; a normal force from a surface, perpendicular to the surface; tension along a rope, pulling the object.</p>
<p>The first law is the second law when $\sum F=0$: then $a=0$, so velocity is constant.</p>
<div class="example"><h3>Worked example 1 — a single pull</h3>
<p>A $5.0\ \mathrm{kg}$ crate sits on ice (treat friction as zero). You pull it with a $10\ \mathrm{N}$ horizontal force. Find the acceleration.</p>
<ol class="steps">
<li>Draw the FBD: weight down, normal force up, $10\ \mathrm{N}$ pull to the right. Vertically the weight and normal cancel, so the net force is the $10\ \mathrm{N}$ pull.</li>
<li>$\sum F=ma$ horizontally: $10=5.0\,a$, so $a=2.0\ \mathrm{m/s}^2$ in the direction of the pull.</li>
<li>Sanity check: $1\ \mathrm{N}$ is $1\ \mathrm{kg\cdot m/s}^2$, so $10/5=2$ has the right units.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — two opposite pulls</h3>
<p>The same $5.0\ \mathrm{kg}$ crate is pulled $12\ \mathrm{N}$ to the right and $4\ \mathrm{N}$ to the left. Find the acceleration to the right.</p>
<ol class="steps">
<li>Net force: $\sum F=12-4=8\ \mathrm{N}$ to the right. Do not plug $12\ \mathrm{N}$ or $4\ \mathrm{N}$ alone into $F=ma$.</li>
<li>$a=(\sum F)/m=8/5.0=1.6\ \mathrm{m/s}^2$ to the right.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Putting “$F$” in $F=ma$ as one of the forces instead of the net force. Fix: write $\sum F$ and add with signs first, then divide by $m$.</li>
<li>Drawing both halves of a third-law pair on the same FBD and canceling them. Fix: one object per diagram; only the force <em>on that object</em> belongs there.</li>
<li>Mixing up mass and weight. Fix: mass $m$ is in kg; weight is $W=mg$ in newtons. A $10\ \mathrm{kg}$ bag does not “weigh $10\ \mathrm{N}$.”</li>
<li>Thinking a moving object must have a net force in the direction of motion. Fix: constant velocity means $\sum F=0$, even if the object is moving.</li>
</ul></div>
<ul class="takeaways">
<li>Net force on one object sets that object’s acceleration: $\sum F=ma$.</li>
<li>Draw the FBD first, then write the algebra.</li>
<li>Third-law pairs are equal and opposite, and they always act on two different objects.</li>
</ul>`,
    problems: [
      { id: 'phy-u2-a', title: 'a from net force', kind: 'numeric',
        gen(r) {
          const m = r.step(2, 10, 1), F = r.step(6, 40, 2);
          return {
            prompt: String.raw`A net force of ${qty(F, 'N')} acts on a mass of ${qty(m, 'kg')}. Find the acceleration $a$. Enter $a$ in m/s².`,
            answers: [ans('a', 'a', F / m, 'm/s²')],
            hints: [String.raw`Newton’s second law is $\sum F=ma$, so $a=(\sum F)/m$. The force given here is already the net force.`],
            solution: String.raw`<ol class="steps"><li>$a=F/m=${fmt(F)}/${fmt(m)}=${fmt(F / m)}\ \text{m/s}^2$.</li></ol>`,
          };
        } },
      { id: 'phy-u2-weight', title: 'Weight', kind: 'numeric',
        gen(r) {
          const m = r.step(3, 80, 1);
          return {
            prompt: String.raw`An object has mass ${qty(m, 'kg')}. Find its weight on Earth. Use $g=9.81\ \mathrm{m/s}^2$. Enter the weight in newtons.`,
            answers: [ans('W', 'W', m * G, 'N')],
            hints: ['Weight is the gravitational force W = mg, not the mass itself. Use g = 9.81 m/s².'],
            solution: String.raw`<ol class="steps"><li>$W=mg=(${fmt(m)})(9.81)=${fmt(m * G)}\ \text{N}$.</li></ol>`,
          };
        } },
      { id: 'phy-u2-net', title: 'Net force two pulls', kind: 'numeric',
        gen(r) {
          const F1 = r.int(5, 20), F2 = r.int(1, 10), m = r.int(2, 5);
          const a = (F1 - F2) / m;
          return {
            prompt: String.raw`Two horizontal forces act on a ${qty(m, 'kg')} crate: ${qty(F1, 'N')} to the right and ${qty(F2, 'N')} to the left. Find the acceleration $a$ to the right. Enter $a$ in m/s². A negative value means the crate accelerates to the left.`,
            answers: [ans('a', 'a', a, 'm/s²')],
            hints: ['First find the net force with signs (right minus left). Then divide by mass. Do not divide just one of the two forces by m.'],
            solution: String.raw`<ol class="steps"><li>$\sum F=${F1}-${F2}=${F1 - F2}\ \text{N}$ to the right.</li><li>$a=(\sum F)/m=${F1 - F2}/${m}=${fmt(a)}\ \text{m/s}^2$.</li></ol>`,
          };
        } },
      { id: 'phy-u2-mc', title: 'Concept check: Newton', kind: 'mc',
        gen: mcPool([
          { q: 'In ΣF = ma, the force ΣF is…', correct: 'the vector sum of forces on that object', wrong: ['any one force you happen to know', 'only the gravitational force', 'the force that this object exerts on something else in a third-law pair'], why: 'The second law is about one free-body: add every force that acts on that object, then that net force equals ma.', hints: ['Whose free-body diagram are you writing the law for?'] },
          { q: 'An action–reaction pair of forces…', correct: 'act on two different objects', wrong: ['cancel on the same free-body diagram', 'have different magnitudes', 'exist only for gravity'], why: 'Law 3: if A pushes B, then B pushes A. Equal size, opposite direction, different objects — so they do not cancel on one FBD.', hints: ['If both arrows were on the same object, what would a handshake do to you?'] },
          { q: 'Zero net force on an object means…', correct: 'constant velocity (which may be zero)', wrong: ['the object has zero mass', 'the object has infinite acceleration', 'no forces exist anywhere in the universe'], why: 'Law 1 is Law 2 with ΣF = 0, so a = 0. Velocity stays whatever it already was, including zero.', hints: ['a = 0 means velocity is not changing, not that velocity is zero.'] },
          { q: 'A 10 kg feed bag sits at rest on a flat floor. Which statement is right?', correct: 'Its weight is about 98 N, and the floor’s normal force is about 98 N up', wrong: ['Its weight is 10 N', 'The net force on the bag is 98 N down', 'Mass and weight are the same number in any unit'], why: 'Mass is 10 kg. Weight is W = mg ≈ 98 N down. At rest, the floor pushes up with an equal 98 N, so the net force is zero.', hints: ['Separate mass (kg) from weight (N), then ask whether the bag is accelerating.'] },
        ]) },
    ],
  },
  {
    num: 3, slug: 'energy-momentum', title: 'Work, Energy & Momentum',
    blurb: 'Work–energy theorem, kinetic and potential energy, and conservation of momentum in 1D collisions.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Compute work by a constant force and kinetic energy, and use the work–energy theorem $W_\mathrm{net}=\Delta K$.</li>
<li>Write gravitational potential energy $U=mgh$ after choosing a zero of height.</li>
<li>Use momentum conservation in a one-dimensional isolated collision, including a sticky (perfectly inelastic) collision.</li>
</ul>
<h2>Hook</h2>
<p>You slide a hay bale up into a trailer, or two feed totes bump and stay together. Force and acceleration still work, but energy and momentum often get you to the answer with less fuss — if you know what is conserved and what is not.</p>
<h2>Intuition</h2>
<p><strong>Work</strong> is a force that actually moves something along the force’s direction. If you lean on a barn wall and the wall does not move, you are tired, but the physics work is zero: there was no displacement. A force at an angle only gets credit for the part along the motion.</p>
<p><strong>Kinetic energy</strong> is the energy of motion. It grows with the square of speed: twice the speed means four times the kinetic energy. That is why a faster trailer is so much harder to stop.</p>
<p><strong>Potential energy</strong> is stored by position. Lift a bale, and you store gravitational energy. You must pick a height where that stored energy is counted as zero (the ground, the trailer bed — your choice), then be consistent.</p>
<p>The work–energy idea is a bookkeeper: the net work done on an object equals the change in its kinetic energy.</p>
<p><strong>Momentum</strong> is “mass in motion,” $p=mv$, and it has a direction. A heavy slow trailer and a light faster bike can have the same momentum. In a short collision where outside impulses are negligible, the total momentum of the pair stays the same. Kinetic energy stays the same only in the ideal elastic case. If the objects stick, kinetic energy is not conserved — but momentum still is, if the pair is isolated.</p>
<h2>Formal ideas</h2>
<p>Work by a constant force $F$ through a displacement $\Delta x$ is</p>
$$W=F\,\Delta x\cos\theta$$
<p>Here $\theta$ is the angle between the force and the displacement. If they point the same way, $\theta=0$ and $\cos\theta=1$, so $W=F\Delta x$. The unit is the joule (J).</p>
<p>Kinetic energy: $K=\tfrac12 mv^2$, also in joules. The work–energy theorem: $W_\mathrm{net}=\Delta K=K_f-K_i$.</p>
<p>Gravitational potential energy near Earth: $U=mgh$, where $h$ is height above your chosen zero.</p>
<p>Momentum is the vector $\mathbf p=m\mathbf v$. For two objects that collide in one dimension, isolation means $m_1 v_{1i}+m_2 v_{2i}=m_1 v_{1f}+m_2 v_{2f}$. If they stick (perfectly inelastic), they share one final speed $v_f$, and $m_1 v_{1i}+m_2 v_{2i}=(m_1+m_2)v_f$.</p>
<div class="example"><h3>Worked example 1 — kinetic energy and work</h3>
<p>A $2.0\ \mathrm{kg}$ tool bag moves at $3.0\ \mathrm{m/s}$. What is its kinetic energy? If a constant $4.0\ \mathrm{N}$ force then pushes it $5.0\ \mathrm{m}$ in the same direction as the motion, how much work is done?</p>
<ol class="steps">
<li>$K=\tfrac12 mv^2=\tfrac12(2.0)(3.0)^2=\tfrac12(2.0)(9.0)=9.0\ \mathrm{J}$.</li>
<li>Force and displacement are aligned, so $W=F\Delta x=(4.0)(5.0)=20\ \mathrm{J}$.</li>
<li>That net work would raise the kinetic energy by $20\ \mathrm{J}$ if no other forces do work.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — a sticky collision</h3>
<p>A $4.0\ \mathrm{kg}$ cart rolling at $2.0\ \mathrm{m/s}$ hits and sticks to a $2.0\ \mathrm{kg}$ cart at rest. The pair is isolated horizontally. Find the final speed.</p>
<ol class="steps">
<li>Momentum before: $p_i=(4.0)(2.0)+(2.0)(0)=8.0\ \mathrm{kg\cdot m/s}$.</li>
<li>They stick, so $p_f=(4.0+2.0)v_f=6.0\,v_f$. Isolation says $p_f=p_i$, so $v_f=8.0/6.0=1.33\ \mathrm{m/s}$ (three figures).</li>
<li>Check kinetic energy: $K_i=\tfrac12(4)(4)=8.0\ \mathrm{J}$, $K_f=\tfrac12(6)(1.33)^2\approx5.3\ \mathrm{J}$. Kinetic energy dropped, which is expected for a sticky collision. Momentum was the conserved quantity, not $K$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using $W=F\Delta x$ when the force is not along the motion. Fix: include $\cos\theta$, or take only the component of $F$ along $\Delta x$.</li>
<li>Assuming kinetic energy is conserved just because momentum is. Fix: ask “is this elastic, or do they stick / deform?” Sticky means $K$ is not conserved.</li>
<li>Forgetting to choose a zero of height for $U=mgh$. Fix: write “$h=0$ at the trailer bed” (or the ground) before you compute.</li>
<li>Dropping signs in a 1-D momentum problem (left-going velocity is negative). Fix: pick a positive direction and give every $v$ a sign.</li>
</ul></div>
<ul class="takeaways">
<li>Net work equals the change in kinetic energy.</li>
<li>$U=mgh$ needs a chosen height zero. $K=\tfrac12 mv^2$ depends on speed, not direction.</li>
<li>Isolated collisions conserve momentum. They conserve kinetic energy only if the collision is elastic.</li>
</ul>`,
    problems: [
      { id: 'phy-u3-K', title: 'Kinetic energy', kind: 'numeric',
        gen(r) {
          const m = r.step(1, 5, 0.5), v = r.step(2, 10, 1);
          const K = 0.5 * m * v * v;
          return {
            prompt: String.raw`A mass of ${qty(m, 'kg')} moves at ${qty(v, 'm/s')}. Find the kinetic energy $K=\frac12 mv^2$. Enter $K$ in joules.`,
            answers: [ans('K', 'K', K, 'J')],
            hints: [String.raw`Use $K=\frac12 mv^2$. Square the speed first, then multiply by mass and by $1/2$.`],
            solution: String.raw`<ol class="steps"><li>$K=\frac12 mv^2=\frac12(${fmt(m)})(${fmt(v)})^2=${fmt(K)}\ \text{J}$.</li></ol>`,
          };
        } },
      { id: 'phy-u3-W', title: 'Work by constant force', kind: 'numeric',
        gen(r) {
          const F = r.int(5, 20), dx = r.int(2, 10);
          return {
            prompt: String.raw`A constant force of ${qty(F, 'N')} acts in the same direction as a displacement of ${qty(dx, 'm')}. Find the work $W$ done by this force. Enter $W$ in joules.`,
            answers: [ans('W', 'W', F * dx, 'J')],
            hints: ['When force and displacement point the same way, θ = 0 and W = F Δx. The unit of work is the joule.'],
            solution: String.raw`<ol class="steps"><li>Aligned force and displacement: $W=F\Delta x=(${F})(${dx})=${F * dx}\ \text{J}$.</li></ol>`,
          };
        } },
      { id: 'phy-u3-p', title: '1D inelastic stick', kind: 'numeric',
        gen(r) {
          const m1 = r.pick([2, 3, 4]), v1 = r.pick([3, 4, 6]), m2 = r.pick([1, 2, 3]);
          const vf = (m1 * v1) / (m1 + m2);
          return {
            prompt: String.raw`A ${qty(m1, 'kg')} cart rolling at ${qty(v1, 'm/s')} hits and sticks to a ${qty(m2, 'kg')} cart that is at rest. The pair is isolated. Find the final speed $v_f$ of the stuck pair. Enter $v_f$ in m/s.`,
            answers: [ans('vf', 'v_f', vf, 'm/s')],
            hints: ['They stick, so this is perfectly inelastic: momentum is conserved, kinetic energy is not. Write m1 v1 + m2 (0) = (m1 + m2) vf and solve for vf.'],
            solution: String.raw`<ol class="steps"><li>$m_1 v_1=(${m1})(${v1})=${m1 * v1}\ \text{kg·m/s}$.</li><li>$v_f=${m1 * v1}/(${m1}+${m2})=${fmt(vf)}\ \text{m/s}$.</li></ol>`,
          };
        } },
      { id: 'phy-u3-mc', title: 'Concept check: energy/momentum', kind: 'mc',
        gen: mcPool([
          { q: 'The work–energy theorem says that net work on an object equals…', correct: 'the change in the object’s kinetic energy', wrong: ['the object’s mass times its charge', 'the object’s momentum times its temperature', 'only the change in potential energy with no link to motion'], why: 'W_net = ΔK. Potential energy enters when you account for work done by gravity (or a spring) as a change in U, but the core theorem is about kinetic energy.', hints: ['What kind of energy does work change directly, by definition of this theorem?'] },
          { q: 'In a perfectly inelastic (sticky) collision of an isolated pair…', correct: 'the objects stick; total momentum is conserved', wrong: ['kinetic energy is always conserved', 'momentum is never conserved', 'mass disappears'], why: 'Sticking is the definition of a perfectly inelastic collision. Isolation (negligible external impulse) conserves momentum. Kinetic energy is not conserved in the sticky case.', hints: ['What is conserved because the pair is isolated? What is lost to deformation and heat when they stick?'] },
          { q: 'You want to use U = mgh for a bale lifted onto a trailer. You must first…', correct: 'choose a height where U is zero and measure h from there', wrong: ['set h equal to the bale’s speed', 'replace g with the bale’s mass', 'drop the minus signs from momentum'], why: 'Only differences in U matter. The formula needs a reference height. The trailer bed or the ground are both fine, as long as you stay consistent.', hints: ['Potential energy is always measured from a chosen zero.'] },
          { q: 'A force is perpendicular to the displacement (θ = 90°). The work done by that force is…', correct: 'zero, because cos 90° = 0', wrong: ['equal to F Δx', 'infinite', 'equal to the kinetic energy always'], why: 'W = F Δx cosθ, and cos 90° = 0. A sideways force can still change the direction of velocity, but it does no work and does not change kinetic energy.', hints: ['Look at the cosine factor in the work formula.'] },
        ]) },
    ],
  },
  {
    num: 4, slug: 'special-relativity', title: 'Special Relativity',
    blurb: 'Invariant c, Lorentz factor γ, time dilation and length contraction — and the Newtonian limit.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain, in plain words, why a constant speed of light forces moving clocks to run slow and moving lengths to shrink.</li>
<li>Compute the Lorentz factor $\gamma$ and use $\Delta t=\gamma\Delta t_0$ and $L=L_0/\gamma$ with every symbol defined.</li>
<li>Recognize that everyday speeds have $\gamma\approx 1$, so Newton is the right tool for a tractor or a car.</li>
</ul>
<h2>Hook</h2>
<p>A tractor’s GPS receiver is not a philosophy experiment. It is a clock-comparing machine in orbit and on the ground. Special relativity (and general relativity, in the next unit) is why those clocks can be compared at all. The starting surprise is older than GPS: the speed of light $c$ is the same for everyone moving at a constant velocity (not accelerating).</p>
<h2>Intuition</h2>
<p>At everyday speeds, velocities add. If you walk forward at $1\ \mathrm{m/s}$ in a trailer rolling at $10\ \mathrm{m/s}$, a person on the driveway sees you at $11\ \mathrm{m/s}$. It is natural to think light should work the same way: shine a headlight from a moving truck, and the beam should go a little faster than $c$. Careful measurements say no. Everyone who measures the speed of that light, moving or not, gets the same value, $c=3.00\times10^8\ \mathrm{m/s}$ in vacuum.</p>
<p>If $c$ refuses to change, then time and length cannot both stay the same for everyone. Here is a picture that makes the time part feel inevitable.</p>
<p><strong>A light clock.</strong> Imagine two mirrors facing each other, a distance $L$ apart, with a flash of light bouncing up and down. Each round trip is one tick.</p>
<p>If you sit with the clock, the light goes straight up and down, a path of length $2L$, at speed $c$. The time between ticks on that clock is $\Delta t_0=2L/c$. This $\Delta t_0$ is called the <strong>proper time</strong>: the time between two events that happen at the <em>same place</em> on that clock (the two ticks).</p>
<p>Now let the same clock slide past you sideways. You still measure the light’s speed as $c$ — that is the rule. But the mirrors are moving, so the light’s path, as you see it, is a pair of diagonals, longer than $2L$. A longer path at the same speed means more time between ticks. Your lab clocks say the moving clock is ticking slowly:</p>
<p>$\Delta t=\gamma\Delta t_0$, with $\gamma>1$. The moving clock is not broken. The time between those two ticks is simply shorter in the frame where the ticks happen at the same location.</p>
<p><strong>Length.</strong> To measure a moving stick, you must mark both ends at the same time in your frame. “At the same time” is already a frame-dependent idea once $c$ is invariant, and the measured length along the motion comes out shorter: $L=L_0/\gamma$. Heights and widths perpendicular to the motion do not shrink.</p>
<h2>Formal ideas</h2>
<p>The Lorentz factor is</p>
$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$$
<p>Here $v$ is the relative speed between frames, and $c$ is the vacuum speed of light. Always write $v$ as a multiple of $c$ (for example $v=0.60c$) before you compute $v^2/c^2$. Because $v \lt c$ for any object with mass, the square root is real and $\gamma\ge 1$. At $v=0$, $\gamma=1$. As $v$ approaches $c$, the denominator approaches $0$ and $\gamma$ grows without bound.</p>
<p><strong>Time dilation:</strong> $\Delta t=\gamma\Delta t_0$, where $\Delta t_0$ is the proper time (the clock’s own time between two events that happen at the same place) and $\Delta t$ is the time between those events in a frame where the clock is moving.</p>
<p><strong>Length contraction:</strong> $L=L_0/\gamma$, where $L_0$ is the proper length (the length measured in the stick’s rest frame) and $L$ is the length along the motion in a frame where the stick is moving.</p>
<p>When $v\ll c$, $v^2/c^2$ is tiny, $\gamma\approx 1$, and Newton is an excellent approximation. A highway or a tractor is firmly in that limit. Relativistic energy is $E=\gamma mc^2$, with rest energy $E_0=mc^2$; we will not lean on that formula in the practice set, but it is why “$mc^2$” appears in the same chapter.</p>
<div class="example"><h3>Worked example 1 — computing γ and a dilated time</h3>
<p>A clock moves at $v=0.60c$. A proper time of $1.00\ \mu\mathrm{s}$ passes on that clock. Find $\gamma$ and the lab time $\Delta t$.</p>
<ol class="steps">
<li>First form the ratio $v/c=0.60$, so $v^2/c^2=(0.60)^2=0.36$.</li>
<li>$1-v^2/c^2=1-0.36=0.64$. Then $\sqrt{0.64}=0.80$.</li>
<li>$\gamma=1/0.80=1.25$.</li>
<li>Lab time: $\Delta t=\gamma\Delta t_0=(1.25)(1.00\ \mu\mathrm{s})=1.25\ \mu\mathrm{s}$.</li>
<li>The lab reports a longer time than the traveling clock. That is time dilation, not a rounding error.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — length contraction, and a sanity check at low speed</h3>
<p>The same speed, $v=0.60c$, so $\gamma=1.25$ again. A stick has proper length $L_0=1.00\ \mathrm{m}$. What length $L$ does the lab measure along the motion?</p>
<ol class="steps">
<li>$L=L_0/\gamma=1.00/1.25=0.80\ \mathrm{m}$.</li>
<li>Only the direction of motion contracts. A $1.00\ \mathrm{m}$ height would still be $1.00\ \mathrm{m}$.</li>
<li>Sanity check at tractor speed: $v=30\ \mathrm{m/s}$ gives $v/c=10^{-7}$ and $v^2/c^2=10^{-14}$. Then $\gamma$ differs from $1$ only in the 14th decimal place. Newton is the right tool for the driveway.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Swapping $\Delta t$ and $\Delta t_0$. Fix: proper time $\Delta t_0$ is the time on the clock for which the two events happen at the same place. The lab time $\Delta t$ is longer, $\Delta t=\gamma\Delta t_0$.</li>
<li>Writing $v=0.6$ with no $c$, then computing $1-v^2$ as $1-0.36$ by luck — or worse, subtracting $0.6$ from $3\times10^8$. Fix: always compute $v^2/c^2$ as a dimensionless ratio, $(v/c)^2$.</li>
<li>Thinking a moving clock is “broken,” or that people age for mystical reasons. Fix: the light-clock path is longer in the lab, at the same $c$. That is the whole mechanism.</li>
<li>Applying length contraction to all three dimensions. Fix: only the side parallel to the motion contracts.</li>
<li>Adding a flashlight speed as $c+v$. Fix: $c$ is already the same for everyone moving at constant velocity; you do not add $v$ to it.</li>
</ul></div>
<ul class="takeaways">
<li>$c$ is invariant. That forces $\gamma\ge 1$, time dilation, and length contraction.</li>
<li>Proper time is the time between two events at the same place on a clock. Lab time is $\Delta t=\gamma\Delta t_0$.</li>
<li>When $v\ll c$, $\gamma\approx 1$ and Newton is the tool you actually use.</li>
</ul>`,
    problems: [
      { id: 'phy-u4-gamma', title: 'Compute γ', kind: 'numeric',
        gen(r) {
          const frac = r.pick([0.6, 0.8, 0.5]);
          const g = 1 / Math.sqrt(1 - frac * frac);
          return {
            prompt: String.raw`A clock moves at speed $v=${fmt(frac)}c$ relative to the lab. Find the Lorentz factor $\gamma=1/\sqrt{1-v^2/c^2}$. Enter $\gamma$ as a number (no unit).`,
            answers: [ans('g', '\\gamma', g, '')],
            hints: [
              'First form (v/c)², then compute 1 minus that, then take the square root, then take the reciprocal. Do not subtract v from c.',
            ],
            solution: String.raw`<ol class="steps"><li>$v^2/c^2=(${fmt(frac)})^2=${fmt(frac * frac)}$.</li><li>$1-v^2/c^2=${fmt(1 - frac * frac)}$, and $\sqrt{${fmt(1 - frac * frac)}}=${fmt(Math.sqrt(1 - frac * frac))}$.</li><li>$\gamma=1/${fmt(Math.sqrt(1 - frac * frac))}=${fmt(g)}$.</li></ol>`,
          };
        } },
      { id: 'phy-u4-dilate', title: 'Time dilation', kind: 'numeric',
        gen(r) {
          const t0 = r.pick([1, 2, 4]);
          const frac = r.pick([0.6, 0.8]);
          const g = 1 / Math.sqrt(1 - frac * frac);
          const t = g * t0;
          return {
            prompt: String.raw`A moving clock has proper time ${qty(t0, 'µs')} between two ticks (this is $\Delta t_0$ on the moving clock). The clock moves at $v=${fmt(frac)}c$ relative to the lab. Find the lab time $\Delta t=\gamma\Delta t_0$ between those ticks. Enter $\Delta t$ in µs.`,
            answers: [ans('t', '\\Delta t', t, 'µs')],
            hints: [
              String.raw`Compute $\gamma=1/\sqrt{1-v^2/c^2}$ first (for $v=0.60c$, $\gamma=1.25$; for $v=0.80c$, $\gamma=5/3\approx 1.667$). Then multiply: $\Delta t=\gamma\Delta t_0$. The lab time is longer.`,
            ],
            solution: String.raw`<ol class="steps"><li>$v/c=${fmt(frac)}$, so $\gamma=${fmt(g)}$.</li><li>$\Delta t=\gamma\Delta t_0=(${fmt(g)})(${fmt(t0)})=${fmt(t)}\ \mu\text{s}$.</li></ol>`,
          };
        } },
      { id: 'phy-u4-length', title: 'Length contraction', kind: 'numeric',
        gen(r) {
          const L0 = r.pick([1, 2, 5, 10]);
          const frac = r.pick([0.6, 0.8]);
          const g = 1 / Math.sqrt(1 - frac * frac);
          const L = L0 / g;
          return {
            prompt: String.raw`A stick has proper length ${qty(L0, 'm')} in its rest frame (this is $L_0$). It moves at $v=${fmt(frac)}c$ along its length relative to the lab. Find the length $L=L_0/\gamma$ that the lab measures along the motion. Enter $L$ in meters.`,
            answers: [ans('L', 'L', L, 'm')],
            hints: [
              String.raw`Find $\gamma$ from $v/c$, then divide the proper length by $\gamma$. The moving length is shorter, not longer.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\gamma=${fmt(g)}$ at $v=${fmt(frac)}c$.</li><li>$L=L_0/\gamma=${fmt(L0)}/${fmt(g)}=${fmt(L)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'phy-u4-mc', title: 'Concept check: SR', kind: 'mc',
        gen: mcPool([
          { q: 'Proper time between two ticks of a moving clock is…', correct: 'the time measured in the clock’s rest frame, where the ticks happen at the same place', wrong: ['always the longest time any observer can report for those two ticks', 'the time a lab clock shows, which is always shorter', 'a GPS-only quantity with no meaning in a thought experiment'], why: 'Proper time Δt₀ is the time on the clock for which the two events are colocated. Every other inertial frame reports a longer time, Δt = γ Δt₀.', hints: ['Which frame sees both ticks happen at the same location?'] },
          { q: 'As v approaches c, the Lorentz factor γ…', correct: 'grows without bound', wrong: ['goes to 0', 'stays equal to 1', 'becomes negative'], why: 'The denominator √(1 − v²/c²) approaches 0, so γ = 1 over that denominator grows without bound. It is never less than 1 for a real relative speed.', hints: ['Look at the denominator of γ as v/c gets close to 1.'] },
          { q: 'Newtonian physics is the right everyday tool when…', correct: 'v is much less than c, so γ is extremely close to 1', wrong: ['v equals c', 'the object has zero mass', 'time has stopped'], why: 'A tractor or a car has v/c so small that γ − 1 is negligible. You do not need special relativity to time a driveway run.', hints: ['What happens to γ when v²/c² is tiny?'] },
          { q: 'A meter stick flies past you, length-wise, at high speed. The length you measure along the motion is…', correct: 'less than 1 m (length contraction)', wrong: ['greater than 1 m, because moving clocks run slow', 'still exactly 1 m in every direction, including along the motion', 'zero, because c is finite'], why: 'L = L₀/γ, with γ > 1, so the length along the motion is shorter. Perpendicular dimensions do not contract, and time dilation does not flip this inequality.', hints: ['Length contraction divides by γ. Is γ bigger than 1?'] },
        ]) },
    ],
  },
  {
    num: 5, slug: 'general-relativity-ideas', title: 'General Relativity — Ideas',
    blurb: 'Gravity as spacetime curvature, equivalence principle, and why GPS needs relativity — conceptual, not tensor calculus.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>State the equivalence principle in plain words, and say what “gravity as curved spacetime” is trying to capture.</li>
<li>Distinguish gravitational time dilation (height / potential) from special-relativistic time dilation (speed).</li>
<li>Estimate a tiny gravitational clock-rate shift near Earth, and see why GPS must correct for both SR and GR.</li>
</ul>
<h2>Hook</h2>
<p>If you ignored relativity, a GPS fix would drift — not in centuries, but in minutes to hours. The satellites carry excellent clocks. Those clocks run at a slightly different rate than clocks on the ground, for two separate reasons: the satellites are moving (special relativity), and they sit higher in Earth’s gravity well (general relativity). This unit is about the second reason, and about the picture of gravity that makes it make sense. We will not manipulate Einstein’s field equations. The goal is a working intuition.</p>
<h2>Intuition</h2>
<p><strong>The elevator picture (equivalence).</strong> Imagine a windowless elevator in deep space. If the elevator is at rest (or coasting), a dropped ball hovers beside you. If the elevator starts accelerating “upward,” the floor rushes up to meet the ball, and you would swear the ball “fell.” Locally, a gravitational field and an accelerating frame feel the same. That is the heart of the <strong>equivalence principle</strong>.</p>
<p>Turn it around: in free fall — an elevator with a cut cable, or a workshop on the International Space Station — you feel weightless. What you usually call “feeling gravity” is mostly the floor (or your chair) pushing up on you. Gravity, in this view, is not a force you feel in the same way a rope tension is a force you feel.</p>
<p><strong>The rubber-sheet picture, and its limit.</strong> A heavy bowling ball on a stretched sheet makes a dent; a marble rolls in a curve. That picture is useful once, and then you should outgrow it a little. The sheet already uses ordinary gravity to make the dent, so it is an analogy, not a proof. The real claim is this: mass and energy tell spacetime how to curve, and spacetime tells matter (and light) how to move. The “straightest possible” paths in that curved geometry are called <strong>geodesics</strong>. Planets orbit because they are following those paths, not because a mysterious hook is yanking them from a distance.</p>
<p>Light has no rest mass, but it still follows the geometry, so light bends near the Sun. That is a classic test of general relativity, not a claim that “photons are little apples.”</p>
<p><strong>Clocks and height.</strong> Equivalence also implies that clocks run at different rates in different gravitational potentials. A clock deeper in a gravity well — closer to Earth, lower down — ticks more slowly, as seen by someone farther out. That is <strong>gravitational time dilation</strong>. It is a different effect from the moving-clock story of the last unit. A GPS satellite feels both: it is moving (special relativity: moving clocks run slow), and it is higher (general relativity: higher clocks run fast, compared with the ground).</p>
<h2>Formal ideas</h2>
<p>We will use only a small-height approximation near Earth’s surface. If two clocks are separated by a height $H$, with the higher clock at the larger $H$, the fractional rate difference is about</p>
$$\frac{\Delta t}{t}\approx\frac{gH}{c^2}$$
<p>Here $g=9.81\ \mathrm{m/s}^2$ is the local gravitational acceleration, $H$ is the height difference in meters, $c=3.00\times10^8\ \mathrm{m/s}$ is the speed of light, and $\Delta t/t$ is the fraction by which the higher clock runs faster. The formula is tiny in ordinary life because $c^2=9.00\times10^{16}\ \mathrm{m}^2/\mathrm{s}^2$ is enormous. Atomic clocks and GPS care anyway.</p>
<p>For GPS, textbook figures (approximate, but the ones engineers quote) are: special relativity makes the moving satellite clocks run slow by about $7\ \mu\mathrm{s}$ per day, while general relativity makes the higher clocks run fast by about $45\ \mu\mathrm{s}$ per day. The net is about $38\ \mu\mathrm{s}$ per day fast, relative to ground clocks, before the system corrects them. A microsecond is $10^{-6}\ \mathrm{s}$; light travels about $300\ \mathrm{m}$ in that time, so an uncorrected error that size would wreck a map fix.</p>
<p>A useful scale, not a calculation we will demand of you in general, is the Schwarzschild radius $r_s=2GM/c^2$. For Earth it is only about $9\ \mathrm{mm}$. Earth is not a black hole; the number just shows how weak everyday gravity is compared with the geometry’s natural scale. $G$ is Newton’s gravitational constant, $M$ is the mass, and $c$ is again the speed of light.</p>
<div class="example"><h3>Worked example 1 — a loft versus the floor</h3>
<p>A barn loft is $H=20\ \mathrm{m}$ above the floor. By what fraction does a clock in the loft run faster than a clock on the floor? Use $g=9.81\ \mathrm{m/s}^2$ and $c=3.00\times10^8\ \mathrm{m/s}$.</p>
<ol class="steps">
<li>$c^2=(3.00\times10^8)^2=9.00\times10^{16}\ \mathrm{m}^2/\mathrm{s}^2$.</li>
<li>$gH=(9.81)(20)=196\ \mathrm{m}^2/\mathrm{s}^2$.</li>
<li>$\Delta t/t=gH/c^2=196/(9.00\times10^{16})=2.18\times10^{-15}$.</li>
<li>That is two parts in a thousand trillion. You will not notice it on a wristwatch. A precision clock can.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — combining the GPS corrections</h3>
<p>Treat the textbook figures as given: a GPS satellite clock runs slow by $7\ \mu\mathrm{s}$ per day from special relativity (its speed) and fast by $45\ \mu\mathrm{s}$ per day from general relativity (its height). What is the net, and which way?</p>
<ol class="steps">
<li>Net $=45-7=38\ \mu\mathrm{s}$ per day, fast compared with a ground clock.</li>
<li>The two effects are not the same physics. One depends on speed, the other on gravitational potential (height). They happen to oppose each other, and GR “wins” by a little in this orbit.</li>
<li>The system is built to apply this correction. Without it, positions would drift quickly.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Treating the rubber-sheet dent as the theory itself. Fix: it is a picture. The sheet uses gravity to explain gravity, so it cannot be the last word.</li>
<li>Saying light bends near the Sun “because gravity pulls on photons the way it pulls on apples.” Fix: light follows the curved geometry. That is a different sentence from $F=mg$.</li>
<li>Using general relativity to compute a tractor trajectory. Fix: the effects are real but tiny at driveway speeds and sizes. Newton is the right everyday tool.</li>
<li>Mixing up the two clock effects. Fix: special relativity cares about relative speed; gravitational time dilation cares about height in the potential. GPS needs both.</li>
</ul></div>
<ul class="takeaways">
<li>Locally, gravity and acceleration are equivalent; free fall feels like weightlessness.</li>
<li>Mass–energy curves spacetime; free motion follows geodesics. The rubber sheet is only a picture.</li>
<li>Higher clocks run faster. GPS combines that GR effect with SR time dilation from the satellites’ speed.</li>
</ul>`,
    problems: [
      { id: 'phy-u5-mc', title: 'Concept check: GR ideas', kind: 'mc',
        gen: mcPool([
          { q: 'The (weak) equivalence principle says that, locally,…', correct: 'a gravitational field and an accelerating frame are indistinguishable', wrong: ['charge and mass are always the same thing', 'temperature and color must match', 'sound and light travel at the same speed'], why: 'In a small enough region, the downward “fall” you attribute to gravity can equally be described as the floor accelerating up to meet you. That local sameness is the equivalence principle.', hints: ['Think of the windowless elevator. What two stories feel the same inside it?'] },
          { q: 'In general relativity, a planet orbits the Sun mainly because…', correct: 'it follows a geodesic — a straightest possible path — in curved spacetime', wrong: ['a mysterious hook pulls it, with no role for geometry', 'the Sun’s electric charge steers it', 'air currents in space push it sideways'], why: 'The theory’s slogan is that spacetime geometry replaces Newton’s long-range force as the description of gravity. The planet is not “being yanked” in the everyday-force sense; it is going as straight as the geometry allows.', hints: ['What kind of path does free motion follow in curved spacetime?'] },
          { q: 'A clock deeper in a gravity well, compared with a clock farther out, …', correct: 'runs slower (gravitational time dilation)', wrong: ['always runs faster, because gravity speeds everything up', 'is unaffected by gravity if it is a good clock', 'only ticks if it is on Earth'], why: 'Gravitational time dilation: deeper means slower, as seen from farther out. This is separate from special-relativistic moving-clock dilation.', hints: ['Which clock is “deeper in the well” — the ground clock or a high satellite? Which runs slower?'] },
          { q: 'GPS satellite clocks need relativistic corrections because…', correct: 'both their speed (special relativity) and their height (general relativity) shift the tick rate by an amount the system cannot ignore', wrong: ['relativity can be ignored in all engineering', 'only quantum chromodynamics sets a clock rate', 'the satellites run on steam and need a factor of g'], why: 'The two shifts are small in everyday units but large compared with the timing precision a position fix needs. The system is designed around those corrections.', hints: ['Name the two different relativistic effects on a satellite clock.'] },
        ]) },
      { id: 'phy-u5-order', title: 'Scale of effects', kind: 'mc',
        gen: mcPool([
          { q: 'For casual timing of cars and tractors on Earth, general relativity is…', correct: 'unnecessary — Newton is plenty; the fractional effects are tiny', wrong: ['required for every glance at a wristwatch', 'the reason baking times are listed in minutes', 'the main tool for counting livestock'], why: 'gH/c² is on the order of 10⁻¹⁵ for a barn-sized height, and driveway speeds have γ extremely close to 1. Precision systems (atomic clocks, GPS) are a different story.', hints: ['Compare a barn-height clock shift to what a person can notice.'] },
          { q: 'The slight bending of starlight passing near the Sun is a classic test of…', correct: 'general relativity', wrong: ['Ohm’s law', 'Boyle’s law', 'Boolean algebra'], why: 'Light following curved spacetime near a mass is a GR prediction. The 1919 eclipse measurements made the theory famous. It is not an electrical, gas-law, or digital-logic effect.', hints: ['Which theory in this track is about spacetime geometry and gravity?'] },
          { q: 'The rubber-sheet “bowling ball dent” picture of GR is…', correct: 'a helpful analogy that already uses ordinary gravity to make the dent, so it is not a proof', wrong: ['the actual mathematical machinery of the field equations', 'a proof that space is made of rubber', 'a reason to throw out GPS corrections'], why: 'Analogies can guide intuition and also mislead. The sheet’s dent is caused by Earth-gravity pulling the ball down, which is the thing GR is trying to replace. Use the picture, then remember its limit.', hints: ['What already-present force makes a bowling ball dent a real sheet?'] },
          { q: 'Special-relativistic time dilation and gravitational time dilation are…', correct: 'two different effects: one from relative speed, one from gravitational potential (height)', wrong: ['two names for the same formula involving only v/c', 'canceled by Ohm’s law in a satellite', 'important only for sound waves'], why: 'SR: moving clocks run slow. GR: deeper clocks run slow (higher clocks run fast). GPS satellites have both, and the two corrections have opposite signs.', hints: ['One effect would remain even in flat spacetime if the satellite were moving. Which one?'] },
        ]) },
      { id: 'phy-u5-rate', title: 'Gravitational clock fraction', kind: 'numeric',
        gen(r) {
          const H = r.pick([10, 20, 50, 100]);
          const frac = G * H / (C * C);
          return {
            prompt: String.raw`Two clocks are separated by a height of ${qty(H, 'm')} near Earth’s surface. Using $\Delta t/t\approx gH/c^2$ with $g=9.81\ \mathrm{m/s}^2$ and $c=3.00\times10^8\ \mathrm{m/s}$, find the fractional rate difference $\Delta t/t$ (the higher clock runs faster by this fraction). Enter the fraction as a decimal or in scientific notation, with no unit.`,
            answers: [ans('f', '\\Delta t/t', frac, '')],
            hints: [
              String.raw`Compute $c^2=(3.00\times10^8)^2=9.00\times10^{16}$, then $gH$, then divide. The answer is a tiny number, on the order of $10^{-15}$ to $10^{-14}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$c^2=9.00\times10^{16}\ \mathrm{m}^2/\mathrm{s}^2$.</li><li>$gH=(9.81)(${H})=${fmt(G * H)}$.</li><li>$\Delta t/t=${fmt(G * H)}/(9.00\times10^{16})=${fmt(frac)}$.</li></ol>`,
          };
        } },
      { id: 'phy-u5-gps', title: 'GPS net correction', kind: 'numeric',
        gen(r) {
          const gr = 45, sr = 7, net = gr - sr;
          void r;
          return {
            prompt: String.raw`A GPS satellite clock runs fast by ${qty(gr, 'µs')} per day from general relativity (its height) and slow by ${qty(sr, 'µs')} per day from special relativity (its speed). Find the net amount by which the satellite clock runs fast, in µs per day, before the system applies a correction. Enter that net value in µs/day.`,
            answers: [ans('net', '\\Delta t', net, 'µs/day')],
            hints: ['The two effects have opposite signs. Subtract the SR slowdown from the GR speedup. The satellite clock is still net fast.'],
            solution: String.raw`<ol class="steps"><li>Net fast amount: ${gr} minus ${sr} equals ${net} µs per day.</li><li>GR and SR are different effects (height versus speed). They happen to oppose, and GR wins by a little in this orbit.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 6, slug: 'quantum-photons', title: 'Quantum: Photons & Spectra',
    blurb: 'E=hf, photoelectric effect idea, emission spectra — particles of light with wave frequency.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use $c=f\lambda$ and $E=hf=hc/\lambda$ with every symbol defined, including a photon energy in eV.</li>
<li>Explain why brightness (intensity) is not the same thing as energy per photon.</li>
<li>Describe the photoelectric threshold idea in plain words, and why a spectrum has lines.</li>
</ul>
<h2>Hook</h2>
<p>A red work light mostly warms a stall. A short-wavelength UV lamp can damage skin or kill bacteria. Both “are light.” The difference is not only how bright the bulb looks. Each packet of the UV light carries more energy than each packet of the red light. That packet idea is the photon, and it is also how a camera sensor and a laser level do their jobs.</p>
<h2>Intuition</h2>
<p>A wave has a <strong>frequency</strong> $f$ (how many crests pass per second) and a <strong>wavelength</strong> $\lambda$ (the distance between crests). In vacuum they are not independent: $c=f\lambda$, so a higher frequency means a shorter wavelength. Red light has a longer wavelength than blue light; blue has the higher frequency.</p>
<p>Light also arrives in lumps. Each lump is a <strong>photon</strong>. The energy of one photon is set by the frequency, not by how bright the beam looks. Bluer light (higher $f$, shorter $\lambda$) means each packet is richer in energy. Brighter light at the same color means more packets per second, not bigger packets.</p>
<p>Think of knocking a stuck hatch loose with shoves. Many tiny shoves may never do it; one firm shove can. In the <strong>photoelectric effect</strong>, light knocks electrons out of a metal. If the frequency is below a threshold, no electrons come out — even if the light is very bright (many weak packets). If the frequency is above the threshold, electrons do come out, and making the light brighter then increases the <em>number</em> of electrons, not the energy each photon had.</p>
<p>Atoms add one more idea: they only accept or give certain energy jumps. So they emit or absorb only certain frequencies. That is why a spectrum can look like a barcode — a fingerprint of the atom — instead of a smooth rainbow.</p>
<h2>Formal ideas</h2>
<p>The vacuum wave relation is $c=f\lambda$, with $c=3.00\times10^8\ \mathrm{m/s}$, $f$ in hertz (Hz, meaning $1/\mathrm{s}$), and $\lambda$ in meters. Visible wavelengths are a few hundred nanometers: $1\ \mathrm{nm}=10^{-9}\ \mathrm{m}$.</p>
<p>A photon’s energy is</p>
$$E=hf=\frac{hc}{\lambda}$$
<p>Here $h=6.626\times10^{-34}\ \mathrm{J\cdot s}$ is Planck’s constant, $f$ is the frequency, and $E$ is in joules if you use SI units throughout. One electronvolt is $1\ \mathrm{eV}=1.602\times10^{-19}\ \mathrm{J}$, a friendlier unit for visible light. A handy teaching shortcut, once those constants are combined and rounded, is</p>
$$E(\mathrm{eV})=\frac{1240}{\lambda(\mathrm{nm})}$$
<p>So a $500\ \mathrm{nm}$ photon has $E=1240/500=2.48\ \mathrm{eV}$. Use this $1240$ value in the practice problems unless a problem asks you to start from $h$ in SI.</p>
<div class="example"><h3>Worked example 1 — frequency and photon energy</h3>
<p>Green-ish light has $\lambda=500\ \mathrm{nm}$ in vacuum. Find the frequency, then the photon energy in eV. Use $c=3.00\times10^8\ \mathrm{m/s}$ and $E(\mathrm{eV})=1240/\lambda(\mathrm{nm})$.</p>
<ol class="steps">
<li>Convert wavelength: $500\ \mathrm{nm}=500\times10^{-9}\ \mathrm{m}=5.00\times10^{-7}\ \mathrm{m}$.</li>
<li>Frequency: $f=c/\lambda=(3.00\times10^8)/(5.00\times10^{-7})=6.00\times10^{14}\ \mathrm{Hz}$.</li>
<li>Energy: $E=1240/500=2.48\ \mathrm{eV}$.</li>
<li>Sanity: visible photons live around a couple of eV. If you had gotten $248\ \mathrm{eV}$ or $0.00248\ \mathrm{eV}$, a unit slip would be the first suspect (probably nm versus m).</li>
</ol></div>
<div class="example"><h3>Worked example 2 — comparing two colors</h3>
<p>Compare a $400\ \mathrm{nm}$ photon (violet) with an $800\ \mathrm{nm}$ photon (near infrared). What is the ratio of their energies?</p>
<ol class="steps">
<li>$E$ is proportional to $1/\lambda$, because $E=hc/\lambda$ and $h$ and $c$ are the same for both.</li>
<li>So $E_{400}/E_{800}=800/400=2$. The violet photon has twice the energy of the $800\ \mathrm{nm}$ photon.</li>
<li>Doubling a lamp’s brightness at fixed color would <em>not</em> double $E$ per photon. It would roughly double how many photons arrive each second.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking a brighter light means more energy in each photon. Fix: brightness is about the arrival rate. Color (frequency) sets $E=hf$ for one photon.</li>
<li>Forgetting to convert nm to m before using $f=c/\lambda$ in SI. Fix: multiply nm by $10^{-9}$, or stay in the $1240/\lambda(\mathrm{nm})$ formula when you want eV.</li>
<li>Mixing up which color has the higher frequency. Fix: red is longer $\lambda$, smaller $f$, less energy per photon; blue or violet is the reverse.</li>
<li>Writing $E=h\lambda$ or $E=f/h$. Fix: $E=hf=hc/\lambda$. Planck’s constant multiplies frequency.</li>
</ul></div>
<ul class="takeaways">
<li>$c=f\lambda$ in vacuum, and each photon has $E=hf=hc/\lambda$.</li>
<li>Brightness is not energy per photon. The photoelectric threshold cares about frequency, not brightness.</li>
<li>Line spectra come from discrete atomic energy jumps, with $E=hf$ matching the gap.</li>
</ul>`,
    problems: [
      { id: 'phy-u6-cfl', title: 'Frequency from wavelength', kind: 'numeric',
        gen(r) {
          const lam_nm = r.pick([400, 500, 600, 700]);
          const f = C / (lam_nm * 1e-9);
          return {
            prompt: String.raw`A vacuum wavelength is ${qty(lam_nm, 'nm')}. Find the frequency $f=c/\lambda$. Use $c=3.00\times10^8\ \mathrm{m/s}$, and convert the wavelength to meters first ($1\ \mathrm{nm}=10^{-9}\ \mathrm{m}$). Enter $f$ in hertz (Hz).`,
            answers: [ans('f', 'f', f, 'Hz')],
            hints: [
              String.raw`Convert $\lambda$ to meters: multiply the nanometer value by $10^{-9}$. Then divide $c=3.00\times10^8$ by that length. Visible frequencies are around $10^{14}$ to $10^{15}\ \mathrm{Hz}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\lambda=${lam_nm}\times10^{-9}=${fmt(lam_nm * 1e-9)}\ \text{m}$.</li><li>$f=c/\lambda=(3.00\times10^8)/${fmt(lam_nm * 1e-9)}=${fmt(f)}\ \text{Hz}$.</li></ol>`,
          };
        } },
      { id: 'phy-u6-ratio', title: 'Photon energy ratio', kind: 'numeric',
        gen(r) {
          const pairs = [[400, 800], [300, 600], [350, 700], [450, 900]];
          const [l1, l2] = r.pick(pairs);
          const ratio = l2 / l1;
          return {
            prompt: String.raw`Find the ratio of photon energies $E(${l1}\ \mathrm{nm})/E(${l2}\ \mathrm{nm})$ in vacuum. Enter the ratio as a number (no unit).`,
            answers: [ans('r', 'R', ratio, '')],
            hints: ['Photon energy E = hc/λ, so E is inversely proportional to wavelength. The constants h and c cancel in a ratio. Shorter wavelength means larger energy.'],
            solution: String.raw`<ol class="steps"><li>$E\propto 1/\lambda$, so $E(${l1})/E(${l2})=${l2}/${l1}=${fmt(ratio)}$.</li></ol>`,
          };
        } },
      { id: 'phy-u6-energy', title: 'Photon energy in eV', kind: 'numeric',
        gen(r) {
          const lam_nm = r.pick([400, 496, 500, 620, 800]);
          const E = HC_EV_NM / lam_nm;
          return {
            prompt: String.raw`A photon has vacuum wavelength ${qty(lam_nm, 'nm')}. Find its energy in electronvolts using $E(\mathrm{eV})=1240/\lambda(\mathrm{nm})$. Enter $E$ in eV.`,
            answers: [ans('E', 'E', E, 'eV')],
            hints: [
              String.raw`This is the teaching shortcut from the lesson. Divide $1240$ by the wavelength in nanometers. Visible photons should come out around $1.5$ to $3\ \mathrm{eV}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$E=1240/${lam_nm}=${fmt(E)}\ \text{eV}$.</li></ol>`,
          };
        } },
      { id: 'phy-u6-mc', title: 'Concept check: photons', kind: 'mc',
        gen: mcPool([
          { q: 'You double the intensity of a lamp but keep the same color. Each photon’s energy…', correct: 'stays the same; roughly twice as many photons arrive each second', wrong: ['doubles, because the beam is brighter', 'halves, because c must drop', 'becomes zero and the photoelectric effect always stops'], why: 'E = hf depends on frequency (color), not on intensity. Intensity at a fixed frequency is about the photon arrival rate.', hints: ['Which quantity in E = hf would have to change for each packet to carry more energy?'] },
          { q: 'The relation E = hf says that a photon’s energy is…', correct: 'proportional to the wave’s frequency', wrong: ['proportional only to the photon’s mass (light has a rest mass here)', 'equal to the frequency in joules, with h left out', 'equal to the wavelength times h'], why: 'Planck’s constant h multiplies frequency. Equivalently E = hc/λ, so shorter wavelength means more energy per photon.', hints: ['If frequency doubles and nothing else changes, what happens to E?'] },
          { q: 'In the photoelectric effect, a threshold frequency means…', correct: 'below that frequency, electrons are not ejected (ideally), no matter how bright the light is', wrong: ['brightness never affects the current, even above threshold', 'the speed of light changes at the metal surface', 'the metal becomes an insulator for sound'], why: 'Each electron needs a minimum energy to escape. That energy has to come from one photon, E = hf. Many sub-threshold photons do not add up in the simple picture. Above threshold, brightness does raise the number of electrons (the current).', hints: ['Is the gate a minimum frequency, or a minimum brightness?'] },
          { q: 'A line in an atomic emission spectrum appears because…', correct: 'the atom jumps between two allowed energy levels and emits a photon with E = hf equal to that gap', wrong: ['the atom emits every frequency equally at all times', 'electrons have no energy in an atom', 'c itself is quantized in vacuum'], why: 'Bound electrons only occupy certain levels. A jump down of size ΔE emits a photon of frequency f = ΔE/h. That is why you see lines rather than a smooth smear.', hints: ['What has to match the energy difference between two levels?'] },
        ]) },
    ],
  },
  {
    num: 7, slug: 'quantum-waves', title: 'Quantum: Waves, Uncertainty & Atoms',
    blurb: 'Matter waves, uncertainty as a limit on definite pairs, and discrete atomic energy levels — intuition first.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Compute a de Broglie wavelength $\lambda=h/p$ and explain why ordinary objects do not show wave behavior in a barn doorway.</li>
<li>Connect a discrete atomic energy jump to the photon energy $E=hf$ from the previous unit.</li>
<li>State the uncertainty idea as a limit on how sharp certain pairs of properties can be at once — not as “measurement clumsiness,” and not as “science is impossible.”</li>
</ul>
<h2>Hook</h2>
<p>Electrons in a camera sensor, a laser, or a computer chip do not behave like tiny billiard balls on a miniature pool table. They also do not “wave” the way a water ripple waves across a trough. The useful middle path is this: moving matter has a wavelength, and when that wavelength is comparable to the size of what the matter is moving through, wave behavior (interference, discrete standing waves) shows up. That is how semiconductors and lasers work. It is not mysticism.</p>
<h2>Intuition</h2>
<p>Light was supposed to be a wave, and then it also came in packets (photons). Electrons were supposed to be particles, and then they also made interference patterns, the calling card of waves. So the modern rule is broader: <em>every</em> moving bit of matter has a wavelength, the <strong>de Broglie wavelength</strong></p>
$$\lambda=\frac{h}{p}$$
<p>Here $h$ is again Planck’s constant and $p$ is the momentum. For a slow object (not near $c$), $p=mv$: mass times speed. A larger momentum means a shorter wavelength.</p>
<p>That single formula explains a lot of “why don’t I see this?” A tractor has a huge momentum compared with an electron, so its wavelength is unimaginably small — far smaller than a barn door, a dust grain, or anything else it meets. There is nothing for the wave to interfere around, at any scale you can notice. An electron in an atom, or in an electron microscope, has a wavelength on the order of atomic sizes, so the wave side is inescapable.</p>
<p><strong>Atoms and standing waves.</strong> An electron bound in an atom is not a tiny planet at any radius you like. Only certain standing-wave patterns fit in the atom’s “box.” Each pattern has an energy. The electron can jump from one allowed energy to another, and when it jumps down it emits a photon whose energy matches the gap: $E=hf=\Delta E$. That is the line-spectrum idea from the last unit, now with a wave reason underneath.</p>
<p><strong>Uncertainty, in one honest paragraph.</strong> A wave that is bunched in a small region of space (so you know position well) cannot be a single clean wavelength. It has to be a mix of many wavelengths, and wavelength is tied to momentum, so the momentum is then spread out. That is the content of the Heisenberg uncertainty idea. It is not “your ruler is clumsy,” and it is not a proof that knowledge is impossible. It is a limit on how sharp certain pairs of properties — position and momentum is the famous pair — can be <em>at the same time</em> for the same quantum state.</p>
<h2>Formal ideas</h2>
<p>de Broglie: $\lambda=h/p$, with $h=6.626\times10^{-34}\ \mathrm{J\cdot s}$ and $p$ in $\mathrm{kg\cdot m/s}$. Then $\lambda$ is in meters. For a non-relativistic particle, $p=mv$. The electron mass is $m_e=9.11\times10^{-31}\ \mathrm{kg}$.</p>
<p>An atomic jump: if a level difference is $\Delta E$, the emitted or absorbed photon satisfies $\Delta E=hf=hc/\lambda$. You can use $E(\mathrm{eV})=1240/\lambda(\mathrm{nm})$ from the previous unit.</p>
<p>The uncertainty relation for position $x$ and momentum $p$ is often written</p>
$$\Delta x\,\Delta p\ge\frac{\hbar}{2}$$
<p>The symbol $\hbar$ (h-bar) is $h/(2\pi)$. $\Delta x$ and $\Delta p$ are the spreads (uncertainties) in that pair. You will not be asked to grind through a formal $\hbar$ calculation in this unit’s practice; you should be able to say what the inequality is claiming, and what it is not claiming.</p>
<div class="example"><h3>Worked example 1 — an electron’s wavelength</h3>
<p>An electron ($m_e=9.11\times10^{-31}\ \mathrm{kg}$) moves at $v=1.00\times10^6\ \mathrm{m/s}$ (non-relativistic). Find its de Broglie wavelength. Use $h=6.626\times10^{-34}\ \mathrm{J\cdot s}$.</p>
<ol class="steps">
<li>Momentum: $p=mv=(9.11\times10^{-31})(1.00\times10^6)=9.11\times10^{-25}\ \mathrm{kg\cdot m/s}$.</li>
<li>Wavelength: $\lambda=h/p=(6.626\times10^{-34})/(9.11\times10^{-25})=7.27\times10^{-10}\ \mathrm{m}$, or about $0.727\ \mathrm{nm}$.</li>
<li>That is a typical atomic scale. It is no surprise that electrons “act wavy” inside atoms and in electron microscopes.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — why a tractor does not diffract</h3>
<p>A $1000\ \mathrm{kg}$ tractor moves at $10\ \mathrm{m/s}$. What is its de Broglie wavelength?</p>
<ol class="steps">
<li>$p=mv=(1000)(10)=1.00\times10^4\ \mathrm{kg\cdot m/s}$.</li>
<li>$\lambda=h/p=(6.626\times10^{-34})/(1.00\times10^4)=6.63\times10^{-38}\ \mathrm{m}$.</li>
<li>A barn door is a couple of meters across. This wavelength is smaller than the door by roughly $38$ orders of magnitude. You will never see the tractor interfere with itself on the way through. Classical mechanics is the right tool for the hinge, the trailer, and the driveway.</li>
</ol></div>
<div class="example"><h3>Worked example 3 — a jump and a photon</h3>
<p>An electron in an atom drops between two levels that differ by $3.00\ \mathrm{eV}$. What vacuum wavelength is emitted? Use $E(\mathrm{eV})=1240/\lambda(\mathrm{nm})$.</p>
<ol class="steps">
<li>The photon energy equals the gap: $E=3.00\ \mathrm{eV}$.</li>
<li>$\lambda(\mathrm{nm})=1240/E=1240/3.00=413\ \mathrm{nm}$, in the violet.</li>
<li>Only that gap (and other allowed gaps) can appear as lines. A different jump would be a different color.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking only photons have a wavelength, or only electrons do. Fix: $\lambda=h/p$ applies to any moving matter. Whether you notice it depends on the size of $\lambda$.</li>
<li>Forgetting $p=mv$ needs SI units (kg, m/s), or leaving $v$ in km/h. Fix: convert first, then multiply $m$ by $v$, then divide $h$ by $p$.</li>
<li>Hearing “uncertainty” as “your instruments are sloppy” or as “nothing can be known.” Fix: it is a limit on simultaneous sharpness of certain pairs for a quantum state, built into the wave picture.</li>
<li>Reaching for quantum mechanics or general relativity to design a goat-pen hinge. Fix: match the tool to the scale. Newton is the hinge tool; $E=hf$ is the laser-photon tool.</li>
</ul></div>
<ul class="takeaways">
<li>Matter waves: $\lambda=h/p$. Large $p$ makes $\lambda$ tiny, which is why tractors look classical.</li>
<li>Atomic lines come from discrete level jumps, with the photon carrying $E=hf=\Delta E$.</li>
<li>Uncertainty limits pairs such as position and momentum. It is not a claim that science is impossible.</li>
</ul>`,
    problems: [
      { id: 'phy-u7-debroglie', title: 'de Broglie wavelength', kind: 'numeric',
        gen(r) {
          const vexp = r.pick([5, 6, 7]);
          const v = Math.pow(10, vexp);
          const p = ME * v;
          const lam = H / p;
          return {
            prompt: String.raw`An electron has mass $m_e=9.11\times10^{-31}\ \mathrm{kg}$ and speed ${qty(v, 'm/s')} (non-relativistic). Find its de Broglie wavelength $\lambda=h/p$ with $p=mv$ and $h=6.626\times10^{-34}\ \mathrm{J\cdot s}$. Enter $\lambda$ in meters.`,
            answers: [ans('l', '\\lambda', lam, 'm')],
            hints: [
              'First compute p = mv in kg·m/s. Then divide Planck’s constant h by that momentum. The wavelength should come out on the order of 10⁻¹⁰ to 10⁻⁹ m for these electron speeds.',
            ],
            solution: String.raw`<ol class="steps"><li>$p=m_e v=(9.11\times10^{-31})(${fmt(v)})=${fmt(p)}\ \text{kg·m/s}$.</li><li>$\lambda=h/p=(6.626\times10^{-34})/${fmt(p)}=${fmt(lam)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'phy-u7-jump', title: 'Level jump to wavelength', kind: 'numeric',
        gen(r) {
          const E = r.pick([1.5, 2, 2.5, 3, 4]);
          const lam = HC_EV_NM / E;
          return {
            prompt: String.raw`An electron in an atom drops between two levels that differ by ${qty(E, 'eV')} and emits one photon. Using $E(\mathrm{eV})=1240/\lambda(\mathrm{nm})$, find the vacuum wavelength of that photon. Enter $\lambda$ in nanometers.`,
            answers: [ans('l', '\\lambda', lam, 'nm')],
            hints: [
              String.raw`The photon energy equals the gap $\Delta E$. Rearrange to $\lambda(\mathrm{nm})=1240/E(\mathrm{eV})$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\lambda=1240/${fmt(E)}=${fmt(lam)}\ \text{nm}$.</li></ol>`,
          };
        } },
      { id: 'phy-u7-mc', title: 'Concept check: quantum waves', kind: 'mc',
        gen: mcPool([
          { q: 'A particle’s de Broglie wavelength is smaller when…', correct: 'its momentum p is larger, because λ = h/p', wrong: ['its mass is ignored and p is taken to be zero', 'Planck’s constant h is zero in SI units', 'the formula applies only to photons, which have no momentum'], why: 'λ = h/p for any moving matter (and the same structure relates a photon’s wavelength to its momentum p = h/λ). Larger p, smaller λ. Photons do carry momentum.', hints: ['Look at the denominator of λ = h/p.'] },
          { q: 'Discrete emission lines from an atom mean…', correct: 'only certain energy jumps are allowed, each giving a photon with E = hf equal to that gap', wrong: ['the atom emits all frequencies equally at all times', 'electrons in the atom have no energy', 'the speed of light in vacuum is quantized'], why: 'Allowed standing-wave states have a discrete set of energies. A jump of size ΔE emits one frequency, f = ΔE/h, so you see a line.', hints: ['What has to match the gap between two allowed levels?'] },
          { q: 'The uncertainty principle is best heard as…', correct: 'a limit on how sharp certain pairs of properties (such as position and momentum) can be at the same time', wrong: ['a proof that science is impossible', 'a statement only about ordinary thermometer error', 'a restatement of Newton’s third law'], why: 'A wave bunched in space cannot be a single pure wavelength, so a small Δx comes with a larger Δp. That is a property of quantum states, not a claim that knowledge in general is hopeless, and not a lab-technique footnote.', hints: ['Which two quantities appear together in Δx Δp ≥ ħ/2?'] },
          { q: 'Classical physics remains the right tool for a tractor and a barn door because…', correct: 'the tractor’s de Broglie wavelength is unimaginably small compared with everyday sizes', wrong: ['quantum ideas have been shown to be false', 'atoms do not exist in farm equipment', 'relativity repealed Newton for all speeds, including driveway speeds'], why: 'λ = h/p is tiny when p is huge. Wave effects have nothing to interfere around at barn-door scales, so Newton is an excellent approximation. Quantum theory is still the deeper theory; this is the correspondence of the large-p limit.', hints: ['Compute, in your head, whether h/p for a 1000 kg object at 10 m/s could be anything like a meter.'] },
        ]) },
      { id: 'phy-u7-order', title: 'Which theory when', kind: 'mc',
        gen: mcPool([
          { q: 'You are designing a goat-pen gate hinge. The right first tool is…', correct: 'Newtonian mechanics', wrong: ['the full general-relativistic field equations', 'a photoelectric threshold calculation only', 'a Boolean XOR gate only'], why: 'A hinge is everyday masses and everyday speeds. Newton (and statics) is the tool. GR, photon thresholds, and digital logic are the wrong first move.', hints: ['Is the hinge’s de Broglie wavelength, or its spacetime curvature, something you will notice?'] },
          { q: 'You need the energy of the photons in a laser level. The right relation is…', correct: 'the quantum relation E = hf (or E = hc/λ)', wrong: ['statics of a truss, with no role for frequency', 'a livestock FAMACHA score', 'Ohm’s law for a resistor, with no role for photons'], why: 'A laser is a device that produces photons of a definite frequency. Their energy is E = hf. Trusses, FAMACHA, and resistors are other chapters.', hints: ['Which formula in this track is about energy per photon?'] },
          { q: 'You need a map fix from GPS satellites. You should remember that…', correct: 'both special and general relativistic clock corrections are built into the system', wrong: ['only Boolean algebra sets the tick rate', 'photons have no energy in orbit', 'Newton already includes γ and gravitational time dilation under another name'], why: 'GPS is the everyday engineering example of both SR (moving clocks) and GR (higher clocks). That does not mean you use GR to hang a gate.', hints: ['Which two relativity effects did the previous unit apply to satellite clocks?'] },
          { q: 'An electron microscope can resolve much smaller detail than a visible-light microscope mainly because…', correct: 'the electrons can have a much shorter de Broglie wavelength than visible light', wrong: ['electrons travel at speed c always, so their wavelength is infinite', 'Newton’s third law fails for electrons', 'Planck’s constant is zero inside a microscope'], why: 'Resolving power is limited by wavelength. λ = h/p can be made very small for electrons with enough momentum, smaller than a few-hundred-nanometer light wave.', hints: ['What sets the smallest feature a wave can sharply image?'] },
        ]) },
    ],
  },
];

module.exports = buildTrack(reg.get('physics'), units);
