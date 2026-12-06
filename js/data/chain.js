(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.data = SL.data || {};

  /*
   * Level 1, the chain puzzle. The links are filled backwards, in `order`: impact first, inputs last.
   * chips: in the order they appear in the pool. traps: an explanation for a likely wrong link.
   * links: the assumptions the player picks between two links, then marks solid or fragile.
   */
  SL.data.chain = {
    slots: [
      {
        id: 'inputs', name: { ro: 'Resurse', en: 'Inputs' }, sub: { ro: 'ce avem', en: 'what we have' },
        what: { ro: 'o resursă (ce avem)', en: 'an input (what we have)' }
      },
      {
        id: 'activities', name: { ro: 'Activități', en: 'Activities' }, sub: { ro: 'ce facem', en: 'what we do' },
        what: { ro: 'o activitate (ce facem)', en: 'an activity (what we do)' }
      },
      {
        id: 'outputs', name: { ro: 'Rezultate directe', en: 'Outputs' }, sub: { ro: 'ce livrăm', en: 'what we deliver' },
        what: { ro: 'un rezultat direct (ce livrăm)', en: 'an output (what we deliver)' }
      },
      {
        id: 'outcomes', name: { ro: 'Rezultate', en: 'Outcomes' }, sub: { ro: 'ce se schimbă', en: 'what changes' },
        what: { ro: 'un rezultat (ce se schimbă)', en: 'an outcome (what changes)' }
      },
      {
        id: 'impact', name: { ro: 'Impact', en: 'Impact' }, sub: { ro: 'viziunea', en: 'the vision' },
        what: { ro: 'impactul (viziunea)', en: 'the impact (the vision)' }
      }
    ],
    order: ['impact', 'outcomes', 'outputs', 'activities', 'inputs'],
    chips: [
      { id: 'team', slot: 'inputs', icon: '👷', text: { ro: 'Echipa tehnică și voluntarii', en: 'The technical team and volunteers' } },
      { id: 'lights', slot: 'outcomes', icon: '🚶', text: { ro: 'Studenții sting lumina în sălile goale', en: 'Students switch off the lights in empty rooms' } },
      { id: 'audit', slot: 'activities', icon: '🔍', text: { ro: 'Audit energetic al clădirilor', en: 'An energy audit of the buildings' } },
      {
        id: 'workshops', slot: 'outputs', icon: '🗓️', text: { ro: '10 ateliere organizate', en: '10 workshops held' },
        traps: {
          outcomes: {
            ro: 'Spune ce ai făcut, nu ce s-a schimbat, deci e un rezultat direct, nu un rezultat.',
            en: 'It says what you did, not what changed, so it is an output, not an outcome.'
          }
        }
      },
      { id: 'vision', slot: 'impact', icon: '🌍', text: { ro: 'Un campus cu emisii și facturi mai mici', en: 'A campus with lower emissions and lower bills' } },
      {
        id: 'install', slot: 'activities', icon: '🛠️', text: { ro: 'Montarea LED-urilor și a senzorilor', en: 'Installing the LEDs and the sensors' },
        traps: {
          outputs: {
            ro: 'Spune ce faci, nu ce livrezi, deci e o activitate. Rezultatul direct e ce rămâne după ea, numărat.',
            en: 'It says what you do, not what you deliver, so it is an activity. The output is what is left after it, counted.'
          }
        }
      },
      { id: 'budget', slot: 'inputs', icon: '💰', budget: 200000, text: { ro: 'Buget de {budget}', en: 'A {budget} budget' } },
      {
        id: 'drop', slot: 'outcomes', icon: '📉', text: { ro: 'Consumul scade cu 20% în 2 ani', en: 'Energy use drops by 20% in 2 years' },
        traps: {
          impact: {
            ro: 'E o schimbare măsurabilă, pe care o poți atinge în 2 ani, deci e un rezultat. Impactul e schimbarea mare la care contribuie.',
            en: 'It is a measurable change you can reach in 2 years, so it is an outcome. The impact is the bigger change it contributes to.'
          }
        }
      },
      { id: 'leds', slot: 'outputs', icon: '💡', text: { ro: '{bulbs} becuri LED montate', en: '{bulbs} LED bulbs installed' } },
      { id: 'campaign', slot: 'activities', icon: '📣', text: { ro: 'Campania „Stinge lumina!”', en: 'The “Lights off!” campaign' } },
      { id: 'sensors', slot: 'outputs', icon: '📡', text: { ro: '{rooms} săli cu senzori', en: '{rooms} rooms with sensors' } }
    ],
    links: [
      {
        id: 'outputs-outcomes', from: 'outputs', to: 'outcomes', holds: 'fragile',
        question: {
          ro: 'Ce trebuie să fie adevărat ca becurile, senzorii și atelierele să ducă la mai puțină lumină aprinsă?',
          en: 'What must be true for the bulbs, sensors and workshops to lead to fewer lights left on?'
        },
        options: [
          {
            id: 'attendance', correct: false,
            text: { ro: 'La ateliere vin mulți participanți.', en: 'Many people come to the workshops.' },
            feedback: {
              ro: 'Și asta e un rezultat direct: numără ce ai livrat. Ipoteza leagă ce ai livrat de schimbare.',
              en: 'That is an output too: it counts what you delivered. The assumption links what you delivered to the change.'
            }
          },
          {
            id: 'upkeep', correct: true,
            text: { ro: 'Senzorii sunt întreținuți, iar studenții își schimbă obiceiurile.', en: 'The sensors are maintained and students change their habits.' }
          },
          {
            id: 'money', correct: false,
            text: { ro: 'Universitatea are bani pentru senzori.', en: 'The university has money for sensors.' },
            feedback: {
              ro: 'Bugetul e o resursă. Ipoteza explică de ce lucrurile livrate duc la schimbare.',
              en: 'The budget is an input. The assumption explains why what you delivered leads to change.'
            }
          }
        ],
        why: {
          ro: 'Depinde de oameni și de întreținere: senzorii se pot strica, iar obiceiurile se schimbă greu. Ai nevoie de un plan B.',
          en: 'It depends on people and on upkeep: sensors can break and habits are hard to change. You need a plan B.'
        }
      },
      {
        id: 'activities-outputs', from: 'activities', to: 'outputs', holds: 'solid',
        question: {
          ro: 'Ce trebuie să fie adevărat ca auditul, campania și lucrările să ducă la becuri, senzori și ateliere?',
          en: 'What must be true for the audit, the campaign and the works to lead to bulbs, sensors and workshops?'
        },
        options: [
          {
            id: 'lights', correct: false,
            text: { ro: 'Studenții sting lumina.', en: 'Students switch off the lights.' },
            feedback: { ro: 'Asta e un rezultat, mai departe în lanț.', en: 'That is an outcome, further along the chain.' }
          },
          {
            id: 'emissions', correct: false,
            text: { ro: 'Campusul are emisii mai mici.', en: 'The campus has lower emissions.' },
            feedback: { ro: 'Asta e impactul, capătul lanțului.', en: 'That is the impact, the end of the chain.' }
          },
          {
            id: 'team', correct: true,
            text: {
              ro: 'Echipa tehnică are timp și materiale, iar sălile sunt libere pentru lucrări.',
              en: 'The technical team has time and materials, and the rooms are free for the works.'
            }
          }
        ],
        why: {
          ro: 'Depinde mai ales de universitate: e o ipoteză pe care o poți controla.',
          en: 'It depends mainly on the university: it is an assumption you can control.'
        }
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.data.chain;
})(typeof window !== 'undefined' ? window : globalThis);
