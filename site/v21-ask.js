/* ═══════════════════════════════════════════════════════════════════════════════
   SAVOIRÉ AI v2.1 — v21-ask.js
   Voice-first instant generation bar on the home screen.

   One tap: pick a format → tap mic → speak → Generate.
   No wizard, no six steps. The wizard is still there for full control.

   Reuses app.js internals (_sendDirect / wizardData) so billing, streaming,
   history and credits all behave exactly as before.
   Built by Sooban Talha Technologies | soobantalhatech.xyz
   ═══════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var LANG_MAP = {
    English: 'en-IN', Urdu: 'ur-PK', Hindi: 'hi-IN', Arabic: 'ar-SA', French: 'fr-FR',
    German: 'de-DE', Spanish: 'es-ES', Portuguese: 'pt-BR', Italian: 'it-IT', Dutch: 'nl-NL',
    Russian: 'ru-RU', Turkish: 'tr-TR', 'Chinese (Simplified)': 'zh-CN', Japanese: 'ja-JP',
    Korean: 'ko-KR', Bengali: 'bn-IN', Swahili: 'sw-KE', Persian: 'fa-IR', Vietnamese: 'vi-VN',
    Thai: 'th-TH', Polish: 'pl-PL', Indonesian: 'id-ID'
  };

  var root, input, goBtn, micBtn, chipRow, hint;
  var chosenTool = 'notes';
  var rec = null, listening = false, wantStop = false, base = '', finalText = '';

  function app() { return window._app || null; }
  function toast(m, t) { var a = app(); if (a && a._toast) a._toast(t || 'info', t === 'error' ? 'fa-exclamation-circle' : 'fa-microphone', m); }
  function haptic(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (e) {} }

  function lang() {
    var a = app();
    var name = (a && a.wizardData && a.wizardData.language) ||
               (a && a.prefs && a.prefs.defaultLanguage) || 'English';
    return LANG_MAP[name] || 'en-IN';
  }

  function fireInput(el) { try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {} }

  function autosize() {
    if (!input) return;
    // empty field = one clean row, whatever the placeholder wraps to
    if (!input.value) { input.style.height = '52px'; return; }
    input.style.height = 'auto';
    input.style.height = Math.min(Math.max(input.scrollHeight, 52), 132) + 'px';
  }

  function fitPlaceholder() {
    if (!input) return;
    var narrow = window.innerWidth < 460;
    input.placeholder = narrow ? 'Speak a topic…'
                               : 'Type a topic — or tap the mic and just speak…';
  }

  /* ── generation ─────────────────────────────────────────────────────────── */
  function generate() {
    var a = app();
    if (!a) return;
    var topic = (input.value || '').trim();
    if (topic.length < 2) {
      toast('Speak or type a topic first.', 'error');
      input.focus();
      return;
    }
    if (a.generating) { toast('Already generating — hang tight.'); return; }

    // mirror the choice into app state so credits/history label correctly
    if (!a.wizardData) a._openWizard && a._openWizard(chosenTool);
    if (a.wizardData) {
      a.wizardData.tool = chosenTool;
      a.wizardData.topic = topic;
      if (!a.wizardData.language) a.wizardData.language = 'English';
    } else {
      a.wizardData = { tool: chosenTool, topic: topic, language: 'English', depth: 'detailed',
                       style: 'simple', cardCount: 15, quizCount: 10, quizType: 'mixed',
                       branchCount: 6, wantLiveNotes: true };
    }
    if (a._checkStreak) a._checkStreak();

    var w = a.wizardData;
    a._sendDirect(topic, w.language || 'English', w.depth || 'detailed', w.style || 'simple',
                  chosenTool, {
                    cardCount: w.cardCount || 15,
                    quizCount: w.quizCount || 10,
                    quizType: w.quizType || 'mixed',
                    branchCount: w.branchCount || 6
                  });
  }

  /* ── microphone ─────────────────────────────────────────────────────────── */
  function startMic() {
    if (!SR) { toast('Voice input is not supported in this browser. Try Chrome or Safari.', 'error'); return; }
    if (listening) return;

    wantStop = false;
    base = input.value ? input.value.replace(/\s*$/, ' ') : '';
    finalText = '';

    rec = new SR();
    rec.lang = lang();
    rec.continuous = true;
    rec.interimResults = true;

    rec.onstart = function () {
      listening = true;
      root.classList.add('is-listening');
      micBtn.setAttribute('aria-pressed', 'true');
      haptic(12);
    };

    rec.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i];
        var txt = (r[0] && r[0].transcript) || '';
        if (r.isFinal) { if (txt.trim()) finalText += (finalText ? ' ' : '') + txt.trim(); }
        else interim += ' ' + txt;
      }
      input.value = (base + finalText + interim).slice(0, 4000);
      fireInput(input);
      autosize();
    };

    rec.onerror = function (e) {
      var c = e && e.error;
      if (c === 'no-speech' || c === 'aborted') return;
      wantStop = true; stopMic(true);
      if (c === 'not-allowed' || c === 'service-not-allowed') toast('Microphone blocked — allow mic access in browser settings.', 'error');
      else if (c === 'network') toast('Voice needs a connection. Try again.', 'error');
      else if (c === 'audio-capture') toast('No microphone found on this device.', 'error');
    };

    rec.onend = function () {
      if (!wantStop && listening) { setTimeout(function () { if (!wantStop) { try { startMic(); } catch (e) {} } }, 280); return; }
      listening = false;
      root.classList.remove('is-listening');
      micBtn.setAttribute('aria-pressed', 'false');
      var cleaned = input.value.replace(/\s{2,}/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
      if (cleaned !== input.value) { input.value = cleaned; fireInput(input); }
      autosize();
    };

    try { rec.start(); } catch (e) { listening = false; root.classList.remove('is-listening'); }
  }

  function stopMic(silent) {
    wantStop = true;
    try { rec && rec.stop(); } catch (e) {}
    try { rec && rec.abort(); } catch (e) {}
    listening = false;
    root.classList.remove('is-listening');
    if (micBtn) micBtn.setAttribute('aria-pressed', 'false');
    if (!silent) haptic(8);
  }

  function toggleMic() { if (listening) stopMic(); else startMic(); }

  /* ── mount ──────────────────────────────────────────────────────────────── */
  function mount() {
    root = document.getElementById('v21Ask');
    input = document.getElementById('v21AskInput');
    goBtn = document.getElementById('v21AskGo');
    chipRow = root && root.querySelector('.v21-ask-chips');
    if (!root || !input || !goBtn || root.dataset.built === '1') return false;
    root.dataset.built = '1';

    /* mic button inside the bar */
    micBtn = document.createElement('button');
    micBtn.type = 'button';
    micBtn.className = 'v21-mic v21-ask-mic';
    micBtn.setAttribute('aria-label', 'Speak your topic');
    micBtn.setAttribute('aria-pressed', 'false');
    micBtn.innerHTML =
      '<span class="v21-mic-halo"></span>' +
      '<span class="v21-mic-bars"><i></i><i></i><i></i><i></i></span>' +
      '<svg class="v21-mic-icon" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 3.6a3 3 0 0 1 3 3v5.2a3 3 0 0 1-6 0V6.6a3 3 0 0 1 3-3z"/>' +
        '<path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21M9 21h6"/>' +
      '</svg>' +
      '<svg class="v21-stop-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.4"/></svg>';
    goBtn.parentNode.insertBefore(micBtn, goBtn);

    if (!SR) { micBtn.style.display = 'none'; if (hint_) hint_.textContent = 'Voice input needs Chrome, Edge or Safari.'; }

    micBtn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggleMic(); });
    goBtn.addEventListener('click', function (e) { e.preventDefault(); generate(); });

    input.addEventListener('input', autosize);
    input.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === 'NumpadEnter') && !e.shiftKey) { e.preventDefault(); generate(); }
    });

    chipRow.addEventListener('click', function (e) {
      var b = e.target.closest('.v21-ask-chip');
      if (!b) return;
      chosenTool = b.dataset.tool;
      Array.prototype.forEach.call(chipRow.children, function (c) {
        var on = c === b;
        c.classList.toggle('on', on);
        c.setAttribute('aria-checked', String(on));
      });
      haptic(6);
    });

    fitPlaceholder();
    autosize();
    window.addEventListener('resize', function () { fitPlaceholder(); autosize(); });
    return true;
  }

  /* ── Font Awesome probe ──────────────────────────────────────────────────
     dashboard.html never loads Font Awesome, so <i class="fas fa-…"> renders
     as tofu on the live site. If the webfont is missing, flag the <html>
     element so style-v21.css can substitute Unicode glyphs.                 */
  function probeIconFont() {
    try {
      document.fonts.ready.then(function () {
        var ok = document.fonts.check('900 16px "Font Awesome 6 Free"') ||
                 document.fonts.check('900 16px "Font Awesome 5 Free"') ||
                 document.fonts.check('16px "FontAwesome"');
        document.documentElement.classList.toggle('sv-no-fa', !ok);
      });
    } catch (e) { document.documentElement.classList.add('sv-no-fa'); }
  }

  var hint_;
  function boot() {
    probeIconFont();
    hint_ = document.querySelector('.v21-ask-hint');
    if (!mount()) setTimeout(mount, 600);

    /* the empty state is rebuilt on clear/new — re-mount if it comes back */
    new MutationObserver(function () {
      var again = document.getElementById('v21Ask');
      if (again && again.dataset.built !== '1') { hint_ = document.querySelector('.v21-ask-hint'); mount(); }
    }).observe(document.body, { childList: true, subtree: true });

    /* keep the ask bar's language in sync with the wizard */
    document.addEventListener('change', function (e) {
      if (e.target && (e.target.id === 'megaLangSel' || e.target.closest('.wizard-language-grid'))) {
        var name = e.target.value || (e.target.dataset && e.target.dataset.lang);
        if (name && window._app && window._app.wizardData) window._app.wizardData.language = name;
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.SV21Ask = { focus: function () { if (input) input.focus(); }, generate: generate };
})();
