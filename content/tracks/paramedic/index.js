'use strict';
const { buildTrack } = require('../../lib/trackContent');
const { mcPool } = require('../../helpers');
const { byId: reg } = require('../registry');

/** Educational principles only — not certification, not a skills lab, not protocols, no drug doses. */

function mc(id, title, variants) {
  return { id, title, kind: 'mc', gen: mcPool(variants) };
}

const SCOPE = 'This module is educational only. It is not a skills lab, not a certification course, and not medical direction. You will not find drug doses or local protocols here. Hands-on skills belong in an accredited class with an instructor.';

const units = [
  {
    num: 1, slug: 'scene-safety', title: 'Scene Safety & Body Substance Isolation',
    blurb: 'You cannot help if you become a patient. Hazards, PPE mindset, and calling for the right resources.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Pause and scan for hazards before you make patient contact.</li>
<li>Match PPE and body-substance isolation to the likely exposure risk.</li>
<li>Know when to stage and call more resources, instead of walking into an uncontrolled hazard.</li>
</ul>
<h2>Hook</h2>
<p>If you are an EMT — like Nathan at Acadian Ambulance — every call starts before you touch the patient. The rescue stories that end with a second patient almost always started with someone skipping the first ten seconds of looking around.</p>
<h2>Intuition</h2>
<p>If the scene can hurt you, walking in unprotected is not bravery. It removes help from the system. Traffic, fire, downed wires, violence, an unstable structure, and unknown chemicals can all turn a responder into a patient. Make the scene safer, or wait for the right team, then care for the person who called.</p>
<p>Body-substance isolation is the same idea applied to germs and fluids. You match the barrier to the risk: gloves for most contact, more protection when there is spraying blood, airway droplets, or unknown chemicals. It is not a fashion choice, and it is not optional after the call — hand hygiene still matters when the gloves come off.</p>
<h2>Formal idea</h2>
<p>Build a habit loop you can say out loud:</p>
<ol>
<li>Stop at the threshold. What can hurt me or my partner?</li>
<li>How many patients? What was the mechanism? Do we need fire, law enforcement, or a higher level of care?</li>
<li>Choose PPE that matches blood, airway droplets, chemicals, or unknown fluids.</li>
<li>If the scene is unsafe, stage in a safe place, help control traffic or the hazard from a distance, and wait — then begin care.</li>
</ol>
<p>AEMT and paramedic training add tools, but they never skip this step. Advanced skills do not make a live wire safer.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>You and your partner, both EMTs, arrive at a car-versus-pole. Power lines are down on the hood. One driver is awake and waving from the front seat.</p>
<ol class="steps">
<li><strong>Presentation.</strong> You can see a patient, and you can also see a hazard that can kill a responder in a second.</li>
<li><strong>Assessment.</strong> Treat downed wires as live until the utility or fire service says otherwise. The patient is showing that an airway is at least temporarily open, but the car is not a safe workspace.</li>
<li><strong>Decision.</strong> Keep clear. Request the right resources. Speak to the patient from a safe distance if you can do that without entering the hazard. Begin hands-on care only after the electrical hazard is controlled.</li>
</ol>
<p>The “brave” move of running to the window is the move that can leave your partner alone, with two patients and no extra help on the way.</p></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Tunnel vision on the patient. Fix: force a pause at the threshold and name one hazard out loud before you step in.</li>
<li>Ignoring moving traffic because “this will only take a second.” Fix: people and cars still need a protected space. Call for traffic control when you need it.</li>
<li>Treating this web module as a license to practice, or as a replacement for your service’s training. It is neither.</li>
</ul></div>
<ul class="takeaways">
<li>Scene safety comes first, at every level from EMT to paramedic.</li>
<li>Match resources and PPE to the problem you actually have.</li>
<li>Study is not a license, a skills lab, or medical direction.</li>
</ul>
`,
    problems: [
      mc('med-u1-mc', 'Scene safety choices', [
        { q: 'You arrive on a call and can already see the patient. What is your first priority?', correct: 'scene safety', wrong: ['starting an IV on yourself', 'ignoring downed power lines to save seconds', 'demanding insurance cards first'], why: 'If you become a patient, you cannot help, and you add a second victim to the system.', hints: ['Ask what has to be true before anyone can give useful care.'] },
        { q: 'This training track is which of the following?', correct: 'educational principles — not a certification', wrong: ['a license to practice independently', 'a replacement for medical direction', 'permission to invent drug doses'], why: 'The module teaches ideas. Certification, skills, doses, and protocols come from accredited training and medical direction.', hints: ['Look at the scope sentence in the lesson: what does this track refuse to be?'] },
        { q: 'You have multiple patients and traffic is still moving through the scene. What is the best study answer?', correct: 'prioritize safety and call appropriate additional resources', wrong: ['send untrained bystanders into the travel lane without any control', 'leave without notifying anyone', 'begin complex procedures in the travel lane as if it were a treatment room'], why: 'You cannot treat well in a live travel lane, and you cannot manage several patients without enough help. Make it safer and build the system around the problem.', hints: ['Name the hazard and the resource problem, then pick the action that addresses both.'] },
        { q: 'Why is walking into an uncontrolled hazard a poor choice, even if a patient is visible and calling for help?', correct: 'you can become a second patient and remove help from the system', wrong: ['patients are never in real danger', 'EMTs are not allowed to request fire or law', 'scene safety matters only after transport'], why: 'Responder safety is patient care. A second victim makes the original patient’s situation worse.', hints: ['Think about what your partner is left with if you go down at the same scene.'] },
      ]),
      mc('med-u1-ppe', 'PPE & staging judgment', [
        { q: 'Body-substance isolation means which of the following?', correct: 'choosing barriers that match the likely exposure', wrong: ['never wearing gloves', 'wearing PPE only as a fashion choice', 'skipping hand hygiene after the call'], why: 'Match the protection to the risk: contact, splashes, airway droplets, or chemicals. Take the gloves off cleanly, then wash.', hints: ['The word “isolation” is about a barrier between you and a substance, sized to the risk.'] },
        { q: 'Staging away from a violent scene until law enforcement arrives is which of the following?', correct: 'appropriate when the scene is unsafe', wrong: ['always cowardly', 'forbidden in all systems', 'the same as abandoning a patient without notification'], why: 'You cannot treat if you become a patient. Staging, notifying, and waiting for a safer scene is part of the job, not a refusal to care.', hints: ['Separate “I will not help” from “I will help as soon as the scene is safe enough to enter.”'] },
        { q: 'After you remove your gloves at the end of a call, what still matters?', correct: 'hand hygiene', wrong: ['nothing; gloves make washing unnecessary', 'only documenting the glove size', 'spraying the patient record with disinfectant instead of washing'], why: 'Gloves are a barrier during care. They are not a substitute for washing when they come off.', hints: ['Think about what can be on the gloves, and what happens when you take them off.'] },
        { q: 'An AEMT or paramedic arriving after you does not change which of the following?', correct: 'the need to keep the scene safe before and during care', wrong: ['whether fire can ever be called', 'whether anyone may wear gloves', 'the fact that downed wires are decorative only'], why: 'A higher certification adds tools. It does not cancel physics, traffic, or violence.', hints: ['Which part of the habit loop is independent of your scope of practice?'] },
      ]),
      mc('med-u1-case', 'Case: presentation to decision', [
        { q: 'You and your partner, both EMTs, are dispatched to a person who “doesn’t look right.” As you walk up, a family member is yelling from the porch. You smell smoke and see haze in the open doorway. The patient is on the floor just inside. What is your best first decision?', correct: 'stay outside, request fire, and do not enter a smoke-filled structure until it is safer', wrong: ['run in immediately because you can already see the patient', 'invent a drug dose from memory and shout it through the door', 'send the family member back in alone and leave the scene'], why: 'Smoke and a possible fire are hazards that can create more patients. Request the right resource and keep yourself in a position to help when the interior is safer.', hints: ['Name the hazard in the doorway before you name a treatment.'] },
        { q: 'On a two-lane road at night you find a car versus a utility pole. Wires are down across the hood. The driver is awake and waving. As an EMT, what is your best first decision?', correct: 'treat the wires as live, keep clear, request utility or fire, and try to talk to the driver from a safe distance', wrong: ['walk up to the window to start a full history, because the driver looks fine', 'tug the wires off the hood with your bare hands to save time', 'park in the live lane with no warning devices so you are closer'], why: 'Downed wires are a scene problem, not a “looks awake, so it is safe” problem. Control the hazard, then make contact.', hints: ['The driver is waving, which is useful information — and it does not make the wires safe.'] },
        { q: 'You are first on scene at a parking-lot fight that is still going, with two people down. Law enforcement has not arrived. What is the best study decision?', correct: 'stage in a safe location, notify dispatch, and wait until the violence is controlled', wrong: ['walk into the fight to start bandaging, because “someone has to”', 'drive away without telling dispatch what you see', 'ask untrained bystanders to restrain everyone while you start advanced procedures'], why: 'An uncontrolled fight is an unsafe scene. Staging and reporting is care for the people already hurt, and for you.', hints: ['Can you do useful assessment in the middle of an active fight?'] },
        { q: 'A patient has a bleeding arm in a driveway. There is no other obvious hazard. What is the best PPE mindset before you make contact?', correct: 'put on barriers that match likely blood exposure, then approach', wrong: ['skip gloves because the driveway is familiar', 'wait for a paramedic before any basic protection is allowed', 'put on PPE only after you have already handled the wound'], why: 'This is a blood-exposure risk. Match the barrier to that risk, then treat. You do not need a higher certification to use basic isolation.', hints: ['What substance are you likely to meet, and what barrier matches it?'] },
      ]),
    ],
  },
  {
    num: 2, slug: 'primary-survey', title: 'Primary Survey: Find Immediate Killers',
    blurb: 'ABC / CAB framing, general impression, and sick vs not-yet-sick.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Name the life threats the primary survey is hunting.</li>
<li>Use a general impression (sick versus not-sick) to set urgency.</li>
<li>Reassess after every major change, instead of trusting a single good sign.</li>
</ul>
<h2>Hook</h2>
<p>Paperwork never saved an airway. The primary survey is a fast hunt for problems that can kill in minutes. For an EMT, this is the core of every medical and trauma call. AEMT and paramedic providers add tools, but they still start here.</p>
<h2>Intuition</h2>
<p>Ask three plain questions. Is air moving? Is blood staying inside the body and circulating? Is the brain getting a share? Fix those problems before you take a leisurely history. A person can look “pretty good” on one vital sign and still be in deep trouble if the whole picture is bad.</p>
<p>Your <strong>general impression</strong> is the first glance: do they look sick? Is the work of breathing high? What is their color? Are they confused or unresponsive? That glance is not a diagnosis. It is a way to set urgency so you do not wander.</p>
<h2>Formal idea</h2>
<p>Training systems order the letters slightly differently. <strong>ABC</strong> (airway, breathing, circulation) is a common medical framing. <strong>CAB</strong> in cardiac arrest emphasizes circulation and compressions early. The shared idea is the same: life threats before details.</p>
<p>A talking adult usually has a temporarily adequate airway — air is moving well enough to speak. That is reassuring for the moment. It is not a promise that the airway will stay open, so you still reassess. After you do something that matters (open an airway, control a bleed, change position), you look again. The primary survey is a loop, not a one-time checklist.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>After a crash, you find a pale, sweaty adult who can barely speak and seems barely aware of you.</p>
<ol class="steps">
<li><strong>Presentation.</strong> Skin signs and almost no speech already say “sick,” even before a full set of numbers.</li>
<li><strong>Assessment.</strong> This is not the moment for a long medication list. Hunt the airway, breathing, and circulation threats. Is the airway open? Is air actually moving? Is there obvious bleeding? Does the pulse feel weak or too fast?</li>
<li><strong>Decision.</strong> Treat this person as sick. Manage life threats as you are trained, call for a higher level of care if you need it, and reassess after each major action. Do not let one normal-looking number talk you out of the whole picture.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Reassuring yourself with one good vital sign while the patient looks dreadful. Fix: believe the whole picture, and reassess.</li>
<li>Starting a long history on a person who cannot protect an airway. Fix: life threats first; history later.</li>
<li>Doing one good intervention and then stopping. Fix: look again. The survey is a loop.</li>
</ul></div>
<ul class="takeaways">
<li>Life threats come before paperwork.</li>
<li>Sick versus not-sick sets the urgency.</li>
<li>Reassess after every important change.</li>
</ul>
`,
    problems: [
      mc('med-u2-mc', 'Primary survey concepts', [
        { q: 'The primary survey focuses on which of the following?', correct: 'immediate life threats', wrong: ['only past surgical history', 'billing codes first', 'long-term nutrition as the opening move'], why: 'The hunt is for problems that can kill in minutes: airway, breathing, and circulation, before a leisurely history.', hints: ['What has to be working in the next minute, not the next month?'] },
        { q: 'A speaking adult generally shows which of the following?', correct: 'at least a temporarily adequate airway', wrong: ['no need to ever reassess', 'perfect oxygenation forever', 'cardiac arrest'], why: 'Speech needs an open path and some moving air. It is a helpful sign, and it can change, so you still watch the patient.', hints: ['What does talking prove right now, and what does it not guarantee?'] },
        { q: 'In cardiac arrest algorithms, CAB emphasizes which of the following?', correct: 'circulation and compressions early', wrong: ['coffee, apples, and bananas', 'only spinal clearance first, in every case', 'ignoring defibrillation forever'], why: 'CAB is a reminder that blood flow cannot wait. The details belong in a certified CPR course, not in a invented protocol here.', hints: ['What does the C stand for when the patient is in arrest?'] },
        { q: 'Why is a long medication list a poor opening move on a barely-speaking, pale, sweaty patient?', correct: 'life threats can kill in minutes, and the history can wait until those are addressed', wrong: ['medications are never useful information', 'EMTs are forbidden to listen to families', 'pale skin always means the airway is perfect'], why: 'The primary survey is an order of operations: immediate killers first, details second.', hints: ['Ask what can go irreversible while you are still writing names of pills.'] },
      ]),
      mc('med-u2-sick', 'Sick vs not-sick', [
        { q: 'A general impression is useful because of which of the following?', correct: 'it quickly sets urgency before a full workup', wrong: ['it replaces all vital signs forever', 'it is only for billing', 'it forbids calling for help'], why: 'The first glance — sick or not-sick — helps you decide how fast to move. It does not replace vitals or a careful exam.', hints: ['Think of it as a urgency setting, not as a finished diagnosis.'] },
        { q: 'After you open an airway successfully, you should do which of the following?', correct: 'reassess breathing and circulation', wrong: ['stop all monitoring', 'leave the scene', 'invent a drug dose'], why: 'The primary survey is a loop. A better airway is progress, and you still need to know whether air is moving and blood is circulating.', hints: ['You just changed something important. What is the next habit?'] },
        { q: 'A patient looks anxious, is using extra muscles to breathe, and is sweaty, but one early pulse reading is not very fast. What is the better reading of the scene?', correct: 'treat the whole picture as potentially sick, and keep assessing', wrong: ['the single pulse number proves there is no problem', 'anxiety always means you can skip the primary survey', 'sweating is only a temperature issue, never a perfusion or work-of-breathing clue'], why: 'One number can lag or mislead. Work of breathing and skin signs are part of the impression.', hints: ['Which evidence is the “whole patient,” and which is a single snapshot?'] },
        { q: 'Calling for a higher level of care during a primary survey is which of the following?', correct: 'appropriate when the patient looks sick or life threats may exceed your training', wrong: ['a sign you have failed as an EMT', 'allowed only after a 30-minute history', 'the same as inventing a drug dose'], why: 'EMT, AEMT, and paramedic are a progression. Asking for more help is part of good care, not a substitute for the survey and not a medication order.', hints: ['Scope is a ladder. When do you call the next rung?'] },
      ]),
      mc('med-u2-case', 'Case: presentation to decision', [
        { q: 'After a wreck, you find a pale, sweaty adult who can only whisper “help” and does not track your face well. What is your best first study decision?', correct: 'treat the person as sick and hunt airway, breathing, and circulation threats now', wrong: ['start with a full five-minute medication list before you look at the chest or pulse', 'assume speech, even a whisper, means you can skip all further assessment', 'leave them to walk to the ambulance unattended so you can finish paperwork'], why: 'The impression is sick. Barely speaking is not the same as a stable, chatting patient. Life threats first.', hints: ['Put the presentation into “sick or not-sick,” then pick the action that matches.'] },
        { q: 'You are an EMT at a residence. A family member says “they just don’t seem right.” The patient is sitting up, speaking in full sentences, with pink skin and no obvious distress. What is the best next move?', correct: 'you can treat this as not-sick for now, but still do a careful assessment and be ready to change your mind', wrong: ['declare them sick and skip talking to them because first impressions never change', 'cancel all further evaluation because they can speak', 'start unsupervised advanced procedures reserved for later certifications'], why: 'A good impression lowers urgency; it does not cancel the exam. People can deteriorate, so you still assess and reassess.', hints: ['Not-sick is a starting urgency, not a discharge diagnosis.'] },
        { q: 'You open an unresponsive patient’s airway with a trained maneuver, and you now hear air moving. What should you do next in the survey?', correct: 'reassess breathing and circulation, and keep the airway open', wrong: ['stop there, because an open airway finishes the call', 'immediately invent a medication', 'roll the patient unattended and leave to write the report'], why: 'You just made a major change. Confirm that breathing and circulation are doing their jobs, and do not lose the airway you just opened.', hints: ['The survey is a loop: after an action, look again.'] },
        { q: 'Your partner says “the blood pressure is not bad” on a trauma patient who is pale, confused, and barely speaking. What is the better decision?', correct: 'believe the whole picture, keep hunting life threats, and do not let one number overrule a sick impression', wrong: ['stop the survey because one number is reassuring', 'argue that confusion is never related to perfusion', 'wait for perfect paperwork before anyone controls obvious bleeding'], why: 'Shock and hypoxia can be underway before a single number looks dramatic. The impression and the survey still rule the pace.', hints: ['Which is safer: trusting one value, or trusting the whole patient?'] },
      ]),
    ],
  },

  {
    num: 3, slug: 'airway-breathing', title: 'Airway & Breathing Principles',
    blurb: 'Patency, obstruction signs, oxygenation vs ventilation — skills belong in supervised labs.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Recognize noisy or silent airway danger signs.</li>
<li>Separate oxygenation (getting oxygen into the blood) from ventilation (moving air).</li>
<li>Respect the boundary: no do-it-yourself airway devices or drug recipes here.</li>
</ul>
<h2>Hook</h2>
<p>Airway problems often announce themselves with sound — snoring, stridor, gurgling — or with a terrifying silence plus effort. For an EMT, basic airway and breathing support is a daily skill set, learned in class, not from a webpage. AEMT and paramedic training may add advanced airways later. Those tools still start with the same question: is the path open, and is air moving?</p>
<h2>Intuition</h2>
<p>Think of a pipe and a bellows. If the pipe is blocked, or the bellows cannot move air, nothing else you know about medicine matters in the next minute. Noise usually means air is trying to move past a problem. Silence plus effort can mean the path is almost or fully closed, which is worse, not better.</p>
<p><strong>Ventilation</strong> is the mechanical act of moving air in and out. <strong>Oxygenation</strong> is getting oxygen into the blood so it can be delivered. They are related, and they are not the same word. A person can have a problem with one more than the other. You still do not invent a treatment plan from a single sound, such as “I hear wheezes, so I am done thinking.”</p>
<h2>Formal idea</h2>
<p><strong>Patency</strong> means air can move through the airway. Red flags include snoring, a high-pitched inward sound called stridor, gurgling, and a silent chest with visible effort. Distress signs include a fast or slow rate, shallow or labored depth, using neck and chest muscles you do not need for quiet breathing, sitting leaned forward on the arms (tripoding), bluish lips or skin (cyanosis), and panic. Positioning and basic maneuvers are hands-on skills. Learn them in a certified class, then practice under supervision.</p>
<p>EMT-level care, as trained, is about recognizing the problem, positioning, basic maneuvers, suction as you were taught, and supporting ventilation with the tools you are allowed to use. Advanced airways and medications appear later in the AEMT-to-paramedic progression. They are not taught, and not dosed, on this page.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>You find an unresponsive adult at a kitchen table. You hear gurgling when the chest tries to move.</p>
<ol class="steps">
<li><strong>Presentation.</strong> Unresponsive plus gurgling is an airway problem until proven otherwise. Secretions or vomit may be in the path.</li>
<li><strong>Assessment.</strong> This is not a “take a long history first” moment. The sound tells you air is meeting liquid or loose material. You will also need to know whether the chest is actually moving air and whether circulation is present.</li>
<li><strong>Decision.</strong> Call for trained help if you need it. Use only the airway and suction skills you have been taught in class. Do not invent a device, a medication, or a dose from a website. Recheck the airway after any maneuver.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Hearing wheezes and treating that sound as a complete plan. Fix: recognition is not a protocol. Describe the work of breathing and the airway, then follow your training.</li>
<li>Assuming silence means “no problem.” Fix: silence plus effort can mean almost no air is moving.</li>
<li>Equating this lesson with a license to use advanced airways or to choose drugs. Those belong in supervised training and medical direction.</li>
</ul></div>
<ul class="takeaways">
<li>Look and listen for obstruction and distress — including dangerous silence.</li>
<li>Ventilation is moving air; oxygenation is getting oxygen into the blood.</li>
<li>Support breathing only as trained, and escalate early when work of breathing is high.</li>
</ul>
`,
    problems: [
      mc('med-u3-mc', 'Airway/breathing checks', [
        { q: 'Gurgling in an unresponsive patient suggests which of the following?', correct: 'possible airway compromise that needs trained intervention', wrong: ['a perfect airway', 'that a home-invented drug is required', 'that you should ignore the sound and take a long history first'], why: 'Noise in the airway is a problem until proven otherwise. Gurgling often means liquid or loose material in the path.', hints: ['What is air moving past if you hear gurgling?'] },
        { q: 'Tripoding and accessory-muscle use suggest which of the following?', correct: 'increased work of breathing, or distress', wrong: ['relaxation and comfort', 'an ankle injury only', 'hyperthermia in every case'], why: 'The body is recruiting extra muscles and a forward posture to move air. That is a distress sign, not a relaxed one.', hints: ['Why would someone lean forward and use neck or chest muscles to breathe?'] },
        { q: 'Drug doses for respiratory emergencies in this course are which of the following?', correct: 'not provided — learn them under proper training and medical direction', wrong: ['invented freely here', 'copied from random videos as gospel', 'optional practice on siblings'], why: 'This module will not give doses or local protocols. Those belong in accredited training.', hints: ['Reread the scope sentence: what does this track refuse to teach?'] },
        { q: 'A quiet chest plus visible, frantic effort is concerning for which reason?', correct: 'silence can mean little or no air is moving past a serious obstruction', wrong: ['quiet always means the airway is perfect', 'effort is only a sign of good fitness', 'EMTs should ignore work of breathing until a paramedic arrives'], why: 'Noise is a warning. Silence with effort can be a later, worse warning. Recognition starts at the EMT level.', hints: ['Compare “noisy air” with “no air and a lot of work.” Which can be more dangerous?'] },
      ]),
      mc('med-u3-oxy', 'Oxygenation vs ventilation', [
        { q: 'Ventilation mainly refers to which of the following?', correct: 'moving air in and out of the lungs', wrong: ['only blood-sugar control', 'only spinal clearance', 'billing for oxygen'], why: 'Ventilation is the bellows: air in, air out. It is not the same word as oxygenation.', hints: ['Picture a bellows. What is it doing?'] },
        { q: 'Oxygenation mainly refers to which of the following?', correct: 'getting oxygen into the blood', wrong: ['only writing essays', 'ignoring airway sounds', 'the farm chore list'], why: 'Oxygenation is about oxygen reaching the blood so it can be delivered. You can have a ventilation problem, an oxygenation problem, or both.', hints: ['Once air is moving, what still has to happen for oxygen to be useful?'] },
        { q: 'Why is it useful to keep the two words separate?', correct: 'a person can have trouble moving air, trouble getting oxygen into the blood, or both', wrong: ['the words are interchangeable in every case', 'only paramedics are allowed to say “oxygen”', 'ventilation never matters if the patient can speak one word'], why: 'Separate ideas help you describe what you see, without jumping to a made-up treatment plan.', hints: ['Can the pipe and the gas-exchange step fail independently?'] },
        { q: 'Basic airway maneuvers and suction, as taught in EMT class, are best learned where?', correct: 'in a certified course with supervised practice', wrong: ['only from this paragraph', 'from action movies', 'by experimenting unsupervised on family'], why: 'These are psychomotor skills. Reading about them is not the same as performing them safely.', hints: ['What kind of skill is opening an airway or using suction?'] },
      ]),
      mc('med-u3-case', 'Case: presentation to decision', [
        { q: 'You find an unresponsive adult at a table. The chest is making small efforts and you hear gurgling. You are an EMT. What is the best study decision?', correct: 'treat this as an airway problem, use only trained maneuvers or suction, and call for help if you need it', wrong: ['take a ten-minute history from the table setting first', 'invent a respiratory drug and dose from a webpage', 'assume gurgling means the airway is already perfect'], why: 'Gurgling in an unresponsive patient is a path problem. Stay inside your trained skills and get more help if the problem may exceed them.', hints: ['Presentation is unresponsive plus gurgling. What category is that, and what is out of bounds on this page?'] },
        { q: 'A patient is sitting on the edge of the bed, leaning forward on their hands, with neck muscles working and two-word sentences. What is your best reading?', correct: 'this is high work of breathing and needs urgent support and early escalation as trained', wrong: ['they are relaxed, so you can postpone the airway exam indefinitely', 'only an ankle injury would cause this posture', 'you should wait for lab results before noticing effort'], why: 'Tripoding, accessory muscles, and broken speech are distress signs. EMT care starts with recognition and support; AEMT or paramedic resources may be needed next, without doses invented here.', hints: ['Translate the posture and speech into work of breathing.'] },
        { q: 'Your partner says “I hear wheezes, so we know exactly what to give.” What is the better response in this course?', correct: 'a sound is a clue, not a complete treatment plan, and this course will not provide a drug dose', wrong: ['wheezes always dictate a single homemade medication', 'airway sounds can be ignored once named', 'only billing codes matter after wheezes are heard'], why: 'Recognition is not a protocol. Treatments and doses belong in training and medical direction.', hints: ['Separate “I heard a sound” from “I have a complete, authorized plan.”'] },
        { q: 'A child has noisy inspiratory stridor and looks panicked, but is still moving some air. What is the best study mindset?', correct: 'this is a threatened airway; keep the child calm as trained, do not poke blindly, and get experienced help early', wrong: ['force a look deep in the throat with a random tool, because any noise must be removed by you immediately', 'leave them alone in another room so you can finish a form', 'give a made-up dose from memory'], why: 'Stridor is air moving through a narrowed upper airway. Rough, untrained intervention can make it worse. Recognition and early skilled help are the point here.', hints: ['Upper-airway noise plus panic is a “do not make it worse” situation.'] },
      ]),
    ],
  },
  {
    num: 4, slug: 'circulation-shock', title: 'Circulation, Bleeding & Shock',
    blurb: 'Perfusion ideas, hemorrhage control principles, shock as inadequate tissue perfusion.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Define shock as inadequate tissue perfusion — cells not getting what they need.</li>
<li>Prioritize catastrophic external bleeding with methods you have been trained to use.</li>
<li>Avoid inventing tourniquet techniques or drug doses from text alone.</li>
</ul>
<h2>Hook</h2>
<p>Shock is not a feeling of surprise. It is cells missing what they need because delivery failed. An EMT at a wreck may be the first person who can stop visible bleeding. AEMT and paramedic training may later add vascular access and other tools. None of that replaces the first job: keep blood in the body and notice when perfusion is failing.</p>
<h2>Intuition</h2>
<p>Think of a delivery system: a pump, a volume of fluid, and pipes. If the pump fails, if the volume pours onto the pavement, or if the pipes are too leaky or too loose, the tissues at the end of the line suffer. Skin, mental status, and pulse quality often warn you before a single blood-pressure number tells the whole story. A person can be in trouble while a number still looks “not terrible.”</p>
<h2>Formal idea</h2>
<p><strong>Shock</strong> means inadequate tissue perfusion. <strong>Severe external bleeding</strong> is a life threat of its own. Direct pressure and appropriate tourniquet use belong in trained hemorrhage-control practice, not in a homemade experiment. Internal bleeding can hide. The mechanism of injury matters, because a lot of blood can be lost where you cannot see it.</p>
<p>EMT care emphasizes recognition, basic hemorrhage control as trained, oxygen and positioning as trained, and rapid transport or upgrade when the picture is shock. Later rungs on the ladder may add more tools under medical direction. This page will not list those tools as a recipe, and it will not give doses.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>You find bright-red, spurting bleeding from a thigh wound on an otherwise noisy roadside scene. The patient is anxious and pale.</p>
<ol class="steps">
<li><strong>Presentation.</strong> Catastrophic external bleeding is in front of you. Pale, anxious skin signs raise concern for failing perfusion.</li>
<li><strong>Assessment.</strong> This is not the moment for a leisurely history interview in a pool of blood. Confirm the scene is safe enough to work. Identify the life-threatening bleed and other immediate airway, breathing, and circulation problems.</li>
<li><strong>Decision.</strong> Control the bleed with the trained pressure or tourniquet skills you actually have. Reassess perfusion. Call for more help if you need it. Do not invent a device or a medication from this lesson.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Waiting for “perfect vitals paperwork” while obvious catastrophic bleeding continues. Fix: stop the life threat you can see, as you were trained, then record.</li>
<li>Thinking shock only exists once the blood pressure has already collapsed. Fix: use the whole picture — skin, mentation, pulse, mechanism.</li>
<li>Copying a tourniquet or medication technique from a video and calling it training. Fix: take a real hemorrhage-control or EMS course.</li>
</ul></div>
<ul class="takeaways">
<li>Shock is a delivery failure, not a mood.</li>
<li>Stop severe external bleeding as you were trained.</li>
<li>Hidden bleeding and “not-bad” numbers can still mean trouble.</li>
</ul>
`,
    problems: [
      mc('med-u4-mc', 'Circulation concepts', [
        { q: 'Shock, at its root, is which of the following?', correct: 'inadequate tissue perfusion', wrong: ['always only fear', 'high blood sugar, by definition', 'a skin disease'], why: 'Cells are not getting what they need because the delivery system failed: pump, volume, or pipes.', hints: ['Translate “shock” into what the tissues are missing.'] },
        { q: 'For severe external hemorrhage, the first principle is which of the following?', correct: 'control the bleed with appropriate trained pressure or hemorrhage control', wrong: ['ignore the bleeding so you can take a long history', 'apply random kitchen chemicals', 'wait solely for laboratory results'], why: 'A life-threatening external bleed is a now problem. Trained pressure or tourniquet skills come before a leisurely interview.', hints: ['What can kill this person in the next few minutes?'] },
        { q: 'Tourniquets belong in which of the following?', correct: 'trained hemorrhage-control practice — not casual home invention', wrong: ['a hobby project made from random wire', 'the history books only; they are never used in modern care', 'a replacement for scene safety'], why: 'Used correctly, they can save a life. Used as a guess, they can do harm. Learn them in a real class.', hints: ['Why is “I saw someone do this once” not enough?'] },
        { q: 'A later certification (AEMT or paramedic) may add circulation tools, but it does not change which idea?', correct: 'you still have to notice shock and stop severe external bleeding', wrong: ['EMTs are forbidden to recognize pale, sweaty skin', 'bleeding can always wait for a hospital lab', 'shock is only a feeling of surprise'], why: 'The ladder adds tools. It does not remove the EMT job of recognition and basic hemorrhage control.', hints: ['Which part of this unit is true at every level of EMS?'] },
      ]),
      mc('med-u4-signs', 'Perfusion clues', [
        { q: 'Cool, clammy skin with confusion after trauma may suggest which of the following?', correct: 'poor perfusion, or shock physiology, until proven otherwise', wrong: ['perfect health', 'only a skin-lotion problem', 'a reason to skip the ABCs'], why: 'Skin and mental status are end-of-the-line clues. They can warn you before you have a complete set of numbers.', hints: ['What would failing delivery look like at the skin and the brain?'] },
        { q: 'Internal bleeding is dangerous for which reason?', correct: 'it may be hidden while perfusion gets worse', wrong: ['it always announces itself with a loud noise', 'it cannot affect mental status', 'it replaces the need for scene safety'], why: 'A large volume can be lost into the abdomen, pelvis, chest, or thighs without an obvious puddle on the ground. Mechanism helps you suspect it.', hints: ['If you cannot see the blood, can the patient still be losing it?'] },
        { q: 'Why is a single “not bad” blood-pressure reading a poor reason to ignore pale, sweaty, confused trauma?', correct: 'shock can be underway before one number looks dramatic', wrong: ['vital signs are never useful', 'confusion after trauma is always only fear', 'skin signs cannot reflect perfusion'], why: 'Compensation can keep a number looking acceptable for a while. The whole picture still matters.', hints: ['Which fails later in some patients: the visible distress, or a single pressure value?'] },
        { q: 'Oxygen and positioning for a person in shock, in this course, should be treated how?', correct: 'use only what you have been trained and authorized to do; this page is not a protocol', wrong: ['invented freely from memory, including doses', 'ignored because only hospitals care about perfusion', 'replaced by a homemade tourniquet on the neck'], why: 'Supportive care belongs in your training and your service’s direction, not in a invented recipe here.', hints: ['What is in bounds for an educational module, and what is not?'] },
      ]),
      mc('med-u4-case', 'Case: presentation to decision', [
        { q: 'On a safe roadside you see bright red, spurting bleeding from a mid-thigh wound. The patient is pale and anxious. What is the best study decision?', correct: 'control the life-threatening bleed with trained pressure or tourniquet skills, then reassess perfusion', wrong: ['take a full childhood history first, while the bleeding continues', 'pack the wound with random kitchen powder', 'wait for a hospital lab to confirm that blood is being lost'], why: 'This is visible, severe hemorrhage plus early shock clues. Stop the bleed as you were trained. Do not invent a method.', hints: ['Presentation is spurting blood. What is the immediate killer?'] },
        { q: 'After a significant car crash, there is no big puddle of blood, but the patient is confused, pale, and sweaty, with a weak, fast pulse. What should you suspect?', correct: 'possible hidden bleeding and shock physiology, even without external blood', wrong: ['that missing external blood proves they are uninjured', 'that confusion after a crash is always only distraction', 'that shock cannot occur until a paramedic arrives'], why: 'Internal loss can hide. The perfusion picture and the mechanism are the clues.', hints: ['Where can blood go if it is not on the ground?'] },
        { q: 'A bystander has improvised a very tight wire around a bleeding forearm and wants you to leave it, or tighten it more, as an experiment. What is the better decision?', correct: 'do not copy untrained improvisation; use methods you were actually taught, and get expert help', wrong: ['add a second wire because more constriction is always better', 'ignore the wound entirely', 'use the wire as your only future teaching method'], why: 'This course will not bless homemade tourniquet experiments. Harm-control skills are learned in class.', hints: ['Is “someone already tried something” the same as “this is a trained technique”?'] },
        { q: 'You have controlled a major limb bleed, and the patient is still pale and less interactive than a minute ago. What next?', correct: 'reassess circulation and the rest of the primary survey, and upgrade care if the shock picture remains', wrong: ['stop assessing, because the visible bleed was the only possible problem', 'invent a drug dose to “finish” the call', 'leave them unattended to start a long report'], why: 'Stopping the visible bleed was one life threat. Shock can continue from hidden loss or other causes, so the loop continues.', hints: ['You changed something important. What is the survey habit after that?'] },
      ]),
    ],
  },

  {
    num: 5, slug: 'trauma-disability', title: 'Trauma Overview & Disability Check',
    blurb: 'Mechanism of injury, c-spine caution mindset, rapid disability/neuro check ideas.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>Use mechanism of injury to raise or lower your suspicion for hidden injury.</li>
<li>Include a rapid disability, or neurologic, check in the survey flow.</li>
<li>Leave immobilization details and packaging skills to accredited training.</li>
</ul>
<h2>Hook</h2>
<p>High energy does not always leave a dramatic wound — but it should leave you suspicious. An EMT on a highway call, or on a farm fall from a loft, has to think about physics, not only about what is bleeding on the surface. Paramedic and trauma-team resources may be the right next step. They still depend on your early suspicion and a careful first exam.</p>
<h2>Intuition</h2>
<p>Physics predicts hidden injury. A lot of energy dumped into a body has to go somewhere. Sometimes it shows as a wound. Sometimes it hides in the chest, abdomen, pelvis, or head. A <strong>disability check</strong> asks whether the brain and spinal cord still seem to be doing their jobs: how responsive is the person, do the pupils look as you were taught to assess them, and can the arms and legs move?</p>
<p>Neck and back caution is a “do not make it worse” habit, not a license to wrestle a neck from a blog post. Real spinal-motion-restriction decisions are protocol-dependent and skill-dependent. Learn them in class.</p>
<h2>Formal idea</h2>
<p><strong>Mechanism of injury (MOI)</strong> is the story of the energy: speed, height, intrusion, ejection, a fall onto a hard surface, and so on. A high-energy MOI raises suspicion even when the patient is talking. A low-energy MOI can still be serious, especially in older or medically fragile people, but it does not get the same automatic flag.</p>
<p>Disability belongs in the survey flow after you have addressed immediate airway, breathing, and circulation threats. Changes in responsiveness, new weakness, or a deteriorating exam can change destination and urgency in a real system. You do not need to invent a diagnosis to notice that the neurologic picture is changing.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>A vehicle rollover with cabin intrusion. The patient is talking, but is distracted and cannot clearly tell you what hurts.</p>
<ol class="steps">
<li><strong>Presentation.</strong> The MOI is high energy. Talking is a temporarily good airway sign, not a proof of “no injury.”</li>
<li><strong>Assessment.</strong> Raise your suspicion for hidden injury. Do a careful primary survey, including a rapid disability check. Avoid careless neck motion. Look for evolving mental status, not only the first sentence they said.</li>
<li><strong>Decision.</strong> Treat them as someone who may be hurt more than they show. Package and move only as you have been trained. Ask for a trauma-capable destination or a higher level of care when the mechanism and exam warrant it. Do not learn immobilization from this page.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Letting a talking patient, and a lack of dramatic wounds, cancel a high-energy mechanism. Fix: physics still happened. Keep a high index of suspicion.</li>
<li>Skipping the disability check because the ABCs “looked okay.” Fix: brain and cord problems can sit beside a working airway.</li>
<li>Yanking a neck “to see if it hurts,” or copying a movie immobilization. Fix: do no further harm; take a trauma course for the hands-on skill.</li>
</ul></div>
<ul class="takeaways">
<li>Mechanism informs suspicion, even without a dramatic wound.</li>
<li>A disability check belongs in the survey flow.</li>
<li>Hands-on immobilization and packaging are certified-course skills.</li>
</ul>
`,
    problems: [
      mc('med-u5-mc', 'Trauma mindset', [
        { q: 'A high-energy mechanism means which of the following?', correct: 'higher suspicion for serious hidden injury', wrong: ['a guarantee of no injury', 'that you can ignore the ABCs', 'that you can skip the scene size-up'], why: 'Energy has to go somewhere. The wound may be hidden, so you stay suspicious and still start with scene safety and the primary survey.', hints: ['If you cannot see a dramatic wound, can a serious injury still be present?'] },
        { q: 'A disability assessment roughly asks which of the following?', correct: 'neurologic status and deficits', wrong: ['favorite color only', 'insurance tier', 'the molar mass of oxygen'], why: 'You are checking whether the brain and spinal cord seem to be doing their jobs: responsiveness, pupils as taught, and movement.', hints: ['Disability in this survey is about the nervous system, not about insurance.'] },
        { q: 'The best place to learn hands-on trauma skills is which of the following?', correct: 'accredited courses with supervised practice', wrong: ['only this quiz', 'unsupervised street experiments', 'movie stunts'], why: 'Packaging, motion restriction, and related skills are psychomotor. This module can teach the why, not the hands.', hints: ['Reading and doing are different kinds of learning.'] },
        { q: 'A patient who can talk after a rollover has shown which of the following?', correct: 'a temporarily adequate airway — not a proof that hidden injury is absent', wrong: ['that the mechanism can be ignored', 'that a disability check is unnecessary', 'that transport can wait indefinitely'], why: 'Speech is useful airway information. It does not cancel physics or the rest of the exam.', hints: ['Separate “they can speak now” from “nothing serious can be wrong.”'] },
      ]),
      mc('med-u5-moi', 'Mechanism judgment', [
        { q: 'A fall from a significant height mainly increases which of the following?', correct: 'suspicion for multi-system trauma', wrong: ['certainty of zero injury', 'the need to skip airway checks', 'soil potassium in the field'], why: 'Height is energy. Several body regions can be hurt at once, even if one injury is more obvious than the others.', hints: ['Where can the energy go after a long fall?'] },
        { q: 'C-spine caution, in study terms, means which of the following?', correct: 'avoid careless neck motion; learn formal restriction in training', wrong: ['yank the neck to test pain', 'ignore the mechanism of injury', 'replace breathing support with neck care only'], why: 'The habit is “do no further harm.” The exact device and rule set belong in class and in local protocol, which this page will not invent.', hints: ['What would a careless movement do to an unstable neck?'] },
        { q: 'Why might a seemingly “small” fall still worry you in an older person?', correct: 'lower energy can still cause serious injury in a fragile patient', wrong: ['falls never injure older people', 'mechanism matters only for teenagers', 'you should skip the disability check in older adults'], why: 'MOI raises or lowers suspicion; it is not the only input. Age and medical fragility can make a modest mechanism still dangerous.', hints: ['Is “high energy” the only way a person gets a serious injury?'] },
        { q: 'When should a disability check happen in the flow?', correct: 'as part of the survey, after immediate airway, breathing, and circulation threats are addressed', wrong: ['only at the hospital, never in the field', 'before the scene is safe', 'instead of controlling catastrophic bleeding'], why: 'Life threats still come first. Disability is in the survey, not a replacement for ABCs and not something to postpone forever.', hints: ['Where does “D” sit relative to A, B, and C?'] },
      ]),
      mc('med-u5-case', 'Case: presentation to decision', [
        { q: 'You are an EMT at a rollover with intrusion into the cabin. The occupant is talking but distracted and cannot tell you a clear story. What is the best study decision?', correct: 'keep a high suspicion for hidden injury, avoid careless neck motion, and do a careful survey including a disability check', wrong: ['decide they are uninjured because they can talk', 'yank the neck to see whether it hurts', 'skip scene safety because the car is already still'], why: 'High-energy MOI plus an unclear mental picture is a “hidden injury until proven otherwise” case. Talk is not a clearance exam.', hints: ['Combine mechanism with the quality of the neurologic picture.'] },
        { q: 'A person has fallen from a loft on a farm and is on the ground, complaining only of a wrist. They are a little pale and slower to answer than the family expects. What should you not do?', correct: 'treat the wrist only and ignore mechanism, perfusion, and neurologic status', wrong: ['include a primary survey and disability check', 'keep suspicion for more than an isolated wrist injury', 'request a higher level of care if the whole picture looks sick'], why: 'An obvious distal injury can distract you from a more serious hidden problem. Mechanism and a slightly off mental status deserve a full survey.', hints: ['What is the distractor here, and what might it hide?'] },
        { q: 'Your partner starts to twist an injured motorcyclist’s neck “just to look at the other side of the helmet.” The airway is already open and the scene is safe. What is the better move?', correct: 'stop the careless neck motion and use only trained, cautious methods', wrong: ['twist farther, because a better view is always worth it', 'remove every piece of clothing first by rolling them hard', 'ignore the patient and start a long report'], why: 'Do no further harm. Helmet and clothing skills are taught in class, not invented in the moment.', hints: ['The lesson’s c-spine caution is a “do not make it worse” rule.'] },
        { q: 'After a high-speed crash, the patient’s answers get shorter and they stop following simple commands. ABCs are still being managed. What does that change in your thinking?', correct: 'the disability picture is worsening and urgency or destination may need to change, as your training directs', wrong: ['mental status never matters in trauma', 'you should hide the change so the report stays simple', 'this is a reason to invent a drug dose from this page'], why: 'A falling neurologic exam is information. It does not authorize a homemade medication, but it should change how urgently you move and whom you call.', hints: ['A disability check is not only a first snapshot. What if it changes?'] },
      ]),
    ],
  },
  {
    num: 6, slug: 'cardiac-arrest', title: 'Cardiac Arrest & Chain of Survival',
    blurb: 'Early recognition, CPR, defibrillation, ALS, post-arrest care — get certified; text is not a CPR class.',
    lesson: String.raw`
<h2>Learning goals</h2>
<ul>
<li>List the early links of the chain of survival.</li>
<li>Explain why CPR and defibrillation are time-critical.</li>
<li>Commit to learning compressions and AED use in a certified hands-on course.</li>
</ul>
<h2>Hook</h2>
<p>Seconds of hesitation at the start of a cardiac arrest are minutes of brain time you cannot buy back. For an EMT — and for many bystanders — the early links are recognition, help, CPR, and an AED. Paramedic-level advanced care is a later link in the same chain. It does not replace the first ones.</p>
<h2>Intuition</h2>
<p>Blood needs a pump. For some rhythms, it also needs an electrical reset. When the heart stops being an effective pump, the brain and the rest of the body have only a short reserve. High-quality compressions are a temporary stand-in for the pump. An AED can shock certain rhythms back toward a pump that works. Those are designed system steps, not optional flavor text.</p>
<p>Reading about hand position, rate, and depth is not the same as being able to do them well. Recoil, and minimizing pauses, are motor skills. You learn them by practicing with an instructor who can watch you.</p>
<h2>Formal idea</h2>
<p>A common public framing of the <strong>chain of survival</strong> is: recognition and activation of help, high-quality CPR, defibrillation, advanced care, and post-arrest care. The early links are where EMTs and trained bystanders make the largest time difference. Advanced life support (ALS), when it is available, continues the chain; it does not start it from scratch.</p>
<p>Return of spontaneous circulation (ROSC) is not the end of the story. The person still needs airway, breathing, circulation, and destination decisions as your training and medical direction describe. This unit explains why the chain exists. It is not a CPR card, and it is not an ACLS protocol.</p>
<p>${SCOPE}</p>
<div class="example"><h3>Worked example — presentation, assessment, decision</h3>
<p>An adult collapses in a waiting room. They are unresponsive and not breathing normally. The scene is safe.</p>
<ol class="steps">
<li><strong>Presentation.</strong> Sudden collapse, unresponsiveness, and absent or abnormal breathing is the classic early picture of arrest.</li>
<li><strong>Assessment.</strong> This is not a “long history first” event. Confirm unresponsiveness and that breathing is not normal, as you were taught. Note whether a pulse check is part of your training level, and do not add long pauses to keep checking.</li>
<li><strong>Decision.</strong> Activate help. Start CPR as you were trained. Apply an AED as soon as it is available, and follow its prompts. Do not learn hand position from an action movie, and do not invent a medication from this page. After any ROSC, the chain continues — monitoring and post-arrest care as trained — rather than walking away.</li>
</ol></div>
<div class="tip"><strong>Common mistakes</strong>
<ul>
<li>Thinking that reading about CPR equals being able to perform CPR. Fix: take an AHA or equivalent hands-on course, and keep it current.</li>
<li>Long pauses to “think,” to talk, or to apply pads slowly. Fix: blood flow falls quickly when compressions stop. Practice making the pauses short.</li>
<li>Treating ROSC as the end of the call, or treating an AED as a replacement for scene safety. Fix: the chain has later links, and a safe scene is still required.</li>
</ul></div>
<ul class="takeaways">
<li>Time to CPR and defibrillation matters.</li>
<li>Get certified for the skills; this text is not a CPR class.</li>
<li>Codes are team events, and the chain continues after ROSC.</li>
</ul>
`,
    problems: [
      mc('med-u6-mc', 'Chain of survival', [
        { q: 'Early links in the chain of survival include which of the following?', correct: 'recognition, CPR, and defibrillation', wrong: ['only billing', 'only long-term rehab, without CPR', 'always ignoring AEDs'], why: 'The early links are how bystanders and EMTs buy time: notice the arrest, pump the blood, and shock a shockable rhythm quickly.', hints: ['Which steps have to happen in the first minutes, before the hospital?'] },
        { q: 'High-quality CPR is best learned where?', correct: 'in a certified hands-on course', wrong: ['only by reading this paragraph', 'from action movies', 'by practicing on siblings unsupervised'], why: 'Rate, depth, recoil, and short pauses are motor skills. An instructor can watch you. A paragraph cannot.', hints: ['Why is CPR a poor thing to learn only from text?'] },
        { q: 'AEDs are designed so that which of the following is true?', correct: 'trained rescuers, and many lay rescuers, can defibrillate shockable rhythms quickly', wrong: ['they replace scene safety', 'they give opioid doses', 'they measure soil potassium'], why: 'Public-access defibrillation exists because some arrests need an electrical reset sooner than a hospital team can arrive.', hints: ['What job is the AED meant to do, and what job is it not meant to replace?'] },
        { q: 'After ROSC, systems focus on which of the following?', correct: 'post-arrest care, as trained — the chain continues', wrong: ['stopping all monitoring immediately, forever', 'the farm chore list', 'Boolean algebra'], why: 'Return of a pulse is not a discharge. Airway, breathing, circulation, and destination still matter.', hints: ['Is the last link in the chain “the pulse came back, so we are done”?'] },
      ]),
      mc('med-u6-roles', 'Team & timing', [
        { q: 'Clear roles during a resuscitation mainly help with which of the following?', correct: 'reducing chaos and wasted pauses', wrong: ['replacing compressions entirely', 'avoiding any call for help', 'inventing drug doses'], why: 'A crew that knows who compresses, who runs the AED, and who is watching the clock wastes less time. Roles are not a substitute for the work itself.', hints: ['What goes wrong in a crowded, leaderless room?'] },
        { q: 'Why do certified courses emphasize minimizing pauses in compressions?', correct: 'blood flow falls quickly when compressions stop', wrong: ['pauses increase soil nitrogen', 'AEDs forbid any rhythm check ever', 'paperwork requires constant pauses'], why: 'The temporary pump only works while you are pumping. Every long pause is a drop in delivery to the brain.', hints: ['What is a compression actually doing for the body?'] },
        { q: 'An EMT starts CPR and an AED while a paramedic unit is still a few minutes away. That is which of the following?', correct: 'the early links of the chain, which later advanced care cannot replace if they are skipped', wrong: ['a reason to wait and do nothing until ALS arrives', 'advanced practice that EMTs are never part of', 'a replacement for calling for help'], why: 'The progression from EMT to paramedic is a ladder. The early rungs still have to be climbed, on time.', hints: ['Can later ALS undo a long period with no CPR?'] },
        { q: 'This unit’s stance on cardiac arrest medications is which of the following?', correct: 'no doses or local protocols are taught here; learn them only under proper training and medical direction', wrong: ['doses are provided in the takeaways list', 'any video is an acceptable source of arrest drugs', 'medications replace the need for CPR and defibrillation'], why: 'The scope is educational principles. Drugs, when they are used, belong in certified ALS training and medical direction.', hints: ['What does the scope sentence say this track will not provide?'] },
      ]),
      mc('med-u6-case', 'Case: presentation to decision', [
        { q: 'An adult collapses in a public waiting room. The scene is safe. They are unresponsive and not breathing normally. You are an EMT. What is the best study decision?', correct: 'activate help, start CPR as trained, and apply an AED as soon as it is available', wrong: ['run to your truck to write a full past medical history first', 'learn hand position from an action movie on your phone, then wait', 'invent a medication and dose from this lesson'], why: 'This is the classic early arrest picture. The early links are help, CPR, and defibrillation, learned in class, not invented here.', hints: ['Name the presentation, then name the early links of the chain.'] },
        { q: 'You have started compressions. A bystander brings an AED. Another bystander starts telling a long story about the patient’s lunch. What should you protect?', correct: 'short pauses and prompt AED use; history can wait', wrong: ['a long pause so everyone can hear the lunch story', 'leaving the AED in the bag so it does not interrupt talking', 'stopping CPR because a story is being told'], why: 'Blood flow falls when you stop. The AED is a time-critical link. A lunch history is not.', hints: ['Which of these, if delayed, costs brain time?'] },
        { q: 'After an AED shock and good CPR, the patient has a pulse and begins to breathe more effectively. What is the better next mindset?', correct: 'ROSC is not the end; continue post-arrest care as trained and keep monitoring', wrong: ['pack up and stop all monitoring, because the chain is finished', 'leave them unattended in the waiting room', 'give a homemade drug from a webpage'], why: 'The later links still matter. People can rearrest. This page will not turn ROSC into a protocol or a dose.', hints: ['What does “the chain continues” mean after a pulse returns?'] },
        { q: 'A coworker says, “We should wait in the hallway until the paramedics arrive, because only they can do anything in arrest.” What is the better EMT-level answer?', correct: 'early CPR and AED use are EMT and bystander links; waiting wastes the minutes that matter most', wrong: ['the coworker is right: EMTs should never start CPR', 'AEDs are only for billing departments', 'advanced care makes the first four minutes unimportant'], why: 'Paramedic care is a later link. It cannot buy back minutes with no compressions and no defibrillation.', hints: ['Where does EMT work sit on the chain, relative to ALS arrival?'] },
      ]),
    ],
  },
];

module.exports = buildTrack(reg.get('paramedic'), units);
