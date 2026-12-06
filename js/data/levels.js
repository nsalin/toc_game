(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.data = SL.data || {};

  /*
   * type: 'puzzle' (level 1, see data/chain.js), 'report' (level 2) or 'turns'.
   * quarters: campaign quarters; maintenance: quarters after the campaign with no cards played.
   * target: required change in consumption, in percent (−8 means the index must reach 92 or lower).
   * noHarm: no group may end up behaving worse than at the start.
   * rubric: the criteria of the 0–3 grid (data/rubric.js) that the end of the level shows.
   * exportable: the end of the level offers the one-page Theory of Change (export.js).
   * Level 7 events: voices (from that quarter on, a share of the saving is lost in the evening until the actor is consulted),
   * budgetCut (at the end of that quarter the remaining budget keeps only `keep` unless the actor was consulted),
   * newDorm (from that quarter on, a share of the campus starts from scratch until the plan is adapted).
   * mission: {budget} is the level budget in the player's currency; {university} comes from the player's profile.
   */
  const INDICATORS = [
    { id: 'kwh', outcome: true, label: { ro: 'kWh consumați pe lună', en: 'kWh used per month' } },
    { id: 'rooms', outcome: true, label: { ro: '% săli cu lumina stinsă seara', en: '% of rooms dark in the evening' } },
    { id: 'participants', outcome: false, label: { ro: 'participanți la ateliere', en: 'workshop participants' } }
  ];

  SL.data.levels = [
    {
      id: 1, slug: 'lantul', type: 'puzzle',
      title: { ro: 'Lanțul', en: 'The chain' },
      mission: {
        ro: '{university} vrea facturi mai mici la energie. Construiește-i Teoria Schimbării, începând cu impactul.',
        en: '{university} wants lower energy bills. Build its Theory of Change, starting from the impact.'
      },
      lesson: {
        ro: 'O Teorie a Schimbării se construiește invers, de la impact spre resurse. Rezultatele directe spun ce ai livrat, iar rezultatele, ce s-a schimbat. Între verigi stau ipoteze: unele depind de tine și sunt solide, altele depind de oameni și sunt fragile.',
        en: 'A Theory of Change is built backwards, from the impact to the inputs. Outputs say what you delivered; outcomes say what changed. Between the links sit assumptions: some depend on you and are solid, others depend on people and are fragile.'
      },
      sources: [
        { ro: 'Cursul C4, slide-urile 3–9 și 20', en: 'Course C4, slides 3–9 and 20' },
        { ro: 'GreenToC, Modulul 2, Lecția 2, Sesiunea 1', en: 'GreenToC, Module 2, Lesson 2, Session 1' }
      ]
    },
    {
      id: 2, slug: 'ateliere', type: 'report', quarters: 4, maintenance: 0, budget: 3000,
      cards: ['atelier', 'afise', 'email'],
      rubric: ['assumptions', 'evidence'],
      title: { ro: '„Am ținut ateliere”', en: '“We ran workshops”' },
      mission: {
        ro: 'Rectorul vrea un raport: a mers campania de informare? Ai 4 trimestre și {budget}.',
        en: 'The rector wants a report: did the information campaign work? You have 4 quarters and {budget}.'
      },
      report: {
        question: { ro: 'Ce scrii în raport?', en: 'What do you write in the report?' },
        options: [
          {
            id: 'outputs', correct: false, evidence: 1,
            text: {
              ro: 'Campania a reușit. Participanți la ateliere: {participants}; e-mailuri trimise: {emails}; afișe: {posters}.',
              en: 'The campaign worked. Workshop participants: {participants}; emails sent: {emails}; posters: {posters}.'
            },
            feedback: {
              ro: 'Acestea sunt rezultate directe: arată ce ai livrat, nu ce s-a schimbat.',
              en: 'These are outputs: they show what you delivered, not what changed.'
            }
          },
          {
            id: 'outcome', correct: true, evidence: 3,
            text: {
              ro: 'Am livrat multe activități, dar consumul s-a schimbat doar cu {change}%. Informarea singură nu a schimbat comportamentul.',
              en: 'We delivered many activities, but consumption changed by only {change}%. Information alone did not change behaviour.'
            },
            feedback: {
              ro: 'Corect: ai deosebit rezultatele directe de rezultate.',
              en: 'Correct: you told outputs apart from outcomes.'
            }
          },
          {
            id: 'impact', correct: false, evidence: 0,
            text: {
              ro: 'Campusul are deja emisii mult mai mici, deci obiectivul e atins.',
              en: 'The campus already has much lower emissions, so the goal has been reached.'
            },
            feedback: {
              ro: 'Impactul vine abia după ce se schimbă comportamentul, iar consumul abia s-a mișcat.',
              en: 'Impact only comes after behaviour changes, and consumption has barely moved.'
            }
          }
        ]
      },
      lesson: {
        ro: 'Atelierele ținute nu înseamnă schimbare. Informarea crește ce știu oamenii, dar nu neapărat ce fac.',
        en: 'Running workshops is not the same as change. Information raises what people know, but not necessarily what they do.'
      },
      sources: [
        { ro: 'Cursul C4, slide-urile 8 și 19', en: 'Course C4, slides 8 and 19' },
        { ro: 'GreenToC, Modulul 2 (înregistrarea L01)', en: 'GreenToC, Module 2 (recording L01)' },
        'Abrahamse et al. (2005)'
      ]
    },
    {
      id: 3, slug: 'podurile', type: 'turns', quarters: 4, maintenance: 2, budget: 13000, target: -8,
      sensorFailAt: 3,
      cards: ['led', 'senzori', 'mentenanta-preventiva', 'mentenanta-predictiva', 'atelier', 'afise'],
      rubric: ['causal', 'assumptions', 'context'],
      title: { ro: 'Podurile', en: 'The bridges' },
      mission: {
        ro: 'Redu consumul cu 8% și păstrează scăderea încă 2 trimestre după campanie. Ai {budget}.',
        en: 'Cut consumption by 8% and keep it down for 2 more quarters after the campaign. You have {budget}.'
      },
      lesson: {
        ro: 'Unele ipoteze sunt solide (LED-urile reduc consumul), altele sunt fragile (senzorii vor fi întreținuți). Ipotezele fragile au nevoie de un plan B.',
        en: 'Some assumptions are solid (LEDs cut consumption), others are fragile (the sensors will be maintained). Fragile assumptions need a plan B.'
      },
      sources: [
        { ro: 'Cursul C4, slide-urile 9 și 14', en: 'Course C4, slides 9 and 14' },
        { ro: 'GreenToC, Modulul 3, Lecția 3', en: 'GreenToC, Module 3, Lesson 3' }
      ]
    },
    {
      id: 4, slug: 'feedback', type: 'turns', quarters: 4, maintenance: 2, budget: 8000, target: -9,
      cards: ['ecran', 'raport-lunar', 'led', 'atelier', 'afise'],
      indicators: INDICATORS,
      rubric: ['causal', 'assumptions', 'evidence', 'context'],
      title: { ro: 'Vezi cât consumi', en: 'See what you use' },
      mission: {
        ro: 'Redu consumul cu 9% și păstrează scăderea. Alege întâi ce vei măsura. Ai {budget}.',
        en: 'Cut consumption by 9% and keep it down. First choose what you will measure. You have {budget}.'
      },
      lesson: {
        ro: 'Feedbackul frecvent merge mai bine decât cel rar, iar un indicator bun măsoară schimbarea, nu activitatea.',
        en: 'Frequent feedback works better than infrequent feedback, and a good indicator measures change, not activity.'
      },
      sources: [
        { ro: 'Cursul C4, slide-ul 16', en: 'Course C4, slide 16' },
        'Petersen et al. (2007)',
        'Abrahamse et al. (2005)',
        { ro: 'GreenToC, Modulul 2, Lecția 3', en: 'GreenToC, Module 2, Lesson 3' }
      ]
    },
    {
      id: 5, slug: 'norme', type: 'turns', quarters: 4, maintenance: 2, budget: 9000, target: -10, noHarm: true,
      cards: ['norma-descriptiva', 'multumim', 'ecran', 'led', 'atelier'],
      unlocks: [{ when: 'boomerang', card: 'multumim' }],
      rubric: ['causal', 'assumptions', 'context'],
      title: { ro: 'Ce fac ceilalți', en: 'What others do' },
      mission: {
        ro: 'Redu consumul cu 10% și păstrează scăderea, fără ca vreun grup să ajungă mai risipitor decât la început. Ai {budget}.',
        en: 'Cut consumption by 10% and keep it down, without any group becoming more wasteful than at the start. You have {budget}.'
      },
      lesson: {
        ro: 'Aceeași ipoteză poate fi solidă pentru un grup și fragilă pentru altul. Verifică ipotezele pe grupuri.',
        en: 'The same assumption can be solid for one group and fragile for another. Check assumptions group by group.'
      },
      sources: ['Schultz et al. (2007)', { ro: 'Cursul C4, slide-ul 14', en: 'Course C4, slide 14' }]
    },
    {
      id: 6, slug: 'pilot-automat', type: 'turns', quarters: 4, maintenance: 2, budget: 7500, target: -14, noHarm: true,
      cards: ['memento-prietenos', 'memento-imperativ', 'stingere-automata', 'ecran', 'led', 'consulta-studenti', 'consulta-tehnic'],
      rubric: ['causal', 'assumptions', 'context', 'stakeholders'],
      title: { ro: 'Pe pilot automat', en: 'On autopilot' },
      mission: {
        ro: 'Redu consumul cu 14% și păstrează scăderea, fără ca vreun grup să ajungă mai risipitor decât la început. Ai {budget}. Ascultă întâi, apoi proiectează.',
        en: 'Cut consumption by 14% and keep it down, without any group becoming more wasteful than at the start. You have {budget}. Listen first, design second.'
      },
      lesson: {
        ro: 'Comportamentul se schimbă greu, iar o soluție „tehnică” merge doar dacă oamenii o acceptă și cineva o întreține. Un memento prietenos, pus unde se ia decizia, ajută; un ordin provoacă reactanță. Întreabă-i întâi pe cei afectați și pe cei care duc măsura mai departe.',
        en: 'Behaviour is hard to change, and a “technical” fix works only if people accept it and someone keeps it running. A friendly reminder, placed where the choice is made, helps; an order causes reactance. First ask those affected and those who will keep the measure going.'
      },
      sources: [
        { ro: 'Sussman și Gifford (2012)', en: 'Sussman and Gifford (2012)' },
        { ro: 'Johnson și Goldstein (2003)', en: 'Johnson and Goldstein (2003)' },
        'Brehm (1966)',
        { ro: 'Cursul C4, slide-urile 11, 14 și 15', en: 'Course C4, slides 11, 14 and 15' },
        { ro: 'GreenToC, Modulul 2, Lecția 2, Sesiunea 3', en: 'GreenToC, Module 2, Lesson 2, Session 3' }
      ]
    },
    {
      id: 7, slug: 'campusul-tau', type: 'turns', quarters: 8, maintenance: 2, budget: 40000, target: -20, noHarm: true,
      sensorFailAt: 4,
      cards: [
        'atelier', 'afise', 'email', 'led', 'senzori', 'mentenanta-preventiva', 'mentenanta-predictiva', 'ecran', 'raport-lunar',
        'norma-descriptiva', 'multumim', 'memento-prietenos', 'memento-imperativ', 'stingere-automata', 'concurs', 'responsabil',
        'adaptare-camin', 'consulta-studenti', 'consulta-tehnic', 'consulta-paznici', 'consulta-conducerea'
      ],
      unlocks: [{ when: 'new-dorm', card: 'adaptare-camin' }],
      indicators: INDICATORS,
      voices: { from: 3, actor: 'paznici', share: 0.15 },
      budgetCut: { at: 4, actor: 'conducerea', keep: 0.5 },
      newDorm: { at: 5, share: 0.2 },
      rubric: ['causal', 'assumptions', 'evidence', 'context', 'stakeholders', 'clarity'],
      exportable: true,
      title: { ro: 'Campusul tău', en: 'Your campus' },
      mission: {
        ro: 'Ținta din curs: consum cu 20% mai mic în 2 ani (8 trimestre), păstrat încă 2 trimestre, fără ca vreun grup să ajungă mai risipitor. Ai {budget} și toate cărțile. Alege întâi ce vei măsura.',
        en: 'The goal from the course: 20% less consumption in 2 years (8 quarters), kept for 2 more quarters, without any group becoming more wasteful. You have {budget} and every card. First choose what you will measure.'
      },
      lesson: {
        ro: 'O Teorie a Schimbării bună pornește de la impact, își scrie ipotezele și le verifică, îi ascultă pe toți actorii, inclusiv pe cei uitați, și se adaptează când contextul se schimbă. Activitățile singure nu dovedesc impactul.',
        en: 'A good Theory of Change starts from the impact, writes down its assumptions and tests them, listens to every stakeholder, the forgotten ones included, and adapts when the context changes. Activities alone do not prove impact.'
      },
      sources: [
        { ro: 'Cursul C4, slide-urile 10–19', en: 'Course C4, slides 10–19' },
        { ro: 'GreenToC, Modulul 2, Lecțiile 2–3', en: 'GreenToC, Module 2, Lessons 2–3' },
        { ro: 'Cursul C3, slide-ul 13 (planul local de acțiune)', en: 'Course C3, slide 13 (the local action plan)' },
        { ro: 'Verplanken și Wood (2006)', en: 'Verplanken and Wood (2006)' },
        'Deci et al. (1999)',
        { ro: 'Darley și Latané (1968)', en: 'Darley and Latané (1968)' }
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.data.levels;
})(typeof window !== 'undefined' ? window : globalThis);
