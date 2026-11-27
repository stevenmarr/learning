'use strict';
const { buildTrack } = require('../../lib/trackContent');
const { fmt, qty, ans, mcPool } = require('../../helpers');
const { byId: reg } = require('../registry');

/** Sandy Boots Farm livestock curriculum — practices from farm guidance.
 *  Do not invent phone numbers, fixed herd sizes, or prices beyond noted context.
 */

const units = [
  {
    num: 1, slug: 'stewardship-rhythm', title: 'Farm Stewardship & Daily Rhythm',
    blurb: 'Observation first; chore order water→feed→fences→shelter; biosecurity; safety around pigs, goats, and turkeys.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Look first, then chore, so you notice problems before you feed past them.</li>
<li>Use the daily order water → feed → fences → shelter, and explain why that order exists.</li>
<li>Apply farm-scale biosecurity and species-respect habits for pigs, goats, and turkeys.</li>
</ul>
<h2>Hook</h2>
<p>At Sandy Boots Farm, a good day starts with looking, not with dumping feed. Animals tell you what they need if you watch: appetite, gait, manure, breathing, and who is hanging back from the group. Then chores follow a fixed order so nothing critical gets skipped when you are tired, in a hurry, or answering a buyer in the driveway.</p>
<h2>Intuition</h2>
<p>Think of the chore list as a safety sequence, not a personality preference. Dehydration and heat stress escalate faster than a missed flake of hay. A fence failure can undo months of careful pasture work in one afternoon. Shelter and night lockup matter, but they come after you know the animals can drink and eat, and after you know they are still contained.</p>
<p>Biosecurity here is farm-scale, not hospital-scale. You are trying to keep new or traveling germs from walking into the home pens on boots, borrowed equipment, or a new animal that still looks fine. Incubation periods hide illness. That is why “it looks healthy” is not a quarantine substitute.</p>
<p>Safety is about mass, horns, curiosity, and maternal instinct — not about treating livestock as plush toys. A Kunekune can bowl a child over. A nervous Nubian can bolt or climb. A breeding tom can be territorial. Give space, move calmly, and do not trust a hot wire you have not tested.</p>
<h2>Practice on this farm</h2>
<p><strong>Observation first.</strong> Count heads and notice who is missing from the usual group. Scan for limping, isolation, diarrhea, labored breathing, or dull eyes. Listen for distress calls, unusual quiet, or poultry predator alarms. Check waterers and feeders with your eyes before you assume “they’re fine.”</p>
<p><strong>Chore order — memorize this:</strong></p>
<ol>
<li><strong>Water</strong> — nothing else matters if they cannot drink.</li>
<li><strong>Feed</strong> — after water is confirmed.</li>
<li><strong>Fences</strong> — walk or drive the line; look for dig-outs, loose posts, and hot-wire gaps.</li>
<li><strong>Shelter</strong> — shade, dry bedding, wallows for pigs, and roosts locked at night for poultry.</li>
</ol>
<p><strong>Biosecurity habits:</strong> quarantine new animals away from the main herd or flock before mixing; do not wear sale-barn boots straight into your pens without cleaning; separate sick animals when practical, and do not “wait and see” for days with poultry or pigs showing acute signs; treat visitors and borrowed equipment as vectors, and keep the rule simple and consistent.</p>
<table class="tbl"><thead><tr><th>Species</th><th>Respect</th></tr></thead><tbody>
<tr><td>Kunekune pigs</td><td>Strong and curious; they can bowl over a kid. Never trust a hot wire you have not tested. Boars and protective sows need space.</td></tr>
<tr><td>Nubian goats</td><td>They climb and test fences. Watch horns and sudden bolts. Do not corner a nervous animal.</td></tr>
<tr><td>Spanish turkeys</td><td>They can be territorial. Watch kids near breeding toms, and move calmly.</td></tr>
</tbody></table>
<div class="example"><h3>Worked example: a rushed July morning</h3>
<p>It is 6:30 on a hot morning. A buyer texts from the driveway. The pigs are loud. You notice the waterer looks low, and a gate pin is not fully seated.</p>
<ol class="steps">
<li>Look first: scan the group, then confirm what you thought you saw. The waterer is low. That is the first job, even if the pigs are already demanding feed, and even if the buyer is waiting.</li>
<li>Fill and confirm water, then feed.</li>
<li>Secure the gate pin and glance the nearby fence line. A loose pin is a fence failure waiting to happen.</li>
<li>Check shade and wallows, then — and only then — answer the buyer honestly. Animals first; the conversation second, still in the same visit.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Feeding first because the animals are loud, and discovering later that the waterer was dry.</li>
<li>Skipping the fence glance on a “quick” day. Escapes are expensive in time and risk.</li>
<li>Walking sale-barn or auction boots straight into home pens.</li>
<li>Turning a new arrival out with the main group the same hour because it “looks fine.”</li>
<li>Cornering a sow with newborns for a photo, or assuming pet-pig manners always apply.</li>
</ul></div>
<ul class="takeaways">
<li>Look first, then chore.</li>
<li>Water → feed → fences → shelter.</li>
<li>Quarantine newcomers; clean boots and equipment between high-risk sites.</li>
<li>Respect mass, horns, territorial birds, and maternal instinct.</li>
</ul>
`,
    problems: [
      { id: 'liv-u1-order', title: 'Chore order', kind: 'mc',
        gen: mcPool([
          { q: 'Correct daily chore priority order?', correct: 'Water → feed → fences → shelter', wrong: ['Feed → water → shelter → fences', 'Fences → feed → water → shelter', 'Shelter → fences → feed → water'], why: 'Water first; then feed; then containment; then housing/comfort.' },
          { q: 'You are short on time. What must not be skipped?', correct: 'Confirming water is available and clean enough to drink', wrong: ['Extra grain for the pigs', 'A second photo for social media', 'Rearranging decorative fencing'], why: 'Dehydration and heat stress escalate fast.' },
          { q: 'Best first action when you enter a pen?', correct: 'Observe animals and count / scan for odd behavior', wrong: ['Immediately dump feed without looking', 'Chase animals to “exercise” them', 'Turn off water to clean later'], why: 'Observation catches problems early.' },
          { q: 'Why does water come first in the chore order?', correct: 'Dehydration and heat kill faster than a missed flake of hay', wrong: ['Because animals never need feed', 'Because fences cannot fail in the afternoon', 'Because shelter is decorative only'], why: 'The order is a safety sequence. Water is the most time-critical of the four.', hints: ['Which skipped chore turns into an emergency first on a hot day?'] }
        ]) },
      { id: 'liv-u1-bio', title: 'Biosecurity choice', kind: 'mc',
        gen: mcPool([
          { q: 'A new goat arrives from another farm. Best practice?', correct: 'Quarantine away from the main herd before mixing', wrong: ['Turn it out with the Cedar Crew the same hour', 'Skip quarantine if it looks healthy', 'House it with the turkeys overnight'], why: 'Incubation periods hide illness; quarantine protects the herd.' },
          { q: 'You visited a livestock auction. Before chores at home…', correct: 'Clean or change boots / avoid tracking manure into pens', wrong: ['Walk straight through every pen in auction boots', 'Dip boots in the drinking water', 'Skip chores for a week'], why: 'Boots move pathogens.' },
          { q: 'Borrowed equipment and visitors are treated as…', correct: 'Possible vectors — keep a simple, consistent cleaning habit', wrong: ['Automatically sterile', 'A reason to skip quarantine of new animals', 'Relevant only in hospitals, never on farms'], why: 'Farm-scale biosecurity is about not walking new germs into home pens.', hints: ['What travels on boots and shared tools?'] },
          { q: 'A pig or bird showing acute sick signs should not be…', correct: 'Left mixed in with a “wait and see for days” plan', wrong: ['Looked at carefully', 'Separated when practical', 'Written down in a record'], why: 'Acute signs in pigs and poultry are a reason to act, not to hope for several quiet days.', hints: ['Early detection beats heroics.'] }
        ]) },
      { id: 'liv-u1-safety', title: 'Species safety', kind: 'mc',
        gen: mcPool([
          { q: 'Around Kunekune pigs, a fair safety habit is…', correct: 'Test fence / hot wire and give sows with piglets space', wrong: ['Corner a sow with newborns for photos', 'Assume pet-pig manners always', 'Leave gates propped with a stick “for a minute”'], why: 'Mass + maternal instinct + weak gates = injuries and escapes.' },
          { q: 'Nubian goats often defeat…', correct: 'Weak or low fencing they can climb or slip through', wrong: ['All concrete walls instantly', 'Electric fences that are actually hot and well built', 'Locked metal buildings with no gaps'], why: 'Browsers test boundaries; fencing is non-negotiable.' },
          { q: 'Around Spanish turkeys, a fair safety habit is…', correct: 'Move calmly and give breeding toms respectful space, especially with kids nearby', wrong: ['Corner a territorial tom for a close-up', 'Assume turkeys never notice people', 'Skip lockup if the tom looks friendly'], why: 'They can be territorial. Calm movement and space prevent bad surprises.', hints: ['Which species in this unit is flagged as territorial?'] },
          { q: 'A hot wire is only useful if…', correct: 'You have tested that it is actually hot', wrong: ['It looks shiny', 'It worked last year, so it must be hot today', 'A stick is propping the gate beside it'], why: 'Never trust a hot wire you have not tested. An un-hot wire is just a rumor of a fence.', hints: ['Would you lean on it without checking?'] }
        ]) },

      { id: 'liv-u1-minutes', title: 'Time for a full chore round', kind: 'numeric',
        gen(r){
          const n=r.pick([8,10,12,15]);
          return {
            prompt: String.raw`The daily chore sequence has 4 stages (water, feed, fences, shelter). If each stage takes ${qty(n,'minutes')}, how many minutes does one full round take? Enter the total number of minutes.`,
            answers:[ans('t','t',4*n,'min')],
            hints:['There are 4 stages. Multiply the time for one stage by 4.', String.raw`Compute 4\times${n}.`],
            solution: String.raw`<ol class="steps"><li>Four stages, ${n} minutes each.</li><li>$4\times${n}=${4*n}$ minutes for one full round.</li></ol>`,
          };
        } },
      { id: 'liv-u1-checks', title: 'Hot-wire checks', kind: 'numeric',
        gen(r){
          const times=r.pick([2,3,4]), m=r.pick([3,4,5,6]);
          return {
            prompt: String.raw`You test a pig or goat hot wire ${times} times in a morning, and each test takes ${qty(m,'minutes')}. How many minutes do the tests take in all? Enter the total number of minutes.`,
            answers:[ans('t','t',times*m,'min')],
            hints:['Multiply the number of tests by the time each test takes.', String.raw`${times}\times${m}.`],
            solution: String.raw`<ol class="steps"><li>${times} tests \times ${m} minutes each = ${times*m} minutes.</li></ol>`,
          };
        } },

    ],
  },
  {
    num: 2, slug: 'pasture-soil-seasons', title: 'Pasture, Soil & East Texas Seasons',
    blurb: 'Sandy/acid soils; winter forages for pigs and goats; shade, wallows, parasites in warm/wet weather.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use a soil test — not a bag slogan — to guide lime, potash, and nitrogen on sandy East Texas ground.</li>
<li>Describe the farm’s winter forage plan and why seed goes in after rain.</li>
<li>Connect summer heat and warm-wet weather to shade, wallows, and parasite pressure.</li>
</ul>
<h2>Hook</h2>
<p>Sandy Boots sits on East Texas sandy, often acidic soils. What you plant, and what you spread, only works if it matches that ground and this climate. A winter pasture that actually starts, and a summer pen that stays livable, are not decorations. They are how pigs and goats stay well.</p>
<h2>Intuition</h2>
<p>Soil is not “dirt plus whatever the feed store stacked by the door.” A soil test is a lab report on what is already there. On this farm’s sandy East Texas soils, tests in the SFA-context story commonly show <strong>low potassium (K) and magnesium (Mg)</strong>, while <strong>phosphorus (P) is often already high</strong>. If P is high, stacking more “complete” fertilizer just because the bag looks balanced is wasteful and can be the wrong move. Lime, potash, and nitrogen decisions follow the test.</p>
<p>Seed is a living start, not a wish. Planting into dry dust is how stands fail. You plant after rain so moisture can actually germinate the seed.</p>
<p>Warm and wet weather is also a parasite weather, especially for goats and young stock. Heat without shade or a wallow is a welfare failure for pigs. The calendar does not get to argue with physics or with biology.</p>
<h2>Practice on this farm</h2>
<p><strong>Winter forage plan</strong> (East Texas Seed–style thinking already used here):</p>
<ul>
<li>About <strong>8 acres of ryegrass + crimson clover</strong> aimed at <strong>pigs on pasture</strong> — pasture-first; do not push grain as the main plan.</li>
<li>About <strong>4 acres of cereal rye + hairy vetch</strong> for complementary winter cover and browse-friendly biomass.</li>
<li><strong>Low Boy ryegrass</strong> for lawn and high-traffic green near the house — a different job than the livestock forage blocks.</li>
<li><strong>Plant after rain</strong> when moisture will actually start the seed.</li>
</ul>
<p><strong>Spring and warm season:</strong> spring forbs and warm-season growth change what is on offer. Rotate and rest paddocks when you can. Shade and wallows are welfare gear for pigs in East Texas heat, not luxuries.</p>
<p><strong>Parasites:</strong> warm + wet raises challenge, especially for goats and young stock. Pasture rotation, avoiding forced grazing of short dirty grass, and watching the animals beat “worm every calendar date because a bottle said so.”</p>
<p>Retest soil on a schedule your extension or agronomy advice recommends. High P means do not keep stacking phosphorus “just in case.”</p>
<div class="example"><h3>Worked example: reading a fertility decision</h3>
<p>A soil report comes back with low K and Mg, and phosphorus already high. The feed store is pushing a “complete” mix that includes more P. What do you do?</p>
<ol class="steps">
<li>Trust the test over the slogan. The pattern matches this farm’s sandy East Texas story: low K and Mg, P often already high.</li>
<li>Do not add P “just in case.” Follow the recommendations for lime, potash, and nitrogen from the current test.</li>
<li>Keep the winter forage plan straight: the 8-acre ryegrass + crimson block is for pasture-first pigs; the 4-acre rye + vetch block is complementary; Low Boy is lawn, not the pig pasture.</li>
<li>Time the planting for after meaningful rain, not a dust-in “early start.”</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Blind-adding a complete fertilizer when phosphorus is already high.</li>
<li>Planting winter annuals into dry dust and blaming the seed variety when the stand fails.</li>
<li>Treating Low Boy lawn ryegrass as if it were the pig forage block, or the other way around.</li>
<li>Leaving pigs in full sun with no wallow option in East Texas summer.</li>
<li>Worming on a bottle’s calendar date while ignoring the actual animals and the warm-wet season.</li>
</ul></div>
<ul class="takeaways">
<li>Sandy and often acidic; watch K and Mg; P is often high — follow the soil test.</li>
<li>Winter: ryegrass + crimson (about 8 acres, pigs), cereal rye + vetch (about 4 acres), Low Boy for lawn.</li>
<li>Seed after meaningful rain. Shade and wallows for pigs. Parasite pressure rises when it is warm and wet.</li>
</ul>
`,
    problems: [
      { id: 'liv-u2-soil', title: 'East Texas soil pattern', kind: 'mc',
        gen: mcPool([
          { q: 'On this farm’s sandy East Texas soils, a common pattern is…', correct: 'Low K and Mg; phosphorus often already high', wrong: ['Always low P and sky-high K', 'Never needs lime consideration', 'Salt marsh fertility'], why: 'Matches the SFA-context soil-test story: do not blind-add P.' },
          { q: 'Best guide for lime / potash / N?', correct: 'Current soil test recommendations', wrong: ['Whatever the feed store stacks by the door', 'Last year’s social media trend', 'Double every nutrient every spring'], why: 'Soil tests beat guesswork — especially with high P.' },
          { q: 'Why is “complete fertilizer every spring” a weak plan here?', correct: 'Phosphorus is often already high, so you should not keep stacking P by habit', wrong: ['Soil tests are never useful on sand', 'Potassium and magnesium are always too high, so ignore them', 'East Texas soils never need lime consideration'], why: 'The local pattern is low K and Mg with P often already high. Follow the current test.', hints: ['Which nutrient is often already high on this farm’s tests?'] },
          { q: 'Retesting soil later is useful because…', correct: 'You follow a schedule your extension or agronomy advice recommends, not a one-time guess', wrong: ['One test in the farm’s history is enough forever', 'Bags never change what is in the ground', 'Sand cannot hold a test result'], why: 'Fertility changes, and high P is a reason not to keep stacking blindly.', hints: ['Is a soil test a one-time diploma or an ongoing guide?'] }
        ]) },
      { id: 'liv-u2-forage', title: 'Winter forage roles', kind: 'mc',
        gen: mcPool([
          { q: 'The ~8 ac ryegrass + crimson clover block is aimed at…', correct: 'Pasture-first nutrition for pigs (not a grain-push plan)', wrong: ['Only turkey roosts', 'Replacing all goat browse year-round', 'Selling seed commercially as the main farm plan'], why: 'Pigs on pasture; grain is not the centerpiece.' },
          { q: 'When to plant winter annuals?', correct: 'After rain so moisture can germinate seed', wrong: ['In hard drought dust for “early start”', 'Only in midsummer heat', 'Never — buy all hay forever'], why: 'Moisture starts the stand.' },
          { q: 'Low Boy ryegrass here is for…', correct: 'Lawn / high-traffic green near the house', wrong: ['The only pig pasture', 'Turkey night lockup', 'Goat mineral'], why: 'Separate from the livestock forage blocks.' },
          { q: 'The ~4 ac cereal rye + hairy vetch block is described as…', correct: 'Complementary winter cover / browse-friendly biomass, not the main pig pasture block', wrong: ['The only pig pasture', 'A replacement for all shade and wallows', 'A guaranteed year-round goat diet with no other plan'], why: 'The 8-acre ryegrass + crimson block is the pig pasture-first plan; the 4-acre block complements it.', hints: ['Which acreage in this unit is aimed at pigs, and which is complementary?'] }
        ]) },
      { id: 'liv-u2-heat', title: 'Heat & parasites', kind: 'mc',
        gen: mcPool([
          { q: 'For Kunekunes in East Texas summer, prioritize…', correct: 'Shade and wallows (plus water)', wrong: ['Full sun pens with no mud option', 'Removing all water midday', 'Only indoor concrete forever with no plan'], why: 'Heat stress management is welfare.' },
          { q: 'Parasite pressure tends to rise when…', correct: 'Weather is warm and wet', wrong: ['Only during ice storms', 'Never on sand', 'Only if you use alfalfa'], why: 'Classic small-ruminant / pasture pattern.' },
          { q: 'A better parasite habit than “worm every date on the bottle” is…', correct: 'Watch the animals, rotate and rest pasture when you can, and use professional guidance', wrong: ['Ignore warm, wet weather', 'Graze short dirty grass as hard as possible', 'Mix homemade wormer recipes from a forum'], why: 'Warm + wet raises pressure. Animals and pasture management beat a blind calendar, and this course is not a pharmacy.', hints: ['What season raises parasite challenge, and who should guide drugs?'] },
          { q: 'Wallows for Kunekunes in summer are…', correct: 'Welfare gear, together with shade and water', wrong: ['A decoration for photos only', 'A reason to remove drinking water', 'Needed only in ice storms'], why: 'East Texas heat is the point. Shade and wallows (plus water) are how pigs stay well.', hints: ['What does a pig use to cope with heat?'] }
        ]) },

      { id: 'liv-u2-acres', title: 'Winter forage acres together', kind: 'numeric',
        gen(r){
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`This farm's winter forage plan uses about 8 acres of ryegrass + crimson clover (the pig pasture-first block) and about 4 acres of cereal rye + hairy vetch (the complementary block). How many acres are those two livestock forage blocks together? Enter the number of acres. (Do not include the separate Low Boy lawn.)`,
            answers:[ans('a','a',12,'ac')],
            hints:['Add the two livestock forage blocks named in the lesson.', '8 + 4.'],
            solution: String.raw`<ol class="steps"><li>Pig block: about 8 acres.</li><li>Complementary block: about 4 acres.</li><li>$8+4=12$ acres together. Low Boy lawn is a different job and is not part of this total.</li></ol>`,
          };
        } },
      { id: 'liv-u2-more', title: 'How much larger is the pig block?', kind: 'numeric',
        gen(r){
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`The winter pig pasture-first block is about 8 acres, and the complementary cereal rye + vetch block is about 4 acres. How many more acres is the pig block than the complementary block? Enter the difference in acres.`,
            answers:[ans('d','d',4,'ac')],
            hints:['Subtract the smaller block from the larger block.', '8 - 4.'],
            solution: String.raw`<ol class="steps"><li>$8-4=4$ acres more in the pig block than in the complementary block.</li></ol>`,
          };
        } },

    ],
  },
  {
    num: 3, slug: 'kunekune', title: 'Kunekune Pigs',
    blurb: 'Grazing breed; pasture-first; alfalfa hay; fencing, wallows, farrowing risk; live sale & custom-exempt path.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Feed Kunekunes as a grazing breed: pasture first, with alfalfa hay used thoughtfully.</li>
<li>Plan fencing, shade, wallows, and farrowing setup that actually holds and protects pigs.</li>
<li>Sell live with honest processor limits, including the Whispering Pines custom-exempt path.</li>
</ul>
<h2>Hook</h2>
<p>Kunekunes are a grazing breed. At Sandy Boots the model is pasture-first, not finishing on a mountain of bagged feed. That one choice changes fencing, forage, and — just as important — what you are allowed to promise a buyer.</p>
<h2>Intuition</h2>
<p>If you treat a grazing pig like a feedlot pig, you will overfeed grain, underbuild fence, and talk about butchers as if every plant in town will say yes. Many processors refuse Kunekunes. Honesty about that limit is part of animal care, because a failed appointment and an angry buyer help no one, least of all the pig.</p>
<p>Farrowing is a safety problem, not only a calendar event. Sows are heavy. Piglets can be overlaid. Space, setup, and watching in the first days beat memory and hope.</p>
<h2>Practice on this farm</h2>
<p><strong>Feed and forage.</strong> Pasture first (see the Unit 2 winter plan). Alfalfa hay comes from a reliable source (for example Tractor Supply when that is what you use). Do not casually substitute random grass hay and assume it is the same. Bagged feed exists as a tool. As context only, a common ~50 lb bag might run on the order of ~$14 depending on store and week — not a price you quote as gospel, and not a reason to abandon pasture.</p>
<p><strong>Housing and fencing.</strong> Wallows, shade, and fencing that actually holds pigs. Weak fence is how neighbors meet your herd. Hot wire must be hot; check it.</p>
<p><strong>Farrowing.</strong> Crushing risk is real. Give sows space and a setup that reduces overlay, and watch closely in the first days. Records beat memory.</p>
<p><strong>Sales reality (critical ethics):</strong></p>
<ul>
<li>Many processors refuse Kunekunes. Do not promise a buyer that “any butcher will take them.”</li>
<li>The typical path discussed for this farm is to <strong>sell live</strong>, with optional transport to <strong>Whispering Pines (Emory, TX)</strong>, a <strong>custom-exempt</strong> plant — on the order of <strong>about 116 miles</strong> from the farm area. Plan the trip; do not treat it as next door.</li>
<li>Under that model, <strong>the buyer owns the animal before slaughter</strong> and <strong>pays the plant</strong>. This is not the farm selling packaged meat out of the freezer under that arrangement.</li>
</ul>
<div class="example"><h3>Worked example: a buyer asks about “the butcher in town”</h3>
<p>A visitor likes a pig and asks, “Can I just run this by any processor in town next week?”</p>
<ol class="steps">
<li>Do not agree in order to close the chat. Many plants refuse Kunekunes. Say that clearly.</li>
<li>Explain the live-sale model: the buyer owns the animal before slaughter.</li>
<li>If they want processing, describe the optional Whispering Pines custom-exempt path in Emory, including the distance context (about 116 miles) and that the buyer pays the plant.</li>
<li>Do not invent a phone number, a guaranteed appointment, a retail meat claim, or a price this course does not give you. Offer logistics honesty, then go back to water, fence, and records.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Overfeeding grain and drifting away from a pasture-first plan.</li>
<li>Casual hay swaps that change nutrition (“any square bale is the same”).</li>
<li>Weak fence, or an untested hot wire.</li>
<li>Assuming any butcher will take Kunekunes.</li>
<li>Skipping farrowing watch and written records.</li>
</ul></div>
<ul class="takeaways">
<li>Grazing breed: pasture first; alfalfa hay thoughtfully; grain is a tool, not the plan.</li>
<li>Shade, wallows, real fencing; respect farrowing crush risk.</li>
<li>Live sale plus honest processor limits; Whispering Pines custom-exempt path; the buyer owns the animal before slaughter.</li>
</ul>
`,
    problems: [
      { id: 'liv-u3-feed', title: 'Kunekune feeding model', kind: 'mc',
        gen: mcPool([
          { q: 'Core Kunekune feeding philosophy here?', correct: 'Pasture-first grazing breed; grain is not the main plan', wrong: ['Feedlot grain finishing as the only model', 'No water if pasture is green', 'Only kitchen scraps'], why: 'Breed and farm plan align on pasture.' },
          { q: 'Hay note for this farm’s pigs?', correct: 'Alfalfa hay as specified — don’t casually swap random hay', wrong: ['Any square bale is identical nutrition', 'Hay replaces all water', 'Never offer forage'], why: 'Substitution changes nutrition.' },
          { q: 'Bagged feed in this model is…', correct: 'A tool, not a reason to abandon pasture, and not a price you quote as gospel from this course', wrong: ['The center of the feeding plan', 'Forbidden in all cases', 'A source of invented weekly sale prices you should advertise'], why: 'Pasture is first. A bag-price figure in this course is context only and changes by store and week.', hints: ['What is the core feeding philosophy?'] },
          { q: 'Why check a pig fence / hot wire rather than assume it still works?', correct: 'Weak or un-hot fence is how neighbors meet your herd', wrong: ['Kunekunes never test a fence', 'Shade replaces fencing', 'Records replace fences'], why: 'Fencing that actually holds pigs is part of the model, not an afterthought.', hints: ['What happens if the wire is not actually hot?'] }
        ]) },
      { id: 'liv-u3-sales', title: 'Sales & processor ethics', kind: 'mc',
        gen: mcPool([
          { q: 'Many processors…', correct: 'Refuse Kunekunes — set buyer expectations honestly', wrong: ['All accept Kunekunes without question', 'Require you to invent USDA retail labels at home', 'Ban live sales everywhere'], why: 'Honesty prevents failed appointments and angry buyers.' },
          { q: 'Custom-exempt path described for Whispering Pines (Emory, TX) means…', correct: 'Buyer owns the animal before slaughter and pays the plant; not farm meat retail under that model', wrong: ['Farm sells cut meat to the public from the porch as inspected retail', 'No ownership transfer needed', 'Plant buys the pig from you at the chute always'], why: 'Live animal sale + custom-exempt processing for the owner.' },
          { q: 'Whispering Pines distance context from the farm area?', correct: 'On the order of ~116 miles (plan the trip; do not treat as next door)', wrong: ['Across the driveway', 'Only accessible by plane', 'Unknown on purpose — never tell buyers'], why: 'Logistics honesty.' },
          { q: 'This course will not have you…', correct: 'Invent a phone number, a retail meat claim, or a guaranteed “any butcher will take them” line', wrong: ['Tell buyers about the 116-mile context', 'Explain that the buyer owns the animal before slaughter', 'Admit that many plants refuse Kunekunes'], why: 'Honesty includes limits and logistics. It excludes invented contacts and false guarantees.', hints: ['Which sentence would you have to make up to say?'] }
        ]) },
      { id: 'liv-u3-mistakes', title: 'Kunekune mistakes', kind: 'mc',
        gen: mcPool([
          { q: 'A listed classic mistake is…', correct: 'Weak fence / assuming any butcher takes them / skipping records', wrong: ['Providing shade', 'Walking fences', 'Keeping sale records'], why: 'Those three bite farms repeatedly.' },
          { q: 'Farrowing concern to take seriously?', correct: 'Crushing / overlay risk to piglets', wrong: ['Piglets never need warmth or space planning', 'Sows never lie down', 'Only turkey brooders matter'], why: 'Setup and watching matter.' },
          { q: 'Written records around farrowing and sales are…', correct: 'Part of good practice — memory is a weak system', wrong: ['A listed classic mistake', 'A substitute for shade', 'How you invent headcounts for this course'], why: 'Skipping records is a listed mistake. Write what happened.', hints: ['What beats memory in the first days after farrowing?'] },
          { q: 'Overfeeding grain is a problem here because…', correct: 'It drifts away from a pasture-first plan for a grazing breed', wrong: ['Grain is the official main plan', 'Pigs should never have water if they have grain', 'Alfalfa hay is banned'], why: 'The breed and the farm plan align on pasture. Grain is a tool, not the centerpiece.', hints: ['What is the core feeding philosophy?'] }
        ]) },

      { id: 'liv-u3-hours', title: 'One-way drive time to Emory', kind: 'numeric',
        gen(r){
          const speed=r.pick([29,58]);
          const hrs=116/speed;
          return {
            prompt: String.raw`Whispering Pines in Emory is on the order of 116 miles from the farm area. If you average ${qty(speed,'mph')} on a one-way trip, how many hours does the drive take in this simple model? Enter the number of hours (a decimal or a fraction is fine).`,
            answers:[ans('t','t',hrs,'h')],
            hints:['Time = distance divided by speed, when the speed is treated as steady.', String.raw`Divide 116 by ${speed}.`],
            solution: String.raw`<ol class="steps"><li>$t=116\div${speed}=${fmt(hrs)}$ hours one way.</li><li>This is a planning model, not traffic-and-stops gospel. Plan the trip; do not treat Emory as next door.</li></ol>`,
          };
        } },
      { id: 'liv-u3-round', title: 'Round-trip miles', kind: 'numeric',
        gen(r){
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`Using the same 116-mile context one way to Whispering Pines in Emory, how many miles is a simple there-and-back trip? Enter the number of miles.`,
            answers:[ans('d','d',232,'mi')],
            hints:['A there-and-back trip is twice the one-way distance.', '2 x 116.'],
            solution: String.raw`<ol class="steps"><li>$2\times 116=232$ miles there and back, in this distance context.</li></ol>`,
          };
        } },

    ],
  },
  {
    num: 4, slug: 'nubian-goats', title: 'Nubian Goats & the Cedar Crew',
    blurb: 'Browsers on pines/juniper; fencing & predators; copper mineral awareness; sale vs land-clearing lease.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Treat the Cedar Crew Nubians as browsers with a real job, not lawn ornaments on bare dirt.</li>
<li>Plan fencing, predator habits, and goat-appropriate mineral (including copper awareness) without DIY recipes.</li>
<li>Keep sale promises and land-clearing quotes inside an honest scope.</li>
</ul>
<h2>Hook</h2>
<p>The Cedar Crew Nubians are browsers. They work woody plants — pines and juniper- or cedar-type browse — in a way grass-only cattle do not. Treat them like decorations on bare dirt and they fail. Treat them like livestock with a job, real fence, and the right mineral, and they earn their keep.</p>
<h2>Intuition</h2>
<p>Goats are curious testers. If a fence is low, loose, or unlatched, they will find it. Predators test your night habits the same way. “Rural” is not a security system.</p>
<p>Mineral is not a folk remedy drawer. Goats have species-specific needs, and copper status is a known industry topic. Goat-appropriate mineral, used as the label and your vet or extension guidance describe, is the lane. Cattle mineral, horse blocks, or homemade copper experiments are not a clever shortcut. They are a way to hurt animals.</p>
<p>Business lanes matter too. Selling an animal and leasing a crew for brush control are different promises. A jungle does not become a parking lot in one weekend just because someone wants a quote.</p>
<h2>Practice on this farm</h2>
<p><strong>Browse versus bare dirt.</strong> They need something to browse and a rotation story. Bare dirt only is a welfare and parasite problem, not a business model.</p>
<p><strong>Fencing and predators.</strong> Plan both. Do not assume the driveway feels peaceful, so the back fence can wait.</p>
<p><strong>Copper (Cu) mineral awareness.</strong> Use goat-appropriate mineral per label and vet or extension guidance. Do not freestyle cattle mineral or homemade copper recipes.</p>
<p><strong>Breeding and business.</strong> Keep simple records: dates, buck, outcomes. Sale of animals and a land-clearing lease are different products. Do not overpromise how fast a crew will clear a place, or claim they replace every herbicide and dozer forever.</p>
<div class="example"><h3>Worked example: quoting a clearing job</h3>
<p>A neighbor wants “the goats to clean up the back five” by next weekend, and also asks whether a cattle mineral block is “close enough.”</p>
<ol class="steps">
<li>Do not promise a parking lot in one weekend. Quote fence needs, a realistic duration, and the kinds of plants on the place. Underpromise; overdeliver.</li>
<li>Say no to casual mineral substitution. Use goat-appropriate mineral per guidance — not a cattle block and not a homemade copper mix.</li>
<li>If the ground is already bare dirt with nothing to browse, that is a welfare problem, not a bargain.</li>
<li>Write the dates and the scope down. Records beat a handshake memory when expectations drift.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Keeping browsers on bare dirt only, then wondering about parasites and poor condition.</li>
<li>Poor or untested fencing, and assuming predators will skip a “quiet” place.</li>
<li>DIY copper or “any livestock mineral is fine.”</li>
<li>Petting-zoo treatment that ignores goat behavior and browse needs.</li>
<li>Overpromising clearing speed or total kill of every plant.</li>
</ul></div>
<ul class="takeaways">
<li>Browsers are not lawn sheep on dirt.</li>
<li>Fence, predators, and goat-appropriate mineral (copper awareness, no DIY recipes).</li>
<li>Sale versus clearing lease — honest scope, written simply.</li>
</ul>
`,
    problems: [
      { id: 'liv-u4-browse', title: 'Browser ecology', kind: 'mc',
        gen: mcPool([
          { q: 'Nubians on this farm are best described as…', correct: 'Browsers that can work pines/juniper-type woody plants', wrong: ['Obligate grain feedlot cattle', 'Animals that need zero forage', 'Waterfowl'], why: 'Cedar Crew identity is browse work.' },
          { q: 'Bare dirt only as a long-term pen…', correct: 'Is a mistake for these goats', wrong: ['Is ideal browse', 'Replaces minerals', 'Stops all predators'], why: 'Welfare + parasites + nothing to do.' },
          { q: 'A rotation story for the Cedar Crew matters because…', correct: 'Browsers need something to work, and bare dirt only becomes a welfare and parasite problem', wrong: ['Goats eat only concrete', 'Rotation replaces all fencing', 'Pines and juniper-type browse are off limits to Nubians'], why: 'The Crew’s identity is browse work. Dirt-only pens are a mistake.', hints: ['What do these goats do that grass-only cattle do not?'] },
          { q: 'Fencing and predators for goats should be planned…', correct: 'Together — goats test fence, and predators test night habits', wrong: ['Never, because “rural” means safe', 'Only after an escape', 'Only for pigs, not goats'], why: 'Do not assume a quiet driveway is a security system.', hints: ['Who tests your fence, and who tests your night habits?'] }
        ]) },
      { id: 'liv-u4-mineral', title: 'Mineral caution', kind: 'mc',
        gen: mcPool([
          { q: 'Copper mineral awareness means…', correct: 'Use goat-appropriate mineral per guidance — don’t freestyle DIY copper', wrong: ['Make homemade copper recipes from internet myths', 'Never offer any mineral', 'Only give horse mineral blocks'], why: 'Species-appropriate products; no DIY drug/mineral recipes.' },
          { q: 'Cattle mineral or a homemade copper mix for these goats is…', correct: 'Not the plan — do not freestyle species-inappropriate or DIY copper', wrong: ['The Cedar Crew SOP', 'Required because labels are always wrong', 'A substitute for browse and fence'], why: 'Use goat-appropriate mineral per label and vet/extension guidance.', hints: ['Which professional sources guide mineral, and which shortcuts are out?'] },
          { q: 'Copper awareness in this unit means…', correct: 'Goats have specific mineral needs, so you use the right product and professional guidance', wrong: ['You should invent a kitchen copper recipe', 'Goats never need mineral', 'Any horse block is automatically correct'], why: 'Awareness is not a license to experiment with copper on your own.', hints: ['What does “goat-appropriate” protect you from?'] },
          { q: 'Simple breeding records for the Crew should include…', correct: 'Dates, buck, and outcomes', wrong: ['Invented headcounts for this course', 'A promise that records replace mineral', 'No dates, because memory is enough'], why: 'Keep records simple and real. Dates, buck, and outcomes beat a handshake memory.', hints: ['Which three facts make a breeding record useful later?'] }
        ]) },
      { id: 'liv-u4-biz', title: 'Sale vs clearing lease', kind: 'mc',
        gen: mcPool([
          { q: 'When quoting goats for land clearing…', correct: 'Do not overpromise speed or total kill of every plant', wrong: ['Guarantee a parking lot in one weekend always', 'Skip fencing talk', 'Promise they replace all herbicides and dozers forever'], why: 'Honest scope protects reputation.' },
          { q: 'Petting-zoo treatment (ignoring goat behavior/browse)…', correct: 'Is listed as a classic mistake', wrong: ['Is the Cedar Crew SOP', 'Replaces fencing', 'Fixes copper status'], why: 'They are livestock with a job, not plush toys.' },
          { q: 'Selling a goat and leasing a crew for brush control are…', correct: 'Different promises with different scopes', wrong: ['The same product with one sentence', 'Both a guarantee of a parking lot in a weekend', 'Reasons to skip fencing talk'], why: 'Different lanes. Do not blur them to close a quote.', hints: ['What would a customer think they bought in each case?'] },
          { q: 'When a quote includes plant types and fence needs, that is…', correct: 'Honest scope — underpromise and overdeliver', wrong: ['Overly cautious and therefore unprofessional', 'A way to guarantee total kill of every plant', 'A substitute for goat mineral'], why: 'Realistic duration, fence, and plant type belong in the quote.', hints: ['What does a good clearing quote contain besides enthusiasm?'] }
        ]) },

      { id: 'liv-u4-walks', title: 'Fence walks in a week', kind: 'numeric',
        gen(r){
          const d=r.pick([5,6,7]), times=r.pick([2,3]);
          return {
            prompt: String.raw`You walk the goat fence ${times} times a day for ${d} days. How many fence walks is that in all? Enter the number of walks.`,
            answers:[ans('w','w',times*d,'')],
            hints:['Multiply walks per day by the number of days.', String.raw`${times}\times${d}.`],
            solution: String.raw`<ol class="steps"><li>${times} walks a day \times ${d} days = ${times*d} walks.</li><li>This is a planning count, not a claim about how many goats are on the place.</li></ol>`,
          };
        } },
      { id: 'liv-u4-checks', title: 'Mineral feeder checks', kind: 'numeric',
        gen(r){
          const t=r.pick([2,3]), d=r.pick([5,6,7]);
          return {
            prompt: String.raw`You check the goat mineral feeder ${t} times a day for ${d} days (to be sure the right product is actually available). How many checks is that in all? Enter the number of checks.`,
            answers:[ans('c','c',t*d,'')],
            hints:['Multiply checks per day by the number of days.', String.raw`${t}\times${d}.`],
            solution: String.raw`<ol class="steps"><li>${t}\times${d}=${t*d} checks.</li></ol>`,
          };
        } },

    ],
  },
  {
    num: 5, slug: 'spanish-turkeys', title: 'Spanish Turkeys',
    blurb: 'Brooding, outdoor life, roosts, predators; blackhead awareness with chickens; honest direct sales.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Brood Spanish turkey poults dry, then move them to outdoor life with roosts and night lockup.</li>
<li>Practice blackhead awareness around chickens and shared ground, without inventing a drug protocol.</li>
<li>Sell birds with honest weight and age — never fiction.</li>
</ul>
<h2>Hook</h2>
<p>Spanish turkeys need a dry start, a real outdoor life, and night lockup. Predators write the ending of many “free range” stories that skip the latch. A calm lawn at dusk is not a predator plan.</p>
<h2>Intuition</h2>
<p>Poults get chilled and sick in a wet brooder. Dry bedding is not fussiness; it is how a young bird stays well enough to grow into an outdoor turkey.</p>
<p>Once they are outdoors, roosts give them a proper place to settle, and the latch is what stands between that flock and coyotes or owls. Daytime fencing still matters. Night lockup is the extra, non-negotiable layer in predator country.</p>
<p>Histomoniasis (“blackhead”) is a known turkey risk, historically tied up with chicken interactions in many farm settings. The practical takeaway is caution about mixing and about dirty shared ground, plus current extension or vet guidance. This course does not invent a drug protocol, and you should not invent one at the kitchen counter either.</p>
<h2>Practice on this farm</h2>
<ul>
<li>Keep the brooder dry. Wet brooders chill and sicken poults.</li>
<li>Transition outdoors with shelter and roosts.</li>
<li>Night lockup is non-negotiable in coyote and owl country.</li>
<li>Be cautious about mixing turkeys with chickens and about dirty shared ground. Follow current extension or vet guidance.</li>
<li>Do not mix sick birds into the healthy flock. Isolate illness.</li>
<li>At sale, be honest about weight and age. Do not dress up a bird with fiction, invented stamps, or a made-up price from this lesson.</li>
</ul>
<div class="example"><h3>Worked example: dusk at the roost</h3>
<p>The poults have moved outdoors. The lawn looks peaceful. One bird has been hanging back, and a visitor wants to “just let them tree-roost tonight because it is so pretty out.”</p>
<ol class="steps">
<li>Latch the roost anyway. Peaceful light is not a predator guarantee.</li>
<li>Do not shrug off the bird that is hanging back. Isolate if it looks sick, and do not stir it into the healthy group “to cheer it up.”</li>
<li>If chickens share dirty ground with these turkeys, treat that as a blackhead-awareness issue: be cautious, and get current professional guidance rather than a homemade recipe.</li>
<li>If this bird is being sold later, its weight and age will be told honestly, not improved in the telling.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Wet brooders.</li>
<li>Skipping night lockup because the yard looks calm.</li>
<li>Mixing sick birds into the healthy flock.</li>
<li>Inventing a blackhead drug protocol instead of using vet or extension guidance.</li>
<li>Fictional weight, age, or credentials at sale.</li>
</ul></div>
<ul class="takeaways">
<li>Dry brood, then outdoor life with roosts, then lock at night.</li>
<li>Blackhead awareness around chickens and shared ground; no homemade pharmacy.</li>
<li>Honest weight and age at sale.</li>
</ul>
`,
    problems: [
      { id: 'liv-u5-brood', title: 'Turkey brooding', kind: 'mc',
        gen: mcPool([
          { q: 'Wet brooders are…', correct: 'A classic mistake — keep brooding dry', wrong: ['Required for Spanish turkeys', 'How you feed alfalfa', 'A predator deterrent'], why: 'Chill and disease follow wet bedding.' },
          { q: 'Night lockup…', correct: 'Matters — predators hunt the unlocked flock', wrong: ['Is optional if the lawn looks peaceful', 'Replaces all fencing daytime', 'Only applies to pigs'], why: 'Latch the roost.' },
          { q: 'After the dry brooder, Spanish turkeys need…', correct: 'A real outdoor life with shelter and roosts, then night lockup', wrong: ['A permanent wet indoor tub', 'No shelter once they can walk', 'A plan that skips the latch if the lawn is pretty'], why: 'Dry start, then outdoor life, then the latch. All three belong together.', hints: ['What comes after brooding in this unit’s arc?'] },
          { q: 'A calm dusk on the lawn means…', correct: 'You still latch the roost — calm light is not a predator plan', wrong: ['Night lockup can be skipped', 'Owls and coyotes take the night off', 'Fencing can be removed'], why: 'Predators write the ending of many unlocked “free range” stories.', hints: ['Is “it looks peaceful” evidence about the midnight shift?'] }
        ]) },
      { id: 'liv-u5-health', title: 'Flock health habits', kind: 'mc',
        gen: mcPool([
          { q: 'Blackhead awareness implies…', correct: 'Caution about chicken/turkey interactions and dirty shared ground; follow vet/extension', wrong: ['A DIY drug recipe in this lesson', 'Turkeys never get parasites', 'Mixing sick and well birds is fine'], why: 'Awareness ≠ homemade pharmacy.' },
          { q: 'Mixing sick birds into the healthy flock…', correct: 'Is a listed mistake', wrong: ['Is best biosecurity', 'Cures blackhead', 'Replaces quarantine'], why: 'Isolate illness.' },
          { q: 'This course’s blackhead content is…', correct: 'Awareness and a pointer to vet/extension guidance — not a homemade drug protocol', wrong: ['A complete dosing chart', 'A claim that turkeys never get parasites', 'Permission to mix sick and well birds'], why: 'Awareness is not a pharmacy. Follow current professional guidance.', hints: ['What does this course refuse to invent?'] },
          { q: 'A bird hanging back from the flock is a reason to…', correct: 'Pay attention and isolate if it looks sick, rather than stir it into the healthy group', wrong: ['Ignore it because isolation is a listed mistake', 'Give it a DIY blackhead recipe from this lesson', 'Open the roost for the night to cheer it up'], why: 'Mixing sick birds into the healthy flock is a listed mistake.', hints: ['What do you do with illness in a flock?'] }
        ]) },
      { id: 'liv-u5-sales', title: 'Turkey sales honesty', kind: 'mc',
        gen: mcPool([
          { q: 'At sale, be honest about…', correct: 'Weight and age', wrong: ['Imaginary USDA stamps you invented', 'Guaranteed zero-predator history forever', 'Exact dollar prices this course invents'], why: 'Direct sales run on trust.' },
          { q: 'Invented USDA stamps or a “zero-predator history forever” line at sale are…', correct: 'Fiction — do not use them', wrong: ['Required for every turkey sale', 'A substitute for honest weight and age', 'How this course prices birds'], why: 'Direct sales run on trust. Weight and age, told truly, are the standard here.', hints: ['Which two facts does this unit tell you to be honest about?'] },
          { q: 'A price this lesson does not give you should be…', correct: 'Left uninvented — this course does not invent dollar prices', wrong: ['Made up so the customer can write a check immediately', 'Quoted as gospel from a memory of one bag of pig feed', 'Used to skip describing the bird'], why: 'No invented prices. Honesty about the bird comes first.', hints: ['What is off limits to invent in this curriculum?'] },
          { q: 'Night lockup and honest sales are connected because…', correct: 'Welfare and truth are both part of stewardship, not separate personalities', wrong: ['A locked roost lets you invent weight', 'Sales outrank the latch', 'Buyers prefer unlocked birds with fictional ages'], why: 'You cannot skip the latch and then polish the story at sale.', hints: ['Which habit belongs with both care and reputation?'] }
        ]) },

      { id: 'liv-u5-bedding', title: 'Brooder bedding checks', kind: 'numeric',
        gen(r){
          const t=2, d=r.pick([5,6,7,10]);
          return {
            prompt: String.raw`You check turkey brooder bedding in the morning and again in the evening (2 checks a day) for ${d} days, to catch a wet spot early. How many bedding checks is that in all? Enter the number of checks.`,
            answers:[ans('c','c',t*d,'')],
            hints:['Two checks a day, times the number of days.', String.raw`2\times${d}.`],
            solution: String.raw`<ol class="steps"><li>2 checks a day \times ${d} days = ${2*d} checks.</li></ol>`,
          };
        } },
      { id: 'liv-u5-nights', title: 'Night lockups', kind: 'numeric',
        gen(r){
          const d=r.pick([7,10,14]);
          return {
            prompt: String.raw`You latch the turkey roost every night for ${d} nights. How many night lockups is that? Enter the number of lockups.`,
            answers:[ans('n','n',d,'')],
            hints:['One lockup each night.', String.raw`That is simply ${d}, one per night.`],
            solution: String.raw`<p>One latch each night for ${d} nights is ${d} lockups. The number is simple; the habit is the point. A calm evening is not a reason to skip a night.</p>`,
          };
        } },

    ],
  },
  {
    num: 6, slug: 'layers-eggs', title: 'Layers & Eggs',
    blurb: 'Pullets, coop/nests/ventilation, oyster shell, collect/clean/store; Texas egg sales — verify law.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Set up a layer system: dry, ventilated, predator-tight housing, clean nests, and a calcium plan.</li>
<li>Collect, clean, and store eggs in a way that protects quality.</li>
<li>Treat Texas egg sales as a legal question you must verify — this course does not invent the answer.</li>
</ul>
<h2>Hook</h2>
<p>Layers are a daily system: birds, nest boxes, ventilation, clean eggs, and storage. Slack does not stay hidden. It shows up as dirty nests, cracked inventory, and a story you cannot stand behind if someone asks how those eggs were handled.</p>
<h2>Intuition</h2>
<p>A pullet coming into lay is a teenager, not a vending machine. Empty nests in the first days are not automatically a crisis. Panic-changing everything at once makes it harder to see what was actually going on.</p>
<p>Eggs are formed on a schedule and then sit where you let them sit. A clean, dark, inviting nest and a regular collect are how you keep manure and cracks off the product. Calcium — often offered as oyster shell, or another free-choice plan you actually manage — is how the hen has material for a strong shell. Layer feed helps; you still watch shell quality.</p>
<p>If you sell eggs in Texas, the law is not a vibe. You verify current Texas Department of Agriculture and local rules, or you ask a qualified advisor. This course will not invent a license number or a “you’re fine if…” shortcut.</p>
<h2>Practice on this farm</h2>
<ul>
<li>Give pullets time to come into lay. Do not panic on day one of an empty nest.</li>
<li>Keep the coop dry and ventilated, but not drafty-wet, and predator-tight at night.</li>
<li>Keep nests clean enough that eggs do not sit in manure.</li>
<li>Offer oyster shell or an equivalent free-choice calcium plan you actually manage.</li>
<li>Collect regularly. Prefer dry cleaning when you can; avoid soaking-guidance myths; follow sound egg-handling practice. Store cool and consistent.</li>
<li><strong>Flag:</strong> verify current Texas law and local rules before selling eggs. No invented legal advice here.</li>
</ul>
<div class="example"><h3>Worked example: a week of soft shells and dirty nests</h3>
<p>You find two cracked, dirty eggs and a few thin shells. A neighbor asks if you can “just sell them this weekend; everybody does.”</p>
<ol class="steps">
<li>Look at the system, not only the two eggs. Are nests clean? Are you collecting often enough? Is the calcium plan actually in front of the birds?</li>
<li>Fix the nest and collect rhythm first, and watch shell quality against the calcium and feed plan. Pullets may still be coming into lay — do not rip the whole setup apart on day one.</li>
<li>Do not invent a legal green light for a weekend sale. If you want to sell, verify current Texas and local rules yourself or with a qualified advisor.</li>
<li>Store whatever you keep cool and consistent, and handle eggs gently. Dirty, cracked inventory is not a branding problem; it is a system problem.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Panic on the first empty nest, then changing feed, lighting, and housing all at once.</li>
<li>A damp, stagnant, or night-unsecured coop.</li>
<li>Leaving eggs in dirty nests for long stretches.</li>
<li>Assuming layer feed alone means you can ignore shell quality and calcium.</li>
<li>Selling on a rumor of the law. Verify. This course will not invent the permit story for you.</li>
</ul></div>
<ul class="takeaways">
<li>Ventilated, predator-tight coop; clean nests; a calcium plan you manage.</li>
<li>Collect often; handle and store with care.</li>
<li>Egg sales: verify Texas law — no invented legal advice here.</li>
</ul>
`,
    problems: [
      { id: 'liv-u6-coop', title: 'Layer housing', kind: 'mc',
        gen: mcPool([
          { q: 'A layer coop should be…', correct: 'Dry, ventilated, and predator-tight at night', wrong: ['Sealed with zero airflow year-round', 'Open to coyotes for “fresh air”', 'Optional if you have nests in tall grass only'], why: 'Air + dry + night security.' },
          { q: 'Oyster shell is offered mainly for…', correct: 'Calcium to support eggshells', wrong: ['Replacing all water', 'Turkey blackhead treatment', 'Goat copper'], why: 'Shell quality.' },
          { q: 'Pullets with empty nests on day one are a reason to…', correct: 'Give them time to come into lay — do not panic-change everything at once', wrong: ['Declare the system a failure that morning', 'Sell eggs immediately under an invented legal shortcut', 'Remove all calcium because they are not laying yet'], why: 'Coming into lay takes time. Changing feed, housing, and schedule all at once hides the real cause.', hints: ['Is an empty nest on day one automatically a crisis?'] },
          { q: 'A drafty-wet coop is a problem because layers need…', correct: 'A dry, ventilated house that is still predator-tight at night', wrong: ['Standing water under the roosts', 'No ventilation of any kind', 'An unlocked door all night for “fresh air”'], why: 'Dry and ventilated, not stagnant or wet, and locked against predators.', hints: ['Which two housing words belong together: dry, wet, locked, wide open?'] }
        ]) },
      { id: 'liv-u6-eggs', title: 'Egg handling & law', kind: 'mc',
        gen: mcPool([
          { q: 'Before selling eggs in Texas…', correct: 'Verify current state/local rules yourself — this course does not invent legal advice', wrong: ['Assume this lesson’s silence means no rules exist', 'Invent a license number', 'Skip cleaning and labeling thoughts entirely without checking'], why: 'Legal flag is intentional.' },
          { q: 'Collecting eggs regularly…', correct: 'Reduces dirt, cracks, and broodiness problems', wrong: ['Is only for show birds', 'Makes oyster shell unnecessary', 'Replaces night lockup'], why: 'Daily habit.' },
          { q: 'This course’s standing rule on egg sales is…', correct: 'Verify current Texas law and local rules — no invented legal advice here', wrong: ['You are automatically fine if you have a nest box', 'Any Facebook post is a legal opinion', 'This lesson issues a license number'], why: 'The law is not a vibe. Check TDA and local requirements yourself or with a qualified advisor.', hints: ['What does this course refuse to invent about selling eggs?'] },
          { q: 'Thin or weak shells are a reason to…', correct: 'Look at your calcium plan (such as oyster shell) and overall system, not only the feed bag slogan', wrong: ['Ignore shell quality because layer feed was purchased once', 'Soak every egg for an hour as the first fix', 'Invent a sale price and sell them anyway'], why: 'Layer feed helps; you still watch shell quality and manage a calcium plan.', hints: ['What free-choice calcium example does this unit name?'] }
        ]) },
      { id: 'liv-u6-collect', title: 'Egg handling habits', kind: 'mc',
        gen: mcPool([
          { q: 'Collecting eggs regularly helps…', correct: 'reduce breakage, broodiness pressure, and dirty/lost eggs', wrong: ['raise invented market prices automatically', 'replace the need for clean nesting areas', 'make roosters lay'], why: 'Fresh collection is husbandry, not a price claim.' },
          { q: 'A dirty nest box usually means you should…', correct: 'clean/refresh bedding and check for broken eggs or wet spots', wrong: ['publish a phone number', 'count a made-up flock size as the fix', 'stop providing water'], why: 'Hygiene and observation.' },
          { q: 'Preferred handling guidance in this unit is to…', correct: 'Collect often, prefer dry cleaning when you can, and store cool and consistent', wrong: ['Leave eggs in manure until the weekend', 'Soak first, always, because myths say so', 'Store in a hot, swinging-temperature porch'], why: 'Regular collection, sound handling, and steady cool storage protect quality.', hints: ['What happens to an egg left in a dirty nest?'] },
          { q: 'Dirty, cracked inventory is mainly…', correct: 'A system problem (nests, collect rhythm, handling) — not just a branding problem', wrong: ['Proof that legal shortcuts are required', 'A reason to stop offering oyster shell', 'Unrelated to nest cleanliness'], why: 'Slack shows up as dirty nests and cracked eggs. Fix the system.', hints: ['Where did those eggs sit, and for how long?'] }
        ]) },

      { id: 'liv-u6-rounds', title: 'Egg-collect rounds', kind: 'numeric',
        gen(r){
          const t=r.pick([2,3]), d=r.pick([5,6,7]);
          return {
            prompt: String.raw`You collect eggs ${t} times a day for ${d} days. How many collect rounds is that in all? Enter the number of rounds. (This is a count of trips, not a count of hens or eggs.)`,
            answers:[ans('r','r',t*d,'')],
            hints:['Multiply collects per day by the number of days.', String.raw`${t}\times${d}.`],
            solution: String.raw`<ol class="steps"><li>${t} rounds a day \times ${d} days = ${t*d} collect rounds.</li></ol>`,
          };
        } },
      { id: 'liv-u6-nests', title: 'Clean pads for nest boxes', kind: 'numeric',
        gen(r){
          const boxes=r.pick([4,5,6,8]), pads=r.pick([1,2]);
          return {
            prompt: String.raw`You refresh ${boxes} nest boxes and put ${pads} clean pad(s) in each box (a number this problem chose for practice, not a farm inventory). How many pads do you need? Enter the number of pads.`,
            answers:[ans('p','p',boxes*pads,'')],
            hints:['Multiply the number of boxes by the pads in each box.', String.raw`${boxes}\times${pads}.`],
            solution: String.raw`<ol class="steps"><li>${boxes} boxes \times ${pads} pad(s) each = ${boxes*pads} pads.</li></ol>`,
          };
        } },

      
    ],
  },
  {
    num: 7, slug: 'health-parasites', title: 'Health, Parasites & First Aid Mindset',
    blurb: 'Early sick signs; FAMACHA-style thinking for goats; red flags; quarantine — no DIY drug recipes.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Notice early sick signs across species, and know when to escalate rather than wait for days.</li>
<li>Explain FAMACHA as a trained anemia-scoring concept for goats — not a certification and not a pharmacy.</li>
<li>Follow the hard rule: vaccines and wormers only as vet or extension teach; no DIY drug recipes in this course.</li>
</ul>
<h2>Hook</h2>
<p>Early detection beats heroics. This unit teaches what to notice and when to escalate — not how to concoct medications on the kitchen counter. A farm that watches well needs fewer emergencies, and a farm that invents treatments creates new ones.</p>
<h2>Intuition</h2>
<p>Animals rarely send a text message. They show you a change: off feed or off water, standing apart from the group, diarrhea, a cough, labored breathing, sudden lameness, bloat, or odd neurologic behavior. Those signs are a language. Your job is to see them early and to know which ones are “call for help now,” not “check again next week.”</p>
<p>FAMACHA is a conjunctiva-color scoring idea used in some small-ruminant parasite programs, especially under barber-pole worm pressure. Pale inner eyelids can be a clue about anemia. The concept is worth knowing so you understand what a trained program is doing. This paragraph is not certification, and it does not give you a wormer decision chart. Those decision rules belong to vet and extension teaching.</p>
<p>The hard rule is there to protect animals and to protect you: no homemade drug recipes, no “I saw it online,” and no this-course dosing. Quarantine belongs with health, not only with new arrivals. Disposal of carcasses has to be ethical and legal.</p>
<h2>Practice on this farm</h2>
<p><strong>Early signs (all species):</strong> off feed or off water; isolation from the group; diarrhea, coughing, or labored breathing; sudden lameness, bloating, or neurologic oddness.</p>
<p><strong>Red flags.</strong> Pigs: down, distressed breathing, not rising, or neurologic signs — urgent. Poultry: sudden flock deaths, facial swelling, or a drastic drop in activity — isolate and get advice.</p>
<p><strong>FAMACHA-style concept for goats:</strong> learn it from extension or vet training if you will use it. Do not treat this lesson as a license to diagnose and dose on your own.</p>
<p><strong>Hard rule:</strong> vaccines and wormers only as vet or extension teach. No DIY drug recipes in this course. Quarantine sick and new animals. Dispose of carcasses ethically and legally.</p>
<div class="example"><h3>Worked example: a goat hanging back</h3>
<p>One Nubian is off by herself, slower to the feeder, and you think her inner eyelid looks pale. A forum post in your pocket offers a homemade wormer mix.</p>
<ol class="steps">
<li>Treat this as a real observation, not a vibe. Off feed plus isolation is an early sign. Pale conjunctiva is why FAMACHA-style programs exist — as a trained scoring idea, not as your internet certification.</li>
<li>Do not mix the homemade recipe. Decision rules for wormers belong to vet and extension teaching.</li>
<li>Separate her if you can, keep water in front of her, and escalate rather than “wait and see for days.”</li>
<li>Write down what you saw and when. Records help the professional you call, and they keep you honest later.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Waiting days on acute pig or poultry signs because “maybe she will snap out of it.”</li>
<li>Treating this lesson as FAMACHA certification, or using it as a homemade pharmacy.</li>
<li>Mixing sick and well animals to “keep them company.”</li>
<li>Inventing doses, cocktails, or withdrawal stories from memory or a forum.</li>
</ul></div>
<ul class="takeaways">
<li>Watch appetite, manure, breathing, and social isolation. Escalate early on red flags.</li>
<li>FAMACHA is a trained anemia-scoring concept for goats — not a DIY pharmacy and not a certificate from this unit.</li>
<li>Quarantine; ethical, legal disposal; professional guidance for drugs.</li>
</ul>
`,
    problems: [
      { id: 'liv-u7-signs', title: 'Early sick signs', kind: 'mc',
        gen: mcPool([
          { q: 'An early warning sign across species is…', correct: 'Off feed / isolation / abnormal manure or breathing', wrong: ['Extra curiosity at the gate only', 'Bright eyes and aggressive appetite', 'Normal roosting and chewing cud'], why: 'Behavior and output change first.' },
          { q: 'FAMACHA-style scoring is about…', correct: 'Checking conjunctiva color as an anemia / parasite management concept in goats', wrong: ['A DIY injectable recipe', 'Turkey egg grading', 'Pig wallow depth'], why: 'Concept from small-ruminant parasite programs.' },
          { q: 'Labored breathing, sudden lameness, or a pig that will not rise are…', correct: 'Red flags — escalate; do not wait days', wrong: ['Normal farrowing jokes', 'A reason to mix the animal into a new group', 'Signs this course treats with a homemade drug recipe'], why: 'Early detection beats heroics. Some signs are urgent.', hints: ['Which response is “call for help now,” not “see how next week looks”?'] },
          { q: 'This lesson’s mention of FAMACHA is…', correct: 'A concept to understand, learned for real use from extension or vet training — not a certificate from this unit', wrong: ['Your license to diagnose and dose on a forum chart', 'Proof goats never get anemia', 'A replacement for watching appetite and manure'], why: 'Know the idea. Do not treat this paragraph as certification.', hints: ['Where do you actually learn to use FAMACHA?'] }
        ]) },
      { id: 'liv-u7-drugs', title: 'Drug & quarantine rules', kind: 'mc',
        gen: mcPool([
          { q: 'This course’s rule on wormers/vaccines?', correct: 'Only as vet/extension teach — no DIY drug recipes', wrong: ['Mix random cattle pour-ons for goats from memory', 'Dose by Facebook poll', 'Skip all quarantine forever'], why: 'Safety and stewardship.' },
          { q: 'New or sick animals should be…', correct: 'Quarantined when practical', wrong: ['Mixed immediately with neonates', 'Hidden from observation', 'Given unlabeled powders'], why: 'Biosecurity.' },
          { q: 'A forum “homemade wormer mix” should be…', correct: 'Left unused — no DIY drug recipes in this course', wrong: ['Tried first, then reported to a vet if it fails', 'Fed to the whole herd as biosecurity', 'Used to skip quarantine'], why: 'Vaccines and wormers only as vet or extension teach.', hints: ['What is the hard rule in this unit?'] },
          { q: 'Carcass disposal after a death should be…', correct: 'Ethical and legal — not improvised as a shortcut', wrong: ['Ignored because records are enough', 'A chance to invent a headcount for this course', 'Handled with a homemade drug protocol from this lesson'], why: 'The hard rule includes ethical, legal disposal, alongside quarantine and professional drug guidance.', hints: ['Which two words describe proper disposal in this unit?'] }
        ]) },
      { id: 'liv-u7-vet', title: 'When to call for help', kind: 'mc',
        gen: mcPool([
          { q: 'Withdrawal times and labeled use matter because…', correct: 'food safety and legal/responsible drug use depend on them', wrong: ['they set the farm’s public phone tree', 'they invent headcounts', 'parasites enjoy paperwork'], why: 'Stewardship and compliance — no invented prices.' },
          { q: 'Best early response to an animal that is off-feed and dull…', correct: 'observe vitals/behavior, isolate if needed, and get experienced/vet guidance rather than guessing strong drugs', wrong: ['post a sale price first', 'ignore for a month on purpose', 'share someone else’s private phone number as content'], why: 'Assessment before treatment.' },
          { q: 'Written notes of what you saw and when help because…', correct: 'They make escalation more useful to the professional you call, and they beat memory', wrong: ['Vets refuse notes', 'Notes replace water and quarantine', 'This course wants invented headcounts in the notebook'], why: 'Records are part of a first-aid mindset, not a substitute for care.', hints: ['What would you want in your hand when you make the call?'] },
          { q: 'Sudden flock deaths or facial swelling in poultry are a reason to…', correct: 'Isolate and get advice — those are red flags', wrong: ['Mix the remaining birds into another species group', 'Start a DIY drug recipe from this lesson', 'Wait a week because poultry always recover quietly'], why: 'Poultry red flags get isolation and professional advice, not a kitchen protocol.', hints: ['What does this unit say to do with drastic poultry signs?'] }
        ]) },

      { id: 'liv-u7-scans', title: 'Sick-sign scans', kind: 'numeric',
        gen(r){
          const t=3, d=r.pick([4,5,6,7]);
          return {
            prompt: String.raw`You do a sick-sign scan (appetite, manure, breathing, who is hanging back) at morning, midday, and evening - 3 scans a day - for ${d} days. How many scans is that in all? Enter the number of scans.`,
            answers:[ans('s','s',t*d,'')],
            hints:['Three scans a day, times the number of days.', String.raw`3\times${d}.`],
            solution: String.raw`<ol class="steps"><li>3 scans a day \times ${d} days = ${3*d} scans.</li></ol>`,
          };
        } },
      { id: 'liv-u7-calls', title: 'Notes before a call', kind: 'numeric',
        gen(r){
          const n=r.pick([3,4,5,6]);
          return {
            prompt: String.raw`Before you call for professional advice, you write ${n} observed facts (what you saw and when) plus 1 question you want to ask. How many lines is that on your note? Enter the total number of lines.`,
            answers:[ans('n','n',n+1,'')],
            hints:['Add the observed facts and the one question.', String.raw`${n}+1.`],
            solution: String.raw`<ol class="steps"><li>${n} observed facts + 1 question = ${n+1} lines.</li><li>The point is a usable note, not a headcount of animals.</li></ol>`,
          };
        } },

      
    ],
  },
  {
    num: 8, slug: 'breeding-sales-honesty', title: 'Breeding, Sales & Customer Honesty',
    blurb: 'Live-sale ethics; processor logistics; goat clearing quotes; turkey/egg direct sales; stewardship frame.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Describe animals honestly at sale: age, sex, temperament, and known health.</li>
<li>Disclose Kunekune processor limits and the live / custom-exempt logistics without inventing details.</li>
<li>Quote goat clearing, turkey sales, and egg talk with a realistic scope, and treat stewardship as care plus truth.</li>
</ul>
<h2>Hook</h2>
<p>Reputation is a farm asset. Breeding records and honest sales pitches keep Sandy Boots sustainable when processors are picky and buyers are still learning. A short-term stretch of the truth becomes a long-term problem the next time someone asks a neighbor about you.</p>
<h2>Intuition</h2>
<p>Honesty is not a personality style you add at checkout. It is part of the same stewardship as water and fence. If it is not true, it does not belong in the pitch — not about butchers, not about how fast goats will clear a thicket, not about a turkey’s weight, and not about whether you are already legal to sell eggs.</p>
<p>The Kunekune story has to include a limit many buyers have never heard: many plants refuse the breed. The model discussed here is a live sale, with optional processing at Whispering Pines in Emory, Texas, a custom-exempt plant on the order of about 116 miles from the farm area. The buyer owns the animal before slaughter and pays the plant. You are not improvising retail meat claims under that model.</p>
<p>If your family talks about animals as a trust, keep that sincere. Never use faith language, or any other high language, to excuse cutting corners on welfare or on truth.</p>
<h2>Practice on this farm</h2>
<ul>
<li>Describe age, sex, temperament, and known health honestly.</li>
<li>For Kunekunes: remind buyers that many plants refuse the breed. Explain live sale and optional Whispering Pines (Emory, TX) custom-exempt logistics (about 116 miles as context). The buyer owns the animal before slaughter and pays the plant.</li>
<li>Quote land-clearing jobs with fence needs, duration realism, and plant types. Underpromise; overdeliver.</li>
<li>Turkeys: honest weight and age. Eggs: only after you have verified Texas rules.</li>
<li>Keep breeding records: dates, animals, outcomes. Records make honesty easier under pressure.</li>
</ul>
<div class="example"><h3>Worked example: writing a short, true answer</h3>
<p>A message asks, “If I buy a pig Saturday, can you guarantee the town butcher will take it Monday, and also can the Cedar Crew finish my brush this weekend?”</p>
<ol class="steps">
<li>Answer the butcher question with the limit, not with a hope: many plants refuse Kunekunes. You sell live. Some buyers use Whispering Pines in Emory (custom-exempt, about 116 miles). They own the animal before slaughter and pay the plant.</li>
<li>Answer the clearing question with scope, not with a heroic yes: fence, time, and plant type matter, and a weekend “total clean” is the kind of promise this farm does not make.</li>
<li>Leave out anything this course does not give you: phone numbers, invented prices, legal meat-retail claims, or a guaranteed appointment you do not have.</li>
<li>If the Saturday pickup happens, the animal still gets water, containment, and truthful paperwork first. The sale does not outrank chores.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Promising that every town butcher will take a Kunekune.</li>
<li>Inventing a phone number, a price, or a legal shortcut to close a sale.</li>
<li>Quoting a clearing job as a one-weekend miracle with no fence talk.</li>
<li>Fudging turkey weight or age, or selling eggs before you have checked Texas rules.</li>
<li>Using high language about care while skipping water, shade, or truth.</li>
</ul></div>
<ul class="takeaways">
<li>Honest live sales; processor limits disclosed; buyer ownership before slaughter on the custom-exempt path.</li>
<li>Clearing quotes with realistic scope. Records on breeding and sales.</li>
<li>Stewardship is care plus truth.</li>
</ul>
`,
    problems: [
      { id: 'liv-u8-ethics', title: 'Customer honesty', kind: 'mc',
        gen: mcPool([
          { q: 'Before a Kunekune live sale, disclose…', correct: 'That many processors refuse Kunekunes and explain the live/custom-exempt path', wrong: ['That every grocery butcher will take them gladly', 'Nothing about logistics', 'A fake inspection stamp'], why: 'Avoid failed slaughter appointments.' },
          { q: 'Under the Whispering Pines custom-exempt model described…', correct: 'Buyer owns the animal before slaughter and pays the plant', wrong: ['Farm sells boxed retail chops by default under that story', 'Ownership never transfers', 'The plant always buys the live pig from you as packer'], why: 'Live animal → owner → custom plant.' },
          { q: 'A true Kunekune sales sentence includes…', correct: 'Age, sex, temperament, and known health — told honestly', wrong: ['A guarantee every town butcher will say yes', 'An invented phone number for the plant', 'A retail packed-meat claim under the live/custom-exempt model'], why: 'Describe the animal truly. Logistics honesty is separate from fiction.', hints: ['Which facts about the animal itself belong in the pitch?'] },
          { q: 'About 116 miles to Emory is mentioned so that you…', correct: 'Plan the trip and treat it as real distance, not as next door', wrong: ['Can invent a faster route and a phone number', 'Can skip telling buyers about processor limits', 'Can quote a packed-meat retail price from this course'], why: 'Distance context is logistics honesty.', hints: ['Is Whispering Pines described as across the driveway?'] }
        ]) },
      { id: 'liv-u8-quotes', title: 'Clearing quotes', kind: 'mc',
        gen: mcPool([
          { q: 'Goat clearing quotes should…', correct: 'Stay realistic on time/scope and mention fencing needs', wrong: ['Guarantee instant bare soil always', 'Ignore predators and water', 'Promise copper cures brush'], why: 'Underpromise; overdeliver.' },
          { q: 'A turkey or egg claim in a sales pitch should…', correct: 'Use honest weight and age for turkeys, and mention eggs only after Texas rules are verified', wrong: ['Invent a weight that sounds better', 'Treat unverified egg sales as already legal', 'Skip records because the quote is verbal'], why: 'Turkeys: honest weight and age. Eggs: verify the rules first.', hints: ['Which two products have specific honesty rules in this unit?'] },
          { q: '“Underpromise and overdeliver” on a clearing job means…', correct: 'Quote fence needs, time, and plant types realistically, rather than a one-weekend miracle', wrong: ['Promise a parking lot and hope', 'Skip fencing talk so the job starts faster', 'Use faith or high language to excuse a thin plan'], why: 'Realistic scope protects the animals and your reputation.', hints: ['What belongs in the quote besides enthusiasm?'] },
          { q: 'Breeding records support honest sales because…', correct: 'Dates and outcomes are easier to tell truly when they are written down', wrong: ['Records let you invent a better pedigree under pressure', 'Memory is more professional than paper', 'Records replace water and fence'], why: 'Records make honesty easier when a buyer is waiting.', hints: ['What beats a handshake memory?'] }
        ]) },
      { id: 'liv-u8-honesty', title: 'Sales honesty check', kind: 'mc',
        gen: mcPool([
          { q: 'Honest livestock sales emphasize…', correct: 'accurate descriptions of health, temperament, and known issues', wrong: ['invented phone numbers in lessons', 'made-up herd headcounts as curriculum facts', 'fake market prices presented as farm data'], why: 'Ethics over hype; this course does not invent farm commercial figures.' },
          { q: 'If you do not know an answer a buyer asks…', correct: 'say you do not know and offer to find out', wrong: ['invent a confident number', 'guess a phone contact for someone else', 'change the subject to headcount bragging'], why: 'Integrity.' },
          { q: 'Using sincere “animals as a trust” language is fine if…', correct: 'It stays sincere and never excuses cutting corners on welfare or truth', wrong: ['It replaces the live-sale processor disclosure', 'It lets you skip night lockup', 'It authorizes invented legal claims'], why: 'Stewardship is care plus truth, not high language over a skipped chore.', hints: ['Can a good sentence excuse a dry waterer or a false butcher promise?'] },
          { q: 'If this course did not give you a phone number or a price, you should…', correct: 'Leave it uninvented', wrong: ['Invent one to sound complete', 'Borrow any number from a different farm’s ad', 'Pretend the plant is across the driveway'], why: 'No invented phone numbers or off-script prices. Honesty includes silence where you do not have a fact.', hints: ['What does this curriculum refuse to invent?'] }
        ]) },

      { id: 'liv-u8-hours', title: 'Planning hours to Emory', kind: 'numeric',
        gen(r){
          const speed=r.pick([29,58]);
          const hrs=116/speed;
          return {
            prompt: String.raw`A buyer is planning the optional trip to Whispering Pines in Emory, about 116 miles one way. If they average ${qty(speed,'mph')}, how many hours is the one-way drive in this simple model? Enter the number of hours.`,
            answers:[ans('t','t',hrs,'h')],
            hints:['Time = distance divided by speed.', String.raw`116\div${speed}.`],
            solution: String.raw`<ol class="steps"><li>$116\div${speed}=${fmt(hrs)}$ hours one way in this planning model.</li><li>Tell the distance honestly; do not treat it as next door, and do not invent a phone number to go with it.</li></ol>`,
          };
        } },
      { id: 'liv-u8-round', title: 'Round-trip hours', kind: 'numeric',
        gen(r){
          const speed=r.pick([29,58]);
          const hrs=232/speed;
          return {
            prompt: String.raw`Using 116 miles one way (232 miles there and back) and a steady ${qty(speed,'mph')}, how many hours is the round trip in this simple model? Enter the number of hours.`,
            answers:[ans('t','t',hrs,'h')],
            hints:['Round-trip distance is 2 x 116 = 232 miles, then divide by speed.', String.raw`232\div${speed}.`],
            solution: String.raw`<ol class="steps"><li>Round trip: $2\times 116=232$ miles.</li><li>$232\div${speed}=${fmt(hrs)}$ hours in this model.</li></ol>`,
          };
        } },

      
    ],
  },
  {
    num: 9, slug: 'capstone', title: 'Capstone: Week Plan & Customer FAQ',
    blurb: 'Plan a chore week; fence/water checklist; answer one tough customer FAQ honestly.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Build a week of chores with the Unit 1 order baked in, plus deeper checks on a realistic rhythm.</li>
<li>Run a fence and water checklist you could actually carry, including gates, hot wire, and pressure points.</li>
<li>Write a customer FAQ answer that discloses limits on pigs, goats, turkeys, or eggs.</li>
</ul>
<h2>Hook</h2>
<p>This capstone pulls the farm together. A beautiful unit on Kunekunes or layers does not help if Saturday morning has no plan. Stewardship shows up as boring consistency: the same good order, a checklist you will actually run, and a sentence you can say to a customer without crossing your fingers.</p>
<h2>Intuition</h2>
<p>A week plan is the Unit 1 order, repeated, with a few deeper passes so the “quick glance” does not become the only glance. Daily work covers water, feed, a fence look, and shelter or roost lock. A few times a week you walk farther, check wallows and shade, collect eggs with discipline, and look at browse and pasture. Weekly, you face records and supplies — the unglamorous list that keeps alfalfa, mineral, and oyster shell from running out midweek.</p>
<p>A checklist is only as good as the latches and waterers it forces you to touch. “I meant to” does not hold a pig or hydrate a goat.</p>
<p>A FAQ answer is a honesty test under friendly fire. If your answer invents a phone number, hides a processor limit, or promises a legal status you have not verified, it fails — even if it sounds confident.</p>
<h2>Practice on this farm</h2>
<p><strong>Chore week (template):</strong></p>
<ul>
<li>Daily: water → feed → a quick fence glance → shelter or roost lock.</li>
<li>Two or three times a week: a deeper fence walk, a wallow and shade check, egg-collect discipline, and a browse or pasture glance.</li>
<li>Weekly: records (breeding, sales, and treatments only as vet advice directs), a quarantine check, and a supply list (alfalfa, mineral, oyster shell).</li>
</ul>
<p><strong>Fence and water checklist:</strong> waterers full, clean enough, and not frozen or algae-choked; hot-wire voltage and physical barrier integrity; gates that latch, with no “temporary” prop sticks left behind; dig-outs at pig pressure points; goat climb spots.</p>
<p><strong>Sample FAQ</strong> (practice honesty): <em>“Can I just take these Kunekunes to the processor in town?”</em> — Many plants refuse Kunekunes. We sell live. Some buyers use Whispering Pines in Emory (custom-exempt, on the order of about 116 miles). You own the animal before slaughter and pay the plant. We do not pretend every butcher will say yes.</p>
<div class="example"><h3>Worked example: Saturday, three problems at once</h3>
<p>You walk out to an empty pig waterer, a loose gate pin, and a buyer asking whether “any butcher” will take Kunekunes.</p>
<ol class="steps">
<li>Fix the water. That is still first, capstone week or not.</li>
<li>Seat the gate pin and look at the nearby line. A loose pin is a containment failure, not a later chore.</li>
<li>Then answer the buyer with the honest FAQ: many plants refuse the breed; live sale; optional Whispering Pines custom-exempt path; buyer owns the animal before slaughter and pays the plant. No invented phone number, no guarantee about “any butcher,” no invented headcount or price.</li>
<li>After the visit, note the loose pin and the waterer in the week’s records so the “quick glance” tomorrow is not starting from zero.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Writing a pretty week plan and then skipping water because pasture looks green.</li>
<li>A checklist that is only photos, or only feed, with no latch and no hot-wire check.</li>
<li>Leaving a prop stick in a gate “just for a minute.”</li>
<li>A FAQ that promises every town butcher will take the pig, or that invents a phone number “to be helpful.”</li>
<li>Letting a sales conversation outrank the animals in front of you.</li>
</ul></div>
<ul class="takeaways">
<li>Write the week; run the checklist. Daily backbone: water → feed → fences → shelter or lockup.</li>
<li>FAQ answers disclose limits. They do not invent phone numbers, headcounts, or off-script prices or legal claims.</li>
<li>Stewardship shows in boring consistency.</li>
</ul>
`,
    problems: [
      { id: 'liv-u9-checklist', title: 'Fence/water checklist', kind: 'mc',
        gen: mcPool([
          { q: 'A fence/water checklist should include…', correct: 'Water working + fence/hot-wire integrity + gates latching', wrong: ['Only Instagram photos', 'Only bagged feed prices', 'Skipping water if pasture is green'], why: 'Containment + hydration.' },
          { q: 'Daily backbone of the chore week?', correct: 'Water → feed → fences → shelter/lockup', wrong: ['Sales calls → grain → ignore water', 'Shelter only on Sundays', 'Fences once a year'], why: 'Unit 1 order scales to a week plan.' },
          { q: 'A “temporary” stick propping a gate is…', correct: 'A failure — gates need to latch, and prop sticks should not be left behind', wrong: ['An approved checklist item', 'Better than testing a hot wire', 'Fine if pasture looks green'], why: 'The checklist includes gates that actually latch.', hints: ['What belongs on the gate: a latch, or a stick you meant to move later?'] },
          { q: 'Weekly records and a supply list (alfalfa, mineral, oyster shell) belong in the plan so that…', correct: 'You do not discover midweek that a basic supply has run out, and treatments stay tied to vet advice', wrong: ['You can invent headcounts for this course', 'Daily water checks can be skipped', 'You have something to photograph instead of walking fence'], why: 'The unglamorous weekly list is part of consistency.', hints: ['What does a supply list prevent?'] }
        ]) },
      { id: 'liv-u9-faq', title: 'Customer FAQ quality', kind: 'mc',
        gen: mcPool([
          { q: 'A good Kunekune processor FAQ answer…', correct: 'Admits many plants refuse them and explains live/custom-exempt logistics honestly', wrong: ['Promises every town butcher will take them', 'Invent a phone number for Whispering Pines in this course', 'Avoids mentioning buyer ownership before slaughter'], why: 'Honesty + correct model; no invented phone numbers.' },
          { q: 'This curriculum avoids inventing…', correct: 'Phone numbers, fixed headcounts, and off-script prices/legal claims', wrong: ['Chore order', 'Pasture-first Kunekune framing', 'Night lockup for turkeys'], why: 'Farm-accurate boundaries.' },
          { q: 'A confident FAQ that hides a processor limit…', correct: 'Fails the honesty test, even if it sounds smooth', wrong: ['Is preferred for marketing', 'Is required if the buyer is in a hurry', 'Can invent a phone number to seem complete'], why: 'If your answer invents a contact or hides a limit, it fails.', hints: ['Does confidence fix a false sentence?'] },
          { q: 'The sample FAQ in this unit says the buyer…', correct: 'Owns the animal before slaughter and pays the plant', wrong: ['Buys packed farm retail meat under that model', 'Should call a phone number invented in this lesson', 'Can assume every town butcher will say yes'], why: 'That ownership-and-payment sentence is the custom-exempt path, told plainly.', hints: ['Who owns the animal, and who pays the plant?'] }
        ]) },
      { id: 'liv-u9-scenario', title: 'Capstone scenario', kind: 'mc',
        gen: mcPool([
          { q: 'Saturday AM: empty pig waterer, loose gate pin, and a buyer asking if “any butcher” takes Kunekunes. First move?', correct: 'Fix water, secure the gate, then answer the buyer honestly about processor limits', wrong: ['Ignore water; close the sale with a guarantee any butcher will take them', 'Drive to Emory before watering', 'Turn goats in with turkeys while you think'], why: 'Animals first; honesty second — same visit.' },
          { q: 'After you fix water, secure the gate, and answer the buyer, a good next habit is…', correct: 'Note the loose pin and the dry waterer in the week’s records so tomorrow is not starting from zero', wrong: ['Erase the event so the checklist stays pretty', 'Drive to Emory before watering the next morning', 'Invent a headcount for the FAQ'], why: 'The capstone is a system: chores, checklist, honest words, and records.', hints: ['How does a Saturday surprise become useful on Sunday?'] },
          { q: 'Pasture looking green is not a reason to…', correct: 'Skip confirming that waterers actually work', wrong: ['Walk a fence line later in the week', 'Latch a roost', 'Answer a buyer honestly'], why: 'Green grass does not hydrate a pig if the waterer is empty.', hints: ['What still comes first in the capstone week?'] },
          { q: 'An FAQ answer and a chore checklist fail if they…', correct: 'Invent phone numbers, headcounts, or off-script prices or legal claims, or skip the animals in front of you', wrong: ['Disclose processor limits', 'Include hot-wire and gate checks', 'Keep the Unit 1 chore order'], why: 'This curriculum’s boundary is honesty plus animals first.', hints: ['What is off limits to invent, and who comes first on Saturday morning?'] }
        ]) },

      { id: 'liv-u9-daily', title: 'Daily stage-passes in a week', kind: 'numeric',
        gen(r){
          const days=r.pick([6,7]);
          return {
            prompt: String.raw`The daily backbone has 4 stages (water, feed, fences, shelter or lockup). If you run that full sequence each day for ${days} days, how many stage-passes is that in all? Enter the number of stage-passes.`,
            answers:[ans('n','n',4*days,'')],
            hints:['Multiply 4 stages by the number of days.', String.raw`4\times${days}.`],
            solution: String.raw`<ol class="steps"><li>4 stages a day \times ${days} days = ${4*days} stage-passes.</li></ol>`,
          };
        } },
      { id: 'liv-u9-items', title: 'Checklist items', kind: 'numeric',
        gen(r){
          const _pad=r.int(1,5);
          return {
            prompt: String.raw`This unit's fence-and-water checklist names these items: (1) waterers full, clean enough, and not frozen or algae-choked; (2) hot-wire voltage and physical barrier integrity; (3) gates that latch, with no leftover prop sticks; (4) dig-outs at pig pressure points; (5) goat climb spots. How many items is that? Enter the number of items.`,
            answers:[ans('n','n',5,'')],
            hints:['Count the five numbered items in the question.', 'The list in the lesson has five checks.'],
            solution: String.raw`<ol class="steps"><li>Five items are named, so the count is 5.</li><li>The point of counting them is to remember to run all five, not to invent a herd size.</li></ol>`,
          };
        } },

    ],
  },
];

module.exports = buildTrack(reg.get('livestock'), units);
