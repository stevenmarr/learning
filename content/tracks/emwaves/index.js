'use strict';
const { buildTrack } = require('../../lib/trackContent');
const { fmt, qty, ans, mcPool } = require('../../helpers');
const { byId: reg } = require('../registry');
const C = 3e8;

const units = [
  {
    num: 1, slug: 'maxwell-waves', title: 'Maxwell’s Equations → EM Waves',
    blurb: 'Changing E and B fields sustain each other and travel at c — light as electromagnetism.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain, in plain words, how a changing electric field and a changing magnetic field can keep each other going as a wave.</li>
<li>State that this wave travels at $c=1/\sqrt{\mu_0\epsilon_0}\approx 3.00\times10^8\ \mathrm{m/s}$ in vacuum, and that light is this wave.</li>
<li>Use $T=1/f$ with units, and describe a plane wave’s $\mathbf E$, $\mathbf B$, and travel direction as a mutually perpendicular triad.</li>
</ul>
<h2>Hook</h2>
<p>A wireless mic pack on a speaker, or a video hop from a camera to a recorder across a barn, is not sending sound through the air. Sound is a pressure wave, and it is slow. The radio link is an electromagnetic wave — the same family as light, at a much lower frequency. This unit is the “why a wave can travel through empty space at all” story.</p>
<h2>Intuition</h2>
<p>A changing magnetic field makes an electric field. That is Faraday’s law, and it is how a generator works: move a magnet near a coil, and a voltage appears.</p>
<p>Maxwell noticed a missing piece in the other direction. A changing electric field makes a magnetic field, even when there is no ordinary current in a wire. (A steady current also makes a magnetic field; that part was already known.)</p>
<p>Put the two together and something remarkable happens. A wiggling electric field makes a wiggling magnetic field just ahead of it; that magnetic field makes a wiggling electric field a little farther on; and the pair runs away through space. No air is required. No “ether” is required. Empty space is enough.</p>
<p>The speed that falls out of the electric and magnetic constants of vacuum is not some new number. It is $c$, the speed of light. That is the “aha”: light <em>is</em> this electromagnetic wave, just at a very high frequency. Radio, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays are one family.</p>
<p>In a simple traveling plane wave, the electric field, the magnetic field, and the direction of travel are three mutually perpendicular directions. The wave is <strong>transverse</strong>: the fields oscillate sideways, not along the direction of travel.</p>
<h2>Formal ideas</h2>
<p>In vacuum the wave speed is</p>
$$c=\frac{1}{\sqrt{\mu_0\epsilon_0}}\approx 3.00\times10^8\ \mathrm{m/s}$$
<p>Here $\epsilon_0$ (epsilon-zero) is the electric constant of vacuum, and $\mu_0$ (mu-zero) is the magnetic constant of vacuum. You do not need to memorize their separate values for this course, but you should recognize that $c$ is fixed by electromagnetism, not by a property of air.</p>
<p>A wave’s <strong>frequency</strong> $f$ is the number of cycles per second, in hertz (Hz). The <strong>period</strong> $T$ is the time for one cycle:</p>
$$T=\frac{1}{f}$$
<p>If $f=1\times10^6\ \mathrm{Hz}$ (one megahertz), then $T=1\times10^{-6}\ \mathrm{s}$ (one microsecond). In vacuum, every EM wave — radio or light — travels at the same $c$. Frequency and wavelength still trade off, which is the next unit’s main equation, $c=f\lambda$.</p>
<div class="example"><h3>Worked example 1 — period from a radio frequency</h3>
<p>An FM signal has frequency $f=100\ \mathrm{MHz}$. Find the period $T$.</p>
<ol class="steps">
<li>Convert units first: $100\ \mathrm{MHz}=100\times10^6\ \mathrm{Hz}=1.00\times10^8\ \mathrm{Hz}$.</li>
<li>$T=1/f=1/(1.00\times10^8)=1.00\times10^{-8}\ \mathrm{s}$, which is $10\ \mathrm{ns}$ (ten nanoseconds).</li>
<li>Sanity: a higher frequency means a shorter period. AM radio (around $1\ \mathrm{MHz}$) has $T=1\ \mu\mathrm{s}$, a hundred times longer, which matches the hundred-times-smaller frequency.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — how far in one microsecond</h3>
<p>How far does an EM wave travel in vacuum (or in air, to an excellent approximation) in $1.00\ \mu\mathrm{s}$?</p>
<ol class="steps">
<li>$1.00\ \mu\mathrm{s}=1.00\times10^{-6}\ \mathrm{s}$.</li>
<li>Distance $=c\,t=(3.00\times10^8)(1.00\times10^{-6})=300\ \mathrm{m}$.</li>
<li>This “$300\ \mathrm{m}$ per microsecond” rule of thumb is worth remembering. It is the same for a wireless mic and for a visible light flash, because both travel at $c$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking a radio signal needs air, the way sound does. Fix: EM waves travel through vacuum at $c$. Air is almost vacuum for this purpose; walls and hills are a later (propagation) story.</li>
<li>Confusing $c$ with the speed of sound (about $340\ \mathrm{m/s}$). Fix: light and radio are about a million times faster than sound.</li>
<li>Mixing up the direction the wave travels with the direction $\mathbf E$ oscillates. Fix: the wave is transverse. $\mathbf E$ and $\mathbf B$ are sideways, and perpendicular to each other too.</li>
<li>Forgetting to convert MHz or µs before using $T=1/f$ or $d=ct$. Fix: $1\ \mathrm{MHz}=10^6\ \mathrm{Hz}$, $1\ \mu\mathrm{s}=10^{-6}\ \mathrm{s}$.</li>
</ul></div>
<ul class="takeaways">
<li>A changing $E$ makes a $B$, a changing $B$ makes an $E$, and the pair travels as a wave at $c$.</li>
<li>Light is an electromagnetic wave. Radio is the same physics at a lower frequency.</li>
<li>$T=1/f$. In a plane wave, $\mathbf E$, $\mathbf B$, and the travel direction form a perpendicular triad.</li>
</ul>`,
    problems: [
      { id: 'em-u1-mc', title: 'Concept check: Maxwell waves', kind: 'mc',
        gen: mcPool([
          { q: 'In vacuum, electromagnetic waves travel at…', correct: 'c ≈ 3×10⁸ m/s, the same speed as light', wrong: ['the speed of sound, about 340 m/s', 'whatever speed the antenna operator chooses', 'zero until someone looks at them'], why: 'Maxwell’s constants fix c, and that value matches the measured speed of light. Radio, microwaves, and visible light all travel at c in vacuum.', hints: ['Is a radio wave a different kind of thing from light, or the same family?'] },
          { q: 'In a plane EM wave, the electric field, the magnetic field, and the travel direction…', correct: 'are mutually perpendicular (the wave is transverse)', wrong: ['all three point along the travel direction', 'exist only inside metal wires', 'are scalar pressures, like sound'], why: 'A plane EM wave is transverse: E and B oscillate sideways and at right angles to each other and to the direction the wave travels.', hints: ['“Transverse” means the oscillation is sideways to the travel direction.'] },
          { q: 'The formula c = 1/√(μ₀ε₀) is telling you that…', correct: 'the speed of light is fixed by the electric and magnetic constants of vacuum', wrong: ['gravity sets the speed of light', 'c depends on how loud the transmitter is', 'c is infinite in vacuum'], why: 'ε₀ and μ₀ are electromagnetic constants. Their combination is c. That is the unification: optics and radio share one speed.', hints: ['Which two constants appear under the square root?'] },
          { q: 'A wireless video link across a barn is, at root, …', correct: 'an electromagnetic wave, not a sound wave in air', wrong: ['a sound wave that happens to travel at c', 'a steady DC current in the air', 'a beam that cannot exist unless the barn is filled with water'], why: 'The mic or video pack launches a radio-frequency EM wave. It does not need air the way speech does, and it travels at about c, not at the speed of sound.', hints: ['Does the signal die in a vacuum? Sound would. Radio would not.'] },
        ]) },
      { id: 'em-u1-period', title: 'Period from frequency', kind: 'numeric',
        gen(r) {
          const f = r.pick([1e6, 2e6, 5e6, 1e8]);
          return {
            prompt: String.raw`A radio wave has frequency ${qty(f, 'Hz')}. Find the period $T=1/f$. Enter $T$ in seconds.`,
            answers: [ans('T', 'T', 1 / f, 's')],
            hints: ['Period is the time for one cycle: T = 1/f, with f in hertz (1/s). A megahertz (10⁶ Hz) has a period of one microsecond.'],
            solution: String.raw`<ol class="steps"><li>$T=1/f=1/${fmt(f)}=${fmt(1 / f)}\ \text{s}$.</li></ol>`,
          };
        } },
      { id: 'em-u1-distance', title: 'Distance in a given time', kind: 'numeric',
        gen(r) {
          const t_us = r.pick([0.5, 1, 2, 5, 10]);
          const t = t_us * 1e-6;
          const d = C * t;
          return {
            prompt: String.raw`An electromagnetic wave travels in vacuum (or air) for ${qty(t_us, 'µs')}. Using $c=3.00\times10^8\ \mathrm{m/s}$, how far does it go? Enter the distance in meters.`,
            answers: [ans('d', 'd', d, 'm')],
            hints: [
              String.raw`Convert microseconds to seconds first: $1\ \mu\mathrm{s}=10^{-6}\ \mathrm{s}$. Then distance $=c t$. A useful check: $1\ \mu\mathrm{s}$ is $300\ \mathrm{m}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$t=${fmt(t_us)}\times10^{-6}\ \text{s}$.</li><li>$d=ct=(3.00\times10^8)(${fmt(t)})=${fmt(d)}\ \text{m}$.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 2, slug: 'spectrum', title: 'The Electromagnetic Spectrum',
    blurb: 'c=fλ across radio, microwave, IR, visible, UV, X-ray, gamma — one physics, many bands.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use $c=f\lambda$ in vacuum, including unit conversions among Hz, MHz, GHz, m, cm, and nm.</li>
<li>Place radio, microwave, infrared, visible, ultraviolet, X-ray, and gamma rays on one continuum.</li>
<li>Connect higher frequency (shorter wavelength) to higher energy per photon, without confusing that with total beam power.</li>
</ul>
<h2>Hook</h2>
<p>FM radio, a UHF wireless mic, a $2.4\ \mathrm{GHz}$ video link, a heat lamp, a work light, and a medical X-ray look like different inventions. They are one wave, labeled in bands. The single relation that ties every band together is $c=f\lambda$.</p>
<h2>Intuition</h2>
<p>A wave’s frequency and wavelength are not independent. In vacuum they trade off so their product is always $c$. Pack the crests closer together (shorter $\lambda$) and more of them pass you each second (higher $f$). Stretch the wave out, and the frequency drops.</p>
<p>Radio waves can be meters long, which is why an FM antenna is a sizable metal rod. Visible light has a wavelength of a few hundred nanometers — far too short to “see” as a spatial ripple with your eye, but the same equation still holds. X-rays and gamma rays are shorter still.</p>
<p>Photon energy, from the physics track, rises with frequency: $E=hf$. An X-ray photon is individually much more energetic than a radio photon. A radio transmitter can still be high power, because it can emit <em>many</em> low-energy photons. Power and energy-per-photon are different ideas, just as brightness and color were in the photon unit.</p>
<h2>Formal ideas</h2>
<p>In vacuum (and in air, to a very good approximation for radio and light),</p>
$$c=f\lambda \qquad\Rightarrow\qquad f=\frac{c}{\lambda},\quad \lambda=\frac{c}{f}$$
<p>Use $c=3.00\times10^8\ \mathrm{m/s}$, $f$ in hertz, and $\lambda$ in meters. Common prefixes: $1\ \mathrm{MHz}=10^6\ \mathrm{Hz}$, $1\ \mathrm{GHz}=10^9\ \mathrm{Hz}$, $1\ \mathrm{nm}=10^{-9}\ \mathrm{m}$, $1\ \mathrm{cm}=10^{-2}\ \mathrm{m}$.</p>
<table class="tbl"><thead><tr><th>Band (rough)</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Radio / microwave</td><td>Broadcast, wireless mics, Wi‑Fi, video links, radar, ovens</td></tr>
<tr><td>Infrared</td><td>Heat radiation, remotes, night cameras</td></tr>
<tr><td>Visible</td><td>Human vision, about $400$–$700\ \mathrm{nm}$</td></tr>
<tr><td>Ultraviolet</td><td>Sunburn, some sterilization (handle with care)</td></tr>
<tr><td>X-ray / gamma</td><td>Medical imaging and nuclear processes; shielding matters</td></tr>
</tbody></table>
<p>The band names are labels on one continuum, not different “kinds of stuff.”</p>
<div class="example"><h3>Worked example 1 — FM radio</h3>
<p>An FM station transmits at $f=100\ \mathrm{MHz}$. Find the vacuum wavelength.</p>
<ol class="steps">
<li>$100\ \mathrm{MHz}=100\times10^6\ \mathrm{Hz}=1.00\times10^8\ \mathrm{Hz}$.</li>
<li>$\lambda=c/f=(3.00\times10^8)/(1.00\times10^8)=3.00\ \mathrm{m}$.</li>
<li>A meter-scale antenna is in the right neighborhood for this band, which is a preview of the antenna unit.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — Wi‑Fi and visible light</h3>
<p>Find $\lambda$ for $2.40\ \mathrm{GHz}$ Wi‑Fi, and $f$ for $500\ \mathrm{nm}$ green-ish light.</p>
<ol class="steps">
<li>$2.40\ \mathrm{GHz}=2.40\times10^9\ \mathrm{Hz}$. Then $\lambda=(3.00\times10^8)/(2.40\times10^9)=0.125\ \mathrm{m}=12.5\ \mathrm{cm}$.</li>
<li>For light: $\lambda=500\ \mathrm{nm}=5.00\times10^{-7}\ \mathrm{m}$, so $f=(3.00\times10^8)/(5.00\times10^{-7})=6.00\times10^{14}\ \mathrm{Hz}$.</li>
<li>Same equation, wildly different scales. The $12.5\ \mathrm{cm}$ Wi‑Fi wave is why a laptop antenna can be short. The light wave is thousands of times shorter than a hair’s width.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Leaving $f$ in MHz (or GHz) while $c$ is in m/s. Fix: convert to hertz first. $100$ in the denominator, without $10^6$, gives a nonsense $3000\ \mathrm{km}$ “FM wave.”</li>
<li>Thinking different bands are different kinds of wave. Fix: one physics, different $f$ and $\lambda$.</li>
<li>Halving $\lambda$ and forgetting that $f$ must double (because $c$ is fixed). Fix: $c=f\lambda$ is a product constraint.</li>
<li>Confusing a high-power radio transmitter with “dangerous high-energy photons.” Fix: radio photons are low energy each; X-ray photons are not.</li>
</ul></div>
<ul class="takeaways">
<li>$c=f\lambda$ in vacuum for every band.</li>
<li>Higher $f$ means shorter $\lambda$ and more energy per photon.</li>
<li>Band names are labels on one continuum. Convert prefixes before you compute.</li>
</ul>`,
    problems: [
      { id: 'em-u2-lambda', title: 'Wavelength from f', kind: 'numeric',
        gen(r) {
          const f = r.pick([1e6, 3e6, 1e8, 2.4e9]);
          return {
            prompt: String.raw`An electromagnetic wave travels in vacuum at frequency ${qty(f, 'Hz')}. Using $c=3.00\times10^8\ \mathrm{m/s}$, find the wavelength $\lambda=c/f$. Enter $\lambda$ in meters.`,
            answers: [ans('l', '\\lambda', C / f, 'm')],
            hints: ['λ = c/f. Keep f in hertz (not MHz or GHz) if c is in m/s. A 100 MHz wave should come out near 3 m; a 2.4 GHz wave near 12.5 cm.'],
            solution: String.raw`<ol class="steps"><li>$\lambda=c/f=(3.00\times10^8)/${fmt(f)}=${fmt(C / f)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'em-u2-f', title: 'Frequency from λ', kind: 'numeric',
        gen(r) {
          const lam = r.pick([0.01, 0.12, 0.125, 3, 1500]);
          return {
            prompt: String.raw`An electromagnetic wave has vacuum wavelength ${qty(lam, 'm')}. Using $c=3.00\times10^8\ \mathrm{m/s}$, find the frequency $f=c/\lambda$. Enter $f$ in hertz.`,
            answers: [ans('f', 'f', C / lam, 'Hz')],
            hints: ['f = c/λ, with λ in meters. A 3 m wave is 100 MHz; a 0.125 m wave is 2.4 GHz.'],
            solution: String.raw`<ol class="steps"><li>$f=c/\lambda=(3.00\times10^8)/${fmt(lam)}=${fmt(C / lam)}\ \text{Hz}$.</li></ol>`,
          };
        } },
      { id: 'em-u2-vis', title: 'Visible wavelength order', kind: 'mc',
        gen: mcPool([
          { q: 'Visible wavelengths are about…', correct: 'hundreds of nanometers (roughly 400–700 nm)', wrong: ['kilometers', 'only femtometers', 'exactly 1 meter in every case'], why: 'Human vision occupies a thin slice of the spectrum around a few hundred nanometers. Radio is much longer; gamma rays are much shorter.', hints: ['Think of the 500 nm green-ish example from the lesson.'] },
          { q: 'If you halve the vacuum wavelength of an EM wave, its frequency…', correct: 'doubles, because c is fixed', wrong: ['halves as well', 'stays the same', 'becomes equal to c'], why: 'c = fλ, and c does not change in vacuum. Half the wavelength means twice the frequency, and each photon is then twice as energetic.', hints: ['c = fλ is a product. If one factor halves, what happens to the other?'] },
          { q: 'Compared with a radio photon, an X-ray photon…', correct: 'is much more energetic, because its frequency is much higher', wrong: ['is always less energetic', 'has exactly the same energy in every case', 'is a sound wave, not an EM wave'], why: 'E = hf. X-rays sit at far higher frequency than radio, so each X-ray photon carries far more energy. A radio transmitter’s high power comes from many low-energy photons.', hints: ['Which way does energy per photon go as frequency rises?'] },
          { q: 'A 2.4 GHz video link and a 500 nm work light…', correct: 'obey the same relation c = fλ; they simply occupy different bands', wrong: ['are different kinds of wave with different vacuum speeds', 'cannot both be electromagnetic', 'must have the same wavelength'], why: 'One family, one vacuum speed c, different frequencies. The video link’s wavelength is about 12.5 cm; the light’s is 500 nm.', hints: ['Are band names different physics, or labels on one continuum?'] },
        ]) },
    ],
  },
  {
    num: 3, slug: 'polarization-intensity', title: 'Polarization, Intensity & the Inverse-Square Idea',
    blurb: 'Linear polarization, Malus’s law idea, and why intensity falls with distance from a point source.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe polarization as the direction of the oscillating electric field, and use Malus’s law $I=I_0\cos^2\theta$.</li>
<li>Define intensity as power per area, and use the inverse-square law for an isotropic point source.</li>
<li>Avoid the two classic slips: $\cos\theta$ instead of $\cos^2\theta$, and $1/r$ instead of $1/r^2$.</li>
</ul>
<h2>Hook</h2>
<p>Polarized sunglasses cut glare off a wet driveway. A camera filter can do the same over a pond in a shot. And a work light looks dimmer as you walk it farther across the yard — not because the lamp “got weaker,” but because the same power is painted over a larger sphere. Those are the two ideas in this unit: the <em>direction</em> of $\mathbf E$, and the <em>strength</em> of the wave as power per area.</p>
<h2>Intuition</h2>
<p>The electric field in a wave oscillates in some direction. That direction is the <strong>polarization</strong>. A linear polarizer is a gate: it lets through the component of $\mathbf E$ along its axis and blocks the rest (ideally).</p>
<p>If the light is already polarized and you rotate a second gate by an angle $\theta$ relative to that polarization, only a cosine-sized piece of the field gets through. Intensity — power per area — depends on the <em>square</em> of the field, so the passed intensity goes as $\cos^2\theta$. That is Malus’s law. At $\theta=90^\circ$, $\cos 90^\circ=0$, so an ideal polarizer crossed with the incoming polarization lets nothing through.</p>
<p><strong>Intensity</strong> $I$ is how much power hits a patch of area, in watts per square meter. For a small source that sprays energy equally in all directions (an <strong>isotropic</strong> point source), the same total power $P$ is spread over a sphere of area $4\pi r^2$. Double the distance and the sphere has four times the area, so each patch gets one-fourth the intensity. That is the inverse-square law. A tight flashlight beam is not isotropic, so this $1/r^2$ story is a starting model, not a claim about every lamp.</p>
<h2>Formal ideas</h2>
<p>Malus’s law, for already-polarized light through an ideal linear polarizer:</p>
$$I=I_0\cos^2\theta$$
<p>Here $I_0$ is the incident intensity, $I$ is the intensity after the polarizer, and $\theta$ is the angle between the incoming polarization and the polarizer’s axis.</p>
<p>For an isotropic point source of power $P$ at distance $r$,</p>
$$I=\frac{P}{4\pi r^2}$$
<p>If you change distance from $r$ to $k r$, the intensity is divided by $k^2$.</p>
<div class="example"><h3>Worked example 1 — Malus at $60^\circ$</h3>
<p>Polarized light of intensity $I_0$ meets an ideal polarizer at $\theta=60^\circ$. What fraction $I/I_0$ gets through?</p>
<ol class="steps">
<li>$\cos 60^\circ=1/2$.</li>
<li>Malus uses the square: $I/I_0=\cos^2 60^\circ=(1/2)^2=1/4$.</li>
<li>A common mistake is to stop at $1/2$. The field is halved; the intensity, which depends on the square of the field, is quartered.</li>
<li>Checks: $\theta=0^\circ$ gives $I=I_0$; $\theta=90^\circ$ gives $I=0$; $\theta=45^\circ$ gives $I=I_0/2$.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — walking away from a lamp</h3>
<p>An isotropic work light has intensity $18\ \mathrm{W/m}^2$ at $2.0\ \mathrm{m}$. What is the intensity at $6.0\ \mathrm{m}$?</p>
<ol class="steps">
<li>The distance grew by a factor $k=6.0/2.0=3$.</li>
<li>Intensity is divided by $k^2=9$.</li>
<li>So $I=18/9=2.0\ \mathrm{W/m}^2$.</li>
<li>If you had divided by $3$ instead of $9$, that would be a $1/r$ slip, not $1/r^2$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using $\cos\theta$ instead of $\cos^2\theta$ in Malus’s law. Fix: intensity follows the square of the field. At $60^\circ$ the factor is $1/4$, not $1/2$.</li>
<li>Thinking a $90^\circ$ polarizer still passes “half.” Fix: $\cos 90^\circ=0$, so an ideal crossed polarizer passes nothing.</li>
<li>Using $1/r$ instead of $1/r^2$ for an isotropic source. Fix: sphere area grows as $r^2$, so intensity falls as $1/r^2$.</li>
<li>Treating every flashlight or antenna as an isotropic point source. Fix: $P/(4\pi r^2)$ assumes energy sprayed equally all ways. Beams and dishes concentrate energy.</li>
</ul></div>
<ul class="takeaways">
<li>Polarization is the direction of $\mathbf E$. A polarizer is a direction gate.</li>
<li>Malus: $I=I_0\cos^2\theta$.</li>
<li>Intensity is power per area. An isotropic point source follows $I\propto 1/r^2$.</li>
</ul>`,
    problems: [
      { id: 'em-u3-malus', title: 'Malus factor', kind: 'numeric',
        gen(r) {
          const th = r.pick([0, 30, 45, 60, 90]);
          const factor = Math.cos(th * Math.PI / 180) ** 2;
          return {
            prompt: String.raw`Already-polarized light of intensity $I_0$ meets an ideal linear polarizer at an angle $\theta=${th}^\circ$ to that polarization. Using Malus’s law $I=I_0\cos^2\theta$, find the factor $I/I_0$. Enter the factor as a decimal or a fraction.`,
            answers: [ans('k', 'I/I_0', factor, '')],
            hints: ['Square the cosine of the angle. At 60°, cos = 1/2, so the factor is 1/4, not 1/2. At 90° the factor is 0.'],
            solution: String.raw`<ol class="steps"><li>$\cos(${th}^\circ)$ squared is $I/I_0=${fmt(factor)}$.</li></ol>`,
          };
        } },
      { id: 'em-u3-r2', title: 'Inverse-square scale', kind: 'numeric',
        gen(r) {
          const k = r.pick([2, 3, 4]);
          return {
            prompt: String.raw`An isotropic point source is moved farther away by a factor of ${k} (the new distance is ${k} times the old distance). By what factor does the intensity fall? Enter the divisor (for example, enter 4 if the intensity is divided by 4).`,
            answers: [ans('d', 'd', k * k, '')],
            hints: ['Intensity falls as 1/r². If r is multiplied by k, I is divided by k². Doubling distance means a factor of 4, not 2.'],
            solution: String.raw`<ol class="steps"><li>The scale factor is $k^2=${k}^2=${k * k}$. Intensity is divided by ${k * k}.</li></ol>`,
          };
        } },
      { id: 'em-u3-intensity', title: 'Intensity at a new distance', kind: 'numeric',
        gen(r) {
          const I1 = r.pick([12, 18, 20, 36]);
          const r1 = r.pick([1, 2]);
          const k = r.pick([2, 3]);
          const r2 = r1 * k;
          const I2 = I1 / (k * k);
          return {
            prompt: String.raw`An isotropic work light produces an intensity of ${qty(I1, 'W/m²')} at a distance of ${qty(r1, 'm')}. Find the intensity at ${qty(r2, 'm')}. Enter the intensity in W/m².`,
            answers: [ans('I', 'I', I2, 'W/m²')],
            hints: [
              String.raw`The distance grew by $k=${k}$. Divide the original intensity by $k^2=${k * k}$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$k=${fmt(r2)}/${fmt(r1)}=${k}$, so $I_2=I_1/k^2=${fmt(I1)}/${k * k}=${fmt(I2)}\ \text{W/m}^2$.</li></ol>`,
          };
        } },
      { id: 'em-u3-mc', title: 'Concept check: polarization', kind: 'mc',
        gen: mcPool([
          { q: 'At θ = 90° in Malus’s law, an ideal polarizer passes…', correct: 'zero intensity', wrong: ['the full incident intensity I0', 'an infinite intensity', 'an intensity equal to c'], why: 'cos 90° = 0, so cos² 90° = 0. A crossed ideal polarizer extinguishes already-polarized light.', hints: ['What is cos 90°?'] },
          { q: 'Polarization of an EM wave refers primarily to…', correct: 'the orientation of the oscillating electric field', wrong: ['the polarity of a battery in the transmitter', 'the temperature of the wave', 'the mass of a photon'], why: 'By definition, linear polarization is the direction along which E oscillates. A polarizer is a gate for that direction.', hints: ['Which field of the wave is a polarizing filter acting on?'] },
          { q: 'You double your distance from an isotropic point source. The intensity…', correct: 'falls to one-fourth', wrong: ['falls to one-half', 'stays the same', 'quadruples'], why: 'I ∝ 1/r². Doubling r multiplies the area of the sphere by 4, so each patch of area gets 1/4 of the intensity.', hints: ['Inverse-square means a factor of k², and k = 2.'] },
          { q: 'Malus’s law uses cos²θ, not cos θ, because…', correct: 'intensity depends on the square of the electric field, and only the cosine component of E passes', wrong: ['angles must always be squared in physics', 'the speed c is squared in vacuum', 'polarizers double every angle'], why: 'The passed field is E0 cosθ. Intensity goes as the square of the field, so I goes as cos²θ.', hints: ['What happens to intensity if you cut the field in half?'] },
        ]) },
    ],
  },
  {
    num: 4, slug: 'antennas', title: 'Antennas & Radiation (Engineering View)',
    blurb: 'Accelerating charges radiate; antennas couple circuits to waves; wavelength sets size scale.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Explain why a steady DC current does not launch a radio wave, and why an oscillating current can.</li>
<li>Compute $\lambda=c/f$ and a $\lambda/4$ or $\lambda/2$ antenna length for a given frequency, with unit conversions.</li>
<li>Say, in plain words, what “near field” versus “far field” is pointing at, and why Wi‑Fi and wireless-mic antennas are short while AM towers are tall.</li>
</ul>
<h2>Hook</h2>
<p>A lav mic on a speaker often has a short whip, a few centimeters to a couple of decimeters. A $2.4\ \mathrm{GHz}$ video-link antenna can be even shorter. An AM radio tower can be the height of a building. They are all antennas. The size difference is not a fashion choice. It follows from $c=f\lambda$: efficient antennas are a good fraction of a wavelength long, often $\lambda/2$ (a dipole) or $\lambda/4$ (a monopole over a ground).</p>
<h2>Intuition</h2>
<p>A steady current (ordinary DC in a straight wire) makes a steady magnetic field, the way a compass needle twitches near a battery circuit. Nothing is waving in time, so nothing is launched as a traveling radio wave.</p>
<p>To launch a wave, charges must <strong>accelerate</strong>. In a radio transmitter, that usually means current sloshing back and forth at frequency $f$. An <strong>antenna</strong> is the structure that lets those oscillating currents couple to a free-space wave — and, run in reverse, lets a passing wave drive a current into a receiver. For ordinary metal antennas, a good transmitting antenna is also a good receiving antenna (you can use the same stick either way).</p>
<p>Why does size follow wavelength? The current has to have a place to go back and forth in a pattern that matches the wave it is trying to launch. The natural yardstick is $\lambda$. First compute $\lambda=c/f$, then take $\lambda/4$ or $\lambda/2$. High frequency means short $\lambda$ means a short whip. Low frequency means a long $\lambda$ means a tall tower.</p>
<p><strong>Near versus far.</strong> Close to the antenna the fields are messy — a mix of “attached” fields that die off quickly (the <strong>near field</strong>). Farther away, the traveling wave dominates and, in a small region, looks like the plane wave of Unit 1 (the <strong>far field</strong>). Communication links usually care about the far field. “A few wavelengths away” is a rough border, not a hard wall.</p>
<p>Air is almost vacuum for radio speed: $c$ is still about $3.00\times10^8\ \mathrm{m/s}$. Indoor antennas are not short because “$c$ got smaller inside.” They are short because the frequency is high.</p>
<h2>Formal ideas</h2>
<p>Vacuum (or air) wavelength: $\lambda=c/f$, with $c=3.00\times10^8\ \mathrm{m/s}$ and $f$ in hertz. Then a quarter-wave length is</p>
$$L_{\lambda/4}=\frac{\lambda}{4}=\frac{c}{4f}$$
<p>A half-wave dipole is twice that, $L_{\lambda/2}=c/(2f)$. Real antennas are tweaked a little for the metal, the coating, and the surroundings; these formulas are the first-cut size scale, not a machine-shop print.</p>
<div class="example"><h3>Worked example 1 — a UHF wireless mic</h3>
<p>A wireless microphone operates at $f=500\ \mathrm{MHz}$. Find $\lambda$ and a $\lambda/4$ whip length in air.</p>
<ol class="steps">
<li>$500\ \mathrm{MHz}=5.00\times10^8\ \mathrm{Hz}$.</li>
<li>$\lambda=c/f=(3.00\times10^8)/(5.00\times10^8)=0.60\ \mathrm{m}$.</li>
<li>$\lambda/4=0.60/4=0.15\ \mathrm{m}=15\ \mathrm{cm}$.</li>
<li>A short whip on a bodypack is in the right ballpark. You now see why “UHF” and “small antenna” go together.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — a $2.4\ \mathrm{GHz}$ video link, and AM for contrast</h3>
<p>Compare $2.40\ \mathrm{GHz}$ and $1.00\ \mathrm{MHz}$ (AM-ish) quarter-wave lengths.</p>
<ol class="steps">
<li>$2.40\ \mathrm{GHz}=2.40\times10^9\ \mathrm{Hz}$, so $\lambda=(3.00\times10^8)/(2.40\times10^9)=0.125\ \mathrm{m}$, and $\lambda/4=3.13\ \mathrm{cm}$. A tiny antenna makes sense.</li>
<li>$1.00\ \mathrm{MHz}=1.00\times10^6\ \mathrm{Hz}$, so $\lambda=300\ \mathrm{m}$, and $\lambda/4=75\ \mathrm{m}$. That is why AM towers are huge.</li>
<li>Same formula both times. Frequency is the only thing that changed the size.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking a battery and a straight DC wire “broadcast” the way an RF antenna does. Fix: radiation of a traveling wave needs time-varying current (accelerating charges).</li>
<li>Computing $\lambda/4$ without converting MHz or GHz to hertz. Fix: $500\ \mathrm{MHz}$ is $5.00\times10^8\ \mathrm{Hz}$, not $500$.</li>
<li>Assuming $c$ is much smaller indoors, and that is why Wi‑Fi antennas are short. Fix: air ≈ vacuum for the speed; the antennas are short because $f$ is in the gigahertz.</li>
<li>Treating $\lambda/4$ as a precision length you must hit to the millimeter. Fix: it is the scale. Real designs trim a little.</li>
</ul></div>
<ul class="takeaways">
<li>Oscillating (accelerating) charges radiate. A steady DC current does not launch a radio wave.</li>
<li>Size follows wavelength: first $\lambda=c/f$, then a fraction such as $\lambda/4$ or $\lambda/2$.</li>
<li>Far from the antenna, the wave looks locally like a plane EM wave. The same antenna works for sending and for receiving in ordinary use.</li>
</ul>`,
    problems: [
      { id: 'em-u4-quarter', title: 'Quarter-wave length', kind: 'numeric',
        gen(r) {
          const f = r.pick([1e6, 1e8, 1.5e8, 5e8, 3e8, 2.4e9]);
          const L = (C / f) / 4;
          return {
            prompt: String.raw`Find an approximate quarter-wave antenna length $L=\lambda/4$ for a frequency of ${qty(f, 'Hz')} in air (use $c=3.00\times10^8\ \mathrm{m/s}$, then divide $\lambda=c/f$ by 4). Enter $L$ in meters.`,
            answers: [ans('L', 'L', L, 'm')],
            hints: ['First λ = c/f with f in hertz. Then divide that wavelength by 4. 500 MHz should give 0.15 m; 2.4 GHz should give about 0.031 m.'],
            solution: String.raw`<ol class="steps"><li>$\lambda=c/f=(3.00\times10^8)/${fmt(f)}=${fmt(C / f)}\ \text{m}$.</li><li>$L=\lambda/4=${fmt(L)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'em-u4-half', title: 'Half-wave dipole', kind: 'numeric',
        gen(r) {
          const fMHz = r.pick([100, 200, 400, 500, 600]);
          const f = fMHz * 1e6;
          const L = (C / f) / 2;
          return {
            prompt: String.raw`A half-wave dipole is to be cut for ${qty(fMHz, 'MHz')} in air. Using $c=3.00\times10^8\ \mathrm{m/s}$, find $L=\lambda/2$. Enter $L$ in meters.`,
            answers: [ans('L', 'L', L, 'm')],
            hints: [
              String.raw`Convert MHz to hertz by multiplying by $10^6$. Then $\lambda=c/f$ and $L=\lambda/2=c/(2f)$.`,
            ],
            solution: String.raw`<ol class="steps"><li>$f=${fmt(fMHz)}\times10^6=${fmt(f)}\ \text{Hz}$.</li><li>$L=c/(2f)=${fmt(L)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'em-u4-mc', title: 'Concept check: antennas', kind: 'mc',
        gen: mcPool([
          { q: 'A steady DC current in a straight wire…', correct: 'does not radiate a propagating EM wave the way an RF antenna does', wrong: ['always emits visible light', 'sets the speed of light to zero', 'is identical to a radio broadcast'], why: 'A traveling EM wave needs time-varying currents — accelerating charges. A steady DC magnetic field around a wire is real, but it is not a radio broadcast.', hints: ['What has to wiggle in time to launch a wave?'] },
          { q: 'Wi‑Fi and 2.4 GHz video-link antennas are small mainly because…', correct: 'the wavelength is short at gigahertz frequencies', wrong: ['radio waves do not exist at gigahertz frequencies', 'c is much smaller indoors', 'Ohm’s law forbids large pieces of metal'], why: 'λ = c/f. At 2.4 GHz, λ is 12.5 cm, so λ/4 is about 3 cm. Indoor c is still about 3×10⁸ m/s.', hints: ['Compute λ = c/f at 2.4 GHz before you invent a new value of c.'] },
          { q: 'Far from an antenna, the radiated wave…', correct: 'locally resembles a plane electromagnetic wave', wrong: ['becomes a pure DC field', 'stops carrying energy', 'exists only as sound'], why: 'In the far field the traveling wave dominates, and in a small region it looks like the plane-wave triad of Unit 1.', hints: ['Near field is messy and close; far field is the traveling wave.'] },
          { q: 'AM broadcast towers are huge compared with a wireless-mic whip mainly because…', correct: 'AM wavelengths are much longer, so λ/4 is tens of meters', wrong: ['AM signals travel at the speed of sound', 'wireless mics do not use electromagnetic waves', 'c is larger at AM frequencies'], why: 'At 1 MHz, λ = 300 m and λ/4 = 75 m. At 500 MHz, λ/4 = 15 cm. Same c, different f.', hints: ['Which band has the longer wavelength?'] },
        ]) },
    ],
  },
  {
    num: 5, slug: 'propagation', title: 'Propagation, Reflection & Atmosphere',
    blurb: 'Reflection/refraction ideas, line-of-sight vs skywave (qualitative), and why weather/terrain matter.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe reflection, refraction, diffraction, and multipath in plain words, and give one reason each matters on a real link.</li>
<li>Explain why higher-frequency links (UHF mics, microwave video) usually want a clear line of sight, while some lower-frequency radio can travel in other modes.</li>
<li>Compute a travel time or an extra-path delay using $t=d/c$.</li>
</ul>
<h2>Hook</h2>
<p>A video hop works cleanly across an open field and then dies when a trailer or a hill moves into the path. A wireless mic sounds fine outdoors and gets “sizzly” inside a metal barn. Maxwell’s equations did not break. The wave is bouncing, bending, squeezing through gaps, and arriving by more than one path. That is <strong>propagation</strong>.</p>
<h2>Intuition</h2>
<p><strong>Reflection</strong> is a bounce, like light off a mirror, or radio off a metal barn wall or the ground. <strong>Refraction</strong> is a bend when a wave changes speed at a boundary — light entering water, or radio feeling a change in the air or ionosphere. <strong>Diffraction</strong> is the wave’s ability to leak around an edge. Longer waves (lower frequency) generally diffract more; short waves act more like rays and are easier to shadow.</p>
<p>That last sentence is why a $2.4\ \mathrm{GHz}$ video link can vanish when someone walks in front of the antenna, while a much lower-frequency signal might still slink around the same person. It is also why a hill between a UHF transmitter and a receiver is often a serious problem.</p>
<p><strong>Line of sight, ground wave, skywave.</strong> Many UHF and microwave links (wireless mics, Wi‑Fi, video hops) are essentially line-of-sight: if you cannot see a clear path, the link is unhappy. Some lower-frequency radio can hug the ground (ground wave) or bounce off the ionosphere (skywave), depending on the band and the conditions. You are not expected to memorize ionospheric charts here. The engineering takeaway is: <em>band choice changes the propagation mode.</em></p>
<p><strong>Multipath.</strong> The receiver often hears more than one copy: the direct wave plus a bounce off the barn, the floor, a truck. The copies are delayed, and they can add or cancel as you move a few centimeters, or as something in the room moves. That is a common reason a wireless mic “gets weird” in a reflective space. It is not a bug in Maxwell; it is Maxwell in a room with mirrors.</p>
<p>Optical fiber uses <strong>total internal reflection</strong>: light that tries to leave the glass at a shallow angle is bounced back and stays guided. Rain can fade some microwave links; that is absorption and scattering along the path, another propagation effect.</p>
<h2>Formal ideas</h2>
<p>Travel time in air or vacuum is</p>
$$t=\frac{d}{c}$$
<p>with $c=3.00\times10^8\ \mathrm{m/s}$ and $d$ the path length in meters. An extra reflected path that is $30\ \mathrm{m}$ longer than the direct path arrives</p>
$$\Delta t=\frac{30}{3.00\times10^8}=1.00\times10^{-7}\ \mathrm{s}=100\ \mathrm{ns}$$
<p>later. That delay is tiny by human standards and can still matter to a digital link or to interference between two copies of the same wave.</p>
<div class="example"><h3>Worked example 1 — a bounce delay</h3>
<p>The direct path from a transmitter to a receiver is $40\ \mathrm{m}$. A bounce off a barn wall travels $70\ \mathrm{m}$. How much later does the bounce arrive?</p>
<ol class="steps">
<li>Extra distance $\Delta d=70-40=30\ \mathrm{m}$.</li>
<li>$\Delta t=\Delta d/c=30/(3.00\times10^8)=1.00\times10^{-7}\ \mathrm{s}=100\ \mathrm{ns}$.</li>
<li>The receiver now has two copies, $100\ \mathrm{ns}$ apart. Depending on the frequency and the receiver, they may add, cancel, or smear a pulse.</li>
</ol></div>
<div class="example"><h3>Worked example 2 — crossing a $60\ \mathrm{m}$ barn</h3>
<p>How long does a wireless-mic signal take to cross $60\ \mathrm{m}$ of open air? Does the answer change if you instead use a $2.4\ \mathrm{GHz}$ video hop on the same path?</p>
<ol class="steps">
<li>$t=d/c=60/(3.00\times10^8)=2.00\times10^{-7}\ \mathrm{s}=200\ \mathrm{ns}$.</li>
<li>The travel time is the same for both, because both travel at $c$ in air. Frequency changes the wavelength and the antenna size, and it changes how easily the wave is shadowed, but it does not change $c$.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking radio always needs line of sight, or never does. Fix: it depends on the band. UHF and microwave usually want a clear path; some HF radio can travel by skywave.</li>
<li>Saying a wall “stops $c$” or “changes $c$ to zero.” Fix: a wall may absorb, reflect, or partly transmit. The vacuum speed $c$ is not the thing that went to zero.</li>
<li>Ignoring multipath in metal shops and barns. Fix: extra delayed copies are normal, and they can fade a signal as people or equipment move.</li>
<li>Using the speed of sound for a radio delay. Fix: $t=d/c$ with $c=3.00\times10^8\ \mathrm{m/s}$, not $340\ \mathrm{m/s}$.</li>
</ul></div>
<ul class="takeaways">
<li>Waves reflect, refract, and diffract. Short waves act more like rays and are easier to shadow.</li>
<li>Band choice changes the propagation mode. Multipath is multiple delayed copies, not a failure of Maxwell.</li>
<li>Travel time and extra-path delay use $t=d/c$. Fiber guides light by total internal reflection.</li>
</ul>`,
    problems: [
      { id: 'em-u5-mc', title: 'Concept check: propagation', kind: 'mc',
        gen: mcPool([
          { q: 'Total internal reflection is used in…', correct: 'optical fiber, to keep light guided in the glass', wrong: ['stopping c in vacuum', 'Newtonian gravity on a trailer hitch', 'a Boolean NAND gate with no optics'], why: 'Light that hits the glass–cladding boundary at a shallow enough angle reflects completely and stays in the fiber. That is a propagation trick, not a change in vacuum c.', hints: ['Which everyday technology is a long, thin glass path for light?'] },
          { q: 'Multipath means…', correct: 'multiple delayed copies of a signal arrive at the receiver', wrong: ['there is only one possible path in every room', 'the wave has zero frequency', 'antennas must be superconducting'], why: 'A bounce off a wall or the ground is a second path, with a delay d/c. The copies can add or cancel. Metal barns are famous for this.', hints: ['What happens when a wave can both go directly and bounce off a barn wall?'] },
          { q: 'A hill between a UHF transmitter and a receiver often…', correct: 'blocks or weakens the line-of-sight path', wrong: ['increases the speed of light', 'converts the radio wave into X-rays', 'removes the need for antennas'], why: 'UHF and microwave links behave more like rays. An obstacle in the path is a real problem. The hill does not change c, and it does not turn the signal into X-rays.', hints: ['Do short waves prefer a clear path, or do they happily hug every hillside?'] },
          { q: 'Choosing a radio band matters for a link because…', correct: 'propagation mode and antenna size both change with frequency', wrong: ['Maxwell’s equations fail above 1 MHz', 'every band behaves identically in every terrain', 'only the color of the equipment changes'], why: 'Frequency sets λ, which sets antenna size (Unit 4) and also how ray-like or diffracted the path is, plus whether skywave or ground wave is even on the table.', hints: ['Name two things that change when you move from 1 MHz to 2.4 GHz.'] },
        ]) },
      { id: 'em-u5-delay', title: 'Extra-path delay', kind: 'numeric',
        gen(r) {
          const extra = r.pick([15, 30, 45, 60, 90]);
          const dt = extra / C;
          return {
            prompt: String.raw`A reflected copy of a radio signal travels ${qty(extra, 'm')} farther than the direct path. Using $c=3.00\times10^8\ \mathrm{m/s}$, find how much later the bounce arrives. Enter the delay in seconds.`,
            answers: [ans('t', '\\Delta t', dt, 's')],
            hints: [
              String.raw`The delay is $\Delta t=\Delta d/c$. A $30\ \mathrm{m}$ extra path is $100\ \mathrm{ns}=1.00\times10^{-7}\ \mathrm{s}$. Do not use the speed of sound.`,
            ],
            solution: String.raw`<ol class="steps"><li>$\Delta t=${fmt(extra)}/(3.00\times10^8)=${fmt(dt)}\ \text{s}$.</li></ol>`,
          };
        } },
      { id: 'em-u5-time', title: 'Line-of-sight travel time', kind: 'numeric',
        gen(r) {
          const d = r.pick([30, 60, 90, 150, 300]);
          const t = d / C;
          return {
            prompt: String.raw`A wireless link has a clear line-of-sight path of ${qty(d, 'm')} in air. Using $c=3.00\times10^8\ \mathrm{m/s}$, find the travel time $t=d/c$. Enter $t$ in seconds.`,
            answers: [ans('t', 't', t, 's')],
            hints: ['t = d/c. 300 m is 1 µs; 60 m is 200 ns. The answer does not depend on whether the link is a mic or a video hop, because both travel at c.'],
            solution: String.raw`<ol class="steps"><li>$t=d/c=${fmt(d)}/(3.00\times10^8)=${fmt(t)}\ \text{s}$.</li></ol>`,
          };
        } },
    ],
  },
  {
    num: 6, slug: 'wireless-links', title: 'Wireless Links: Mics, Video & c = fλ',
    blurb: 'A worked RF-link story: from channel frequency to wavelength, antenna size, travel time, and line-of-sight habits.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Turn a wireless-mic or video-link frequency into a wavelength and a sensible $\lambda/4$ antenna length using $c=f\lambda$.</li>
<li>Compute the free-space travel time on a short production path, and recognize that $c$ is the same for both links.</li>
<li>Explain why a microwave video hop is usually fussier about line of sight than a lower-frequency link, even though both are electromagnetic waves.</li>
</ul>
<h2>Hook</h2>
<p>A lav microphone on a speaker and a wireless video hop from a camera to a recorder are two radio links in the same production. The frequencies are chosen so the antennas stay small, the band is usable, and (in the real world) the channel is legal. The physics underneath is still the pair of ideas from the last two units: $c=f\lambda$ for size, and path-and-shadow habits for whether the link actually works across the room or the field.</p>
<h2>Intuition</h2>
<p>Once you know the channel frequency, you already know the wavelength in air: $\lambda=c/f$. That wavelength is the yardstick for the antenna and a hint about propagation. A $500\ \mathrm{MHz}$ mic wave is $60\ \mathrm{cm}$ long; a $2.4\ \mathrm{GHz}$ video wave is $12.5\ \mathrm{cm}$ long. The video antenna can be tiny. The video wave also behaves more like a ray, so a person, a trailer, or a closed door is a more serious shadow.</p>
<p>Travel time on a barn- or church-length path is a few hundred nanoseconds, and it is the <em>same</em> for both links, because both travel at $c$. Frequency does not change the speed in air. It changes the size of the hardware and how easily the path can be blocked or messed up by bounces.</p>
<p>Intensity still falls as you move farther from a small transmitter (the inverse-square idea), so a longer hop needs a clearer path, better antennas, or more careful placement — not a new value of $c$.</p>
<h2>Formal ideas</h2>
<p>The working kit is only this:</p>
$$\lambda=\frac{c}{f},\qquad L_{\lambda/4}=\frac{\lambda}{4},\qquad t=\frac{d}{c}$$
<p>with $c=3.00\times10^8\ \mathrm{m/s}$, $f$ in hertz, $\lambda$ and $d$ in meters, and $t$ in seconds. Convert MHz and GHz first. The number of wavelengths that fit on a path is $d/\lambda$, which is just $d f/c$.</p>
<div class="example"><h3>Worked example — one production, two links</h3>
<p>A wireless mic is on $500\ \mathrm{MHz}$. A video hop is on $2.40\ \mathrm{GHz}$. The path across the space is $60\ \mathrm{m}$ of open air. Find each wavelength, each $\lambda/4$ length, the travel time, and how many video wavelengths fit on that path.</p>
<ol class="steps">
<li>Mic: $f=5.00\times10^8\ \mathrm{Hz}$, so $\lambda=c/f=(3.00\times10^8)/(5.00\times10^8)=0.60\ \mathrm{m}$. Then $\lambda/4=0.15\ \mathrm{m}=15\ \mathrm{cm}$.</li>
<li>Video: $f=2.40\times10^9\ \mathrm{Hz}$, so $\lambda=(3.00\times10^8)/(2.40\times10^9)=0.125\ \mathrm{m}=12.5\ \mathrm{cm}$. Then $\lambda/4=0.0313\ \mathrm{m}\approx 3.1\ \mathrm{cm}$.</li>
<li>Travel time (both links): $t=d/c=60/(3.00\times10^8)=2.00\times10^{-7}\ \mathrm{s}=200\ \mathrm{ns}$. Same $c$, same $d$, same $t$.</li>
<li>Wavelengths of the video signal on the path: $d/\lambda=60/0.125=480$. The mic, with its longer wave, fits $60/0.60=100$ wavelengths on the same path.</li>
<li>If a person steps into the path, the shorter video wave is the one more likely to be shadowed. The mic wave is longer and somewhat more willing to diffract around a body, though a metal wall can still bounce either signal and create multipath.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Using $500$ or $2.4$ in $c/f$ without the powers of ten. Fix: $500\ \mathrm{MHz}=5.00\times10^8\ \mathrm{Hz}$, $2.40\ \mathrm{GHz}=2.40\times10^9\ \mathrm{Hz}$.</li>
<li>Thinking the video hop arrives sooner because its frequency is higher. Fix: in air, both travel at $c$. Frequency changes $\lambda$, not $c$.</li>
<li>Forgetting that a short path can still fail from a shadow or from multipath, even when $t$ is only $200\ \mathrm{ns}$.</li>
<li>Mixing up $\lambda/4$ with $\lambda$ or with the path length $d$. Fix: $\lambda$ is the wave; $\lambda/4$ is an antenna scale; $d$ is the distance the wave travels.</li>
</ul></div>
<ul class="takeaways">
<li>From a channel frequency, compute $\lambda=c/f$, then a $\lambda/4$ antenna length, in one sitting.</li>
<li>Travel time $t=d/c$ is the same for a mic and a video hop on the same air path.</li>
<li>Higher frequency means a shorter wave, a smaller antenna, and a link that is fussier about line of sight and shadows.</li>
</ul>`,
    problems: [
      { id: 'em-u6-lambda', title: 'Mic or video wavelength', kind: 'numeric',
        gen(r) {
          const f = r.pick([4e8, 5e8, 6e8, 1.8e9, 2.4e9]);
          return {
            prompt: String.raw`A wireless audio or video link operates at ${qty(f, 'Hz')} in air. Using $c=3.00\times10^8\ \mathrm{m/s}$, find the wavelength $\lambda=c/f$. Enter $\lambda$ in meters.`,
            answers: [ans('l', '\\lambda', C / f, 'm')],
            hints: ['λ = c/f with f already in hertz. 500 MHz should give 0.60 m; 2.4 GHz should give 0.125 m.'],
            solution: String.raw`<ol class="steps"><li>$\lambda=(3.00\times10^8)/${fmt(f)}=${fmt(C / f)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'em-u6-quarter', title: 'Link antenna scale', kind: 'numeric',
        gen(r) {
          const f = r.pick([5e8, 6e8, 2.4e9, 5.8e9]);
          const L = (C / f) / 4;
          return {
            prompt: String.raw`A wireless link is on ${qty(f, 'Hz')}. Find a first-cut quarter-wave antenna length $L=\lambda/4$ in air, using $c=3.00\times10^8\ \mathrm{m/s}$. Enter $L$ in meters.`,
            answers: [ans('L', 'L', L, 'm')],
            hints: ['Compute λ = c/f first, then divide by 4. A 500 MHz mic is about 0.15 m; a 2.4 GHz hop is about 0.031 m.'],
            solution: String.raw`<ol class="steps"><li>$\lambda=${fmt(C / f)}\ \text{m}$, so $L=\lambda/4=${fmt(L)}\ \text{m}$.</li></ol>`,
          };
        } },
      { id: 'em-u6-time', title: 'Path travel time', kind: 'numeric',
        gen(r) {
          const d = r.pick([20, 30, 45, 60, 90]);
          const t = d / C;
          return {
            prompt: String.raw`A wireless mic and a video hop share a clear ${qty(d, 'm')} air path. Using $c=3.00\times10^8\ \mathrm{m/s}$, find the travel time $t=d/c$ (the same for both links). Enter $t$ in seconds.`,
            answers: [ans('t', 't', t, 's')],
            hints: ['t = d/c. Frequency does not change the air travel time. 60 m is 200 ns = 2.00×10⁻⁷ s.'],
            solution: String.raw`<ol class="steps"><li>$t=${fmt(d)}/(3.00\times10^8)=${fmt(t)}\ \text{s}$.</li><li>The mic and the video hop agree, because both travel at $c$.</li></ol>`,
          };
        } },
      { id: 'em-u6-count', title: 'Wavelengths on a path', kind: 'numeric',
        gen(r) {
          const d = r.pick([30, 60]);
          const f = r.pick([5e8, 2.4e9]);
          const n = d * f / C;
          return {
            prompt: String.raw`A ${qty(d, 'm')} air path carries a link at ${qty(f, 'Hz')}. How many wavelengths fit on that path? Use $c=3.00\times10^8\ \mathrm{m/s}$ and compute $d/\lambda=df/c$. Enter the number of wavelengths (a pure number).`,
            answers: [ans('n', 'n', n, '')],
            hints: ['First λ = c/f, then divide the path length by λ. Or compute d f / c in one step. 60 m at 500 MHz is 100 wavelengths; 60 m at 2.4 GHz is 480.'],
            solution: String.raw`<ol class="steps"><li>$\lambda=c/f=${fmt(C / f)}\ \text{m}$.</li><li>$d/\lambda=${fmt(d)}/${fmt(C / f)}=${fmt(n)}$.</li></ol>`,
          };
        } },
      { id: 'em-u6-mc', title: 'Concept check: wireless links', kind: 'mc',
        gen: mcPool([
          { q: 'A 2.4 GHz video hop and a 500 MHz wireless mic share a 60 m air path. The video signal arrives…', correct: 'at the same time as the mic signal, because both travel at c', wrong: ['sooner, because its frequency is higher', 'later, because its wavelength is shorter', 'only after sound could have crossed the barn'], why: 'In air, every EM wave travels at about c. Frequency changes wavelength and antenna size, not the travel speed. t = d/c is 200 ns for both.', hints: ['Does c in air depend on the channel frequency?'] },
          { q: 'The video hop’s antenna can be much shorter than the mic’s mainly because…', correct: 'the video wavelength is much shorter, so λ/4 is only a few centimeters', wrong: ['c is smaller at gigahertz frequencies', 'video is not an electromagnetic wave', 'mics use sound, so they need long tubes'], why: 'λ = c/f is 12.5 cm at 2.4 GHz (λ/4 ≈ 3 cm) and 60 cm at 500 MHz (λ/4 = 15 cm). Same c, different f.', hints: ['Compute both quarter-wave lengths before inventing a new c.'] },
          { q: 'A person stepping in front of a 2.4 GHz hop is often a bigger problem than the same person in front of a lower-frequency mic because…', correct: 'the shorter wave is more ray-like and easier to shadow', wrong: ['the person lowers c to the speed of sound', 'Maxwell’s equations fail at 2.4 GHz', 'higher frequency always means a longer wavelength'], why: 'Shorter waves diffract less and are easier to block. That is a propagation habit, not a change in c, and not a failure of Maxwell.', hints: ['Which wave is shorter, and what did Unit 5 say about short waves and shadows?'] },
          { q: 'On a wireless production link, c = fλ is first of all a tool for…', correct: 'turning a channel frequency into a wavelength and an antenna-size estimate', wrong: ['changing the speed of light from shot to shot', 'computing the mass of the camera', 'replacing Ohm’s law in a battery pack'], why: 'The practical move is: convert the frequency, compute λ = c/f, then take λ/4 or λ/2 as a first-cut antenna length. c itself is not a knob you turn on the pack.', hints: ['What two lengths did the worked example compute from 500 MHz and 2.4 GHz?'] },
        ]) },
    ],
  },
];

module.exports = buildTrack(reg.get('emwaves'), units);
