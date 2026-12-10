/*
 * Lights Off: the application – which screen is shown, what the player's actions do, and rendering.
 * Every action changes the state, then the screen is rebuilt; focus and scroll are kept where they were.
 */
(function (root) {
  'use strict';

  const SL = root.SL;
  SL.i18n.setLang(SL.i18n.detect(), false);
  // The first visit starts with the profile form; skipping it saves the game's values, so it is asked only once.
  const first = !SL.player.saved();
  const app = {
    screen: first ? 'setup' : 'menu', levelId: null, session: null, modal: null, reportChoice: null,
    progress: SL.progress.load(), confirmClear: false,
    pick: null, feedback: null, wrong: null, // level 1: the chip picked by tap or keyboard, the last message
    author: '', // the name on the one-page Theory of Change: the profile name, changed for that page only
    draft: first ? SL.player.toForm(SL.player.current) : null, errors: null, firstRun: first, // the profile form, as typed
    // Solutions revealed in this page only (never saved): one level by 7 clicks on the logo, every level by "greenchange".
    reveal: { all: false, levels: [] }, revealOpen: true
  };
  let shown = null;
  let focusHeading = false;
  let focusKey = null;
  let message = '';
  let clicks = null; // the current series of clicks on the logo
  let typed = ''; // the last letters typed outside a text field
  let revealScroll = false;

  function open(screen) {
    app.screen = screen;
    focusHeading = true;
  }

  function isPuzzle() {
    return SL.sim.getLevel(app.levelId).type === 'puzzle';
  }

  function remember(result) {
    app.progress = SL.progress.record(app.progress, app.levelId, result);
    SL.progress.save(app.progress);
  }

  // The first option of a question that can still be picked, for the keyboard focus.
  function openOption(linkId) {
    const tried = app.session.tried[linkId] || [];
    const option = SL.puzzle.link(linkId).options.find((o) => !tried.includes(o.id));
    return `option:${linkId}:${option.id}`;
  }

  const actions = {
    lang(next) {
      SL.i18n.setLang(next, true);
      render();
    },
    menu() {
      Object.assign(app, {
        levelId: null, session: null, modal: null, reportChoice: null, confirmClear: false, pick: null, feedback: null, wrong: null,
        draft: null, errors: null, firstRun: false
      });
      open('menu');
      render();
    },
    profile() {
      Object.assign(app, { draft: SL.player.toForm(SL.player.current), errors: null, firstRun: false });
      open('setup');
      render();
    },
    // Typing in the profile form; the screen is not rebuilt.
    field(key, value) {
      app.draft[key] = value;
    },
    // A price already typed follows the currency: 0,20 € becomes 1,00 lei.
    currency(next) {
      const { RATES, num } = SL.i18n;
      const typed = SL.player.parseDecimal(app.draft.price);
      if (typed !== null && next !== app.draft.currency) app.draft.price = num((typed / RATES[app.draft.currency]) * RATES[next], 2);
      app.draft.currency = next;
      render();
    },
    saveProfile() {
      const { profile, errors } = SL.player.fromForm(app.draft);
      if (errors.length) {
        app.errors = errors;
        focusKey = `setup:${errors[0]}`;
        message = SL.i18n.t('setup.fix');
        render();
        return;
      }
      SL.player.save(profile);
      message = SL.i18n.t('setup.saved');
      actions.menu();
    },
    skipProfile() {
      SL.player.save(SL.player.current);
      actions.menu();
    },
    resetProfile() {
      Object.assign(app, { draft: SL.player.toForm(SL.player.DEFAULTS), errors: null });
      render();
    },
    // Seven quick clicks on the logo during a level reveal that level's solution, until the page is reloaded.
    logo() {
      clicks = SL.solution.click(clicks, Date.now());
      if (!clicks.unlocked) return;
      clicks = null;
      if (app.levelId === null || SL.ui.solution.revealed(app)) return;
      app.reveal.levels.push(app.levelId);
      app.revealOpen = true;
      message = SL.i18n.t('reveal.unlocked', { n: app.levelId });
      revealScroll = true;
      render();
    },
    revealToggle(open) {
      app.revealOpen = open;
    },
    mission(levelId) {
      const puzzle = SL.sim.getLevel(levelId).type === 'puzzle';
      const session = puzzle ? SL.puzzle.start(levelId) : SL.game.start(levelId);
      Object.assign(app, { levelId, session, modal: null, reportChoice: null, confirmClear: false, pick: null, feedback: null, wrong: null });
      open('mission');
      render();
    },
    indicator(id) {
      SL.game.chooseIndicator(app.session, id);
      render();
    },
    begin() {
      open(isPuzzle() ? 'puzzle' : 'play');
      render();
    },
    toggle(id) {
      SL.game.toggle(app.session, id);
      render();
    },
    predict(pattern) {
      SL.game.predict(app.session, app.session.prediction === pattern ? null : pattern);
      render();
    },
    play() {
      show(SL.game.play(app.session));
    },
    advance() {
      show(SL.game.advance(app.session));
    },
    mark(id, value) {
      SL.game.mark(app.session, id, value);
    },
    close() {
      if (!app.modal) return;
      app.modal = null;
      const step = SL.game.step(app.session);
      if (step === 'report') {
        open('report');
      } else if (step === 'end') {
        remember(SL.game.finish(app.session));
        open('end');
      } else {
        focusHeading = true;
      }
      render();
    },
    choose(id) {
      app.reportChoice = id;
      render();
    },
    send() {
      SL.game.answerReport(app.session, app.reportChoice);
      remember(SL.game.finish(app.session));
      open('end');
      render();
    },
    retry() {
      actions.mission(app.levelId);
    },
    // Opening the full explanation of a quarter; nothing on screen changes.
    read() {
      SL.game.read(app.session);
    },
    diagnose(cause) {
      const answer = SL.game.diagnose(app.session, cause);
      const right = SL.data.rubric.causes.find((c) => c.id === app.session.result.cause);
      const { t, pick } = SL.i18n;
      message = answer.correct ? t('diagnosis.right', { cause: pick(right.name) }) : t('diagnosis.wrong', { cause: pick(right.name) });
      focusKey = 'diagnosis:result';
      render();
    },
    openExport() {
      app.author = SL.player.current.name;
      open('export');
      render();
    },
    closeExport() {
      open('end');
      focusHeading = false;
      focusKey = 'end:export';
      render();
    },
    author(name) {
      app.author = name;
    },
    print() {
      window.print();
    },
    // The text version of the one-page Theory of Change, as a file; the BOM keeps the diacritics in older editors.
    download() {
      const text = SL.exporter.text(app.session, { author: app.author });
      const url = URL.createObjectURL(new Blob(['\ufeff', text], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = SL.i18n.t('export.fileName');
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    askClear() {
      app.confirmClear = true;
      focusKey = 'map:no';
      render();
    },
    clear(confirmed) {
      if (confirmed) {
        app.progress = SL.progress.empty();
        SL.progress.save(app.progress);
      }
      app.confirmClear = false;
      focusKey = 'menu:continue';
      render();
    },

    // Level 1: tap or keyboard picks a chip, then a link; dragging calls drop() directly.
    pick(chipId) {
      app.pick = app.pick === chipId ? null : chipId;
      app.feedback = app.pick ? { kind: 'pick', chip: chipId } : null;
      app.wrong = null;
      say();
      render();
    },
    place(slotId) {
      if (app.pick) {
        actions.drop(app.pick, slotId);
        return;
      }
      app.feedback = { kind: 'needPick' };
      say();
      render();
    },
    drop(chipId, slotId) {
      const verdict = SL.puzzle.drop(app.session, chipId, slotId);
      app.feedback = { kind: 'drop', verdict };
      app.wrong = verdict.verdict === 'wrong' ? chipId : null;
      if (!['locked', 'full'].includes(verdict.verdict)) {
        app.pick = null;
        const left = SL.puzzle.remaining(app.session);
        if (verdict.verdict === 'chain') focusHeading = true;
        else focusKey = `chip:${left[0]}`;
      }
      say();
      render();
    },
    hint() {
      const chipId = SL.puzzle.hint(app.session);
      if (chipId) {
        Object.assign(app, { pick: chipId, feedback: { kind: 'hint', chip: chipId }, wrong: null });
        focusKey = `chip:${chipId}`;
        say();
      }
      render();
    },
    answer(linkId, optionId) {
      const { correct } = SL.puzzle.choose(app.session, linkId, optionId);
      focusKey = correct ? `mark:${linkId}:solid` : openOption(linkId);
      render();
    },
    markLink(linkId, value) {
      SL.puzzle.mark(app.session, linkId, value);
      const next = SL.data.chain.links.find((l) => !app.session.marks[l.id]);
      focusKey = next ? openOption(next.id) : 'puzzle:finish';
      render();
    },
    finishPuzzle() {
      remember(SL.puzzle.finish(app.session));
      open('end');
      render();
    }
  };

  // Announces the level 1 message to screen readers.
  function say() {
    message = SL.ui.puzzle.feedback(app).text;
  }

  function show(turn) {
    const { t, num, signed } = SL.i18n;
    const { capital, quarterName } = SL.ui.parts;
    app.modal = turn;
    message = t('live.quarter', {
      quarter: capital(quarterName(SL.game.level(app.session), turn.t)),
      index: num(turn.trace.index, 1),
      change: signed(turn.trace.index - 100, 1)
    });
    render();
  }

  function render() {
    const active = document.activeElement;
    const key = active && active.getAttribute ? active.getAttribute('data-focus') : null;
    const same = shown === app.screen;
    const scroll = window.scrollY;
    const container = document.getElementById('app');

    document.documentElement.lang = SL.i18n.lang;
    document.title = app.session ? `${SL.i18n.pick(SL.game.level(app.session).title)} · Lights Off` : 'Lights Off';
    container.replaceChildren(SL.ui.screens[app.screen](app, actions));

    let scope = container;
    if (app.modal) {
      scope = SL.ui.result(app, actions);
      container.append(scope);
      scope.showModal();
    }
    window.scrollTo(0, same ? scroll : 0);

    const wanted = focusKey || (!focusHeading && key);
    const kept = wanted ? scope.querySelector(`[data-focus="${CSS.escape(wanted)}"]`) : null;
    const target = kept || (focusHeading || app.modal || !same ? scope.querySelector('[data-autofocus]') : null);
    if (target) target.focus({ preventScroll: true });
    focusHeading = false;
    focusKey = null;
    shown = app.screen;
    // A solution revealed just now is scrolled into view, wherever the player was on the page.
    const panel = revealScroll && !app.modal ? container.querySelector('.solution') : null;
    if (panel) panel.scrollIntoView({ block: 'start' });
    revealScroll = false;

    if (message) {
      document.getElementById('live').textContent = message;
      message = '';
    }
  }

  SL.app = { state: app, actions, render };
  // Typing the secret word outside a text field reveals the solution of every level, until the page is reloaded.
  // The language menu counts as outside: parts.js turns off its type-ahead, so the letters cannot change the language.
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    if (event.target.closest && event.target.closest('input, textarea, select:not(.lang-select), [contenteditable]')) return;
    const next = SL.solution.typed(typed, event.key);
    typed = next.buffer;
    if (!next.unlocked || app.reveal.all) return;
    app.reveal.all = true;
    app.revealOpen = true;
    message = SL.i18n.t('reveal.unlockedAll');
    revealScroll = app.levelId !== null;
    render();
  });
  // The chart is drawn differently on phones; crossing that width redraws the screen.
  if (window.matchMedia) window.matchMedia('(max-width: 640px)').addEventListener('change', () => render());
  render();
})(window);
