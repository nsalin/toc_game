(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.data = SL.data || {};

  // How much of a card's effect turns into lasting habit.
  const HABIT = { small: 0.15, medium: 0.35, large: 0.6 };

  /*
   * kind:
   *   campaign  – acts in the quarter it is played, then fades by `persistence` each quarter; can be replayed
   *   installed – stays in place, its effect wears off by `decay` each quarter; played once
   *   tech      – cuts total consumption by `tech` while it works; played once
   *   contract  – maintenance plan for equipment that can break; played once
   *   consult   – talks to one `actor`; free, but takes one of the two places of a quarter; played once
   *   adapt     – changes the plan after the context changed; played once
   * effect: share of consumption each group saves in the quarter the card is played (0.05 = −5%).
   * group: only one card of a group can be played in a level (the same spot next to the switch, for instance).
   * needs: actors the card depends on; while one of them has not been consulted, only `keep` of the effect is left.
   *   after: the actor matters only once the campaign is over (who keeps the measure running).
   * reactance, aftermath: side effects on one group, while the card acts or in the quarters after it.
   * assumption: what the card takes for granted; holds = what the game shows ('solid' or 'fragile').
   * outputs: what the card delivers, for the game's campus of 600 students; texts use {students}, {posters}, {bulbs}
   *   and {rooms}, which grow with the player's campus (player.js).
   * Values are starting points for balancing, not scientific measurements; `source` gives the direction of the effect.
   */
  const cards = [
    {
      id: 'atelier', lever: 'info', kind: 'campaign', cost: 1500, icon: '🎓',
      effect: { uituc: 0.01, conformist: 0.01, econom: 0 }, persistence: 0.3, habit: HABIT.small,
      outputs: { workshops: 1, participants: 85 },
      title: { ro: 'Atelier „Energie 101”', en: '“Energy 101” workshop' },
      text: { ro: 'Un atelier despre cum economisești energie în cămin și în săli.', en: 'A workshop on saving energy in dorms and classrooms.' },
      hint: { ro: 'mulți participanți', en: 'many participants' },
      short: { ro: 'Atelier', en: 'Workshop' },
      assumption: {
        text: {
          ro: 'Dacă studenții află cum să economisească, vor stinge lumina.',
          en: 'If students learn how to save energy, they will switch off the lights.'
        },
        holds: 'fragile',
        why: {
          ro: 'Informarea crește ce știu oamenii, dar le schimbă prea puțin comportamentul.',
          en: 'Information raises what people know, but changes their behaviour very little.'
        }
      },
      source: 'Abrahamse et al. (2005)'
    },
    {
      id: 'afise', lever: 'info', kind: 'campaign', cost: 500, icon: '📄',
      effect: { uituc: 0.008, conformist: 0.008, econom: 0 }, persistence: 0.3, habit: HABIT.small,
      outputs: { posters: 40 },
      title: { ro: 'Afișe informative', en: 'Information posters' },
      text: { ro: '{posters} afișe cu sfaturi pentru economisirea energiei.', en: '{posters} posters with energy-saving tips.' },
      hint: { ro: 'ieftine', en: 'cheap' },
      short: { ro: 'Afișe', en: 'Posters' },
      assumption: {
        text: { ro: 'Dacă văd sfaturi pe pereți, studenții le vor urma.', en: 'If students see tips on the walls, they will follow them.' },
        holds: 'fragile',
        why: {
          ro: 'Afișele cu sfaturi se văd, dar schimbă puțin ce fac oamenii.',
          en: 'Tip posters get noticed, but change little in what people do.'
        }
      },
      source: 'Abrahamse et al. (2005)'
    },
    {
      id: 'email', lever: 'info', kind: 'campaign', cost: 200, icon: '✉️',
      effect: { uituc: 0.003, conformist: 0.003, econom: 0 }, persistence: 0.2, habit: HABIT.small,
      outputs: { emails: 600 },
      title: { ro: 'E-mail către toți studenții', en: 'Email to all students' },
      text: { ro: 'Un e-mail cu sfaturi, trimis tuturor celor {students} studenți.', en: 'An email with tips, sent to all {students} students.' },
      hint: { ro: 'puțini îl citesc', en: 'few read it' },
      short: { ro: 'E-mail', en: 'Email' },
      assumption: {
        text: { ro: 'Studenții citesc e-mailul și urmează sfaturile.', en: 'Students read the email and follow the tips.' },
        holds: 'fragile',
        why: {
          ro: 'Puțini citesc e-mailul, iar informarea singură schimbă puțin.',
          en: 'Few read the email, and information alone changes little.'
        }
      },
      source: 'Abrahamse et al. (2005)'
    },
    {
      id: 'led', lever: 'tech', kind: 'tech', cost: 4000, icon: '💡',
      tech: 0.04, rebound: { profile: 'uituc', value: -0.02 },
      outputs: { bulbs: 800 },
      title: { ro: 'LED-uri pe holuri', en: 'LEDs in the hallways' },
      text: { ro: '{bulbs} becuri LED în holurile căminelor.', en: '{bulbs} LED bulbs in the dorm hallways.' },
      hint: { ro: 'atenție la recul', en: 'watch out for rebound' },
      short: { ro: 'LED-uri', en: 'LEDs' },
      assumption: {
        text: { ro: 'LED-urile reduc consumul de pe holuri.', en: 'LEDs cut the consumption in the hallways.' },
        holds: 'solid',
        why: {
          ro: 'Reduc sigur consumul, dar fără memento sau feedback apare reculul la Uituci.',
          en: 'They reliably cut consumption, but without reminders or feedback the Forgetful rebound.'
        }
      },
      source: { ro: 'Cursul C4, slide-ul 14; Greening et al. (2000)', en: 'Course C4, slide 14; Greening et al. (2000)' }
    },
    {
      id: 'senzori', lever: 'tech', kind: 'tech', cost: 6000, icon: '📡',
      tech: 0.06, techPredictive: 0.07, needsMaintenance: true,
      outputs: { rooms: 40 },
      title: { ro: 'Senzori de prezență', en: 'Occupancy sensors' },
      text: { ro: 'Senzori care sting lumina în {rooms} săli goale.', en: 'Sensors that switch off the lights in {rooms} empty rooms.' },
      hint: { ro: 'trebuie întreținuți', en: 'need maintenance' },
      short: { ro: 'Senzori', en: 'Sensors' },
      assumption: {
        text: { ro: 'Senzorii vor fi întreținuți și vor funcționa mereu.', en: 'The sensors will be maintained and will always work.' },
        holds: 'fragile',
        why: {
          ro: 'Fără un contract de mentenanță se strică, iar după campanie nu-i mai repară nimeni.',
          en: 'Without a maintenance contract they break down, and after the campaign nobody repairs them.'
        }
      },
      source: { ro: 'Cursul C4, slide-ul 14', en: 'Course C4, slide 14' }
    },
    {
      id: 'mentenanta-preventiva', lever: 'maintenance', kind: 'contract', cost: 2000, icon: '🗓️',
      title: { ro: 'Mentenanță preventivă', en: 'Preventive maintenance' },
      text: { ro: 'Verificări la intervale fixe, chiar și când nu e nevoie.', en: 'Checks at fixed intervals, even when they are not needed.' },
      hint: { ro: 'sigură, dar costă', en: 'safe, but costly' },
      short: { ro: 'Mentenanță preventivă', en: 'Preventive maintenance' },
      assumption: {
        text: { ro: 'Verificările regulate țin senzorii în funcțiune.', en: 'Regular checks keep the sensors working.' },
        holds: 'solid',
        why: {
          ro: 'Senzorii au mers tot timpul, chiar dacă ai plătit și când nu era nevoie.',
          en: 'The sensors kept working, even though you also paid when it was not needed.'
        }
      },
      source: { ro: 'GreenToC, Modulul 3, Lecția 3', en: 'GreenToC, Module 3, Lesson 3' }
    },
    {
      id: 'mentenanta-predictiva', lever: 'maintenance', kind: 'contract', cost: 3000, icon: '🤖',
      predictive: true, falseAlarm: true,
      title: { ro: 'Mentenanță predictivă (AI)', en: 'Predictive maintenance (AI)' },
      text: { ro: 'AI-ul urmărește datele senzorilor și cere reparația înainte de defect.', en: 'AI watches the sensor data and calls for repairs before a failure.' },
      hint: { ro: 'poate da alarme false', en: 'may raise false alarms' },
      short: { ro: 'Mentenanță AI', en: 'AI maintenance' },
      assumption: {
        text: { ro: 'AI-ul vede defectele înainte să apară.', en: 'The AI spots failures before they happen.' },
        holds: 'solid',
        why: {
          ro: 'A prevenit defectele, dar a dat și o alarmă falsă: predicțiile pot greși și au nevoie de date bune.',
          en: 'It prevented failures, but also raised a false alarm: predictions can be wrong and need good data.'
        }
      },
      source: { ro: 'GreenToC, Modulul 3, Lecția 3', en: 'GreenToC, Module 3, Lesson 3' }
    },
    {
      id: 'ecran', lever: 'feedback', kind: 'installed', cost: 3000, icon: '📊',
      effect: { uituc: 0.05, conformist: 0.04, econom: 0.01 }, decay: 0.9, habit: HABIT.medium, reminder: true,
      outputs: { screens: 3 },
      title: { ro: 'Ecran cu consumul', en: 'Energy display' },
      text: { ro: 'Consumul fiecărui cămin, actualizat zilnic, la intrare.', en: 'Each dorm’s consumption, updated daily, at the entrance.' },
      hint: { ro: 'efect rapid', en: 'quick effect' },
      short: { ro: 'Ecran', en: 'Display' },
      assumption: {
        text: { ro: 'Dacă își văd consumul, studenții îl reduc.', en: 'If students see their consumption, they cut it.' },
        holds: 'solid',
        why: {
          ro: 'Feedbackul frecvent a redus consumul la toate grupurile (Petersen et al., 2007).',
          en: 'Frequent feedback cut consumption in every group (Petersen et al., 2007).'
        }
      },
      source: 'Petersen et al. (2007)'
    },
    {
      id: 'raport-lunar', lever: 'feedback', kind: 'campaign', cost: 500, icon: '📬',
      effect: { uituc: 0.02, conformist: 0.02, econom: 0.01 }, persistence: 0.5, habit: HABIT.small, reminder: true,
      outputs: { reports: 3 },
      title: { ro: 'Raport lunar pe e-mail', en: 'Monthly email report' },
      text: { ro: 'Un raport lunar cu consumul căminului tău.', en: 'A monthly report on your dorm’s consumption.' },
      hint: { ro: 'feedback rar', en: 'infrequent feedback' },
      short: { ro: 'Raport lunar', en: 'Monthly report' },
      assumption: {
        text: {
          ro: 'Un raport pe lună e de ajuns ca studenții să-și schimbe obiceiurile.',
          en: 'One report a month is enough for students to change their habits.'
        },
        holds: 'fragile',
        why: { ro: 'Feedbackul rar are un efect mai mic, care se stinge repede.', en: 'Infrequent feedback has a smaller effect that fades quickly.' }
      },
      source: 'Abrahamse et al. (2005)'
    },
    {
      id: 'norma-descriptiva', lever: 'norm', kind: 'campaign', cost: 1000, icon: '📣',
      effect: { uituc: 0.02, conformist: 0.10, econom: 0 }, persistence: 0.75, habit: HABIT.medium,
      boomerang: { profile: 'econom', value: -0.06, unless: 'multumim' },
      outputs: { posters: 40 },
      title: { ro: 'Afiș „8 din 10”', en: '“8 out of 10” poster' },
      text: { ro: '„8 din 10 studenți sting lumina când pleacă din sală.”', en: '“8 out of 10 students switch off the lights when they leave.”' },
      hint: { ro: 'normă socială', en: 'social norm' },
      short: { ro: '„8 din 10”', en: '“8 out of 10”' },
      assumption: {
        text: {
          ro: 'Dacă studenții află că majoritatea stinge lumina, vor face la fel.',
          en: 'If students learn that most people switch off the lights, they will do the same.'
        },
        holds: 'fragile',
        why: {
          ro: 'Merge la Conformiști, dar Economii află că sunt „sub medie” și consumă mai mult (Schultz et al., 2007).',
          en: 'It works for the Conformists, but the Savers learn they are “below average” and use more (Schultz et al., 2007).'
        }
      },
      source: 'Schultz et al. (2007)'
    },
    {
      id: 'multumim', lever: 'norm', kind: 'campaign', cost: 500, icon: '😊',
      effect: { uituc: 0, conformist: 0.01, econom: 0.01 }, persistence: 0.75, habit: HABIT.medium,
      outputs: { messages: 120 },
      title: { ro: '„Mulțumim!”', en: '“Thank you!”' },
      text: { ro: 'Un zâmbet pe raportul lunar al celor care economisesc deja.', en: 'A smiley on the monthly report of those who already save.' },
      hint: { ro: 'pentru Economi', en: 'for the Savers' },
      short: { ro: '„Mulțumim!”', en: '“Thank you!”' },
      assumption: {
        text: { ro: 'Dacă sunt lăudați, Economii continuă să economisească.', en: 'If they are praised, the Savers keep saving.' },
        holds: 'solid',
        why: { ro: 'Aprobarea a oprit efectul de bumerang (Schultz et al., 2007).', en: 'Approval stopped the boomerang effect (Schultz et al., 2007).' }
      },
      source: 'Schultz et al. (2007)'
    },
    {
      id: 'memento-prietenos', lever: 'reminder', kind: 'installed', group: 'memento', cost: 800, icon: '🙂',
      effect: { uituc: 0.08, conformist: 0.03, econom: 0.01 }, decay: 0.85, habit: HABIT.large, reminder: true,
      outputs: { stickers: 150 },
      title: { ro: 'Memento prietenos', en: 'Friendly reminder' },
      text: {
        ro: '„Pleci ultimul? Stinge lumina. Mulțumim! 🙂”, lângă fiecare întrerupător.',
        en: '“Last one out? Switch off the lights. Thank you! 🙂”, next to every switch.'
      },
      hint: { ro: 'unde se ia decizia', en: 'where the choice is made' },
      short: { ro: 'Memento prietenos', en: 'Friendly reminder' },
      assumption: {
        text: {
          ro: 'Un memento pus exact unde se ia decizia îi ajută pe cei care uită.',
          en: 'A reminder placed exactly where the choice is made helps those who forget.'
        },
        holds: 'solid',
        why: {
          ro: 'Uitucii au stins lumina mult mai des: mementoul le amintește chiar în clipa în care pleacă (Sussman și Gifford, 2012).',
          en: 'The Forgetful switched off the lights far more often: the reminder catches them the moment they leave (Sussman and Gifford, 2012).'
        }
      },
      source: { ro: 'Sussman și Gifford (2012)', en: 'Sussman and Gifford (2012)' }
    },
    {
      id: 'memento-imperativ', lever: 'reminder', kind: 'installed', group: 'memento', cost: 800, icon: '⛔',
      effect: { uituc: 0.08, conformist: 0.02, econom: 0 }, decay: 0.6, habit: HABIT.small, reminder: true,
      reactance: { profile: 'econom', value: -0.02 },
      outputs: { stickers: 150 },
      title: { ro: 'Memento imperativ', en: 'Stern reminder' },
      text: {
        ro: '„STINGE LUMINA! Risipa e interzisă.”, lângă fiecare întrerupător.',
        en: '“SWITCH OFF THE LIGHTS! Waste is forbidden.”, next to every switch.'
      },
      hint: { ro: 'ton de ordin', en: 'bossy tone' },
      short: { ro: 'Memento imperativ', en: 'Stern reminder' },
      assumption: {
        text: { ro: 'Un ton ferm îi face pe studenți să asculte.', en: 'A firm tone makes students comply.' },
        holds: 'fragile',
        why: {
          ro: 'Ordinul a provocat reactanță: unele afișe au fost date jos, iar Economii, care sting deja lumina, s-au simțit certați (Brehm, 1966; Sussman și Gifford, 2012).',
          en: 'The order caused reactance: some signs were torn down, and the Savers, who already switch off the lights, felt scolded (Brehm, 1966; Sussman and Gifford, 2012).'
        }
      },
      source: { ro: 'Sussman și Gifford (2012); Brehm (1966)', en: 'Sussman and Gifford (2012); Brehm (1966)' }
    },
    {
      id: 'stingere-automata', lever: 'default', kind: 'installed', cost: 2500, icon: '🌙',
      effect: { uituc: 0.07, conformist: 0.07, econom: 0.03 }, decay: 1, habit: 0,
      needs: [
        { actor: 'studenti', keep: 0.5, event: 'override' },
        { actor: 'tehnic', keep: 0, after: true, event: 'switch-off-stopped' }
      ],
      outputs: { buildings: 4 },
      title: { ro: 'Stingere automată la 22:00', en: 'Automatic switch-off at 10 pm' },
      text: {
        ro: 'La ora 22, lumina se stinge singură în săli și pe holuri. Cine mai are nevoie de ea o reaprinde.',
        en: 'At 10 pm the lights go off by themselves in rooms and hallways. Anyone who still needs them switches them back on.'
      },
      hint: { ro: 'cere acordul oamenilor', en: 'needs people on board' },
      short: { ro: 'Stingere automată', en: 'Auto switch-off' },
      assumption: {
        text: { ro: 'Dacă stingerea e implicită, lumina rămâne stinsă.', en: 'If switching off is the default, the lights stay off.' },
        holds: 'fragile',
        why: {
          ro: 'Opțiunea implicită e puternică (Johnson și Goldstein, 2003), dar ține doar dacă cei afectați o acceptă și cineva o întreține după campanie.',
          en: 'Defaults are powerful (Johnson and Goldstein, 2003), but this one holds only if those affected accept it and someone keeps it running after the campaign.'
        }
      },
      source: { ro: 'Johnson și Goldstein (2003)', en: 'Johnson and Goldstein (2003)' }
    },
    {
      id: 'concurs', lever: 'contest', kind: 'campaign', cost: 2000, icon: '🏆',
      effect: { uituc: 0.04, conformist: 0.12, econom: 0.01 }, persistence: 0, habit: HABIT.small,
      aftermath: { profile: 'econom', value: -0.02, persistence: 0.5 },
      outputs: { contests: 1 },
      title: { ro: 'Concurs între cămine', en: 'Dorm competition' },
      text: {
        ro: 'Căminul care economisește cel mai mult într-un trimestru câștigă un premiu.',
        en: 'The dorm that saves the most in a quarter wins a prize.'
      },
      hint: { ro: 'efect mare, dar scurt', en: 'big but short effect' },
      short: { ro: 'Concurs', en: 'Competition' },
      assumption: {
        text: {
          ro: 'Un premiu îi motivează pe toți să economisească, și după concurs.',
          en: 'A prize motivates everyone to save, even after the competition.'
        },
        holds: 'fragile',
        why: {
          ro: 'Premiul a mers cât a ținut concursul, dar după el Economii, care economiseau din convingere, s-au relaxat: recompensele pot slăbi motivația proprie (Deci et al., 1999).',
          en: 'The prize worked while the competition lasted, but afterwards the Savers, who used to save out of conviction, relaxed: rewards can weaken intrinsic motivation (Deci et al., 1999).'
        }
      },
      source: 'Abrahamse et al. (2005); Deci et al. (1999)'
    },
    {
      id: 'responsabil', lever: 'role', kind: 'installed', cost: 1500, icon: '🙋',
      effect: { uituc: 0.04, conformist: 0.05, econom: 0.03 }, decay: 0.9, habit: HABIT.large,
      needs: [{ actor: 'conducerea', keep: 0.5, event: 'no-support' }],
      outputs: { stewards: 40 },
      title: { ro: 'Responsabil de sală', en: 'Room steward' },
      text: {
        ro: 'În fiecare sală, un student răspunde de lumină la sfârșitul zilei.',
        en: 'In every room, one student is in charge of the lights at the end of the day.'
      },
      hint: { ro: 'cere sprijinul conducerii', en: 'needs management support' },
      short: { ro: 'Responsabili', en: 'Stewards' },
      assumption: {
        text: {
          ro: 'Când cineva anume răspunde de lumină, nimeni nu mai așteaptă ca altul s-o stingă.',
          en: 'When one named person is in charge of the lights, nobody waits for someone else to switch them off.'
        },
        holds: 'solid',
        why: {
          ro: 'Când răspund toți, nu răspunde nimeni (Darley și Latané, 1968); un responsabil numit schimbă asta, dacă rolul lui e recunoscut de conducere.',
          en: 'When everyone is responsible, nobody is (Darley and Latané, 1968); a named steward changes that, if management recognises the role.'
        }
      },
      source: { ro: 'Darley și Latané (1968)', en: 'Darley and Latané (1968)' }
    },
    {
      id: 'consulta-studenti', lever: 'consult', kind: 'consult', actor: 'studenti', influence: 'medium', cost: 0, icon: '🎓',
      outputs: { consultations: 1 },
      title: { ro: 'Consultă studenții', en: 'Consult the students' },
      text: {
        ro: 'O discuție în cămine: când învață, ce îi deranjează, ce ar accepta.',
        en: 'A conversation in the dorms: when they study, what bothers them, what they would accept.'
      },
      hint: { ro: 'cei afectați', en: 'those affected' },
      short: { ro: 'Studenții', en: 'Students' },
      assumption: {
        text: {
          ro: 'Dacă îi întrebăm întâi pe studenți, vor accepta măsurile care îi privesc.',
          en: 'If we ask the students first, they will accept the measures that affect them.'
        },
        holds: 'solid',
        why: {
          ro: 'Studenții au cerut o sală de lectură deschisă seara; cu această excepție, stingerea automată a mers din plin.',
          en: 'The students asked for a reading room that stays lit in the evening; with that exception, the automatic switch-off worked in full.'
        }
      },
      source: { ro: 'GreenToC: „Listen first. Design second.”', en: 'GreenToC: “Listen first. Design second.”' }
    },
    {
      id: 'consulta-tehnic', lever: 'consult', kind: 'consult', actor: 'tehnic', influence: 'high', cost: 0, icon: '🔧',
      outputs: { consultations: 1 },
      title: { ro: 'Consultă personalul tehnic', en: 'Consult the technical staff' },
      text: {
        ro: 'Electricienii și administratorii clădirilor: cine programează, cine repară, cine răspunde după campanie.',
        en: 'The electricians and building managers: who programs, who repairs, who is in charge after the campaign.'
      },
      hint: { ro: 'cei care întrețin', en: 'those who maintain' },
      short: { ro: 'Personalul tehnic', en: 'Technical staff' },
      assumption: {
        text: {
          ro: 'Dacă personalul tehnic e implicat de la început, măsurile vor fi întreținute și după campanie.',
          en: 'If the technical staff are involved from the start, the measures will be kept running after the campaign.'
        },
        holds: 'solid',
        why: {
          ro: 'Personalul tehnic a preluat programul stingerii automate, care a mers și după campanie.',
          en: 'The technical staff took over the switch-off schedule, which kept working after the campaign.'
        }
      },
      source: { ro: 'Cursul C4, slide-urile 11 și 15', en: 'Course C4, slides 11 and 15' }
    },
    {
      id: 'consulta-paznici', lever: 'consult', kind: 'consult', actor: 'paznici', influence: 'low', cost: 0, icon: '🔦',
      outputs: { consultations: 1 },
      title: { ro: 'Consultă paznicii și femeile de serviciu', en: 'Consult the guards and cleaners' },
      text: {
        ro: 'Cei care trec ultimii prin clădiri, seara: ei sting lumina sau o lasă aprinsă.',
        en: 'The last people through the buildings in the evening: they switch the lights off, or leave them on.'
      },
      hint: { ro: 'vocile uitate', en: 'the forgotten voices' },
      short: { ro: 'Paznicii', en: 'Guards' },
      assumption: {
        text: {
          ro: 'Cei care trec ultimii prin clădiri pot opri risipa de seară, dacă știu de campanie.',
          en: 'The last people through the buildings can stop the evening waste, if they know about the campaign.'
        },
        holds: 'solid',
        why: {
          ro: 'Paznicii și femeile de serviciu au stins lumina în clădirile goale, seara: o economie pe care nicio carte nu o aducea.',
          en: 'The guards and cleaners switched off the lights in the empty buildings at night: a saving no card could bring.'
        }
      },
      source: { ro: 'Cursul C4, slide-ul 15', en: 'Course C4, slide 15' }
    },
    {
      id: 'consulta-conducerea', lever: 'consult', kind: 'consult', actor: 'conducerea', influence: 'high', cost: 0, icon: '🏛️',
      outputs: { consultations: 1 },
      title: { ro: 'Consultă conducerea', en: 'Consult the management' },
      text: {
        ro: 'Rectorul și directorul administrativ: cine aprobă bugetul și unde ajung banii economisiți.',
        en: 'The rector and the head of administration: who approves the budget and where the money saved goes.'
      },
      hint: { ro: 'cei care decid', en: 'those who decide' },
      short: { ro: 'Conducerea', en: 'Management' },
      assumption: {
        text: {
          ro: 'Dacă vorbim cu conducerea, banii economisiți rămân la universitate, iar proiectul are sprijin.',
          en: 'If we talk to the management, the money saved stays at the university and the project has support.'
        },
        holds: 'solid',
        why: {
          ro: 'Conducerea a lăsat banii economisiți în proiect și a recunoscut rolul responsabililor de sală.',
          en: 'The management left the money saved in the project and recognised the room stewards’ role.'
        }
      },
      source: { ro: 'Cursul C4, slide-urile 14–15', en: 'Course C4, slides 14–15' }
    },
    {
      id: 'adaptare-camin', lever: 'adapt', kind: 'adapt', cost: 2500, icon: '🏢',
      outputs: { dorms: 1 },
      title: { ro: 'Adaptează planul pentru căminul nou', en: 'Adapt the plan for the new dorm' },
      text: {
        ro: 'Ecrane, mementouri și reguli de seară și în căminul nou, discutate cu noii locatari chiar la mutare.',
        en: 'Displays, reminders and evening rules in the new dorm too, agreed with the new residents as they move in.'
      },
      hint: { ro: 'contextul s-a schimbat', en: 'the context changed' },
      short: { ro: 'Căminul nou', en: 'New dorm' },
      assumption: {
        text: {
          ro: 'Ce a mers în căminele vechi poate fi adaptat pentru căminul nou.',
          en: 'What worked in the old dorms can be adapted for the new one.'
        },
        holds: 'solid',
        why: {
          ro: 'Mutarea e momentul în care obiceiurile se schimbă cel mai ușor (Verplanken și Wood, 2006): noii locatari au preluat regulile de la început.',
          en: 'Moving in is when habits change most easily (Verplanken and Wood, 2006): the new residents took up the rules from the start.'
        }
      },
      source: { ro: 'Verplanken și Wood (2006)', en: 'Verplanken and Wood (2006)' }
    }
  ];

  SL.data.cards = Object.fromEntries(cards.map((card) => [card.id, card]));

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.data.cards;
})(typeof window !== 'undefined' ? window : globalThis);
