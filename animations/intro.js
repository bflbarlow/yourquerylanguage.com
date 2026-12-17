/* ==========================================================================
   YourQL introduction video — markup + timeline.

   Self-contained, same pattern as walkthrough.js: renders the intro stage
   into every [data-intro] mount and plays the scene timeline on load.
   Styling lives in intro.css (same directory).

   Scenes are defined in SCENES below; edit the text/markup there and the
   TIMELINE array to change pacing. Promote to styles.css once final.
   ========================================================================== */
(function () {
  'use strict';

  // ---- Markup -----------------------------------------------------------
  // Caption + controls, mirroring the walkthrough's player caption: chapter
  // label on the left, transport controls on the right.
  var CONTROLS = [
    '    <figcaption class="stage-caption player-caption intro-caption">',
    '      <span class="player-label" id="introLabel">Chapter 1 &mdash; Logo reveal</span>',
    '      <div class="intro-controls" role="group" aria-label="Intro playback controls">',
    '        <button class="btn btn-secondary" data-intro-prev aria-label="Previous scene">&laquo; Prev</button>',
    '        <button class="btn btn-primary" data-intro-playpause aria-label="Pause">Pause</button>',
    '        <button class="btn btn-secondary" data-intro-next aria-label="Next scene">Next &raquo;</button>',
    '        <button class="btn btn-secondary" data-intro-replay aria-label="Restart">&#8635; Restart</button>',
    '      </div>',
    '    </figcaption>',
    '    <label class="intro-hold"><input type="checkbox" data-intro-hold> Hold at end of chapter</label>'
  ].join('\n');

  // Reusable laptop markup — shared by the solo chapter and the triad chapter.
  var LAPTOP = [
    '<div class="intro-laptop">',
    '  <div class="stage" data-intro-laptop-stage>',
    '    <div class="laptop">',
    '      <div class="laptop-lid">',
    '        <div class="laptop-screen">',
    '          <div class="desktop">',
    '            <div class="menubar">',
    '              <div class="menubar-group">',
    '                <span class="menubar-app">YourQL</span>',
    '                <span class="menubar-item">File</span>',
    '                <span class="menubar-item">Edit</span>',
    '                <span class="menubar-item">View</span>',
    '                <span class="menubar-item">Help</span>',
    '              </div>',
    '              <div class="menubar-group">',
    '                <span class="menubar-item">100%</span>',
    '                <span class="menubar-item menubar-clock">9:41 AM</span>',
    '              </div>',
    '            </div>',
    '            <div class="dock">',
    '              <div class="dock-icon dock-app"><img src="../images/yourql-appicon.png" alt="" width="256" height="256"></div>',
    '              <div class="dock-icon dock-icon-plain"></div>',
    '            </div>',
    '          </div>',
    '        </div>',
    '      </div>',
    '      <div class="laptop-base"></div>',
    '    </div>',
    '    <!-- The app window is a sibling of the laptop chrome (NOT nested in',
    '         .laptop-screen) so its drop shadow is not clipped by the screen. -->',
    '    <div class="intro-app-layer">',
    '      <div class="intro-app-inner">',
    '        <div class="app-window">',
    '          <div class="titlebar">',
    '            <div class="traffic"><span class="tl tl-red"></span><span class="tl tl-yellow"></span><span class="tl tl-green"></span></div>',
    '            <div class="titlebar-title">YourQL</div>',
    '          </div>',
    '          <div class="app-body">',
    '            <div class="app-sidebar">',
    '              <div class="side-item" data-nav="discussions">Discussions</div>',
    '              <div class="side-item">Dashboards</div>',
    '              <div class="side-item">Settings</div>',
    '              <div class="side-item">Account</div>',
    '              <div class="side-item">About</div>',
    '            </div>',
    '            <div class="app-main">',
    '              <div class="view view-start" data-view="start">',
    '                <div class="start-title">Get Started</div>',
    '                <div class="start-sub">Connect a Model and Data Source in Settings</div>',
    '              </div>',
    '              <div class="view view-default is-hidden" data-view="discussions">',
    '                <div class="app-greeting">Ask a question about your data</div>',
    '                <div class="chat-scroll">',
    '                  <div class="bubble" aria-hidden="true"><span data-bubble-text></span></div>',
    '                  <div class="bubble answer-bubble" aria-hidden="true"><span data-answer-text></span></div>',
    '                </div>',
    '                <div class="ask-box" data-ask-box>',
    '                  <span class="ask-text" data-ask-text></span>',
    '                  <span class="ask-send" aria-hidden="true">&#8629;</span>',
    '                </div>',
    '              </div>',
    '            </div>',
    '          </div>',
    '        </div>',
    '      </div>',
    '    </div>',
    '    <div class="cursor" data-cursor aria-hidden="true">',
    '      <svg viewBox="0 0 24 24"><path d="M5 3l0 15 4-4 2.6 5.6L14 18.4 11.4 13H17z"/></svg>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('\n');

  // Database + model nodes, shared by Chapters 2 and 3.
  var DB_NODE = [
    '<div class="intro-db" aria-hidden="true">',
    '  <svg class="intro-db-logo" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">',
    '    <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="3" fill="#26262C" stroke="#3f3f4a" stroke-width="1.5"></rect>',
    '    <path d="M1 8.25h22" stroke="#3f3f4a" stroke-width="1"></path>',
    '    <path d="M1 15.75h22" stroke="#3f3f4a" stroke-width="1"></path>',
    '    <circle cx="4.6" cy="4.5" r=".9" fill="#4ade80"></circle>',
    '    <circle cx="4.6" cy="12" r=".9" fill="#4ade80"></circle>',
    '    <circle cx="4.6" cy="19.5" r=".9" fill="#4ade80"></circle>',
    '    <path d="M11 6v11.5c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1V6Z" fill="#2563EB"></path>',
    '    <ellipse cx="16.2" cy="6" rx="5.2" ry="1.7" fill="#60a5fa"></ellipse>',
    '    <path d="M11 11.75c0 1.2 2.3 2.1 5.2 2.1s5.2-.9 5.2-2.1" fill="none" stroke="#1d4ed8" stroke-width="1"></path>',
    '  </svg>',
    '  <div class="db-label">Data</div>',
    '</div>'
  ].join('\n');

  var MODEL_NODE = [
    '<div class="intro-model" aria-hidden="true">',
    '  <div class="intro-model-box">',
    '    <span class="model-glyph">',
    '      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/></svg>',
    '    </span>',
    '  </div>',
    '  <span class="model-label">Model</span>',
    '</div>'
  ].join('\n');

  // The triad (database ↔ app ↔ model): Chapter 2 brings the nodes in,
  // Chapter 3 sends them away again.
  var TRIAD = [
    '<div class="intro-triad">',
    DB_NODE,
    '  <div class="intro-link" aria-hidden="true"></div>',
    LAPTOP,
    '  <div class="intro-link" aria-hidden="true"></div>',
    MODEL_NODE,
    '</div>'
  ].join('\n');

  // Chapter 4's wordmark: three words that collapse into the YourQL brand mark.
  var WORDMARK = [
    '<div class="intro-wordmark" aria-hidden="true">',
    '  <span class="wm-word wm-your">Your</span>',
    '  <span class="wm-word wm-query">Q<span class="wm-collapse"><span class="wm-tail">uery</span></span></span>',
    '  <span class="wm-word wm-lang">L<span class="wm-collapse"><span class="wm-tail">anguage</span></span></span>',
    '</div>'
  ].join('\n');

  // Chapter captions, shown under the stage in the walkthrough's
  // "Chapter N — …" form.
  var CHAPTERS = [
    'Logo reveal',
    'Meet YourQL',
    'Connect a model and a data source',
    'Ask a question',
    'Your Query Language'
  ];
  function chapterText(idx) {
    return 'Chapter ' + (idx + 1) + ' \u2014 ' + CHAPTERS[idx];
  }

  var TEMPLATE = [
    '<section class="section" aria-label="YourQL introduction">',
    '  <figure class="stage-figure intro-figure">',
    '    <div class="intro-stage" data-intro-stage>',
    '    <div class="intro-scene is-current" data-scene="0">',
    '      <div class="intro-logo">Your<span>QL</span></div>',
    '    </div>',
    '    <div class="intro-scene" data-scene="1">',
    LAPTOP,
    '    </div>',
    '    <div class="intro-scene" data-scene="2">',
    TRIAD,
    '    </div>',
    '    <div class="intro-scene" data-scene="3">',
    TRIAD,
    '    </div>',
    '    <div class="intro-scene" data-scene="4">',
    LAPTOP,
    WORDMARK,
    '    </div>',
    '    </div>',
    CONTROLS,
    '  </figure>',
    '</section>'
  ].join('\n');

  // ---- Timeline ---------------------------------------------------------
  // Each entry: [sceneIndex, holdMs]. Scenes advance in order.
  var TIMELINE = [
    [0, 2200],  // logo reveal
    [1, 3400],  // laptop appears, screen boots, YourQL app opens
    [2, 4600],  // database connects, holds, then the model connects
    [3, 8300],  // nodes leave; the pointer opens Discussions and asks a question
    [4, 5400]   // the app fades; Your Query Language collapses into YourQL
  ];

  function render() {
    var mounts = document.querySelectorAll('[data-intro]');
    for (var i = 0; i < mounts.length; i++) {
      if (mounts[i].childElementCount === 0) { mounts[i].innerHTML = TEMPLATE; }
    }
  }

  // ---- Player -----------------------------------------------------------
  // Sequential scene player with pause / next / prev / restart. Each timeline
  // entry holds for its duration, then advances; pausing freezes the current
  // hold and resuming continues with the remaining time.
  var player = {
    scenes: [],
    index: -1,
    paused: false,
    timer: null,
    holdStart: 0,
    remainingMs: 0,
    laptopTimers: [],
    runner: null
  };

  // Drive the reused walkthrough laptop: power the desktop on, then open the
  // YourQL app window. State classes match styles.css (.stage.is-on,
  // .stage.window-open).
  function applyLaptopState(sceneEl, idx) {
    if (!sceneEl) { return; }
    var stage = sceneEl.querySelector('[data-intro-laptop-stage]');
    if (!stage) { return; }
    player.laptopTimers.forEach(clearTimeout);
    player.laptopTimers = [];
    if (player.runner) { player.runner.clear(); player.runner = null; }
    stage.classList.remove('is-on', 'installed', 'dock-bounce', 'window-open');
    if (idx === 1) {
      // Solo chapter: power on, install into the dock, bounce, then open.
      void stage.offsetWidth; // restart the CSS transitions
      player.laptopTimers.push(setTimeout(function () { stage.classList.add('is-on'); }, 500));
      player.laptopTimers.push(setTimeout(function () { stage.classList.add('installed'); }, 1200));
      player.laptopTimers.push(setTimeout(function () { stage.classList.add('dock-bounce'); }, 1280));
      player.laptopTimers.push(setTimeout(function () { stage.classList.add('window-open'); }, 1950));
    } else if (idx === 2 || idx === 3 || idx === 4) {
      // Chapters 2–4 open on the app already installed and running. Snap it on
      // with no transition so the first frame matches the previous chapter's
      // last frame exactly (no re-fade).
      stage.classList.add('no-anim');
      stage.classList.add('is-on', 'installed', 'window-open');
      void stage.offsetWidth; // apply the final state with transitions suppressed
      stage.classList.remove('no-anim');
      if (idx === 3) { startChapter3(sceneEl); }
      if (idx === 4) { startChapter4(sceneEl); }
    }
  }

  // ---- Chapter 3: dismiss the nodes, then ask a question -----------------
  var PROMPT = 'How many orders shipped last month?';
  var ANSWER = '1,284';

  // A small pausable scheduler so the cursor/typing sequence freezes along with
  // the CSS animations when the player is paused.
  function makeRunner() {
    var timers = [];
    var paused = false;
    function fire(t) {
      var i = timers.indexOf(t);
      if (i >= 0) { timers.splice(i, 1); }
      t.fn();
    }
    function schedule(fn, ms) {
      var t = { fn: fn, remaining: ms, started: Date.now(), id: null };
      timers.push(t);
      if (!paused) { t.id = setTimeout(function () { fire(t); }, ms); }
    }
    return {
      wait: function (ms) { return new Promise(function (res) { schedule(res, ms); }); },
      timer: function (fn, ms) { schedule(fn, ms); },
      clear: function () {
        timers.forEach(function (t) { if (t.id !== null) { clearTimeout(t.id); } });
        timers = [];
      },
      setPaused: function (p) {
        if (p === paused) { return; }
        paused = p;
        var now = Date.now();
        timers.forEach(function (t) {
          if (paused) {
            if (t.id !== null) {
              clearTimeout(t.id);
              t.id = null;
              t.remaining = Math.max(0, t.remaining - (now - t.started));
            }
          } else {
            t.started = now;
            t.id = setTimeout(function () { fire(t); }, t.remaining);
          }
        });
      }
    };
  }

  // Chapter 3 script: the database and model slide away, the pointer clicks the
  // Discussions item, then the ask box, and types the question.
  function startChapter3(sceneEl) {
    var stage = sceneEl.querySelector('[data-intro-laptop-stage]');
    if (!stage) { return; }
    var runner = player.runner = makeRunner();
    var q = function (sel) { return sceneEl.querySelector(sel); };
    var cursor = q('[data-cursor]');
    var nav = q('[data-nav="discussions"]');
    var askBox = q('[data-ask-box]');
    var askText = q('[data-ask-text]');
    var bubbleText = q('[data-bubble-text]');
    var answerText = q('[data-answer-text]');
    var startView = q('[data-view="start"]');
    var discussionsView = q('[data-view="discussions"]');

    // Reset to the frame Chapter 2 closed on: start view, no pointer, empty input.
    stage.classList.remove('cursor-on', 'focused', 'discussions', 'state-enter', 'answered');
    if (nav) { nav.classList.remove('is-active'); }
    if (startView) { startView.classList.remove('is-hidden'); }
    if (discussionsView) { discussionsView.classList.add('is-hidden'); }
    if (askText) { askText.textContent = ''; }
    if (bubbleText) { bubbleText.textContent = ''; }
    if (answerText) { answerText.textContent = ''; }
    if (cursor) { cursor.style.transform = 'translate(0px,0px)'; }

    // The pointer lives inside the scaled laptop, so convert a target's on-screen
    // centre back into the laptop's own (unscaled) coordinate space.
    function moveTo(el) {
      if (!cursor || !el) { return runner.wait(200); }
      var laptop = sceneEl.querySelector('.intro-laptop');
      var k = (laptop && laptop.offsetWidth) ? laptop.getBoundingClientRect().width / laptop.offsetWidth : 1;
      var s = stage.getBoundingClientRect();
      var b = el.getBoundingClientRect();
      cursor.style.transform = 'translate(' +
        ((b.left - s.left + b.width / 2) / k) + 'px,' +
        ((b.top - s.top + b.height / 2) / k) + 'px)';
      return runner.wait(560);
    }
    function click(el) {
      if (cursor) { cursor.classList.add('clicking'); }
      if (el) { el.classList.add('pressed'); }
      return runner.wait(140).then(function () {
        if (cursor) { cursor.classList.remove('clicking'); }
        if (el) { el.classList.remove('pressed'); }
      });
    }
    function typeInto(el, text, speed) {
      return new Promise(function (resolve) {
        var i = 0;
        (function step() {
          if (el) { el.textContent = text.slice(0, i); }
          if (i >= text.length) { resolve(); return; }
          i++;
          runner.timer(step, speed);
        })();
      });
    }

    // The database and model clear the stage first (they're gone by ~1.2s); only
    // then does the pointer arrive — and it gets straight down to business.
    runner.wait(1250)
      .then(function () {
        stage.classList.add('cursor-on');
        return runner.wait(150);
      })
      .then(function () { return moveTo(nav); })
      .then(function () { return click(nav); })
      .then(function () {
        if (nav) { nav.classList.add('is-active'); }
        if (startView) { startView.classList.add('is-hidden'); }
        if (discussionsView) { discussionsView.classList.remove('is-hidden'); }
        stage.classList.add('discussions');
        return runner.wait(400);
      })
      .then(function () { return moveTo(askBox); })
      .then(function () { return click(askBox); })
      .then(function () {
        stage.classList.add('focused');
        stage.classList.remove('cursor-on');   // the pointer has done its job — fade it away
        return runner.wait(300);
      })
      .then(function () { return typeInto(askText, PROMPT, 42); })
      .then(function () {
        // Let the finished question sit in the box for a beat before it moves.
        return runner.wait(400);
      })
      .then(function () {
        // Press Enter: the question collapses out of the box into a bubble.
        if (bubbleText) { bubbleText.textContent = PROMPT; }
        stage.classList.add('state-enter');
        return runner.wait(320);
      })
      .then(function () {
        if (askText) { askText.textContent = ''; }   // clear the field, ready for a follow-up
        return runner.wait(1500);                    // let the question sit before the reply lands
      })
      .then(function () {
        // The answer pops up as its own bubble, shortly after the question.
        if (answerText) { answerText.textContent = ANSWER; }
        stage.classList.add('answered');
        return runner.wait(900);
      });
  }

  // ---- Chapter 4: the app dissolves into the wordmark --------------------
  // "Your Query Language" arrives word by word, holds for a second, then the
  // tails of Query/Language collapse and the words close up into "YourQL".
  function startChapter4(sceneEl) {
    var stage = sceneEl.querySelector('[data-intro-laptop-stage]');
    if (!stage) { return; }
    var runner = player.runner = makeRunner();
    var q = function (sel) { return sceneEl.querySelector(sel); };

    // Open on Chapter 3's final frame: the discussion already holds the question
    // and the answer, and the pointer is gone. Apply it with transitions
    // suppressed so nothing re-animates at the cut.
    stage.classList.add('no-anim');
    stage.classList.remove('cursor-on');
    stage.classList.add('focused', 'state-enter', 'answered');
    sceneEl.classList.remove('joined');
    var nav = q('[data-nav="discussions"]');
    var startView = q('[data-view="start"]');
    var discussionsView = q('[data-view="discussions"]');
    var askText = q('[data-ask-text]');
    var bubbleText = q('[data-bubble-text]');
    var answerText = q('[data-answer-text]');
    if (nav) { nav.classList.add('is-active'); }
    if (startView) { startView.classList.add('is-hidden'); }
    if (discussionsView) { discussionsView.classList.remove('is-hidden'); }
    if (askText) { askText.textContent = ''; }
    if (bubbleText) { bubbleText.textContent = PROMPT; }
    if (answerText) { answerText.textContent = ANSWER; }
    void stage.offsetWidth;
    stage.classList.remove('no-anim');

    // The app fades (CSS), the three words land and hold, then they close up.
    runner.wait(3600).then(function () { sceneEl.classList.add('joined'); });
  }

  function show(idx) {
    player.index = idx;
    player.scenes.forEach(function (el, i) { el.classList.toggle('is-current', i === idx); });
    // Keep the caption below the stage in step with the chapter.
    var label = document.getElementById('introLabel');
    if (label) { label.textContent = chapterText(idx); }
    // Restart the scene's CSS animations by re-adding the class hook
    var el = player.scenes[idx];
    if (el) {
      el.querySelectorAll('[class]').forEach(function (node) {
        node.style.animation = 'none';
        // force reflow, then clear so animations replay
        void node.offsetWidth;
        node.style.animation = '';
      });
    }
    applyLaptopState(el, idx);
  }

  function scheduleNext() {
    clearTimeout(player.timer);
    if (player.paused) { return; }
    player.holdStart = Date.now();
    player.timer = setTimeout(advance, player.remainingMs);
  }

  function advance() {
    // Hold mode: stop on the last frame of the chapter instead of advancing
    if (holdEnabled()) { freeze(); return; }
    var nextIdx = player.index + 1;
    if (nextIdx >= TIMELINE.length) { nextIdx = 0; } // loop
    enter(nextIdx);
  }

  function holdEnabled() {
    var box = document.querySelector('[data-intro-hold]');
    return !!(box && box.checked);
  }

  // Freeze on the current (last) frame without changing the play/pause label
  // semantics: this is an automatic hold, so the button reads "Play".
  function freeze() {
    player.paused = true;
    player.remainingMs = 0; // chapter is complete; Play should start the next one
    clearTimeout(player.timer);
    var stage = document.querySelector('[data-intro-stage]');
    if (stage) { stage.classList.add('is-paused'); }
    if (player.runner) { player.runner.setPaused(true); }
    updatePlayPause();
  }

  function enter(idx) {
    show(idx);
    player.remainingMs = TIMELINE[idx][1];
    scheduleNext();
  }

  function play() {
    var stage = document.querySelector('[data-intro-stage]');
    if (!stage) { return; }
    player.scenes = Array.prototype.slice.call(stage.querySelectorAll('.intro-scene'));
    player.paused = false;
    stage.classList.remove('is-paused');
    updatePlayPause();
    enter(0);
  }

  function togglePause() {
    player.paused = !player.paused;
    var stage = document.querySelector('[data-intro-stage]');
    if (player.paused) {
      // Freeze both the JS hold timer and the running CSS animations
      player.remainingMs = Math.max(0, player.remainingMs - (Date.now() - player.holdStart));
      clearTimeout(player.timer);
    } else {
      // If the hold already elapsed (e.g. resumed from a hold-at-end freeze),
      // continue to the next chapter rather than re-freezing immediately.
      if (player.remainingMs <= 0) {
        var nextIdx = player.index + 1;
        if (nextIdx >= TIMELINE.length) { nextIdx = 0; }
        enter(nextIdx);
      } else {
        scheduleNext();
      }
    }
    if (stage) { stage.classList.toggle('is-paused', player.paused); }
    if (player.runner) { player.runner.setPaused(player.paused); }
    updatePlayPause();
  }

  function step(delta) {
    var idx = player.index + delta;
    if (idx < 0) { idx = TIMELINE.length - 1; }
    if (idx >= TIMELINE.length) { idx = 0; }
    enter(idx);
  }

  function updatePlayPause() {
    var btn = document.querySelector('[data-intro-playpause]');
    if (!btn) { return; }
    btn.textContent = player.paused ? 'Play' : 'Pause';
    btn.setAttribute('aria-label', player.paused ? 'Play' : 'Pause');
  }

  function boot() {
    render();
    play();
    var map = {
      '[data-intro-replay]': play,
      '[data-intro-playpause]': togglePause,
      '[data-intro-next]': function () { step(1); },
      '[data-intro-prev]': function () { step(-1); }
    };
    Object.keys(map).forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) { el.addEventListener('click', map[sel]); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();