(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.data = SL.data || {};

  /*
   * The evaluation tools of GreenToC Module 2 (Stella Timotheou, IRESET), as used in course C4:
   * the 0–3 mini-rubric (Lesson 3, Session 1), the five reasons good projects fail (Lesson 1, Session 1),
   * the eight principles (Lesson 1, Session 2; C4, slide 17) and the checklist for a credible
   * Theory of Change (Lesson 3, Session 2). The English texts follow the slides; the Romanian ones follow C4.
   */
  SL.data.rubric = {
    scale: [
      { ro: 'lipsă', en: 'missing' },
      { ro: 'slab', en: 'weak' },
      { ro: 'moderat', en: 'moderate' },
      { ro: 'puternic', en: 'strong' }
    ],

    criteria: [
      {
        id: 'causal', icon: '🔗',
        name: { ro: 'Logica cauzală', en: 'Logical causal links' },
        levels: [
          { ro: 'Nicio legătură clară între activități, rezultate directe și rezultate.', en: 'No clear connection between activities, outputs, and outcomes.' },
          { ro: 'Există o logică, dar cu goluri sau salturi.', en: 'Some logical flow, but gaps or jumps exist.' },
          { ro: 'Legături în mare coerente, cu mici inconsecvențe.', en: 'Mostly coherent links, with minor inconsistencies.' },
          { ro: 'Un lanț de raționament complet coerent, de la resurse la impact.', en: 'Fully consistent chain of reasoning from inputs to impact.' }
        ]
      },
      {
        id: 'assumptions', icon: '🔮',
        name: { ro: 'Ipoteze explicite', en: 'Explicit assumptions' },
        levels: [
          { ro: 'Ipotezele lipsesc sau sunt complet implicite.', en: 'Assumptions absent or entirely implicit.' },
          { ro: 'Doar câteva ipoteze sunt scrise; cele mai multe sunt netestate.', en: 'Only a few assumptions stated; most untested.' },
          { ro: 'Ipotezele sunt în parte explicite și în parte susținute.', en: 'Assumptions partly explicit and partly supported.' },
          { ro: 'Ipoteze clare, testabile și bazate pe dovezi.', en: 'Clear, testable, and evidence-informed assumptions stated.' }
        ]
      },
      {
        id: 'evidence', icon: '📏',
        name: { ro: 'Dovezi și testabilitate', en: 'Evidence / testability' },
        levels: [
          { ro: 'Niciun indicator și nicio sursă de date.', en: 'No indicators or data sources mentioned.' },
          { ro: 'Dovezi puține, anecdotice.', en: 'Limited anecdotal evidence.' },
          { ro: 'Câțiva indicatori măsurabili sau date de referință.', en: 'Some measurable indicators or baseline data.' },
          { ro: 'Plan bazat pe dovezi, cu indicatori definiți și cu un plan de colectare a datelor.', en: 'Evidence-based design with defined metrics and data collection plans.' }
        ]
      },
      {
        id: 'context', icon: '🧭',
        name: { ro: 'Adaptare la context', en: 'Contextual adaptation' },
        levels: [
          { ro: 'Model generic, la fel pentru oricine.', en: 'Generic, one-size-fits-all model.' },
          { ro: 'Câteva referiri la context, dar superficiale.', en: 'Some contextual references but superficial.' },
          { ro: 'Adaptat nevoilor locale, cu o înțelegere moderată a contextului.', en: 'Adapted to local needs with moderate contextual insight.' },
          { ro: 'Reflectă o înțelegere profundă a contextului local, cultural și instituțional.', en: 'Deep understanding of local, cultural, institutional context reflected.' }
        ]
      },
      {
        id: 'stakeholders', icon: '🗣️',
        name: { ro: 'Implicarea actorilor', en: 'Stakeholder inclusion' },
        levels: [
          { ro: 'Niciun actor identificat sau implicat.', en: 'No stakeholders identified or involved in the ToC.' },
          { ro: 'Implicare foarte redusă; lipsesc voci-cheie.', en: 'Very limited stakeholder involvement; key voices missing.' },
          { ro: 'Câțiva actori relevanți sunt implicați, dar parțial sau inegal.', en: 'Some relevant stakeholders included, but participation is partial or uneven.' },
          { ro: 'Actori diverși, implicați activ în proiectarea, aplicarea și revizuirea Teoriei Schimbării.', en: 'Diverse stakeholders actively included in the design, implementation, and review of the ToC.' }
        ]
      },
      {
        id: 'clarity', icon: '🗺️',
        name: { ro: 'Claritatea comunicării', en: 'Communication clarity' },
        levels: [
          { ro: 'Diagrama sau textul sunt confuze ori incomplete.', en: 'Diagram/text confusing or incomplete.' },
          { ro: 'Structură de bază, dar termeni ambigui.', en: 'Basic structure but ambiguous terminology.' },
          { ro: 'În mare clară, cu mici neclarități.', en: 'Mostly clear with minor areas of confusion.' },
          { ro: 'Clară vizual și verbal; ușor de înțeles de oricine.', en: 'Visually and verbally clear; easily understood by diverse audiences.' }
        ]
      }
    ],

    // "Why do good projects fail?" Each reason points to an element of the Theory of Change and to a principle.
    causes: [
      { id: 'goal', principle: 'backward', name: { ro: 'Obiectiv neclar', en: 'No clear goal' }, element: { ro: 'impactul', en: 'impact' } },
      { id: 'causal', principle: 'evidence', name: { ro: 'Activitățile n-au mers', en: 'Activities didn’t work' }, element: { ro: 'logica cauzală', en: 'causal logic' } },
      { id: 'stakeholders', principle: 'participation', name: { ro: 'Oamenii nu s-au implicat', en: 'People didn’t engage' }, element: { ro: 'actorii', en: 'stakeholders' } },
      { id: 'assumptions', principle: 'assumptions', name: { ro: 'Așteptări greșite', en: 'Wrong expectations' }, element: { ro: 'ipotezele', en: 'assumptions' } },
      { id: 'context', principle: 'context', name: { ro: 'Context ignorat', en: 'Context ignored' }, element: { ro: 'sensibilitatea la context', en: 'context sensitivity' } }
    ],

    // Eight principles = eight control questions (C4, slide 17).
    principles: [
      { id: 'backward', name: { ro: 'Planificare inversă', en: 'Backward mapping' }, question: { ro: 'Pornim de la impact?', en: 'What long-term change are we trying to achieve?' } },
      { id: 'assumptions', name: { ro: 'Ipoteze explicite', en: 'Explicit assumptions' }, question: { ro: 'Am scris ce credem?', en: 'Why do we believe this activity will lead to change?' } },
      { id: 'participation', name: { ro: 'Participarea actorilor', en: 'Stakeholder participation and inclusivity' }, question: { ro: 'I-am întrebat pe cei afectați?', en: 'Whose voices are included or missing?' } },
      { id: 'context', name: { ro: 'Sensibilitate la context', en: 'Context sensitivity' }, question: { ro: 'Se potrivește locului?', en: 'Does the ToC fit the local context?' } },
      { id: 'iterative', name: { ro: 'Iterativ și adaptiv', en: 'Iterative and adaptive' }, question: { ro: 'Îl revizuim când apar date noi?', en: 'How will we adapt if things do not work as expected?' } },
      { id: 'evidence', name: { ro: 'Bazat pe dovezi', en: 'Evidence-informed and testable' }, question: { ro: 'Îl putem măsura și verifica?', en: 'How will we know whether change is happening?' } },
      { id: 'clarity', name: { ro: 'Claritate', en: 'Clarity and communication' }, question: { ro: 'Îl înțelege oricine?', en: 'Is the ToC easy to understand for everyone?' } },
      { id: 'learning', name: { ro: 'Învățare și reflecție', en: 'Learning and reflection' }, question: { ro: 'Notăm ce am învățat?', en: 'What can we learn and improve?' } }
    ],

    // Checklist for a credible Theory of Change: 6 categories × 3 criteria, each rated from 1 to 5.
    checklist: [
      {
        name: { ro: 'Claritatea și logica drumului schimbării', en: 'Clarity and logic of the change pathway' },
        items: [
          { name: { ro: 'Logica', en: 'Logical flow' }, question: { ro: 'Legăturile dintre resurse, activități, rezultate directe, rezultate și impact sunt clare și logice?', en: 'Are the links between inputs, activities, outputs, outcomes, and impact clear and logical?' } },
          { name: { ro: 'Ipoteze vizibile', en: 'Assumptions visible' }, question: { ro: 'Ipotezele-cheie sunt formulate clar?', en: 'Are the key assumptions stated or implied clearly?' } },
          { name: { ro: 'Planificare inversă', en: 'Backward mapping' }, question: { ro: 'Se vede un lanț clar de la obiectivele pe termen lung înapoi la acțiunile practice?', en: 'Does the ToC show a clear chain from long-term goals back to practical actions?' } }
        ]
      },
      {
        name: { ro: 'Dovezi și credibilitate', en: 'Evidence and credibility' },
        items: [
          { name: { ro: 'Bazată pe dovezi', en: 'Evidence-informed' }, question: { ro: 'Se sprijină pe cercetări, date sau surse credibile?', en: 'Is the ToC supported by research, data, or credible sources?' } },
          { name: { ro: 'Indicatori măsurabili', en: 'Measurable indicators' }, question: { ro: 'Are rezultate sau indicatori măsurabili, care permit evaluarea?', en: 'Are there measurable outcomes or indicators that make evaluation possible?' } },
          { name: { ro: 'Testabilitate', en: 'Testability' }, question: { ro: 'Afirmațiile pot fi testate sau verificate realist?', en: 'Could the claims or pathways realistically be tested or verified?' } }
        ]
      },
      {
        name: { ro: 'Participarea actorilor și incluziunea', en: 'Stakeholder participation and inclusivity' },
        items: [
          { name: { ro: 'Voci diverse', en: 'Diverse voices' }, question: { ro: 'Îi include pe cei afectați de schimbare?', en: 'Does the ToC include or reference stakeholders affected by the change?' } },
          { name: { ro: 'Asumare', en: 'Ownership' }, question: { ro: 'Arată o responsabilitate împărțită între parteneri sau comunități?', en: 'Does it show shared responsibility among partners or communities?' } },
          { name: { ro: 'Echitate', en: 'Fairness' }, question: { ro: 'Ține cont de grupurile marginalizate sau subreprezentate?', en: 'Are marginalized or underrepresented groups acknowledged or addressed?' } }
        ]
      },
      {
        name: { ro: 'Sensibilitate la context', en: 'Context sensitivity' },
        items: [
          { name: { ro: 'Relevanță locală', en: 'Local relevance' }, question: { ro: 'E adaptată contextului social, cultural sau instituțional?', en: 'Is the ToC adapted to its social, cultural, or institutional context?' } },
          { name: { ro: 'Transferabilitate', en: 'Scalability' }, question: { ro: 'Poate fi adaptată altor contexte fără să-și piardă relevanța?', en: 'Could this ToC be adapted to other contexts without losing relevance?' } },
          { name: { ro: 'Atenție la riscuri', en: 'Risk awareness' }, question: { ro: 'Recunoaște provocările și limitele locului?', en: 'Does the model recognize challenges or limitations of the setting?' } }
        ]
      },
      {
        name: { ro: 'Comunicare și design', en: 'Communication and design' },
        items: [
          { name: { ro: 'Claritate vizuală', en: 'Visual clarity' }, question: { ro: 'Diagrama e ușor de citit și logic structurată?', en: 'Is the diagram easy to read and logically structured?' } },
          { name: { ro: 'Coerența textului', en: 'Narrative coherence' }, question: { ro: 'Textul explică limpede diagrama?', en: 'Does the accompanying text help explain the diagram clearly?' } },
          { name: { ro: 'Implicare', en: 'Engagement' }, question: { ro: 'Îi motivează pe cei cărora li se adresează?', en: 'Is the ToC engaging or inspiring to its intended audience?' } }
        ]
      },
      {
        name: { ro: 'Învățare și adaptare', en: 'Learning and adaptation' },
        items: [
          { name: { ro: 'Proiectare iterativă', en: 'Iterative design' }, question: { ro: 'Prevede revizuire, evaluare sau adaptare?', en: 'Does the ToC mention review, evaluation, or adaptation mechanisms?' } },
          { name: { ro: 'Reflecție inclusă', en: 'Reflection built-in' }, question: { ro: 'Are mecanisme de învățare sau de feedback de la actori?', en: 'Are there mechanisms for learning or stakeholder feedback?' } },
          { name: { ro: 'Îmbunătățire continuă', en: 'Continuous improvement' }, question: { ro: 'E prezentată ca un document viu, care evoluează în timp?', en: 'Is the ToC presented as a “living document” that evolves over time?' } }
        ]
      }
    ],

    source: { ro: 'GreenToC, Modulul 2 (Stella Timotheou, IRESET); Cursul C4, slide-urile 17–19', en: 'GreenToC, Module 2 (Stella Timotheou, IRESET); Course C4, slides 17–19' }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.data.rubric;
})(typeof window !== 'undefined' ? window : globalThis);
