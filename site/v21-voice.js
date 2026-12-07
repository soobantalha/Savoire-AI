/* ═══════════════════════════════════════════════════════════════════════════════
   SAVOIRÉ AI v2.1 — v21-voice.js
   Voice input for every topic field (Web Speech API)

   • Auto-attaches to wizard + mega-bundle textareas via MutationObserver
     → zero changes needed in app.js, survives every re-render
   • Follows the wizard's chosen output language (22 languages mapped)
   • Live interim transcript, auto-restart, safe-area friendly mic pill
   • Graceful failure: unsupported browser / denied permission / offline
   Built by Sooban Talha Technologies | soobantalhatech.xyz
   ═══════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var SUPPORTED = !!SR;

  /* ── language map: wizard language name → BCP-47 for recognition ────────── */
  var LANG_MAP = {
    'English': 'en-IN', 'Urdu': 'ur-PK', 'Hindi': 'hi-IN', 'Arabic': 'ar-SA',
    'French': 'fr-FR', 'German': 'de-DE', 'Spanish': 'es-ES', 'Portuguese': 'pt-BR',
    'Italian': 'it-IT', 'Dutch': 'nl-NL', 'Russian': 'ru-RU', 'Turkish': 'tr-TR',
    'Chinese (Simplified)': 'zh-CN', 'Japanese': 'ja-JP', 'Korean': 'ko-KR',
    'Bengali': 'bn-IN', 'Swahili': 'sw-KE', 'Persian': 'fa-IR', 'Vietnamese': 'vi-VN',
    'Thai': 'th-TH', 'Polish': 'pl-PL', 'Indonesian': 'id-ID'
  };
  var LANG_FLAG = {
    'en-IN': 'EN', 'ur-PK': 'UR', 'hi-IN': 'HI', 'ar-SA': 'AR', 'fr-FR': 'FR',
    'de-DE': 'DE', 'es-ES': 'ES', 'pt-BR': 'PT', 'it-IT': 'IT', 'nl-NL': 'NL',
    'ru-RU': 'RU', 'tr-TR': 'TR', 'zh-CN': 'ZH', 'ja-JP': 'JA', 'ko-KR': 'KO',
    'bn-IN': 'BN', 'sw-KE': 'SW', 'fa-IR': 'FA', 'vi-VN': 'VI', 'th-TH': 'TH',
    'pl-PL': 'PL', 'id-ID': 'ID'
  };

  var MAX_CHARS = 4000;

  /* ── tiny helpers ───────────────────────────────────────────────────────── */
  function toast(msg, type) {
    try {
      if (window._app && typeof window._app._toast === 'function') {
        return window._app._toast(type || 'info', type === 'error' ? 'fa-exclamation-circle' : 'fa-microphone', msg);
      }
    } catch (e) {}
    // silent fallback — do not alert() over a listening session
    console.log('[v21-voice]', msg);
  }

  function currentLang() {
    // 1) wizard state (single source of truth while the wizard is open)
    try {
      if (window._app && window._app.wizardData && window._app.wizardData.language) {
        return LANG_MAP[window._app.wizardData.language] || 'en-IN';
      }
    } catch (e) {}
    // 2) mega bundle select
    var mega = document.getElementById('megaLangSel');
    if (mega && mega.value && LANG_MAP[mega.value]) return LANG_MAP[mega.value];
    return 'en-IN';
  }

  function langLabel(code) { return LANG_FLAG[code] || 'EN'; }

  function fireInput(el) {
    try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
  }

  function haptic(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms || 8); } catch (e) {}
  }

  /* ── the controller for one field ───────────────────────────────────────── */
  function VoiceField(textarea) {
    var self = this;
    this.el = textarea;
    this.rec = null;
    this.listening = false;
    this.wantStop = false;
    this.basePrefix = '';
    this.finalText = '';
    this.restartTimer = null;

    // wrapper
    var field = document.createElement('div');
    field.className = 'v21-field';
    textarea.parentNode.insertBefore(field, textarea);
    field.appendChild(textarea);

    // mic cluster
    var cluster = document.createElement('div');
    cluster.className = 'v21-mic-cluster';
    cluster.innerHTML =
      '<span class="v21-lang-chip" aria-hidden="true">' + langLabel('en-IN') + '</span>' +
      '<button type="button" class="v21-mic" aria-label="Speak instead of typing" title="Speak instead of typing">' +
        '<span class="v21-mic-halo"></span>' +
        '<span class="v21-mic-bars"><i></i><i></i><i></i><i></i></span>' +
        '<svg class="v21-mic-icon" viewBox="0 0 24 24" aria-hidden="true">' +
          '<path d="M12 3.6a3 3 0 0 1 3 3v5.2a3 3 0 0 1-6 0V6.6a3 3 0 0 1 3-3z"/>' +
          '<path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0M12 17.8V21M9 21h6"/>' +
        '</svg>' +
        '<svg class="v21-stop-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.4"/></svg>' +
      '</button>';
    field.appendChild(cluster);

    this.btn = cluster.querySelector('.v21-mic');
    this.chip = cluster.querySelector('.v21-lang-chip');
    this.field = field;

    if (!SUPPORTED) {
      // Browser has no Web Speech API (Firefox desktop). Hide, don't tease.
      cluster.style.display = 'none';
      field.classList.add('v21-no-voice');
      return;
    }

    this.btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (self.listening) self.stop(); else self.start();
    });

    // keep the pill above the keyboard when the field is focused
    textarea.addEventListener('focus', function () { field.classList.add('is-focused'); });
    textarea.addEventListener('blur', function () { field.classList.remove('is-focused'); });
  }

  VoiceField.prototype.start = function () {
    var self = this;
    if (this.listening) return;

    this.wantStop = false;
    this.basePrefix = this.el.value ? this.el.value.replace(/\s*$/, ' ') : '';
    this.finalText = '';

    var rec = new SR();
    this.rec = rec;
    var lang = currentLang();
    rec.lang = lang;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    this.chip.textContent = langLabel(lang);

    rec.onstart = function () {
      self.listening = true;
      self.field.classList.add('is-listening');
      self.btn.setAttribute('aria-pressed', 'true');
      haptic(12);
    };

    rec.onresult = function (event) {
      var interim = '';
      for (var i = event.resultIndex; i < event.results.length; i++) {
        var r = event.results[i];
        if (r.isFinal) {
          var piece = (r[0] && r[0].transcript ? r[0].transcript : '').trim();
          if (piece) self.finalText += (self.finalText ? ' ' : '') + piece;
        } else {
          interim += ' ' + (r[0] && r[0].transcript ? r[0].transcript : '');
        }
      }
      var next = (self.basePrefix + self.finalText + interim).slice(0, MAX_CHARS);
      if (self.el.value !== next) {
        self.el.value = next;
        fireInput(self.el);
        self.el.scrollTop = self.el.scrollHeight;
      }
      // hard stop at the character cap
      if (self.basePrefix.length + self.finalText.length >= MAX_CHARS) self.stop();
    };

    rec.onerror = function (e) {
      var code = e && e.error;
      if (code === 'no-speech') return;              // silence — just wait
      if (code === 'aborted') return;                // we stopped it ourselves
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        self.wantStop = true;
        self.stop(true);
        toast('Microphone blocked. Allow mic access in your browser settings, then tap again.', 'error');
        return;
      }
      if (code === 'network') {
        self.wantStop = true;
        self.stop(true);
        toast('Voice needs a connection. Check your network and try again.', 'error');
        return;
      }
      if (code === 'audio-capture') {
        self.wantStop = true;
        self.stop(true);
        toast('No microphone found on this device.', 'error');
        return;
      }
      self.wantStop = true;
      self.stop(true);
    };

    rec.onend = function () {
      // Chrome ends the session on a pause — restart while the user wants it on
      if (!self.wantStop && self.listening) {
        clearTimeout(self.restartTimer);
        self.restartTimer = setTimeout(function () {
          if (!self.wantStop) { try { self.start(); } catch (err) {} }
        }, 280);
        return;
      }
      self.listening = false;
      self.field.classList.remove('is-listening');
      self.btn.setAttribute('aria-pressed', 'false');
    };

    try {
      rec.start();
    } catch (err) {
      // InvalidStateError when a session is already live
      try { rec.stop(); } catch (e2) {}
      this.listening = false;
      this.field.classList.remove('is-listening');
    }
  };

  VoiceField.prototype.stop = function (silent) {
    this.wantStop = true;
    clearTimeout(this.restartTimer);
    try { if (this.rec) this.rec.stop(); } catch (e) {}
    try { if (this.rec) this.rec.abort(); } catch (e) {}
    this.listening = false;
    this.field.classList.remove('is-listening');
    this.btn.setAttribute('aria-pressed', 'false');
    // tidy trailing whitespace left by interim results
    if (!silent) {
      var cleaned = this.el.value.replace(/\s{2,}/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
      if (cleaned !== this.el.value) { this.el.value = cleaned; fireInput(this.el); }
      haptic(8);
    }
  };

  /* ── auto-attach: scan a subtree for topic fields ───────────────────────── */
  var FIELDS = ['#wTopicInp', '#megaTopicInput'];

  function attachIn(root) {
    if (!root || root.nodeType !== 1) return;
    FIELDS.forEach(function (sel) {
      var el = root.matches && root.matches(sel) ? root : root.querySelector && root.querySelector(sel);
      if (!el) return;
      if (el.closest('.v21-field')) return;        // already mounted
      if (!el.parentNode) return;
      new VoiceField(el);
    });
  }

  function scanAll() { FIELDS.forEach(function (sel) {
    var el = document.querySelector(sel);
    if (el && !el.closest('.v21-field')) attachIn(el);
  }); }

  var observer = new MutationObserver(function (records) {
    for (var i = 0; i < records.length; i++) {
      var added = records[i].addedNodes;
      for (var j = 0; j < added.length; j++) attachIn(added[j]);
    }
  });

  function boot() {
    scanAll();
    observer.observe(document.body, { childList: true, subtree: true });
    // language chip follows the wizard/mega selector live
    document.addEventListener('change', function (e) {
      if (e.target && (e.target.id === 'megaLangSel' || e.target.closest('.wizard-language-grid'))) {
        var code = currentLang();
        document.querySelectorAll('.v21-lang-chip').forEach(function (c) { c.textContent = langLabel(code); });
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.SV21Voice = {
    supported: SUPPORTED,
    langFor: function (name) { return LANG_MAP[name] || 'en-IN'; },
    fields: FIELDS
  };
})();
