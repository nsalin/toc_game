/*
 * Lights Off: pieces shared by several screens – names, icons, level facts and the top bar.
 */
(function (root) {
  'use strict';

  const SL = root.SL;
  const { h } = SL.ui.dom;

  const ICONS = {
    pattern: { all: '📉', mixed: '↕️', nothing: '➖' },
    mark: { unknown: '?', solid: '✓', fragile: '⚠' },
    kind: { campaign: '⏳', installed: '📌', tech: '⚙️', contract: '📄', consult: '🗣️', adapt: '🔄' },
    source: {
      habit: '🔁', boomerang: '⚠️', rebound: '↩️', equipment: '🔧', reactance: '😤', crowding: '🏆', unheard: '🙉',
      evening: '🔦', newdorm: '🏢'
    },
    event: {
      boomerang: '⚠️', unlock: '🔓', rebound: '↩️', 'sensors-failed': '🔧', 'sensors-repaired': '🛠️',
      'sensors-broken': '⛔', 'sensors-abandoned': '🕸️', 'false-alarm': '🚨', reactance: '😤', override: '🙉',
      'switch-off-stopped': '⏹️', 'no-support': '🏛️', 'contest-over': '🏆', 'forgotten-voices': '🔦', 'budget-cut': '✂️',
      'new-dorm': '🏢'
    }
  };

  // Lever colours, dark enough for small text on white (WCAG AA).
  const LEVER_COLOR = {
    info: 'var(--blue)', tech: 'var(--teal-d)', maintenance: 'var(--gold-d)', feedback: 'var(--purple)', norm: 'var(--orange-d)',
    reminder: 'var(--green-d)', default: '#4a5866', contest: 'var(--red-d)', role: '#0d6a87', consult: '#8a3a8e', adapt: '#5c6a00'
  };

  function cardTitle(id) {
    const card = SL.sim.getCard(id);
    return `${card.icon} ${SL.i18n.pick(card.title)}`;
  }

  function cardShort(id) {
    const card = SL.sim.getCard(id);
    return `${card.icon} ${SL.i18n.pick(card.short)}`;
  }

  function profileName(id) {
    const profile = SL.data.profiles.find((p) => p.id === id);
    return `${profile.icon} ${SL.i18n.pick(profile.name)}`;
  }

  // A card or a side effect: 'habit', 'boomerang', 'rebound', 'equipment', 'reactance', 'crowding', 'unheard', 'evening', 'newdorm'.
  function sourceName(source) {
    if (SL.data.cards[source]) return cardTitle(source);
    return `${ICONS.source[source]} ${SL.i18n.t(`source.${source}`)}`;
  }

  // The consult card that talks to an actor: 'studenti', 'tehnic', 'paznici', 'conducerea'.
  function actorCard(actor) {
    return Object.values(SL.data.cards).find((card) => card.kind === 'consult' && card.actor === actor);
  }

  function actorName(actor) {
    const card = actorCard(actor);
    return `${card.icon} ${SL.i18n.pick(card.short)}`;
  }

  // Chart axis: Start, T1…T4, +1, +2.
  function quarterLabel(level, q) {
    const { t } = SL.i18n;
    if (q === 0) return t('chart.start');
    return q <= level.quarters ? t('chart.quarter', { n: q }) : t('chart.after', { n: q - level.quarters });
  }

  // In a sentence: "trimestrul 2", "trimestrul 1 de menținere".
  function quarterName(level, q) {
    const { t } = SL.i18n;
    return q <= level.quarters ? t('name.quarter', { n: q }) : t('name.maintenance', { n: q - level.quarters });
  }

  function capital(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function eventText(event) {
    const { pick, money } = SL.i18n;
    return pick(SL.data.events[event.id].text, { cost: money(event.cost || 0), card: event.card ? cardTitle(event.card) : '' });
  }

  // The mission of a level, with its budget in the player's currency.
  function missionText(level) {
    const { pick, money } = SL.i18n;
    return pick(level.mission, level.budget === undefined ? null : { budget: money(level.budget) });
  }

  function levelFacts(level) {
    const { t, money, signed } = SL.i18n;
    if (level.type === 'puzzle') {
      const { slots, chips, links } = SL.data.chain;
      return [
        `🧩 ${t('facts.chain', { links: slots.length, chips: chips.length })}`,
        `🔗 ${t('facts.assumptions', { n: links.length })}`,
        `⭐ ${t('facts.stars')}`
      ];
    }
    return [
      level.maintenance
        ? `🗓️ ${t('facts.quarters', { campaign: level.quarters, maintenance: level.maintenance })}`
        : `🗓️ ${t('facts.quartersOnly', { campaign: level.quarters })}`,
      `💰 ${t('facts.budget', { budget: money(level.budget) })}`,
      level.target === undefined ? `📝 ${t('facts.report')}` : `🎯 ${t('facts.goal', { goal: signed(level.target) })}`
    ];
  }

  function stars(n) {
    return h('p', { class: 'stars', role: 'img', 'aria-label': SL.i18n.t('end.stars', { n }) }, '★'.repeat(n) + '☆'.repeat(3 - n));
  }

  function topbar(app, act, options) {
    const { t, pick, lang } = SL.i18n;
    const { level, stats } = options || {};
    const other = lang === 'ro' ? 'en' : 'ro';
    return h('header', { class: 'topbar' },
      h('div', { class: 'brand' },
        h('div', { class: 'logo', 'aria-hidden': 'true' }, '💡'),
        h('div', null, h('b', null, 'Lights Off'), h('small', null, t('app.subtitle')))),
      level ? h('div', { class: 'level-pill' }, `${t('menu.level', { n: level.id })} · ${pick(level.title)}`) : null,
      stats ? h('div', { class: 'stats' }, stats) : null,
      h('nav', { class: 'tools', 'aria-label': t('nav.label') },
        app.screen === 'menu'
          ? null
          : h('button', { class: 'tool', type: 'button', 'data-focus': 'nav:menu', onclick: act.menu }, `☰ ${t('nav.menu')}`),
        h('button', {
          class: 'tool', type: 'button', lang: other, 'data-focus': 'nav:lang', 'aria-label': t('lang.switchLabel'),
          onclick: () => act.lang(other)
        }, t('lang.switch'))));
  }

  SL.ui.parts = {
    ICONS, LEVER_COLOR, cardTitle, cardShort, profileName, sourceName, actorCard, actorName, quarterLabel, quarterName, capital,
    eventText, missionText, levelFacts, stars, topbar
  };
})(window);
