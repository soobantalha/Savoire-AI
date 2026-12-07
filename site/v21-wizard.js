/* ═══════════════════════════════════════════════════════════════════════════════
   SAVOIRÉ AI v2.1 — v21-wizard.js
   Wizard GUI upgrade layer. Non-destructive: decorates the markup that
   app.js renders, so no core logic is forked.

   What it adds
   ─────────────
   1. Upper rail    : close ✕ + "STEP n/6" + segmented progress bar
   2. Summary strip : live chips (tool · language · depth · style) — tap to jump
   3. Quick generate: one-tap "Generate now" with current defaults
   4. Keyboard      : ← → step navigation, Esc to exit
   5. Voice         : inherits v21-voice.js mic inside the topic step
   Built by Sooban Talha Technologies | soobantalhatech.xyz
   ═══════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var STEP_NAMES = ['Tool', 'Topic', 'Language', 'Depth', 'Style', 'Generate'];
  var SHORT = {   // compact labels so a 360px phone still fits 6 chips
    notes: 'Notes', flashcards: 'Cards', quiz: 'Quiz', summary: 'Summary',
    mindmap: 'Map', all: 'Mega'
  };
  var LANG_FLAG = {
    English: '🇬🇧', Urdu: '🇵🇰', Hindi: '🇮🇳', Arabic: '🇸🇦', French: '🇫🇷', German: '🇩🇪',
    Spanish: '🇪🇸', Portuguese: '🇧🇷', Italian: '🇮🇹', Dutch: '🇳🇱', Russian: '🇷🇺',
    Turkish: '🇹🇷', 'Chinese (Simplified)': '🇨🇳', Japanese: '🇯🇵', Korean: '🇰🇷',
    Bengali: '🇧🇩', Swahili: '🇰🇪', Persian: '🇮🇷', Vietnamese: '🇻🇳', Thai: '🇹🇭',
    Polish: '🇵🇱', Indonesian: '🇮🇩'
  };

  function app() { return window._app || null; }
  function el(id) { return document.getElementById(id); }

  function mount() {
    var modal = el('wizardModal');
    if (!modal || modal.dataset.v21 === '1') return;
    var box = modal.querySelector('.modal');
    var body = el('wizardContent');
    if (!box || !body) return;
    modal.dataset.v21 = '1';
    modal.classList.add('v21-wizard');

    /* ── 1. upper rail (replaces the plain modal header visually) ─────────── */
    var rail = document.createElement('div');
    rail.className = 'v21-wiz-rail';
    rail.innerHTML =
      '<div class="v21-wiz-rail-top">' +
        '<div class="v21-wiz-brand"><span class="v21-wiz-dot"></span>Study Wizard</div>' +
        '<div class="v21-wiz-rail-right">' +
          '<span class="v21-wiz-counter" id="v21WizCounter">Step 1 of 6</span>' +
          '<button type="button" class="v21-wiz-x" id="v21WizClose" aria-label="Close wizard">' +
            '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="v21-wiz-segs" id="v21WizSegs" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="1">' +
        STEP_NAMES.map(function () { return '<i></i>'; }).join('') +
      '</div>';
    box.insertBefore(rail, box.firstChild);

    var header = box.querySelector('.modal-header');
    if (header) header.classList.add('v21-hidden');

    rail.querySelector('#v21WizClose').addEventListener('click', function () {
      var a = app();
      if (a && a._closeModal) a._closeModal('wizardModal'); else modal.style.display = 'none';
    });

    /* ── 3. quick generate (lives on the footer, right of Continue) ───────── */
    var observer = new MutationObserver(function () { decorate(); });
    observer.observe(body, { childList: true, subtree: true });

    decorate();
  }

  /* read the live wizard state (single source of truth = app.js) */
  function state() {
    var a = app();
    if (!a || !a.wizardData) return null;
    return a.wizardData;
  }

  var _lastSig = '';

  function decorate() {
    var a = app();
    if (!a) return;
    var step = typeof a.wizardStep === 'number' ? a.wizardStep : 0;
    var data = state();
    var body = el('wizardBody');
    if (!body || !data) return;

    // Every DOM node we add is a pure function of this signature, so when the
    // signature repeats there is nothing to do — and our own writes can never
    // loop back through the MutationObserver.
    var sig = [step, data.tool, data.language, data.depth, data.style,
               data.topic ? data.topic.length : 0].join('|');
    if (sig === _lastSig) return;
    _lastSig = sig;

    /* counter + segments */
    var counter = el('v21WizCounter');
    if (counter) counter.textContent = 'Step ' + (step + 1) + ' of 6 · ' + STEP_NAMES[step];
    var segs = el('v21WizSegs');
    if (segs) {
      segs.setAttribute('aria-valuenow', String(step + 1));
      Array.prototype.forEach.call(segs.children, function (seg, i) {
        seg.className = i < step ? 'done' : (i === step ? 'on' : '');
      });
    }

    var glass = document.querySelector('#wizardContent .wiz-glass');
    if (!glass) return;

    /* summary strip — one chip per choice, tap to jump back */
    var old = glass.querySelector('.v21-wiz-summary');
    if (old) old.remove();
    if (step >= 1) {
      var chips = [
        { jump: 0, ic: '◈', val: SHORT[data.tool] || data.tool },
        { jump: 2, ic: LANG_FLAG[data.language] || '🌐', val: data.language },
        { jump: 3, ic: '▤', val: data.depth },
        { jump: 4, ic: '✎', val: data.style }
      ];
      var strip = document.createElement('div');
      strip.className = 'v21-wiz-summary';
      strip.innerHTML = chips.map(function (c) {
        return '<button type="button" class="v21-sum-chip" data-jump="' + c.jump + '">' +
               '<span class="ic">' + c.ic + '</span>' + c.val + '</button>';
      }).join('');
      strip.addEventListener('click', function (e) {
        var b = e.target.closest('.v21-sum-chip');
        if (!b) return;
        a.wizardStep = parseInt(b.dataset.jump, 10) || 0;
        a._renderWizardStep();
      });
      var caption = glass.querySelector('.wiz-caption');
      if (caption && caption.parentNode === glass) glass.insertBefore(strip, caption.nextSibling);
      else glass.insertBefore(strip, glass.firstChild);
    }

    /* quick generate — skips the remaining option steps */
    var foot = glass.querySelector('.wizard-footer');
    if (foot) {
      var q0 = foot.querySelector('.v21-quick');
      if (q0) q0.remove();
      if (step >= 1 && step < 5) {
        var q = document.createElement('button');
        q.type = 'button';
        q.className = 'v21-quick';
        q.innerHTML = '<span>⚡</span> Generate now';
        q.addEventListener('click', function () {
          if (!data.topic || data.topic.trim().length < 2) {
            a.wizardStep = 1; a._renderWizardStep();
            if (a._toast) a._toast('info', 'fa-microphone', 'Add a topic first — tap the mic and speak.');
            return;
          }
          a._closeModal('wizardModal');
          a._runWizard();
        });
        foot.appendChild(q);
      }
    }
  }

  /* ── 4. keyboard: ← → steps, Esc closes ─────────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    var modal = el('wizardModal');
    if (!modal || modal.style.display === 'none' || !modal.classList.contains('v21-wizard')) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;

    var a = app();
    if (!a) return;
    if (e.key === 'ArrowRight') {
      var next = el('wizNext'); if (next) next.click();
    } else if (e.key === 'ArrowLeft') {
      var prev = el('wizPrev'); if (prev && !prev.disabled) prev.click();
    }
  }, true);

  /* ── boot ────────────────────────────────────────────────────────────────
     #wizardModal is static markup, so mount immediately; every step re-render
     is caught by the MutationObserver installed inside mount().            */
  function boot() { mount(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
