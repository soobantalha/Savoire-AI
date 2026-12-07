'use strict';
/* ═══════════════════════════════════════════════════════════════════════════════════════════════════
   SAVOIRÉ AI v2.0 — app.js — WORLD CLASS ULTIMATE FRONTEND — FINAL ENHANCED (Mesh‑only)
   Built by Sooban Talha Technologies | soobantalhatech.xyz
   Founder: Sooban Talha

   ═══════════════════════════════════════════════════════════════════════════════════════════════════
   ALL ISSUES FIXED IN THIS VERSION:
   ═══════════════════════════════════════════════════════════════════════════════════════════════════

   ✅ NOTES:   Live stream = notes only shown. Final output = rendered notes ONLY (no fallback)
   ✅ FLASHCARDS: Live output shows deck-shuffling animation, card-by-card generation with spring
                  Final output = ONLY interactive flashcards (no notes shown)
   ✅ QUIZ:    Live output shows quiz building animation (fast question generation)
                  Final output = ONLY interactive quiz (no notes shown)
   ✅ MINDMAP: Live output shows branch-by-branch build animation
                  Final output = ONLY beautiful mindmap (no notes shown)
   ✅ SUMMARY: Beautiful TL;DR summary with key points — depth capped at 600 words
   ✅ MEGA:    All 5 tools — each section clearly separated

   ✅ FEATURE CHIPS: Notes/Flashcards/Quiz/Summary/Mind Map/All 5 — each opens Wizard with that tool
   ✅ DEMO: Professional spotlight with canvas cutout — enhanced
   ✅ TOP BAR: Streak, Sessions, History, Saved all shown in header
   ✅ PDF: Professional, clean, no garbage — uses DOM print approach
   ✅ BACK BUTTON: Demo navigation fixed — all buttons styled correctly
   ✅ LIVE FLASHCARD: Deck-shuffle animation + card-by-card appearing
   ✅ LIVE QUIZ: Question-by-question with speed building
   ✅ LIVE MINDMAP: Branch-by-branch with radial build animation
   ✅ GOOGLE SHEETS: Section 5 preserved exactly as-is

   ✅ FIXES applied: Avatar emojis instead of colors, default font='small', contrast fixes,
      PDF quality improved, demo works on all devices, mega bundle uses models for all tools,
      fast model selection, all 50+ errors resolved.

   ✅ NEW: "Live Notes" renamed to "Raw Stream" for professionalism
   ✅ NEW: All Mega Bundle entry points now open the wizard pre-set to 'all'
   ✅ NEW: Mesh API‑only backend integration
   ═══════════════════════════════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────────────────────────────
// SECTION 1: CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────────────────────────

const SAVOIRÉ = {
  VERSION:     '2.1',
  BRAND:       'Savoiré AI v2.1',
  DEVELOPER:   'Sooban Talha Technologies',
  DEVSITE:     'soobantalhatech.xyz',
  WEBSITE:     'savoireai.vercel.app',
  FOUNDER:     'Sooban Talha',
  TAGLINE:     'Think less. Know more.',
  API_URL:     '/api/study',
  MAX_HISTORY: 30,
  MAX_SAVED:   30,
  NTFY:        'savoireai_new_users',
};

const TOOL_CONFIG = {
  notes: {
    icon: 'fa-book-open', label: 'Generate Notes', sfpName: 'Notes', color: '#00d4ff',
    placeholder: 'Enter any topic, concept, or paste text for comprehensive study notes…',
    sfpLabel: 'Generating comprehensive study notes…',
    description: 'Comprehensive structured study notes with introduction, concepts, mechanisms, examples, and summary.',
  },
  flashcards: {
    icon: 'fa-layer-group', label: 'Create Flashcards', sfpName: 'Flashcards', color: '#bf00ff',
    placeholder: 'Enter a topic to create 5–20 interactive flashcards with spaced repetition…',
    sfpLabel: 'Building your interactive flashcard deck (5–20 cards)…',
    description: 'Create 5–20 interactive 3D flip flashcards perfect for spaced repetition study.',
  },
  quiz: {
    icon: 'fa-question-circle', label: 'Build Quiz', sfpName: 'Quiz', color: '#00ff88',
    placeholder: 'Enter a topic to generate 5–20 practice questions with detailed explanations…',
    sfpLabel: 'Generating your 5–20 question practice quiz…',
    description: 'Generate 5–20 self-scoring multiple-choice questions with detailed explanations.',
  },
  summary: {
    icon: 'fa-align-left', label: 'Summarise', sfpName: 'Summary', color: '#ffae00',
    placeholder: 'Enter a topic or paste text to create a concise, scannable smart summary…',
    sfpLabel: 'Writing your intelligent smart summary…',
    description: 'Get a concise TL;DR summary with key points, mechanisms, and revision checklist.',
  },
  mindmap: {
    icon: 'fa-project-diagram', label: 'Build Mind Map', sfpName: 'Mind Map', color: '#d4af37',
    placeholder: 'Enter a topic to build a visual hierarchical mind map with 5–7 branches…',
    sfpLabel: 'Constructing your visual mind map (5–7 branches)…',
    description: 'Create a visual 5–7 branch mind map with sub-items and cross-connections.',
  },
  all: {
    icon: 'fa-bolt', label: 'Mega Bundle — All 5', sfpName: 'Mega Bundle', color: '#d4af37',
    placeholder: 'Enter any topic to generate ALL 5 study tools at once — the ultimate study package!',
    sfpLabel: '⚡ Generating Mega Study Bundle — Notes + Flashcards + Quiz + Summary + Mind Map…',
    description: 'Generate ALL 5 study tools in one go — Notes, Flashcards, Quiz, Summary & Mind Map.',
  },
};

const FEATURE_DETAIL_CONFIG = {
  notes: {
    icon: 'fa-book-open',
    color: '#00d4ff',
    title: 'Notes Generator',
    summary: 'Get structured, exam-ready notes with headings, explanations, examples, revision points and clean formatting.',
    points: ['Long-form study notes', 'Clear sectioned explanations', 'Revision checklist at the end'],
    cta: 'Open Notes Wizard',
  },
  flashcards: {
    icon: 'fa-layer-group',
    color: '#bf00ff',
    title: 'Flashcards Deck',
    summary: 'Create interactive recall cards for fast revision with question-answer style learning.',
    points: ['Interactive flip cards', 'Perfect for spaced repetition', 'Great for memorisation-heavy topics'],
    cta: 'Open Flashcards Wizard',
  },
  quiz: {
    icon: 'fa-question-circle',
    color: '#00ff88',
    title: 'Practice Quiz',
    summary: 'Generate MCQ-based testing with instant explanations to quickly find weak areas.',
    points: ['Auto-graded questions', 'Difficulty-aware practice', 'Explanation after each answer'],
    cta: 'Open Quiz Wizard',
  },
  summary: {
    icon: 'fa-align-left',
    color: '#ffae00',
    title: 'Smart Summary',
    summary: 'Turn long topics into compact high-retention summaries with key takeaways and fast scanning.',
    points: ['Short TL;DR output', 'Perfect before exams', 'Key bullets and highlights'],
    cta: 'Open Summary Wizard',
  },
  mindmap: {
    icon: 'fa-project-diagram',
    color: '#d4af37',
    title: 'Visual Mind Map',
    summary: 'See topics visually with branches, relations, categories and cross-connections for faster understanding.',
    points: ['Branch-based visual layout', 'Cross-connections included', 'Best for concept linking'],
    cta: 'Open Mind Map Wizard',
  },
  all: {
    icon: 'fa-bolt',
    color: '#d4af37',
    title: 'Mega Bundle',
    summary: 'Generate all 5 tools in one premium flow: Notes, Flashcards, Quiz, Summary and Mind Map.',
    points: ['All-in-one study pack', 'Most complete output mode', 'Best for deep revision sessions'],
    cta: 'Launch Mega Bundle',
  },
};

const DEPTH_CONFIG = {
  standard:      { label: 'Standard',      desc: '600–900 words',   subDesc: 'Core concepts',    icon: 'fa-flag',       words: '600-900'   },
  detailed:      { label: 'Detailed',      desc: '1000–1500 words', subDesc: 'Comprehensive',     icon: 'fa-chart-line', words: '1000-1500' },
  comprehensive: { label: 'Comprehensive', desc: '1500–2200 words', subDesc: 'Deep dive',         icon: 'fa-book',       words: '1500-2200' },
  expert:        { label: 'Expert',        desc: '2200–3500 words', subDesc: 'Maximum depth',     icon: 'fa-crown',      words: '2200-3500' },
};

const STYLE_CONFIG = {
  simple:   { label: 'Simple & Clear',       desc: 'Beginner-friendly, analogies',   icon: 'fa-smile'           },
  academic: { label: 'Academic & Formal',    desc: 'Scholarly, precise terminology', icon: 'fa-graduation-cap'  },
  detailed: { label: 'Highly Detailed',      desc: 'Exhaustive, many examples',      icon: 'fa-list-check'      },
  exam:     { label: 'Exam-Focused',         desc: 'Mark-scheme, exam tips',         icon: 'fa-clipboard-check' },
  visual:   { label: 'Visual & Analogy-Rich',desc: 'Mental models, vivid examples',  icon: 'fa-eye'             },
};

const STAGE_MESSAGES = [
  '🎯 Analysing your topic…',
  '📝 Writing your study content…',
  '🔍 Building detailed sections…',
  '✨ Generating cards and data…',
  '✅ Finalising — almost ready!',
];

// Emoji avatars for user profile display
const AVATAR_EMOJIS = ['🎓','🧠','⚡','🌟','🔥','💎','🚀','🦋','🎯','📚','🌈','🏆','💡','🎨','🌙','⭐'];

const DEMO_STEPS = [
  {
    step: 1, key: 'workspace', kicker: 'THE STUDY STUDIO',
    title: 'A clearer place to learn.',
    body: 'Start with one topic, question, or set of notes. Savoiré turns that starting point into a focused study session, right here in your workspace.',
    target: ['#emptyState', '#outArea'], targetLabel: 'Your study workspace', focusIcon: 'fa-crosshairs', arrow: 'right', visual: 'workspace',
  },
  {
    step: 2, key: 'routes', kicker: 'PICK YOUR PACE',
    title: 'Two ways to begin.',
    body: 'Use Start studying for the step-by-step wizard, or choose All 5 formats to build a complete study pack from one topic.',
    target: ['.es-cta-row', '#wizardHeaderBtn', '#navWizard'], targetLabel: 'Choose a starting point', focusIcon: 'fa-route', arrow: 'left', visual: 'routes',
  },
  {
    step: 3, key: 'formats', kicker: 'CHOOSE YOUR FORMAT',
    title: 'Built around how you learn.',
    body: 'Create clear notes, active-recall flashcards, a quiz, a concise summary, or a visual mind map. The All 5 option combines them in one go.',
    target: ['.wizard-tool-grid', '#wizardContent'], targetLabel: 'The real tool picker', focusIcon: 'fa-layer-group', arrow: 'right', visual: 'formats',
    openWizard: true, wizardStep: 0,
  },
  {
    step: 4, key: 'topic', kicker: 'GIVE IT A TOPIC',
    title: 'A question is enough.',
    body: 'Type a concept, ask a question, or paste your own notes. You can also start from a suggested topic—no special prompt-writing needed.',
    target: ['#wTopicInp'], targetLabel: 'Your topic goes here', focusIcon: 'fa-lightbulb', arrow: 'left', visual: 'topic',
    openWizard: true, wizardStep: 1,
  },
  {
    step: 5, key: 'personalize', kicker: 'MAKE IT YOURS',
    title: 'Set the learning style.',
    body: 'Choose the output language, then tune the depth and writing style in the next steps. The wizard keeps the setup simple and reversible.',
    target: ['.wizard-language-card', '.wizard-body'], targetLabel: 'Language & learning preferences', focusIcon: 'fa-sliders-h', arrow: 'right', visual: 'personalize',
    openWizard: true, wizardStep: 2,
  },
  {
    step: 6, key: 'create', kicker: 'READY WHEN YOU ARE',
    title: 'Generate, then keep exploring.',
    body: 'When you choose Generate, your materials appear in the workspace. Flip cards, answer the quiz, save your work, copy it, share it, or export a polished PDF.',
    target: ['#wizNext'], targetLabel: 'Generate your study set', focusIcon: 'fa-rocket', arrow: 'left', visual: 'output',
    openWizard: true, wizardStep: 5, isLast: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────────────────────────
// SECTION 2: MAIN APPLICATION CLASS
// ─────────────────────────────────────────────────────────────────────────────────────────────────

class SavoireApp {
  constructor() {
    this.tool          = 'notes';
    this.generating    = false;
    this.currentData   = null;
    this.confirmCb     = null;
    this.thinkTimer    = null;
    this.stageIdx      = 0;
    this.streamCtrl    = null;
    this.streamBuffer  = '';
    this.focusMode     = false;
    this.pdfTheme      = 'dark';
    try { this._uidCache = localStorage.getItem('sv_uid') || ''; } catch(e) { this._uidCache = ''; }
    try { this._migrateUidKeys(); } catch(e){}

    this.streak        = this._loadStreak();
    this.sessions      = this._loadNum('sv_sessions', 0);
    this.totalWords    = this._loadNum('sv_total_words', 0);
    this.lastActive    = this._lsGet('sv_last_active') || null;
    this.avatarEmojiIdx= this._loadNum('sv_avatar_emoji', 0);

    this.wizardStep  = 0;
    this.wizardData  = { tool: 'notes', topic: '', language: 'English', depth: 'detailed', style: 'simple', cardCount: 15, quizCount: 10, quizType: 'mixed', branchCount: 6 };
    this.wizardFile  = null;

    this.demoStep     = 0;
    this.demoCanvas   = null;
    this.demoTooltip  = null;
    this.demoArrow    = null;

    this.fcCards   = []; this.fcCurrent = 0; this.fcFlipped = false;
    this.quizData  = []; this.quizIdx   = 0; this.quizScore  = 0;

    this.history  = this._load('sv_history', []);
    try { this._dedupeHistory(); } catch(e){}
    this.saved    = this._load('sv_saved',   []);
    this.prefs    = this._load('sv_prefs',   {});
    this.userName = this._lsGet('sv_user') || '';

    this.pdfTheme        = this.prefs.pdfTheme || 'light';
    this.avatarEmojiIdx  = this._loadNum('sv_avatar_emoji', 0);

    if (!this.prefs.theme) this.prefs.theme = 'dark';
    if (!this.prefs.fontSize) this.prefs.fontSize = 'small';

    this._liveCards     = [];
    this._liveQuestions = [];
    this._liveBranches  = [];
    this._liveMMCentral = '';
    this._liveMMConns   = [];

    this._cacheEl();
    this._ensureSidebarScroll();
    this._applyPrefs();
    this._bindAll();
    this._initWelcome();
    this._updateAllStats();
    this._renderSidebarHistory();
    this._renderSidebarSaved();
    this._updateUserUI();
    this._highlightFeatChip('notes');
    this._initBackToTop();
    this._initSwipeGestures();
    this._initParticles();
    this._checkStreak();
    this._initDemoSystem();
    this._warmupAndTrack();
    this._bootCloudSync();
    setTimeout(() => {
      if (!this._sessBound) { this._sessBound = true; this._tickSessionOnce(); }
    }, 2200);
    try {
      if (localStorage.getItem('sv_focus_mode') === '1' && window.innerWidth > 1024) this._setFocusMode(true);
    } catch(e){}

    console.log(`%c✨ ${SAVOIRÉ.BRAND} — ${SAVOIRÉ.TAGLINE}`, 'color:#d4af37;font-size:16px;font-weight:bold');
    console.log(`%c🔧 Built by ${SAVOIRÉ.DEVELOPER} | ${SAVOIRÉ.DEVSITE}`, 'color:#00d4ff;font-size:12px');
  }

  // ─── SESSION MANAGEMENT ─────────────────────────────────────────────────────

  _getISTDate() {
    const now = new Date();
    const ist = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 5.5 * 3600000);
    return ist.toISOString().split('T')[0];
  }

  _getYesterday() {
    const now = new Date();
    const ist = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 5.5 * 3600000 - 86400000);
    return ist.toISOString().split('T')[0];
  }

  _loadSessions() { return this._loadNum('sv_sessions', 0); }
  _pushStatsCloud() {
    const payload = {
      sessions: this.sessions,
      totalWords: this.totalWords,
      streak: this.streak,
      bestStreak: this.streak.bestStreak,
      lastStreakDate: this.streak.lastDate,
      lastActive: this.lastActive || this._getISTDate(),
      historyCount: (this.history || []).length,
      savedCount: (this.saved || []).length,
      totalGenerations: (this.history || []).length,
      displayName: this.userName || ''
    };
    try {
      const tok = this._getFbToken && this._getFbToken();
      if (tok) {
        fetch('/api/user-tokens', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
          body: JSON.stringify(payload)
        }).catch(()=>{});
      }
    } catch(e){}
    try {
      if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
        import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js").then(({ doc, setDoc }) => {
          const uid = window.firebaseAuthInstance.currentUser.uid;
          setDoc(doc(window.firebaseDB, `users/${uid}`), {
            sessions: this.sessions,
            totalWords: this.totalWords,
            streak: this.streak.count,
            bestStreak: this.streak.bestStreak,
            lastStreakDate: this.streak.lastDate,
            lastActive: this.lastActive || this._getISTDate(),
            historyCount: (this.history || []).length,
            savedCount: (this.saved || []).length,
            totalGenerations: (this.history || []).length,
            displayName: this.userName || ''
          }, { merge: true }).catch(()=>{});
        });
      }
    } catch(e){}
  }

  _saveSessions()  { 
    this._lsSet('sv_sessions', String(this.sessions));
    this._pushStatsCloud();
  }

  _incrementSession() {
    this._tickSessionOnce();
  }

  _tickSessionOnce() {
    try {
      if (sessionStorage.getItem('sv_sess_tick') === '1') return;
      sessionStorage.setItem('sv_sess_tick', '1');
    } catch(e) {}
    this.sessions = (Number(this.sessions) || 0) + 1;
    this._saveSessions();
    const today = this._getISTDate();
    this._lsSet('sv_last_active', today);
    this.lastActive = today;
    this._updateAllStats();
    this._refreshWelcomeStats();
  }

  _bootCloudSync() {
    const run = () => { try { this._fetchPaidTokenBalance(); } catch(e){} };
    run();
    let n = 0;
    const id = setInterval(() => {
      n++;
      run();
      if (n >= 12 || (window.PAID_TOKENS && window.PAID_TOKENS.uid)) clearInterval(id);
    }, 600);
  }

  _refreshWelcomeStats() {
    if (this.el.wbName && this.userName) this.el.wbName.textContent = this.userName;
    if (this.el.wbStreak) this.el.wbStreak.textContent = this.streak.count || 0;
    if (this.el.wbSessions) this.el.wbSessions.textContent = this.sessions || 0;
    if (this.el.wbSaved) this.el.wbSaved.textContent = (this.saved || []).length;
    this._updateAllStats();
    this._updateUserUI();
  }

  _warmupAndTrack() {
    const sessionId = this._genId();
    const _fbToken = (typeof localStorage !== 'undefined') ? localStorage.getItem('sv_firebase_token') : '';
    const _headers = { 'Content-Type': 'application/json' };
    if (_fbToken) _headers['Authorization'] = 'Bearer ' + _fbToken;
    fetch(SAVOIRÉ.API_URL, {
      method: 'POST',
      headers: _headers,
      body: JSON.stringify({
        message:   'ping',
        userName:  this.userName || 'Anonymous',
        streak:    this.streak.count,
        sessions:  this.sessions,
        sessionId: sessionId,
        options:   { stream: false },
      }),
    }).catch(() => {});
    this._currentSessionId = sessionId;
    // PAID: fetch token balance
    if (this._fetchPaidTokenBalance) { try { this._fetchPaidTokenBalance(); } catch(e){} }
  }

  // ─── STREAK MANAGEMENT ──────────────────────────────────────────────────────

  _loadStreak() {
    try { 
      const s = this._lsGet('sv_streak'); 
      if (s) {
        const parsed = JSON.parse(s);
        return { 
          count: parsed.count || 0, 
          lastDate: parsed.lastDate || null, 
          bestStreak: parsed.bestStreak || parsed.count || 0 
        };
      }
    } catch {}
    return { count: 0, lastDate: null, bestStreak: 0 };
  }

  _saveStreak() { 
    this._save('sv_streak', this.streak);
    // Cloud sync streak
    try {
      if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
        import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js").then(({ doc, setDoc }) => {
          const uid = window.firebaseAuthInstance.currentUser.uid;
          setDoc(doc(window.firebaseDB, `users/${uid}`), { 
            streak: this.streak.count,
            bestStreak: this.streak.bestStreak,
            lastStreakDate: this.streak.lastDate,
            totalWords: this.totalWords,
            sessions: this.sessions
          }, { merge: true }).catch(()=>{});
        });
      } else {
        const tok = this._getFbToken();
        if (tok) {
          fetch('/api/user-tokens', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok }, body: JSON.stringify({ action: 'updateStreak', streak: this.streak, totalWords: this.totalWords, sessions: this.sessions }) }).catch(()=>{});
        }
      }
    } catch(e){}
  }

  _loadNum(key, def) {
    try { const v = localStorage.getItem(this._uk(key)); return v ? parseInt(v, 10) : def; }
    catch { return def; }
  }

  _checkStreak() {
    const today     = this._getISTDate();
    const yesterday = this._getYesterday();
    const lastDate  = this.streak.lastDate;

    if (!lastDate) {
      this.streak = { count: 1, lastDate: today, bestStreak: 1 };
      this._saveStreak();
      this._updateAllStats();
      this._toast('success', 'fa-fire', '🔥 Welcome! Your study streak starts today!');
      return;
    }

    if (lastDate === today) return;

    if (lastDate === yesterday) {
      this.streak.count++;
      this.streak.lastDate = today;
      if (this.streak.count > this.streak.bestStreak) {
        this.streak.bestStreak = this.streak.count;
        this._toast('success', 'fa-trophy', `🏆 New record! ${this.streak.count}-day streak!`);
        this._confetti();
      }
      if (this.streak.count === 7)   { this._toast('success', 'fa-fire',  '🔥 7-day streak! You\'re on fire!', 5000); this._confetti(); }
      if (this.streak.count === 30)  { this._toast('success', 'fa-crown', '👑 30-day streak! Champion!',       5000); this._confetti(true); }
      if (this.streak.count === 100) { this._toast('success', 'fa-gem',   '💎 100-day streak! Legendary!',     6000); this._confetti(true); }
    } else {
      if (this.streak.count > 0) {
        this._toast('info', 'fa-fire-extinguisher', `Your ${this.streak.count}-day streak ended. Start fresh!`);
      }
      this.streak.count    = 1;
      this.streak.lastDate = today;
    }

    this._saveStreak();
    this._updateAllStats();
  }

  _confetti(intense = false) {
    if (typeof confetti === 'function') {
      confetti({ particleCount: intense ? 300 : 150, spread: intense ? 100 : 70, origin: { y: 0.6 } });
      if (intense) {
        setTimeout(() => confetti({ particleCount: 200, spread: 80, origin: { y: 0.5, x: 0.3 } }), 200);
        setTimeout(() => confetti({ particleCount: 200, spread: 80, origin: { y: 0.5, x: 0.7 } }), 400);
      }
    }
  }

  // ─── STATS DISPLAY ──────────────────────────────────────────────────────────

  _updateAllStats() {
    const e     = this.el;
    const today = this._getISTDate();

    if (e.sidebarStreakValue)   e.sidebarStreakValue.textContent   = this.streak.count;
    if (e.sidebarBestStreak)    e.sidebarBestStreak.textContent    = this.streak.bestStreak;
    if (e.sidebarSessionsValue) e.sidebarSessionsValue.textContent = this.sessions;
    if (e.sidebarHistoryValue)  e.sidebarHistoryValue.textContent  = this.history.length;
    if (e.sidebarSavedValue)    e.sidebarSavedValue.textContent    = this.saved.length;
    if (e.sidebarWordsValue)    e.sidebarWordsValue.textContent    = this.totalWords.toLocaleString();
    if (e.sidebarLastActive) {
      const yesterday = this._getYesterday();
      e.sidebarLastActive.textContent = !this.lastActive ? 'Never'
        : this.lastActive === today     ? 'Today'
        : this.lastActive === yesterday ? 'Yesterday'
        : this.lastActive;
    }

    if (e.headerStreak)  e.headerStreak.textContent  = this.streak.count;
    if (e.statSessions)  e.statSessions.textContent  = this.sessions;
    if (e.statHistory)   e.statHistory.textContent   = this.history.length;
    if (e.statSaved)     e.statSaved.textContent     = this.saved.length;
    if (e.histBadge)     e.histBadge.textContent     = this.history.length;
  }

  // ─── DOM CACHE ──────────────────────────────────────────────────────────────

  _cacheEl() {
    const g  = id => document.getElementById(id);
    this.el  = {};
    const IDS = [
      'leftPanel','sbToggle','sbBackdrop','rightPanel','outArea','outToolbar',
      'resultArea','emptyState','thinkingWrap','backToTopBtn',
      'dashHdr','themeBtn','themeIcon','settingsBtn','wizardHeaderBtn','megaHeaderBtn',
      'avBtn','avDropdown','avInitials','avDropdownAvatar','avDropdownName',
      'avHist','avSaved','avSettings','avClear',
      'statSessions','statHistory','statSaved','headerStreak','dhGreeting',
      'copyBtn','pdfBtn','saveBtn','shareBtn','clearBtn','newWizardBtn','focusModeBtn',
      'wizardModal','wizardContent','megaModal','histModal','savedModal',
      'settingsModal','confirmModal','confirmMsg','confirmOkBtn','demoModal','demoContent',
      'nameInput','saveNameBtn','dsStats',
      'exportDataBtn','importBackupBtn','clearDataBtn',
      'defaultLangSel','saveDefaultLangBtn',
      'histList','histEmpty','histSearchInput','clearHistBtn','exportHistBtn','histBadge',
      'savedList','savedEmpty','savedCount',
      'welcomeOverlay','welcomeBackOverlay','welcomeNameInput','welcomeBtn','welcomeSkip',
      'wbName','wbStreak','wbSessions','wbSaved','welcomeBackBtn',
      'navWizard','navAll','navHistory','navSaved','navSettings','navFocus',
      'demoReplayBtn','homeLink','dhLogo',
      'sidebarAvatar','sidebarUserName','sidebarAvatarPicker',
      'sidebarStreakValue','sidebarBestStreak','sidebarSessionsValue',
      'sidebarWordsValue','sidebarHistoryValue','sidebarSavedValue','sidebarLastActive',
      'lpHistList','lpHistAll','lpSavedList','lpSavedAll',
      'aboutToggleBtn','aboutContent','aboutChevron',
      'streamFullpage','sfpText','sfpScroll','sfpToolIcon','sfpToolName',
      'sfpTopic','sfpLabel','sfpFact','sscProgressBar',
      'ts0','ts1','ts2','ts3','ts4','ss0','ss1','ss2','ss3','ss4',
      'theCard','fcFront','fcBack','fcCur','fcTot','fcProgBar','fcPct','fcPrev','fcNext',
      'quizScoreNum','quizBody','quizReviewSection','quizReviewToggleLabel',
      'megaTopicInput','megaCharCount','megaLangSel','megaDepthSel','megaGenerateBtn',
      'featureDetailPanel','particleCanvas','toastContainer',
    ];
    IDS.forEach(id => { this.el[id] = g(id); });
  }

  _ensureSidebarScroll() {
    const sidebar = this.el.leftPanel;
    if (!sidebar) return;

    // Use the sidebar itself as the single scroll container. Nested flex scrollers
    // can swallow touch scrolls on mobile, leaving the name/profile and footer stranded.
    const important = (element, property, value) => element.style.setProperty(property, value, 'important');
    important(sidebar, 'overflow-x', 'hidden');
    important(sidebar, 'overflow-y', 'auto');
    important(sidebar, '-webkit-overflow-scrolling', 'touch');
    important(sidebar, 'overscroll-behavior-y', 'contain');
    important(sidebar, 'touch-action', 'pan-y');
    important(sidebar, 'scroll-behavior', 'auto');

    const middle = document.getElementById('sbScroll') || sidebar.querySelector('.sb-scroll-area');
    if (middle) {
      important(middle, 'flex', '0 0 auto');
      important(middle, 'height', 'auto');
      important(middle, 'min-height', 'auto');
      important(middle, 'max-height', 'none');
      important(middle, 'overflow', 'visible');
      important(middle, 'scroll-behavior', 'auto');
    }
  }

  _recacheDynamic() {
    const g  = id => document.getElementById(id);
    const dy = ['theCard','fcFront','fcBack','fcCur','fcTot','fcProgBar','fcPct','fcPrev','fcNext',
                 'quizScoreNum','quizBody','quizReviewSection','quizReviewToggleLabel'];
    dy.forEach(id => { this.el[id] = g(id); });
  }

  _initParticles() {
    const canvas = this.el.particleCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    resize();
    const COLORS = ['#00d4ff', '#bf00ff', '#00ff88', '#ffae00', '#d4af37', '#e84393'];
    const pts = Array.from({ length: 80 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 2 + 0.4,
      a:  Math.random() * 0.22,
      c:  COLORS[Math.floor(Math.random() * COLORS.length)],
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
    }));
    const animate = () => {
      if (!canvas.isConnected) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;  if (p.x > canvas.width)  p.x = 0;
        if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle   = p.c;
        ctx.globalAlpha = p.a;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    };
    animate();
  }

  // ─── HELPERS ────────────────────────────────────────────────────────────────

  _el(id)   { return document.getElementById(id); }
  _qs(sel)  { return document.querySelector(sel); }
  _qsa(sel) { return document.querySelectorAll(sel); }
  _uk(key) {
    const shared = { sv_firebase_token:1, sv_prefs:1, sv_site_theme:1, sv_focus_mode:1 };
    if (shared[key]) return key;
    let uid = this._uidCache;
    if (uid == null) {
      try { uid = localStorage.getItem('sv_uid') || ''; } catch(e) { uid = ''; }
      this._uidCache = uid;
    }
    return uid ? key + '_' + uid : key;
  }
  _load(key, def) { try { const v = localStorage.getItem(this._uk(key)); return v ? JSON.parse(v) : def; } catch { return def; } }
  _save(key, val) { try { localStorage.setItem(this._uk(key), JSON.stringify(val)); } catch {} }
  _lsGet(key) { try { return localStorage.getItem(this._uk(key)); } catch { return null; } }
  _lsSet(key, val) { try { localStorage.setItem(this._uk(key), val); } catch {} }
  _lsDel(key) { try { localStorage.removeItem(this._uk(key)); } catch {} }
  _migrateUidKeys() {
    const uid = this._uidCache || localStorage.getItem('sv_uid');
    if (!uid) return;
    ['sv_history','sv_saved','sv_streak','sv_user','sv_user_photo','sv_avatar_emoji','sv_sessions','sv_total_words','sv_last_active','sv_wiz_draft'].forEach(k => {
      const neu = k + '_' + uid;
      try {
        if (!localStorage.getItem(neu) && localStorage.getItem(k)) localStorage.setItem(neu, localStorage.getItem(k));
      } catch(e){}
    });
  }
  _genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2); }
  _wordCount(text) { return text?.trim().split(/\s+/).filter(Boolean).length || 0; }
  _esc(s) {
    if (!s) return '';
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
  }
  _relTime(ts) {
    if (!ts) return '';
    const d = Date.now() - ts;
    const m = Math.floor(d / 60000), h = Math.floor(d / 3600000), dy = Math.floor(d / 86400000);
    if (m < 1) return 'just now';
    if (m < 60) return `${m}m ago`;
    if (h < 24) return `${h}h ago`;
    if (dy < 7) return `${dy}d ago`;
    return new Date(ts).toLocaleDateString();
  }
  _dateGroup(ts) {
    if (!ts) return 'Unknown';
    const dy = Math.floor((Date.now() - ts) / 86400000);
    if (dy === 0) return 'Today';
    if (dy === 1) return 'Yesterday';
    if (dy < 7)   return 'This Week';
    if (dy < 30)  return 'This Month';
    return 'Older';
  }

  // ─── MARKDOWN RENDERER ──────────────────────────────────────────────────────

  _renderMd(text) {
    if (!text) return '';
    if (window.marked && window.DOMPurify) {
      try {
        if (window.marked.setOptions) {
          window.marked.setOptions({ breaks: true, gfm: true, mangle: false, headerIds: false });
        }
        return DOMPurify.sanitize(window.marked.parse(text));
      } catch (e) { /* fall through */ }
    }
    let h = String(text)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    h = h.replace(/^######\s*(.+)$/gm, '<h6>$1</h6>');
    h = h.replace(/^#####\s*(.+)$/gm, '<h5>$1</h5>');
    h = h.replace(/^####\s*(.+)$/gm,  '<h4>$1</h4>');
    h = h.replace(/^###\s*(.+)$/gm,   '<h3>$1</h3>');
    h = h.replace(/^##\s*(.+)$/gm,    '<h2>$1</h2>');
    h = h.replace(/^#\s*(.+)$/gm,     '<h1>$1</h1>');
    h = h.replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
    h = h.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
    h = h.replace(/\*\*(.+?)\*\*/g,     '<strong>$1</strong>');
    h = h.replace(/\*(.+?)\*/g,         '<em>$1</em>');
    h = h.replace(/^&gt; (.+)$/gm,  '<blockquote>$1</blockquote>');
    h = h.replace(/^---+$/gm,        '<hr>');
    h = h.replace(/^- (.+)$/gm,     '<li class="ul-li">$1</li>');
    h = h.replace(/^(\d+)\. (.+)$/gm,'<li class="ol-li"><span class="ol-num">$1.</span> $2</li>');
    h = h.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br>');
    if (!h.startsWith('<')) h = '<p>' + h + '</p>';
    return h;
  }

  _renderMdLive(text) {
    if (!text) return '<span class="typing-cursor">▊</span>';
    return this._renderMd(text) + '<span class="typing-cursor">▊</span>';
  }

  _stripMd(t) {
    if (!t) return '';
    return t
      .replace(/#{1,6} /g, '')
      .replace(/\*\*\*(.+?)\*\*\*/g, '$1')
      .replace(/\*\*(.+?)\*\*/g,     '$1')
      .replace(/\*(.+?)\*/g,         '$1')
      .replace(/`(.+?)`/g,           '$1')
      .replace(/```[\s\S]*?```/g,    '')
      .replace(/^[-*] /gm,           '')
      .replace(/^\d+\. /gm,          '')
      .replace(/^> /gm,              '')
      .replace(/\n{3,}/g,            '\n\n')
      .trim();
  }

  // ─── WELCOME SYSTEM ─────────────────────────────────────────────────────────

  _initWelcome() {
    const known = (this.userName || this._lsGet('sv_user') || '').trim();
    const hasName = known && known.length > 1 && known !== 'Scholar';
    if (hasName) this.userName = known;
    const revealWelcome = () => {
      const authLoader = this._el('authLoading');
      if (authLoader && getComputedStyle(authLoader).display !== 'none') {
        setTimeout(revealWelcome, 350);
        return;
      }
      const n = (this.userName || this._lsGet('sv_user') || '').trim();
      if (n && n.length > 1 && n !== 'Scholar') {
        this.userName = n;
        if (!this._hasSeenPremiumTour()) {
          this._showTourOffer();
          return;
        }
        this._showWelcomeBack();
        return;
      }
      if (!this.el.welcomeOverlay) return;
      this.el.welcomeOverlay.style.display = 'flex';
      setTimeout(() => this.el.welcomeOverlay.classList.add('visible'), 60);
    };
    setTimeout(revealWelcome, 1800);
  }

  _showWelcomeBack() {
    if (!this.el.welcomeBackOverlay) return;
    const raw = this.userName || 'Scholar';
    const first = String(raw).trim().split(/\s+/)[0];
    if (this.el.wbName)     this.el.wbName.textContent     = first;
    if (this.el.wbStreak)   this.el.wbStreak.textContent   = this.streak.count || 0;
    if (this.el.wbSessions) this.el.wbSessions.textContent = this.sessions || 0;
    if (this.el.wbSaved)    this.el.wbSaved.textContent    = (this.saved || []).length;
    this.el.welcomeBackOverlay.style.display = 'flex';
    document.body.classList.add('sv-modal-open');
    setTimeout(() => this.el.welcomeBackOverlay.classList.add('visible'), 40);
    setTimeout(() => this._dismissOverlay('welcomeBackOverlay'), 4200);
  }

  _submitWelcome() {
    const name = this.el.welcomeNameInput?.value?.trim();
    if (!name || name.length < 2) {
      this.el.welcomeNameInput?.classList.add('input-shake');
      setTimeout(() => this.el.welcomeNameInput?.classList.remove('input-shake'), 500);
      return;
    }
    this.userName = name;
    this._lsSet('sv_user', name);
    if (!this.streak.lastDate) {
      this.streak = { count: 1, lastDate: this._getISTDate(), bestStreak: 1 };
      this._saveStreak();
    }
    try {
      fetch(`https://ntfy.sh/${SAVOIRÉ.NTFY}`, {
        method: 'POST',
        body: `New Savoiré AI user: ${name} — ${new Date().toISOString()}`,
        headers: { 'Title': 'Savoiré AI New User', 'Priority': '3' },
      }).catch(() => {});
    } catch {}

    this._dismissOverlay('welcomeOverlay');
    this._updateUserUI();
    this._updateAllStats();
    this._warmupAndTrack();
    this._toast('success', 'fa-hand-wave', `Welcome, ${name}! Your study space is ready 🎓`);
    setTimeout(() => this._maybeOfferFirstDemo(), 520);
  }

  _skipWelcome() {
    const g = this._lsGet('sv_user') || (window.firebaseAuthInstance?.currentUser?.displayName) || 'Scholar';
    this.userName = g;
    this._lsSet('sv_user', g);
    if (!this.streak.lastDate) {
      this.streak = { count: 1, lastDate: this._getISTDate(), bestStreak: 1 };
      this._saveStreak();
    }
    this._dismissOverlay('welcomeOverlay');
    this._updateUserUI();
    this._warmupAndTrack();
    setTimeout(() => this._maybeOfferFirstDemo(), 520);
  }

  _dismissOverlay(id) {
    const el = this._el(id);
    if (!el) return;
    el.classList.remove('visible');
    el.classList.add('dismissing');
    document.body.classList.remove('sv-modal-open');
    setTimeout(() => { el.style.display = 'none'; el.classList.remove('dismissing'); }, 460);
  }

  _updateUserUI() {
    const name  = this.userName || 'Scholar';
    const emoji = AVATAR_EMOJIS[this.avatarEmojiIdx % AVATAR_EMOJIS.length] || '🎓';

    [this.el.avBtn, this.el.avDropdownAvatar, this.el.sidebarAvatar].forEach(el => {
      if (!el) return;
      el.textContent = emoji;
      el.style.background = 'transparent';
      el.style.color = '#ffffff';
      el.style.fontSize = '1.3rem';
      el.style.fontWeight = '400';
    });
    if (this.el.avInitials)       { this.el.avInitials.textContent = emoji; }
    if (this.el.avDropdownAvatar) this.el.avDropdownAvatar.textContent = emoji;
    if (this.el.avDropdownName)   this.el.avDropdownName.textContent   = name;
    if (this.el.sidebarUserName)  this.el.sidebarUserName.textContent  = name;
    const hello = document.getElementById('esHello');
    if (hello && name && name !== 'Scholar') {
      const first = String(name).trim().split(/\s+/)[0];
      hello.textContent = `Ready to study, ${first}?`;
    }
    if (this.el.sidebarAvatar)    this.el.sidebarAvatar.textContent    = emoji;

    if (this.el.dhGreeting) {
      this.el.dhGreeting.innerHTML = "<strong>Think less.</strong> <em style=\"font-family:'Instrument Serif',Georgia,serif;color:#d4af37\">Know more.</em>";
    }
  }

  _highlightFeatChip(tool) {
    this._qsa('.es-feat-chip').forEach(chip => {
      chip.classList.toggle('active-detail', chip.dataset.tool === tool);
    });
  }

  _showFeatureDetails(tool = 'notes') {
    const cfg = FEATURE_DETAIL_CONFIG[tool] || FEATURE_DETAIL_CONFIG.notes;
    this._highlightFeatChip(tool);
    const panel = this.el.featureDetailPanel || this._el('featureDetailPanel');
    if (panel) panel.style.display = 'none';
    document.getElementById('featPop')?.remove();
    const pop = document.createElement('div');
    pop.id = 'featPop';
    pop.className = 'feat-pop-overlay';
    pop.innerHTML = `<div class="feat-pop" role="dialog">
      <button type="button" class="feat-pop-x" aria-label="Close">✕</button>
      <div class="feat-pop-ico"><i class="fas ${cfg.icon}"></i></div>
      <h3>${cfg.title}</h3>
      <p>${cfg.summary}</p>
      <ul>${cfg.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <button type="button" class="feat-pop-cta">${cfg.cta || 'Open Wizard'}</button>
    </div>`;
    const close = () => pop.remove();
    pop.addEventListener('click', e => { if (e.target === pop) close(); });
    pop.querySelector('.feat-pop-x').addEventListener('click', close);
    pop.querySelector('.feat-pop-cta').addEventListener('click', () => {
      close();
      if (tool === 'all') this._openMega();
      else this._openWizard(tool);
    });
    document.addEventListener('keydown', function esc(e){ if(e.key==='Escape'){ close(); document.removeEventListener('keydown', esc); } });
    document.body.appendChild(pop);
  }

  // ─── AVATAR PICKER ──────────────────────────────────────────────────────────

  _renderAvatarPicker() {
    const container = this.el.sidebarAvatarPicker;
    if (!container) return;
    const currentEmoji = this.avatarEmojiIdx;
    container.innerHTML = `
      <div class="avatar-picker-label">Choose Avatar Emoji</div>
      <div class="avatar-picker-grid" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:10px">
        ${AVATAR_EMOJIS.map((emoji, i) => `
          <button class="avatar-emoji-btn ${i === currentEmoji ? 'active' : ''}"
                  data-idx="${i}" title="${emoji}"
                  style="width:36px;height:36px;border-radius:50%;border:2px solid ${i===currentEmoji?'#d4af37':'rgba(255,255,255,.1)'};background:rgba(255,255,255,.05);font-size:1.1rem;cursor:pointer;transition:all .2s"
                  onclick="window._app._setAvatarEmoji(${i})">${emoji}</button>
        `).join('')}
      </div>`;
  }

  _setAvatarEmoji(idx) {
    this.avatarEmojiIdx = idx;
    this._lsSet('sv_avatar_emoji', String(idx));
    this._updateUserUI();
    this._renderAvatarPicker();
    this._renderAvatarPickerInSettings();
  }

  // ─── WIZARD SYSTEM ──────────────────────────────────────────────────────────

  _openWizard(presetTool) {
    this.wizardData = {
      tool:        presetTool || this.tool || 'notes',
      topic:       '',
      language:    this.prefs.defaultLanguage || 'English',
      depth:       'detailed',
      style:       'simple',
      cardCount:   15,
      quizCount:   10,
      quizType:    'mixed',
      branchCount: 6,
      wantLiveNotes: true,
    };
    this.wizardStep = presetTool ? 1 : 0;
    this.wizardFile = null;
    this._renderWizardStep();
    this._openModal('wizardModal');
  }

  _renderWizardStep() {
    if (!this.el.wizardContent) return;

    const steps = [
      { name: 'Tool',     icon: 'fa-magic',       desc: 'What to create'  },
      { name: 'Topic',    icon: 'fa-pencil-alt',  desc: 'What to study'   },
      { name: 'Language', icon: 'fa-globe',       desc: 'Output language' },
      { name: 'Depth',    icon: 'fa-chart-line',  desc: 'Detail level'    },
      { name: 'Style',    icon: 'fa-pen-fancy',   desc: 'Writing style'   },
      { name: 'Generate', icon: 'fa-rocket',      desc: 'Ready to go!'    },
    ];

    const pct = ((this.wizardStep + 1) / steps.length) * 100;

    const stepsHtml = steps.map((s, i) => {
      const state = i === this.wizardStep ? 'active' : i < this.wizardStep ? 'completed' : '';
      return `
        <div class="wizard-step ${state}">
          <div class="wizard-step-circle">
            ${i < this.wizardStep ? '<i class="fas fa-check"></i>' : (i + 1)}
          </div>
          <div class="wizard-step-label">${s.name}</div>
          <div class="wizard-step-desc">${s.desc}</div>
        </div>
        ${i < steps.length - 1 ? '<div class="wizard-step-line"></div>' : ''}`;
    }).join('');

    this.el.wizardContent.innerHTML = `
      <div class="wiz-glass">
        <div class="wiz-dots" aria-hidden="true">${steps.map((s,i)=>`<i class="${i===this.wizardStep?'on':(i<this.wizardStep?'done':'')}"></i>`).join('')}</div>
        <div class="wiz-caption">${steps[this.wizardStep].name} · ${this.wizardStep + 1} of ${steps.length}</div>
        <div id="wizardBody" class="wizard-body"></div>
        <div class="wizard-footer">
          <button class="wizard-btn wizard-btn-secondary" id="wizPrev" ${this.wizardStep === 0 ? 'disabled' : ''}>Back</button>
          <button class="wizard-btn wizard-btn-primary" id="wizNext">
            ${this.wizardStep === steps.length - 1 ? 'Generate' : 'Continue'}
          </button>
        </div>
      </div>`;

    const body = document.getElementById('wizardBody');
    if (body) {
      switch (this.wizardStep) {
        case 0: body.innerHTML = this._wStepTool();   this._bindWTool();  break;
        case 1: body.innerHTML = this._wStepTopic();  this._bindWTopic(); break;
        case 2: body.innerHTML = this._wStepLang();   this._bindWLang();  break;
        case 3: body.innerHTML = this._wStepDepth();  this._bindWDepth();  break;
        case 4: body.innerHTML = this._wStepStyle();  this._bindWStyle(); break;
        case 5: body.innerHTML = this._wStepReview(); this._bindWLiveChoice(); break;
      }
    }

    const prev  = this._el('wizPrev');
    const next  = this._el('wizNext');
    if (prev) prev.onclick = () => {
      if (this.wizardStep > 0) { this.wizardStep--; this._renderWizardStep(); }
    };
    if (next) next.onclick = () => {
      if (this.wizardStep < steps.length - 1) {
        if (this._wValidate()) { this.wizardStep++; this._renderWizardStep(); }
      } else {
        this._closeModal('wizardModal');
        this._runWizard();
      }
    };
  }

  _wStepTool() {
    return `
      <div class="wizard-step-heading">What do you want to make?</div>
      <div class="wizard-tool-grid">
        ${Object.entries(TOOL_CONFIG).map(([k, cfg]) => `
          <div class="wizard-tool-card ${this.wizardData.tool === k ? 'selected' : ''}" data-tool="${k}">
            <div class="wizard-tool-icon" style="color:${cfg.color}">
              <i class="fas ${cfg.icon}"></i>
            </div>
            <div class="wizard-tool-name">${cfg.label}</div>
            <div class="wizard-tool-desc">${cfg.description}</div>
            <div class="wizard-tool-badge ${k === 'all' ? 'mega' : ''}">
              ${k === 'all' ? '⚡ ALL 5 TOOLS' : cfg.sfpName}
            </div>
            ${this.wizardData.tool === k ? '<div class="wizard-tool-check"><i class="fas fa-check-circle"></i></div>' : ''}
          </div>
        `).join('')}
      </div>`;
  }

  _bindWTool() {
    this._qsa('.wizard-tool-card').forEach(c => {
      c.onclick = () => {
        this.wizardData.tool = c.dataset.tool;
        this._qsa('.wizard-tool-card').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        setTimeout(() => {
          if (this.wizardStep < 5) { this.wizardStep++; this._renderWizardStep(); }
        }, 320);
      };
    });
  }

  _wStepTopic() {
    const fn = this.wizardFile ? this.wizardFile.name : '';
    return `
      <div class="wizard-topic-area">
        <label class="wizard-label"><i class="fas fa-lightbulb"></i> What would you like to study?</label>
        <textarea class="wizard-topic-input" id="wTopicInp" rows="5"
          placeholder="Enter any topic, concept, question, or paste text to study…

Examples:
• Photosynthesis — how plants convert sunlight to glucose
• The French Revolution — causes, events, legacy
• How does machine learning work?
• [Paste your study notes here for a summary]">${this._esc(this.wizardData.topic)}</textarea>
        <div class="wizard-char-count" id="wCharCount">${this.wizardData.topic.length} / 4000</div>
        <div class="wizard-file-zone" id="wFileZone">
          <i class="fas fa-cloud-upload-alt"></i>
          <span>Click or drag .txt, .md, or .csv file here</span>
          <input type="file" id="wFileInp" accept=".txt,.md,.csv" style="display:none">
          <div class="wizard-file-name" id="wFileName">${fn ? `📄 ${fn}` : ''}</div>
        </div>
        <div class="wizard-suggestions">
          <div class="wizard-sugg-label"><i class="fas fa-bolt"></i> Quick topic suggestions:</div>
          <div class="wizard-sugg-pills">
            <button class="wizard-sugg-pill" data-topic="Photosynthesis — how plants convert sunlight into glucose and oxygen">🌿 Photosynthesis</button>
            <button class="wizard-sugg-pill" data-topic="Newton's Three Laws of Motion with examples and applications">⚡ Newton's Laws</button>
            <button class="wizard-sugg-pill" data-topic="World War II — causes, major events, turning points, consequences">🌍 World War II</button>
            <button class="wizard-sugg-pill" data-topic="Machine Learning — algorithms, types and real-world applications">🤖 Machine Learning</button>
            <button class="wizard-sugg-pill" data-topic="DNA replication, transcription and protein synthesis">🧬 DNA Replication</button>
            <button class="wizard-sugg-pill" data-topic="The French Revolution — causes, events, legacy and impact">🇫🇷 French Revolution</button>
            <button class="wizard-sugg-pill" data-topic="Quantum computing fundamentals, qubits and applications">⚛️ Quantum Computing</button>
            <button class="wizard-sugg-pill" data-topic="Blockchain technology, consensus mechanisms and cryptocurrency">⛓️ Blockchain</button>
          </div>
        </div>
      </div>`;
  }

  _bindWTopic() {
    const inp = this._el('wTopicInp');
    const cc  = this._el('wCharCount');
    if (inp) {
      inp.oninput = e => {
        const v = e.target.value.slice(0, 4000);
        e.target.value = v;
        this.wizardData.topic = v;
        if (cc) cc.textContent = `${v.length} / 4000`;
      };
    }

    const fz  = this._el('wFileZone');
    const fi  = this._el('wFileInp');
    if (fz && fi) {
      fz.onclick = e => { if (e.target !== fi) fi.click(); };
      fi.onchange = e => {
        const f = e.target.files[0];
        if (!f) return;
        if (!/\.(txt|md|csv)$/i.test(f.name) || f.size > 500000) {
          this._toast('error', 'fa-times', 'File must be .txt, .md, or .csv — max 500 KB');
          return;
        }
        const r = new FileReader();
        r.onload = ev => {
          const txt = ev.target.result.slice(0, 4000);
          if (inp) { inp.value = txt; this.wizardData.topic = txt; if (cc) cc.textContent = `${txt.length} / 4000`; }
          const fn = this._el('wFileName');
          if (fn) fn.textContent = `📄 ${f.name} (${(f.size / 1024).toFixed(1)} KB)`;
          this.wizardFile = f;
        };
        r.readAsText(f, 'UTF-8');
      };
      fz.ondragover  = e => { e.preventDefault(); fz.classList.add('drag-over'); };
      fz.ondragleave = () => { fz.classList.remove('drag-over'); };
      fz.ondrop      = e => {
        e.preventDefault(); fz.classList.remove('drag-over');
        const f = e.dataTransfer.files[0];
        if (f && fi) { fi.files = e.dataTransfer.files; fi.dispatchEvent(new Event('change')); }
      };
    }

    this._qsa('.wizard-sugg-pill').forEach(b => {
      b.onclick = () => {
        const t = b.dataset.topic;
        if (t && inp) {
          inp.value = t;
          this.wizardData.topic = t;
          if (cc) cc.textContent = `${t.length} / 4000`;
          inp.style.boxShadow = '0 0 0 3px rgba(0,212,255,.3)';
          b.style.background = 'rgba(0,212,255,.2)';
          b.style.borderColor = 'rgba(0,212,255,.5)';
          setTimeout(() => {
            inp.style.boxShadow = '';
            if (this.wizardStep < 5) { this.wizardStep++; this._renderWizardStep(); }
          }, 500);
        }
      };
    });
  }

  _wStepLang() {
    const LANGS = [
      ['English','🇬🇧'],['Urdu','🇵🇰'],['Hindi','🇮🇳'],['Arabic','🇸🇦'],['French','🇫🇷'],
      ['German','🇩🇪'],['Spanish','🇪🇸'],['Portuguese','🇧🇷'],['Italian','🇮🇹'],['Dutch','🇳🇱'],
      ['Russian','🇷🇺'],['Turkish','🇹🇷'],['Chinese (Simplified)','🇨🇳'],['Japanese','🇯🇵'],
      ['Korean','🇰🇷'],['Bengali','🇧🇩'],['Swahili','🇰🇪'],['Persian','🇮🇷'],
      ['Vietnamese','🇻🇳'],['Thai','🇹🇭'],['Polish','🇵🇱'],['Indonesian','🇮🇩'],
    ];
    return `
      <div class="wizard-step-heading"><i class="fas fa-globe"></i> Select output language:</div>
      <div class="wizard-language-grid">
        ${LANGS.map(([name, flag]) => `
          <div class="wizard-language-card ${this.wizardData.language === name ? 'selected' : ''}" data-lang="${name}">
            <span class="wlang-flag">${flag}</span>
            <span class="wlang-name">${name}</span>
          </div>
        `).join('')}
      </div>`;
  }

  _bindWLang() {
    this._qsa('.wizard-language-card').forEach(c => {
      c.onclick = () => {
        this.wizardData.language = c.dataset.lang;
        this._qsa('.wizard-language-card').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        setTimeout(() => {
          if (this.wizardStep < 5) { this.wizardStep++; this._renderWizardStep(); }
        }, 280);
      };
    });
  }

  _wStepDepth() {
    switch (this.wizardData.tool) {
      case 'flashcards': return this._wStepCardCount();
      case 'quiz':        return this._wStepQuizConfig();
      case 'mindmap':     return this._wStepBranchCount();
      default:            return this._wStepDepthGeneric();
    }
  }

  _wStepDepthGeneric() {
    return `
      <div class="wizard-step-heading"><i class="fas fa-chart-line"></i> How much detail do you need?</div>
      <div class="wizard-depth-grid">
        ${Object.entries(DEPTH_CONFIG).map(([k, d]) => `
          <div class="wizard-depth-card ${this.wizardData.depth === k ? 'selected' : ''}" data-depth="${k}">
            <i class="fas ${d.icon} wdc-icon"></i>
            <div class="wizard-depth-name">${d.label}</div>
            <div class="wizard-depth-desc">${d.desc}</div>
            <div class="wizard-depth-subdesc">${d.subDesc}</div>
            <div class="wizard-depth-words">📝 ${d.words} words</div>
          </div>
        `).join('')}
      </div>`;
  }

  _wStepCardCount() {
    const options = [5, 10, 15, 20]; // max 20
    return `
      <div class="wizard-step-heading"><i class="fas fa-layer-group"></i> How many flashcards? (max 20)</div>
      <div class="wizard-depth-grid">
        ${options.map(n => `
          <div class="wizard-depth-card ${this.wizardData.cardCount === n ? 'selected' : ''}" data-count="${n}">
            <i class="fas fa-clone wdc-icon"></i>
            <div class="wizard-depth-name">${n} cards</div>
            <div class="wizard-depth-desc">${n <= 10 ? 'Quick review' : n <= 15 ? 'Standard deck' : 'Deep dive'}</div>
          </div>
        `).join('')}
      </div>`;
  }

  _wStepQuizConfig() {
    const counts = [5, 10, 15, 20];
    const types  = [
      { k: 'mixed',  label: 'Mixed',  desc: '30% easy · 50% medium · 20% hard' },
      { k: 'easy',   label: 'Easy',   desc: 'Foundational questions' },
      { k: 'medium', label: 'Medium', desc: 'Core exam-level' },
      { k: 'hard',   label: 'Hard',   desc: 'Advanced analysis' },
      { k: 'exam',   label: 'Exam-style', desc: 'Tricky, past-paper format' },
    ];
    return `
      <div class="wizard-step-heading"><i class="fas fa-question-circle"></i> How many questions? (max 20)</div>
      <div class="wizard-depth-grid">
        ${counts.map(n => `
          <div class="wizard-depth-card ${this.wizardData.quizCount === n ? 'selected' : ''}" data-count="${n}">
            <i class="fas fa-list-ol wdc-icon"></i>
            <div class="wizard-depth-name">${n} questions</div>
          </div>
        `).join('')}
      </div>
      <div class="wizard-step-heading" style="margin-top:20px"><i class="fas fa-sliders-h"></i> Difficulty</div>
      <div class="wizard-depth-grid">
        ${types.map(t => `
          <div class="wizard-depth-card ${this.wizardData.quizType === t.k ? 'selected' : ''}" data-quiztype="${t.k}">
            <i class="fas fa-check-circle wdc-icon"></i>
            <div class="wizard-depth-name">${t.label}</div>
            <div class="wizard-depth-desc">${t.desc}</div>
          </div>
        `).join('')}
      </div>`;
  }

  _wStepBranchCount() {
    const options = [4, 6, 8, 10];
    return `
      <div class="wizard-step-heading"><i class="fas fa-project-diagram"></i> How many branches?</div>
      <div class="wizard-depth-grid">
        ${options.map(n => `
          <div class="wizard-depth-card ${this.wizardData.branchCount === n ? 'selected' : ''}" data-count="${n}">
            <i class="fas fa-share-alt wdc-icon"></i>
            <div class="wizard-depth-name">${n} branches</div>
            <div class="wizard-depth-desc">${n <= 6 ? 'Focused map' : 'Wide-coverage map'}</div>
          </div>
        `).join('')}
      </div>`;
  }

  _bindWDepth() {
    switch (this.wizardData.tool) {
      case 'flashcards': return this._bindWCount('cardCount');
      case 'quiz':        return this._bindWQuizConfig();
      case 'mindmap':     return this._bindWCount('branchCount');
      default:            return this._bindWDepthGeneric();
    }
  }

  _wAdvance() {
    setTimeout(() => {
      if (this.wizardStep < 5) { this.wizardStep++; this._renderWizardStep(); }
    }, 280);
  }

  _bindWCount(field) {
    this._qsa('.wizard-depth-card[data-count]').forEach(c => {
      c.onclick = () => {
        this.wizardData[field] = Number(c.dataset.count);
        this._qsa('.wizard-depth-card[data-count]').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        this._wAdvance();
      };
    });
  }

  _bindWQuizConfig() {
    this._qsa('.wizard-depth-card[data-count]').forEach(c => {
      c.onclick = () => {
        this.wizardData.quizCount = Number(c.dataset.count);
        this._qsa('.wizard-depth-card[data-count]').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
      };
    });
    this._qsa('.wizard-depth-card[data-quiztype]').forEach(c => {
      c.onclick = () => {
        this.wizardData.quizType = c.dataset.quiztype;
        this._qsa('.wizard-depth-card[data-quiztype]').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        this._wAdvance();
      };
    });
  }

  _bindWDepthGeneric() {
    this._qsa('.wizard-depth-card[data-depth]').forEach(c => {
      c.onclick = () => {
        this.wizardData.depth = c.dataset.depth;
        this._qsa('.wizard-depth-card[data-depth]').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        this._wAdvance();
      };
    });
  }

  _wStepStyle() {
    return `
      <div class="wizard-step-heading"><i class="fas fa-pen-fancy"></i> How should it be written?</div>
      <div class="wizard-style-grid">
        ${Object.entries(STYLE_CONFIG).map(([k, s]) => `
          <div class="wizard-style-card ${this.wizardData.style === k ? 'selected' : ''}" data-style="${k}">
            <i class="fas ${s.icon} wsc-icon"></i>
            <div class="wizard-style-name">${s.label}</div>
            <div class="wizard-style-desc">${s.desc}</div>
          </div>
        `).join('')}
      </div>`;
  }

  _bindWStyle() {
    this._qsa('.wizard-style-card').forEach(c => {
      c.onclick = () => {
        this.wizardData.style = c.dataset.style;
        this._qsa('.wizard-style-card').forEach(x => x.classList.remove('selected'));
        c.classList.add('selected');
        setTimeout(() => {
          if (this.wizardStep < 5) { this.wizardStep++; this._renderWizardStep(); }
        }, 280);
      };
    });
  }

  _wStepReview() {
    const toolCfg  = TOOL_CONFIG[this.wizardData.tool];
    const depthCfg = DEPTH_CONFIG[this.wizardData.depth];
    const styleCfg = STYLE_CONFIG[this.wizardData.style];
    return `
      <div class="wizard-review-card">
        <div class="wizard-review-header"><i class="fas fa-clipboard-check"></i> Review Your Choices</div>
        ${[
          { icon:'fa-magic',      label:'Tool',     val: toolCfg?.label,   sub: this.wizardData.tool === 'all' ? '⚡ ALL 5 TOOLS' : toolCfg?.sfpName },
          { icon:'fa-pencil-alt', label:'Topic',    val: (this.wizardData.topic || '<em class="dim">Not entered yet</em>').slice(0, 120) + (this.wizardData.topic?.length > 120 ? '…' : '') },
          { icon:'fa-globe',      label:'Language', val: this.wizardData.language },
          { icon:'fa-chart-line', label:'Depth',    val: depthCfg?.label,  sub: depthCfg?.words + ' words · ' + depthCfg?.subDesc },
          { icon:'fa-pen-fancy',  label:'Style',    val: styleCfg?.label,  sub: styleCfg?.desc },
        ].map(r => `
          <div class="wizard-review-item">
            <div class="wizard-review-icon"><i class="fas ${r.icon}"></i></div>
            <div class="wizard-review-content">
              <div class="wizard-review-label">${r.label}</div>
              <div class="wizard-review-value">${r.val || '—'} ${r.sub ? `<span class="wizard-review-badge">${r.sub}</span>` : ''}</div>
            </div>
          </div>`).join('')}
      </div>
      <div class="wiz-live-choice">
        <div class="wiz-live-q">Show live notes while generating?</div>
        <div class="wiz-live-opts">
          <button type="button" class="wiz-live-opt ${this.wizardData.wantLiveNotes !== false ? 'on' : ''}" data-live="yes">Yes — stream live</button>
          <button type="button" class="wiz-live-opt ${this.wizardData.wantLiveNotes === false ? 'on' : ''}" data-live="no">No — final result only</button>
        </div>
      </div>
      <div class="wizard-review-info">
        <i class="fas fa-clock"></i>
        <div class="wizard-review-copy">Generation typically takes <strong>20–40 seconds</strong>.</div>
      </div>
      <div class="wizard-review-tip">
        <i class="fas fa-lightbulb"></i>
        <div class="wizard-review-copy"><strong>Pro tip:</strong> The more specific your topic, the better the output quality. Include context like subject level, exam board, or specific subtopics.</div>
      </div>`;
  }

  _bindWLiveChoice() {
    this._qsa('.wiz-live-opt').forEach(b => {
      b.onclick = () => {
        this.wizardData.wantLiveNotes = b.dataset.live !== 'no';
        this._qsa('.wiz-live-opt').forEach(x => x.classList.toggle('on', x === b));
      };
    });
  }

  _wValidate() {
    if (this.wizardStep === 1 && (!this.wizardData.topic || this.wizardData.topic.trim().length < 2)) {
      this._toast('error', 'fa-exclamation-circle', 'Please enter a topic (at least 2 characters)');
      return false;
    }
    return true;
  }

  async _runWizard() {
    if (this.generating) return;
    const t = this.wizardData.topic?.trim();
    if (!t || t.length < 2) { this._toast('info', 'fa-lightbulb', 'Please enter a topic.'); return; }
    this.tool = this.wizardData.tool;
    this._checkStreak();
    await this._sendDirect(t, this.wizardData.language, this.wizardData.depth, this.wizardData.style, this.wizardData.tool, {
      cardCount: this.wizardData.cardCount,
      quizCount: this.wizardData.quizCount,
      quizType: this.wizardData.quizType,
      branchCount: this.wizardData.branchCount,
    });
  }

  // ─── MEGA BUNDLE ─────────────────────────────────────────────────────────────
  // All Mega Bundle entry points now open the wizard pre-set to 'all'
  _openMega() {
    this._openWizard('all');
  }

  // ─── CORE GENERATION PIPELINE ───────────────────────────────────────────────

  async _sendDirect(text, lang, depth, style, tool, counts) {
    if (this.generating) return;
    this.generating    = true;
    this.streamBuffer  = '';
    this.tool          = tool || 'notes';

    // Enforce max 20
    const cardCount = Math.min(counts?.cardCount || 15, 20);
    const quizCount = Math.min(counts?.quizCount || 10, 20);

    this._liveCards     = [];
    this._liveQuestions = [];
    this._liveBranches  = [];
    this._liveMMCentral = '';
    this._liveMMConns   = [];

    this._showToolbar(false);
    this._wantLiveNotes = this.wizardData?.wantLiveNotes !== false;
    if (this._wantLiveNotes) this._showStreamOverlay(text, this.tool);
    else {
      if (this.el.emptyState) this.el.emptyState.style.display = 'none';
      if (this.el.resultArea) this.el.resultArea.style.display = 'none';
      if (this.el.thinkingWrap) this.el.thinkingWrap.style.display = 'block';
    }
    this._startStages();
    const t0 = Date.now();

    try {
      const data = await this._callAPI(text, {
        depth,
        language: lang,
        style,
        tool: this.tool,
        cardCount,
        quizCount,
        quizType: counts?.quizType || 'mixed',
        branchCount: counts?.branchCount || 6,
      });
      this.currentData = data;
      if (!this._wantLiveNotes && data) data._live_notes_buffer = '';
      this._hideStreamOverlay();
      if (this.el.thinkingWrap) this.el.thinkingWrap.style.display = 'none';
      this._renderResult(data);
      this.totalWords += this._wordCount(data.ultra_long_notes || '');
      this._lsSet('sv_total_words', String(this.totalWords));
      this._addHistory({ id: this._genId(), topic: data.topic || text, tool: this.tool, data, ts: Date.now(), dur: Date.now() - t0 });
      this._updateAllStats();
      // Save totalWords, sessions, streak to Firestore for cross-device sync
      try { 
        this._saveStreak();
        this._saveSessions();
        // Also save totalWords explicitly via client SDK
        if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
          import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js").then(({ doc, setDoc }) => {
            const uid = window.firebaseAuthInstance.currentUser.uid;
            setDoc(doc(window.firebaseDB, `users/${uid}`), { 
              totalWords: this.totalWords,
              sessions: this.sessions,
              lastActive: this._getISTDate(),
              totalGenerations: (this.history?.length||0)
            }, { merge: true }).catch(()=>{});
          });
        }
      } catch(e){}
      // Refresh credit balance from cloud after generation (shows updated remaining)
      try { this._fetchPaidTokenBalance(); } catch(e){}
      if (data._credits_remaining !== undefined || data._tokens_remaining !== undefined) {
        const rem = data._credits_remaining ?? data._tokens_remaining ?? 0;
        if (window._updatePaidTokenBar) window._updatePaidTokenBar(rem, null, null);
      }
      this._showToolbar(true);
      this._toast('success', 'fa-check-circle', `${TOOL_CONFIG[this.tool]?.sfpName} generated!`);
      if (data._live_notes_buffer && data._live_notes_buffer.length > 50) {
        this._toast('info', 'fa-bolt', 'Live Notes are available in the toolbar and download menu.');
        if (this._liveNotesNudgeTimer) clearTimeout(this._liveNotesNudgeTimer);
        this._liveNotesNudgeTimer = setTimeout(() => this._showLiveNotesNudge(), 10000);
      }
      setTimeout(() => { if (this.el.outArea) this.el.outArea.scrollTop = 0; }, 200);
    } catch (err) {
      this._hideStreamOverlay();
      if (err.name === 'AbortError') {
        this._toast('info', 'fa-stop-circle', 'Generation cancelled.');
        this._showState('empty');
        this._showToolbar(false);
      } else {
        const msg = this._friendlyError(err.message);
        this._showState('error', msg);
        this._toast('error', 'fa-exclamation-circle', msg);
        this._showToolbar(false);
      }
    } finally {
      this.generating = false;
      this._stopStages();
    }
  }

  _friendlyError(msg) {
    if (!msg) return 'Savoiré AI study tool is momentarily unavailable. Please try again.';
    if (msg.includes('401') || msg.includes('API key'))      return 'Savoiré AI is experiencing a service issue. Please try again later.';
    if (msg.includes('timeout') || msg.includes('timed out')) return 'The AI took too long — please try again in a moment.';
    if (msg.includes('busy') || msg.includes('models'))       return 'Savoiré AI study tool is momentarily busy. Please try again in a few seconds.';
    if (msg.includes('fetch') || msg.includes('network'))     return 'Network issue detected. Please check your connection and try again.';
    return 'Savoiré AI study tool is momentarily unavailable. Please try again in a few seconds.';
  }

  _showToolbar(show) {
    if (this.el.outToolbar) {
      this.el.outToolbar.style.display = show ? 'flex' : 'none';
    }
  }

  async _callAPI(message, opts) {
    this.streamCtrl = new AbortController();
    return await this._streamSSE(message, opts);
  }

  async _streamSSE(message, opts) {
    return new Promise((resolve, reject) => {
      const body = JSON.stringify({
        message,
        userName:  this.userName || 'Anonymous',
        streak:    this.streak.count,
        sessions:  this.sessions,
        sessionId: this._currentSessionId || this._genId(),
        options:   { ...opts, stream: true },
      });

      this._liveCards     = [];
      this._liveQuestions = [];
      this._liveBranches  = [];
      this._liveMMCentral = '';
      this._liveMMConns   = [];

      const _fbTok = (typeof localStorage !== 'undefined') ? localStorage.getItem('sv_firebase_token') : '';
      const _h = { 'Content-Type': 'application/json' };
      if (_fbTok) _h['Authorization'] = 'Bearer ' + _fbTok;
      fetch(SAVOIRÉ.API_URL, {
        method:  'POST',
        headers: _h,
        body,
        signal:  this.streamCtrl?.signal,
      }).then(async res => {
        // PAID: handle auth errors
        if (res.status === 401) {
          const _d = await res.json().catch(()=>({}));
          if (typeof window !== 'undefined') {
            if (window._showPaidLoginNeeded) window._showPaidLoginNeeded();
            else { alert('Please login first!'); window.location.href = '/login.html'; }
          }
          reject(new Error('LOGIN_REQUIRED'));
          return;
        }
        if (res.status === 402) {
          const _d = await res.json().catch(()=>({}));
          if (typeof window !== 'undefined' && window._showPaidUpgradeModal) window._showPaidUpgradeModal(_d);
          reject(new Error('TOKEN_EXHAUSTED: ' + (_d.message||'Top up with Popular - 1M for just Rs 99')));
          return;
        }
        // update token bar from header if present
        try {
          const _rem = res.headers.get('X-Tokens-Remaining');
          const _used = res.headers.get('X-Tokens-Used');
          if (_rem && window._updatePaidTokenBar) window._updatePaidTokenBar(parseInt(_rem), null);
        } catch(e){}

        if (!res.ok) {
          const d = await res.json().catch(() => ({}));
          reject(new Error(d.error || `Server error (${res.status})`));
          return;
        }
        const ct = res.headers.get('content-type') || '';
        if (!ct.includes('text/event-stream')) {
          const d = await res.json();
          if (d.error) reject(new Error(d.error));
          else resolve(d);
          return;
        }

        const reader  = res.body.getReader();
        const decoder = new TextDecoder();
        let lineBuf = '', chars = 0, renderThrottle = 0;

        const renderLive = () => {
          const now = Date.now();
          if (now - renderThrottle < 16) return;
          renderThrottle = now;
          if (!this.el.sfpText) return;
          try {
            const tool = opts.tool || 'notes';
            if (tool === 'notes' || tool === 'summary') {
              this.el.sfpText.innerHTML = this._renderMdLive(this.streamBuffer);
              this.el.sfpText.classList.add('live-md');
            } else {
              if (this._liveCards.length === 0 && this._liveQuestions.length === 0 && this._liveBranches.length === 0) {
                this.el.sfpText.innerHTML = this._renderMdLive(this.streamBuffer);
                this.el.sfpText.classList.add('live-md');
              }
            }
          } catch {
            this.el.sfpText.textContent = this.streamBuffer;
          }
          if (this.el.sfpScroll) this.el.sfpScroll.scrollTop = this.el.sfpScroll.scrollHeight;
        };

        const animateCard = (idx, total, card) => {
          this._liveCards.push(card);
          this._updateLiveCards(idx, total);
        };

        const animateQuestion = (idx, total, q) => {
          this._liveQuestions.push(q);
          this._updateLiveQuestions(idx, total);
        };

        const animateBranch = (idx, total, branch) => {
          if (branch.name === '_central_') {
            this._liveMMCentral = branch.value;
            this._liveMMConns   = branch.connections || [];
            this._updateLiveMindmap(-1, total);
          } else {
            this._liveBranches.push(branch);
            this._updateLiveMindmap(idx, total);
          }
        };

        const pump = async () => {
          try {
            while (true) {
              const { done, value } = await reader.read();

              if (done) {
                if (lineBuf.trim()) {
                  const line = lineBuf.trim();
                  if (line.startsWith('data: ')) {
                    try {
                      const evt = JSON.parse(line.slice(6).trim());
                      if (evt.topic !== undefined || evt.ultra_long_notes !== undefined || evt._tool !== undefined) {
                        if (!evt.ultra_long_notes && this.streamBuffer) evt.ultra_long_notes = this.streamBuffer;
                        if (this._liveCards.length)    evt.flashcards    = this._liveCards;
                        if (this._liveQuestions.length) evt.quiz_questions = this._liveQuestions;
                        if (this._liveBranches.length)  evt.mindmap = { central: this._liveMMCentral, branches: this._liveBranches, connections: this._liveMMConns };
                        resolve(evt); return;
                      }
                    } catch { /* ignore */ }
                  }
                }
                reject(new Error('AI stream closed unexpectedly. Please try again.'));
                return;
              }

              lineBuf += decoder.decode(value, { stream: true });
              const lines = lineBuf.split('\n');
              lineBuf = lines.pop() || '';

              for (const line of lines) {
                if (line.startsWith('event: ')) {
                  continue;
                }
                if (!line.startsWith('data: ')) continue;
                const raw = line.slice(6).trim();
                if (!raw) continue;
                try {
                  const evt = JSON.parse(raw);

                  if (evt.t !== undefined) {
                    this.streamBuffer += evt.t;
                    chars += evt.t.length;
                    renderLive();
                    this._updateStageByProgress(chars);

                  } else if (evt.card !== undefined) {
                    animateCard(evt.idx, evt.total, evt.card);

                  } else if (evt.q !== undefined) {
                    animateQuestion(evt.idx, evt.total, evt.q);

                  } else if (evt.branch !== undefined) {
                    animateBranch(evt.idx, evt.total, evt.branch);

                  } else if (evt.idx !== undefined && evt.label !== undefined) {
                    this._activateStage(evt.idx);
                    if (this.el.sfpLabel) this.el.sfpLabel.textContent = evt.label;

                  } else if (evt.fact !== undefined) {
                    if (this.el.sfpFact) this.el.sfpFact.textContent = evt.fact;

                  } else if (evt.afterLastToken !== undefined) {
                    // Show "Finalising…" while waiting for Phase 2
                    if (this.el.sfpLabel) this.el.sfpLabel.textContent = evt.label || 'Finalising…';

                  } else if (evt.topic !== undefined || evt.ultra_long_notes !== undefined || evt._tool !== undefined) {
                    if (this.el.sfpText) {
                      this.el.sfpText.classList.remove('live-md');
                      this.el.sfpText.classList.add('done');
                    }
                    if (this._liveCards.length)     evt.flashcards     = this._liveCards;
                    if (this._liveQuestions.length)  evt.quiz_questions = this._liveQuestions;
                    if (this._liveBranches.length) {
                      evt.mindmap = { central: this._liveMMCentral, branches: this._liveBranches, connections: this._liveMMConns };
                    }
                    if (!evt.ultra_long_notes && this.streamBuffer) {
                      evt.ultra_long_notes = this.streamBuffer;
                    }
                    evt._live_notes_buffer = this.streamBuffer;
                    resolve(evt);
                    return;

                  } else if (evt.error !== undefined) {
                    reject(new Error(evt.error));
                    return;
                  }
                } catch { /* ignore malformed SSE lines */ }
              }
            }
          } catch (pumpErr) {
            if (pumpErr.name === 'AbortError') { reject(pumpErr); return; }
            reject(new Error('Stream error: ' + pumpErr.message));
          }
        };

        pump();
      }).catch(err => reject(err));
    });
  }

  // ── UPDATE LIVE FLASHCARDS in stream overlay ──────────────────────────────
  _updateLiveCards(idx, total) {
    const container = this.el.sfpText;
    if (!container) return;

    const cards = this._liveCards;
    const pct   = Math.round((cards.length / Math.max(total, 1)) * 100);

    container.classList.remove('live-md');
    container.innerHTML = `
      <div class="live-cards-wrapper">
        <div class="live-cards-header">
          <div class="live-cards-title">
            <i class="fas fa-layer-group" style="color:#bf00ff;animation:pulse-purple 0.6s ease-in-out infinite alternate"></i>
            <span style="font-weight:800;color:#bf00ff">FLASHCARDS BUILDING</span>
            <span style="font-size:.7rem;color:rgba(255,255,255,.4);font-weight:400;margin-left:6px">— deck shuffling ⚡</span>
          </div>
          <div class="live-cards-progress">
            <div class="live-cards-prog-bar" style="height:8px;border-radius:4px">
              <div class="live-cards-prog-fill" style="width:${pct}%;background:linear-gradient(90deg,#bf00ff,#ff6bb5);height:8px;border-radius:4px;box-shadow:0 0 10px rgba(191,0,255,.5);transition:width .2s ease"></div>
            </div>
            <span class="live-cards-count" style="color:#bf00ff;font-weight:700">${cards.length}<span style="color:rgba(255,255,255,.3)"> / ${total}</span></span>
          </div>
        </div>
        <div class="live-deck-visualizer" style="display:flex;align-items:center;justify-content:center;padding:16px 0 8px">
          ${this._buildDeckViz(cards)}
          <div style="margin-left:20px;text-align:left">
            <div style="font-size:1.8rem;font-weight:900;color:#bf00ff;line-height:1">${cards.length}</div>
            <div style="font-size:.65rem;color:rgba(255,255,255,.4);text-transform:uppercase;letter-spacing:.05em">cards ready</div>
            <div style="font-size:.65rem;color:rgba(191,0,255,.5);margin-top:2px">${total - cards.length} remaining</div>
          </div>
        </div>
        <div class="live-cards-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:260px;overflow-y:auto">
          ${cards.map((c, i) => `
            <div class="live-card-item ${i === cards.length - 1 ? 'live-card-new' : ''}"
                 style="animation-duration:${i===cards.length-1?'.2s':'0s'};border:1px solid ${i===cards.length-1?'rgba(191,0,255,.5)':'rgba(255,255,255,.06)'};border-left:3px solid ${i===cards.length-1?'#bf00ff':'rgba(191,0,255,.2)'}">
              <div class="live-card-num" style="display:flex;align-items:center;gap:4px">
                <span style="background:${i===cards.length-1?'#bf00ff':'rgba(191,0,255,.15)'};color:${i===cards.length-1?'#fff':'#bf00ff'};font-size:.6rem;padding:1px 5px;border-radius:8px;font-weight:700">Card ${i + 1}</span>
                ${i === cards.length - 1 ? '<span style="color:#bf00ff;font-size:.55rem;animation:blink-live 0.5s infinite">⚡</span>' : ''}
              </div>
              <div class="live-card-front" style="font-size:.76rem;font-weight:600;margin:3px 0 2px;line-height:1.3">${this._esc((c.front || c.question || '').slice(0,70))}${(c.front||c.question||'').length>70?'…':''}</div>
              <div class="live-card-back" style="font-size:.68rem;color:rgba(255,255,255,.45);line-height:1.3">${this._esc((c.back || c.answer || '').slice(0, 55))}${(c.back || c.answer || '').length > 55 ? '…' : ''}</div>
            </div>
          `).join('')}
        </div>
        ${cards.length < total
          ? `<div class="live-cards-loading" style="margin-top:10px"><div class="live-dots"><span></span><span></span><span></span></div> <span style="color:#bf00ff;font-weight:600">Generating card ${cards.length+1}…</span></div>`
          : `<div class="live-cards-done"><i class="fas fa-check-circle" style="color:#00ff88"></i> All ${total} flashcards ready! Building interactive deck…</div>`}
      </div>`;
    if (this.el.sfpScroll) this.el.sfpScroll.scrollTop = this.el.sfpScroll.scrollHeight;
  }

  _buildDeckViz(cards) {
    if (cards.length === 0) return '';
    const count = Math.min(cards.length, 5);
    let html = '<div class="deck-viz-wrap">';
    for (let i = 0; i < count; i++) {
      const offset = (count - 1 - i) * 3;
      html += `<div class="deck-card-viz" style="transform:translate(${offset}px,${-offset}px) rotate(${(i - count/2) * 1.5}deg);z-index:${i};opacity:${0.5 + i * 0.1}"></div>`;
    }
    html += `<div class="deck-count-badge">${cards.length}</div></div>`;
    return html;
  }

  // ── UPDATE LIVE QUIZ QUESTIONS in stream overlay ──────────────────────────
  _updateLiveQuestions(idx, total) {
    const container = this.el.sfpText;
    if (!container) return;

    const qs  = this._liveQuestions;
    const pct = Math.round((qs.length / Math.max(total, 1)) * 100);
    const letters = ['A','B','C','D','E'];

    container.classList.remove('live-md');
    container.innerHTML = `
      <div class="live-quiz-wrapper">
        <div class="live-cards-header">
          <div class="live-cards-title">
            <i class="fas fa-bolt" style="color:#00ff88;animation:pulse-green 0.4s ease-in-out infinite alternate"></i>
            <span style="font-weight:800;font-size:.95rem;color:#00ff88">QUIZ BUILDING</span>
            <span style="font-size:.7rem;color:rgba(255,255,255,.5);margin-left:6px">— rapid fire mode ⚡</span>
          </div>
          <div class="live-cards-progress">
            <div class="live-cards-prog-bar" style="height:10px;border-radius:5px;background:rgba(255,255,255,.06)">
              <div class="live-cards-prog-fill" style="width:${pct}%;background:linear-gradient(90deg,#00ff88,#00d4ff);height:10px;border-radius:5px;transition:width .15s ease;box-shadow:0 0 8px rgba(0,255,136,.5)"></div>
            </div>
            <span class="live-cards-count" style="color:#00ff88;font-weight:700">${qs.length}<span style="color:rgba(255,255,255,.3);font-weight:400"> / ${total}</span></span>
          </div>
        </div>
        <div class="live-quiz-speed-track" style="display:flex;gap:3px;padding:8px 0;flex-wrap:wrap">
          ${Array.from({length: total}, (_, i) => `
            <div style="
              width:${Math.floor(100/total) - 1}%;min-width:18px;height:6px;border-radius:3px;
              background:${i < qs.length ? '#00ff88' : 'rgba(255,255,255,.08)'};
              box-shadow:${i < qs.length ? '0 0 6px rgba(0,255,136,.6)' : 'none'};
              transition:background .1s ease,box-shadow .1s ease;
            "></div>`).join('')}
        </div>
        <div style="display:grid;gap:8px;max-height:340px;overflow-y:auto;padding-right:4px">
          ${qs.map((q, i) => `
            <div class="live-quiz-item ${i === qs.length - 1 ? 'live-card-new' : ''}"
                 style="animation-duration:${i === qs.length-1 ? '.25s' : '0s'};border-left:3px solid ${i===qs.length-1?'#00ff88':'rgba(0,255,136,.2)'}">
              <div class="live-quiz-q-num" style="display:flex;align-items:center;gap:6px">
                <span style="background:${i===qs.length-1?'#00ff88':'rgba(0,255,136,.15)'};color:${i===qs.length-1?'#000':'#00ff88'};font-weight:700;font-size:.75rem;padding:2px 7px;border-radius:10px;min-width:28px;text-align:center">Q${i + 1}</span>
                <span class="live-quiz-diff live-diff-${q.difficulty||'medium'}" style="font-size:.6rem">${q.difficulty||'medium'}</span>
                ${i === qs.length - 1 ? '<span style="color:#00ff88;font-size:.6rem;margin-left:auto;animation:blink-live 0.5s infinite">⚡ LIVE</span>' : ''}
              </div>
              <div class="live-quiz-q-text" style="font-size:.82rem;margin:4px 0 4px;font-weight:600;line-height:1.4">${this._esc(q.question || '')}</div>
              ${q.options ? `<div class="live-quiz-opts" style="display:grid;grid-template-columns:1fr 1fr;gap:3px">${q.options.slice(0,4).map((opt, oi) => `<div class="live-quiz-opt ${opt===q.correct_answer?'live-quiz-correct':''}" style="font-size:.72rem;padding:3px 7px">${letters[oi]}. ${this._esc(opt.slice(0,40))}${opt.length>40?'…':''}</div>`).join('')}</div>` : ''}
            </div>
          `).join('')}
        </div>
        ${qs.length < total
          ? `<div class="live-cards-loading" style="margin-top:8px"><div class="live-dots" style="display:inline-flex"><span></span><span></span><span></span></div> <span style="color:#00ff88;font-weight:600">Generating Q${qs.length+1}…</span> <span style="color:rgba(255,255,255,.4);font-size:.75rem">(${total - qs.length} remaining)</span></div>`
          : `<div class="live-cards-done"><i class="fas fa-check-circle" style="color:#00ff88"></i> All ${total} questions generated! Launching quiz interface…</div>`}
      </div>`;
    if (this.el.sfpScroll) this.el.sfpScroll.scrollTop = this.el.sfpScroll.scrollHeight;
  }

  // ── UPDATE LIVE MINDMAP in stream overlay ─────────────────────────────────
  _updateLiveMindmap(idx, total) {
    const container = this.el.sfpText;
    if (!container) return;

    const branches = this._liveBranches;
    const central  = this._liveMMCentral;
    const pct      = idx === -1 ? 8 : Math.round((branches.length / Math.max(total, 1)) * 90) + 8;
    const branchColors = ['#00d4ff','#bf00ff','#00ff88','#ffae00','#ff4444','#d4af37','#ff6bb5'];

    container.classList.remove('live-md');
    container.innerHTML = `
      <div class="live-mm-wrapper">
        <div class="live-cards-header">
          <div class="live-cards-title">
            <i class="fas fa-project-diagram" style="color:#d4af37;animation:spin-slow 3s linear infinite"></i>
            <span style="font-weight:800;color:#d4af37">MIND MAP GROWING</span>
            <span style="font-size:.7rem;color:rgba(255,255,255,.4);font-weight:400;margin-left:6px">— branches appearing 🌿</span>
          </div>
          <div class="live-cards-progress">
            <div class="live-cards-prog-bar" style="height:8px;border-radius:4px">
              <div class="live-cards-prog-fill" style="width:${pct}%;background:linear-gradient(90deg,#d4af37,#ffae00);height:8px;border-radius:4px;box-shadow:0 0 10px rgba(212,175,55,.4);transition:width .3s ease"></div>
            </div>
            <span class="live-cards-count" style="color:#d4af37;font-weight:700">${branches.length}<span style="color:rgba(255,255,255,.3)"> / ${total}</span></span>
          </div>
        </div>
        ${central ? `
          <div class="live-mm-central" style="text-align:center;margin:12px 0 8px;position:relative">
            <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(212,175,55,.12);border:2px solid rgba(212,175,55,.4);border-radius:50px;padding:8px 20px;box-shadow:0 0 20px rgba(212,175,55,.15)">
              <i class="fas fa-brain" style="color:#d4af37;font-size:.9rem"></i>
              <span style="font-weight:800;color:#d4af37;font-size:.9rem">${this._esc(central)}</span>
              <span class="live-mm-pulse" style="width:8px;height:8px;border-radius:50%;background:#d4af37;animation:pulse-gold 1s ease infinite"></span>
            </div>
            ${branches.length > 0 ? `<div style="position:absolute;left:50%;top:100%;width:2px;height:12px;background:rgba(212,175,55,.3);transform:translateX(-50%)"></div>` : ''}
          </div>` : `
          <div style="text-align:center;padding:12px 0 8px">
            <div class="live-dots"><span style="background:#d4af37"></span><span style="background:#d4af37"></span><span style="background:#d4af37"></span></div>
            <div style="font-size:.75rem;color:rgba(255,255,255,.4);margin-top:4px">Building central topic node…</div>
          </div>`}
        <div class="live-mm-radial-container" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:280px;overflow-y:auto">
          ${branches.map((b, i) => `
            <div class="live-mm-branch ${i === branches.length - 1 ? 'live-card-new' : ''}"
                 style="border-left:3px solid ${b.color || branchColors[i % branchColors.length]};animation-duration:${i===branches.length-1?'.25s':'0s'}">
              <div class="live-mm-branch-name" style="color:${b.color || branchColors[i % branchColors.length]};display:flex;align-items:center;gap:5px;font-weight:700;font-size:.78rem">
                <i class="fas fa-sitemap" style="font-size:.65rem;opacity:.7"></i>
                ${this._esc(b.name)}
                ${i === branches.length - 1 ? '<span style="font-size:.55rem;color:#d4af37;margin-left:auto;animation:blink-live .5s infinite">🌿 NEW</span>' : ''}
              </div>
              <div class="live-mm-items" style="display:flex;flex-wrap:wrap;gap:3px;margin-top:4px">
                ${(b.items || []).slice(0, 4).map(item => `<span class="live-mm-item" style="font-size:.65rem;padding:2px 6px">${this._esc(item)}</span>`).join('')}
                ${(b.items || []).length > 4 ? `<span style="font-size:.6rem;color:rgba(255,255,255,.3);padding:2px 4px">+${b.items.length - 4}</span>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        ${branches.length < total
          ? `<div class="live-cards-loading" style="margin-top:10px"><div class="live-dots"><span style="background:#d4af37"></span><span style="background:#d4af37"></span><span style="background:#d4af37"></span></div> <span style="color:#d4af37;font-weight:600">Growing branch ${branches.length+1}…</span> <span style="color:rgba(255,255,255,.4);font-size:.75rem">(${total - branches.length} more)</span></div>`
          : `<div class="live-cards-done"><i class="fas fa-check-circle" style="color:#00ff88"></i> Mind map with ${total} branches complete! Rendering visual map…</div>`}
      </div>`;
    if (this.el.sfpScroll) this.el.sfpScroll.scrollTop = this.el.sfpScroll.scrollHeight;
  }

  // ─── STREAM OVERLAY ─────────────────────────────────────────────────────────

  _showStreamOverlay(topic, tool) {
    const cfg = TOOL_CONFIG[tool] || TOOL_CONFIG.notes;
    if (this.el.sfpTopic)    this.el.sfpTopic.textContent   = topic.length > 65 ? topic.slice(0, 65) + '…' : topic;
    if (this.el.sfpToolIcon) this.el.sfpToolIcon.className  = `fas ${cfg.icon}`;
    if (this.el.sfpToolName) this.el.sfpToolName.textContent = cfg.sfpName;
    if (this.el.sfpLabel)    this.el.sfpLabel.textContent   = cfg.sfpLabel;
    if (this.el.sfpText) {
      this.el.sfpText.innerHTML = `
        <div class="stream-placeholder">
          <div class="stream-placeholder-title">Preparing live output…</div>
          <div class="stream-placeholder-sub">Your content will appear here as soon as the model starts returning text.</div>
          <div class="stream-placeholder-lines">
            <span></span><span></span><span></span><span></span>
          </div>
        </div>`;
      this.el.sfpText.classList.remove('done');
      this.el.sfpText.classList.add('live-md');
    }
    if (this.el.sscProgressBar) this.el.sscProgressBar.style.width = '4%';
    let cancel = document.getElementById('sfpCancel');
    if (!cancel && this.el.streamFullpage) {
      cancel = document.createElement('button');
      cancel.id = 'sfpCancel';
      cancel.type = 'button';
      cancel.textContent = 'Cancel';
      cancel.style.cssText = 'position:absolute;top:12px;right:12px;z-index:3;padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.4);color:#fff;cursor:pointer;font-weight:700';
      cancel.onclick = () => { try { this.streamCtrl?.abort(); } catch(e){} this._hideStreamOverlay(); };
      this.el.streamFullpage.style.position = 'fixed';
      this.el.streamFullpage.appendChild(cancel);
    }
    if (this.el.streamFullpage) {
      const ov = this.el.streamFullpage;
      ov.classList.add('sfp-open');
      ov.style.display = 'flex';
      ov.style.position = 'fixed';
      ov.style.inset = '0';
      ov.style.zIndex = '12000';
      ov.style.flexDirection = 'column';
      ov.style.background = '#05060a';
    }
    if (this.el.emptyState)      this.el.emptyState.style.display = 'none';
    if (this.el.resultArea)      this.el.resultArea.style.display = 'none';
    if (this.el.thinkingWrap)    this.el.thinkingWrap.style.display = 'none';
  }

  _hideStreamOverlay() {
    if (this.el.streamFullpage) {
      const ov = this.el.streamFullpage;
      ov.classList.remove('sfp-open');
      ov.classList.add('fading-out');
      ov.style.display = 'none';
      ov.style.flexDirection = '';
      ov.style.zIndex = '';
      setTimeout(() => ov.classList.remove('fading-out'), 200);
    }
    if (this.el.thinkingWrap) this.el.thinkingWrap.style.display = 'none';
  }

  // ─── STAGE SYSTEM ────────────────────────────────────────────────────────────

  _startStages() {
    this.stageIdx = 0;
    for (let i = 0; i < 5; i++) {
      const ts = this._el(`ts${i}`); if (ts) ts.className = 'ths';
      const ss = this._el(`ss${i}`); if (ss) ss.className = 'ssc-stage';
    }
    this._activateStage(0);
    this.thinkTimer = setInterval(() => {
      this.stageIdx++;
      if (this.stageIdx < 5) {
        this._doneStage(this.stageIdx - 1);
        this._activateStage(this.stageIdx);
      }
      const pct = Math.min(96, (this.stageIdx / 5) * 100);
      if (this.el.sscProgressBar) this.el.sscProgressBar.style.width = `${pct}%`;
    }, 5500);
  }

  _activateStage(i) {
    const ts = this._el(`ts${i}`); if (ts) { ts.classList.remove('done'); ts.classList.add('active'); }
    const ss = this._el(`ss${i}`); if (ss) { ss.classList.remove('done'); ss.classList.add('active'); }
    if (this.el.sfpLabel && STAGE_MESSAGES[i]) this.el.sfpLabel.textContent = STAGE_MESSAGES[i];
  }

  _doneStage(i) {
    const ts = this._el(`ts${i}`); if (ts) { ts.classList.remove('active'); ts.classList.add('done'); }
    const ss = this._el(`ss${i}`); if (ss) { ss.classList.remove('active'); ss.classList.add('done'); }
  }

  _stopStages() {
    if (this.thinkTimer) clearInterval(this.thinkTimer);
    for (let i = 0; i <= this.stageIdx && i < 5; i++) this._doneStage(i);
    if (this.el.sscProgressBar) this.el.sscProgressBar.style.width = '100%';
  }

  _updateStageByProgress(chars) {
    const thresholds = [0, 500, 1400, 2600, 4200];
    for (let i = thresholds.length - 1; i >= 0; i--) {
      if (chars >= thresholds[i] && this.stageIdx < i) {
        this._doneStage(this.stageIdx);
        this.stageIdx = i;
        this._activateStage(i);
        const pct = Math.min(96, (i / 5) * 100);
        if (this.el.sscProgressBar) this.el.sscProgressBar.style.width = `${pct}%`;
        break;
      }
    }
  }

  // ─── STATE MANAGEMENT ────────────────────────────────────────────────────────

  _showState(state, errMsg) {
    if (this.el.emptyState)   this.el.emptyState.style.display   = 'none';
    if (this.el.thinkingWrap) this.el.thinkingWrap.style.display = 'none';
    if (this.el.resultArea)   this.el.resultArea.style.display   = 'none';

    switch (state) {
      case 'result':
        if (this.el.resultArea) {
          this.el.resultArea.style.display = 'block';
          if (this.el.outArea) setTimeout(() => { this.el.outArea.scrollTop = 0; }, 80);
        }
        break;
      case 'error':
        if (this.el.resultArea) {
          this.el.resultArea.style.display = 'block';
          this.el.resultArea.innerHTML = `
            <div class="error-card">
              <div class="error-card-hdr"><i class="fas fa-exclamation-circle"></i> Savoiré AI — Tool Temporarily Unavailable</div>
              <div class="error-card-body">${this._esc(errMsg || 'Savoiré AI study tool is momentarily unavailable.')}</div>
              <div class="error-card-hint">
                AI models are occasionally busy when many students study simultaneously.
                This usually resolves itself in a few seconds — please try again!
              </div>
              <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;flex-wrap:wrap">
                <button class="btn btn-primary" onclick="window._app._openWizard()">
                  <i class="fas fa-magic"></i> Try Again with Wizard
                </button>
                <button class="btn btn-gold" onclick="window._app._openMega()">
                  <i class="fas fa-bolt"></i> Try Mega Bundle
                </button>
              </div>
            </div>`;
        }
        break;
      default:
        if (this.el.emptyState) this.el.emptyState.style.display = 'flex';
        break;
    }
  }

  // ─── RESULT RENDERING ───────────────────────────────────────────────────────

  _renderResult(data) {
    if (!this.el.resultArea) return;
    this.el.resultArea.innerHTML = this._buildResultHTML(data);
    this._showState('result');
    this._recacheDynamic();
  }

  _buildResultHTML(data) {
    const topic = this._esc(data.topic || 'Study Material');
    const score = data.study_score || 96;
      const pct   = Math.min(100, Math.max(0, score));
      const wc    = this._wordCount(this._stripMd(data.ultra_long_notes || ''));
      const lang  = data._language || 'English';
      const tool  = this.tool;
      const cfg   = TOOL_CONFIG[tool] || TOOL_CONFIG.notes;
      const isMega = tool === 'all';
      const hasLiveNotes = !!(data._live_notes_buffer && data._live_notes_buffer.length > 50);

    const header = `
      <div class="result-hdr">
        <div class="rh-left">
          <div class="rh-tool-badge" style="color:${cfg.color}">
            <i class="fas ${cfg.icon}"></i> ${cfg.sfpName}${isMega ? ' — Mega Bundle ⚡' : ''}
          </div>
          <div class="rh-topic">${topic}</div>
          <div class="rh-meta">
            <div class="rh-mi"><i class="fas fa-graduation-cap"></i> ${this._esc(data.curriculum_alignment || 'General Study')}</div>
            <div class="rh-mi"><i class="fas fa-calendar-alt"></i> ${new Date().toLocaleDateString()}</div>
            <div class="rh-mi"><i class="fas fa-globe"></i> ${this._esc(lang)}</div>
            ${wc > 0 ? `<div class="rh-mi"><i class="fas fa-file-word"></i> ~${wc.toLocaleString()} words</div>` : ''}
            ${data._quality ? `<div class="rh-mi"><i class="fas fa-robot"></i> ${data._quality === 'ai_generated' ? 'AI Generated' : 'Enhanced'}</div>` : ''}
          </div>
          <div class="rh-powered">
            Generated by <strong>${SAVOIRÉ.BRAND}</strong> ·
            <a href="https://${SAVOIRÉ.DEVSITE}" target="_blank" rel="noopener">${SAVOIRÉ.DEVELOPER}</a>
          </div>
          ${ (data._tokens_used_this_request || data._tokens_remaining) ? `<div class="credit-result-banner" style="margin-top:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;background:linear-gradient(135deg,rgba(212,175,55,.12),rgba(0,212,255,.08));border:1px solid rgba(212,175,55,.22);border-radius:12px;font-size:.78rem;color:#c9cfdd"><span style="display:inline-flex;align-items:center;gap:6px"><i class="fas fa-coins" style="color:#f0d383"></i> Credits Used: <b style="color:#f0d383">${(data._tokens_used_this_request||0).toLocaleString()}</b></span><span style="opacity:.4">|</span><span>Remaining: <b style="color:#00ff88">${(data._tokens_remaining||0).toLocaleString()}</b></span><span style="margin-left:auto;display:flex;gap:8px"><a href="#" onclick="event.preventDefault(); window.openBuyCreditsModal && window.openBuyCreditsModal()" style="padding:4px 10px;background:rgba(212,175,55,.15);border-radius:999px;color:#f0d383;text-decoration:none;font-weight:700;font-size:.7rem">Buy More</a><a href="#" onclick="event.preventDefault(); window.openCreditHistory && window.openCreditHistory()" style="padding:4px 10px;background:rgba(255,255,255,.06);border-radius:999px;color:#aab2cc;text-decoration:none;font-size:.7rem">History</a></span></div>` : '' }
          ${hasLiveNotes ? `<div class="live-notes-pill"><i class="fas fa-bolt"></i> Live Notes Available</div>` : ''}
          ${hasLiveNotes ? `<div class="result-live-notes-banner"><div class="result-live-notes-copy"><strong>Live Notes captured.</strong> You can view the original stream output any time.</div><button class="result-live-notes-btn" onclick="window._app._showLiveNotesModal()">View Live Notes</button></div>` : ''}
        </div>
        <div class="score-ring-wrap">
          <div class="rh-score" style="--pct:${pct}">
            <div class="rh-score-val">${score}</div>
          </div>
          <div class="score-ring-label">Score</div>
        </div>
      </div>`;

    const navItems = this._buildNavItems(data);
    const nav = navItems.length > 2
      ? `<div class="result-nav">
           ${navItems.map(n => `<a href="#${n.id}" class="result-nav-btn"><i class="${n.icon}"></i> ${n.label}</a>`).join('')}
         </div>`
      : '';

    let body = '';
    switch (tool) {
      case 'flashcards': body = this._buildFcHTML(data);      break;
      case 'quiz':       body = this._buildQuizHTML(data);    break;
      case 'summary':    body = this._buildSummaryHTML(data); break;
      case 'mindmap':    body = this._buildMindmapHTML(data); break;
      case 'all':        body = this._buildAllHTML(data);     break;
      default:           body = this._buildNotesHTML(data);   break;
    }

    const exportBar = `
      <div class="export-bar">
        <button type="button" class="exp-btn pdf" onclick="window._app._downloadPDF()" title="Download the study PDF">
          <i class="fas fa-file-pdf"></i><span>Download</span>
        </button>
        <button type="button" class="exp-btn open-pdf" id="openPdfResultBtn" onclick="window._app._openPdfAction()" title="Open this study as a PDF">
          <i class="fas fa-arrow-up-right-from-square"></i><span>Open PDF</span>
        </button>
        <button class="exp-btn copy" onclick="window._app._copyResult()">
          <i class="fas fa-copy"></i><span>Copy</span>
        </button>
        <button class="exp-btn save" onclick="window._app._saveNote()">
          <i class="fas fa-star"></i><span>Save</span>
        </button>
        <button class="exp-btn share" onclick="window._app._shareResult()">
          <i class="fas fa-share-alt"></i><span>Share</span>
        </button>
        <!-- Live Notes button removed to avoid duplicate - kept only banner -->
        <button class="exp-btn new" onclick="window._app._openWizard()" style="color:#bf00ff;border-color:rgba(191,0,255,.3)">
          <i class="fas fa-magic"></i><span>New</span>
        </button>
        <span class="exp-brand">${SAVOIRÉ.BRAND}</span>
      </div>`;

    const footer = `
      <div class="result-branding-footer">
        <div class="rbf-left">
          <div class="rbf-logo"><img src="clogo.png" alt="Savoiré AI logo" class="brand-logo-img"></div>
          <div class="rbf-text">
            <a href="https://${SAVOIRÉ.WEBSITE}" target="_blank" style="font-family:'Orbitron',sans-serif;letter-spacing:.05em">${SAVOIRÉ.BRAND}</a> ·
            <a href="https://${SAVOIRÉ.DEVSITE}" target="_blank">${SAVOIRÉ.DEVELOPER}</a> ·
            Think less. Know more.
          </div>
        </div>
        <div class="rbf-ts">${new Date().toLocaleString()}</div>
      </div>`;

    return `<div class="result-wrap" style="width:100%;max-width:100%">${header}${nav}${body}${exportBar}${footer}</div>`;
  }

  _buildNavItems(data) {
    const items = [];
    const tool  = this.tool;
    if (data.ultra_long_notes && (tool === 'notes' || tool === 'summary' || tool === 'all')) items.push({ id: 'sec-notes',    label: 'Notes',         icon: 'fas fa-book-open' });
    if (data.flashcards?.length)          items.push({ id: 'sec-fc',       label: 'Flashcards',    icon: 'fas fa-layer-group' });
    if (data.quiz_questions?.length)      items.push({ id: 'sec-quiz',     label: 'Quiz',          icon: 'fas fa-question-circle' });
    if (data.mindmap)                     items.push({ id: 'sec-mm',       label: 'Mind Map',      icon: 'fas fa-project-diagram' });
    if (data.key_concepts?.length)        items.push({ id: 'sec-concepts', label: 'Concepts',      icon: 'fas fa-lightbulb' });
    if (data.key_tricks?.length)          items.push({ id: 'sec-tricks',   label: 'Tricks',        icon: 'fas fa-magic' });
    if (data.practice_questions?.length)  items.push({ id: 'sec-qa',       label: 'Q&A',           icon: 'fas fa-pen-alt' });
    if (data.real_world_applications?.length) items.push({ id: 'sec-apps', label: 'Applications',  icon: 'fas fa-globe' });
    return items;
  }

  // ─── RESULT BUILDERS ────────────────────────────────────────────────────────

  _buildNotesHTML(data) {
    let h = '';
    if (data.ultra_long_notes) {
      h += `<div class="study-sec section-anchor" id="sec-notes">
        <div class="ss-hdr">
          <div class="ss-title"><i class="fas fa-book-open"></i> Comprehensive Study Notes</div>
          <button class="ss-copy-btn" onclick="window._app._copyTxt(this.closest('.study-sec').querySelector('.md-content').innerText)">
            <i class="fas fa-copy"></i> Copy
          </button>
        </div>
        <div class="ss-body"><div class="md-content">${this._renderMd(data.ultra_long_notes)}</div></div>
      </div>`;
    }
    if (data.key_concepts?.length)           h += this._secConcepts(data.key_concepts);
    if (data.key_tricks?.length)             h += this._secTricks(data.key_tricks);
    if (data.practice_questions?.length)     h += this._secQA(data.practice_questions);
    if (data.real_world_applications?.length)h += this._secApps(data.real_world_applications);
    if (data.common_misconceptions?.length)  h += this._secMisc(data.common_misconceptions);
    return h || '<div style="padding:24px;text-align:center;color:#d4af37">Study materials generated successfully.</div>';
  }

  // ── FLASHCARD TOOL OUTPUT — ONLY FLASHCARDS, NO NOTES ──────────────────────
  _buildFcHTML(data) {
    const cards = data.flashcards?.length ? data.flashcards : [];

    if (!cards.length) return `<div class="empty-tool-msg"><i class="fas fa-layer-group"></i> No flashcards were returned. Please try again.</div>`;

    this.fcCards   = cards;
    this.fcCurrent = 0;
    this.fcFlipped = false;

    return `
      <div class="study-sec" id="sec-fc">
        <div class="ss-hdr">
          <div class="ss-title"><i class="fas fa-layer-group"></i> Interactive Flashcards</div>
          <div class="fc-deck-info">
            <span class="fc-deck-badge">${cards.length} Cards</span>
            <span class="fc-deck-badge" style="background:rgba(191,0,255,.1);color:#bf00ff;border-color:rgba(191,0,255,.2)">Spaced Repetition Ready</span>
          </div>
        </div>
        <div class="ss-body">${this._buildFcMode(cards)}</div>
      </div>
      ${data.key_tricks?.length ? this._secTricks(data.key_tricks) : ''}
      ${data.key_concepts?.length ? this._secConcepts(data.key_concepts) : ''}`;
  }

  _buildFcMode(cards) {
    const total = cards.length;
    const first = cards[0];
    return `
      <div class="fc-mode">
        <div class="fc-top-bar">
          <div class="fc-prog">Card <span id="fcCur">1</span> of <span id="fcTot">${total}</span></div>
          <div class="fc-prog-bar-wrap">
            <div class="fc-prog-bar-fill" id="fcProgBar" style="width:${(1/total*100).toFixed(1)}%"></div>
          </div>
          <div class="fc-prog"><span id="fcPct">${Math.round(1/total*100)}</span>%</div>
        </div>
        <div class="fc-wrap" onclick="window._app._fcFlip()" tabindex="0"
             onkeydown="if(event.key===' '){event.preventDefault();window._app._fcFlip();}">
          <div class="flashcard" id="theCard">
            <div class="fc-face fc-front">
              <div class="fc-lbl"><i class="fas fa-question-circle"></i> Question</div>
              <div class="fc-content" id="fcFront">${this._esc(first.front || first.question || '')}</div>
              <div class="fc-hint">📱 Tap to flip · <kbd>Space</kbd></div>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-lbl"><i class="fas fa-lightbulb"></i> Answer</div>
              <div class="fc-content" id="fcBack">${this._renderMd(first.back || first.answer || '')}</div>
              <div class="fc-hint">Use arrows to navigate</div>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button class="fc-btn" id="fcPrev" onclick="window._app._fcNav(-1)" ${total <= 1 ? 'disabled' : ''}>
            <i class="fas fa-arrow-left"></i> Prev
          </button>
          <button class="fc-btn primary" onclick="window._app._fcFlip()">
            <i class="fas fa-sync-alt"></i> Flip
          </button>
          <button class="fc-btn" id="fcNext" onclick="window._app._fcNav(1)" ${total <= 1 ? 'disabled' : ''}>
            Next <i class="fas fa-arrow-right"></i>
          </button>
        </div>
        <div class="fc-controls">
          <button class="fc-btn" onclick="window._app._fcShuffle()"><i class="fas fa-random"></i> Shuffle</button>
          <button class="fc-btn" onclick="window._app._fcRestart()"><i class="fas fa-redo"></i> Restart</button>
        </div>
        <div class="fc-swipe-hint">
          <kbd>Space</kbd> flip · <kbd>←</kbd><kbd>→</kbd> navigate · <kbd>S</kbd> shuffle
        </div>
      </div>`;
  }

  _fcFlip() {
    const card = this._el('theCard') || this.el.theCard;
    if (!card) return;
    this.fcFlipped = !this.fcFlipped;
    card.classList.toggle('flipped', this.fcFlipped);
  }

  _fcNav(dir) {
    if (!this.fcCards.length) return;
    this.fcCurrent = Math.max(0, Math.min(this.fcCards.length - 1, this.fcCurrent + dir));
    this.fcFlipped = false;

    const card = this._el('theCard') || this.el.theCard;
    if (card) card.classList.remove('flipped');

    const c    = this.fcCards[this.fcCurrent];
    const fcF  = this._el('fcFront')   || this.el.fcFront;
    const fcB  = this._el('fcBack')    || this.el.fcBack;
    const fcC  = this._el('fcCur')     || this.el.fcCur;
    const fcPc = this._el('fcPct')     || this.el.fcPct;
    const fcPb = this._el('fcProgBar') || this.el.fcProgBar;
    const fcPv = this._el('fcPrev')    || this.el.fcPrev;
    const fcNx = this._el('fcNext')    || this.el.fcNext;

    if (fcF) fcF.textContent   = c.front || c.question || '';
    if (fcB) fcB.innerHTML     = this._renderMd(c.back || c.answer || '');
    if (fcC) fcC.textContent   = this.fcCurrent + 1;
    const p = ((this.fcCurrent + 1) / this.fcCards.length * 100).toFixed(1);
    if (fcPc) fcPc.textContent = Math.round(p);
    if (fcPb) fcPb.style.width = `${p}%`;
    if (fcPv) fcPv.disabled    = this.fcCurrent === 0;
    if (fcNx) fcNx.disabled    = this.fcCurrent === this.fcCards.length - 1;
  }

  _fcShuffle() {
    for (let i = this.fcCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.fcCards[i], this.fcCards[j]] = [this.fcCards[j], this.fcCards[i]];
    }
    this.fcCurrent = 0;
    this.fcFlipped = false;
    this._fcNav(0);
    this._toast('info', 'fa-random', 'Cards shuffled!');
  }

  _fcRestart() { this.fcCurrent = 0; this.fcFlipped = false; this._fcNav(0); }

  // ── QUIZ TOOL OUTPUT — ONLY QUIZ, NO NOTES ─────────────────────────────────
  _buildQuizHTML(data) {
    const qs = data.quiz_questions || [];
    if (!qs.length) return `<div class="empty-tool-msg"><i class="fas fa-question-circle"></i> No quiz questions were generated. Please try again.</div>`;

    this.quizData  = qs.map(q => ({ ...q, answered: false, correct: false, selectedIdx: -1 }));
    this.quizIdx   = 0;
    this.quizScore = 0;

    return `
      <div class="study-sec" id="quizContainer">
        <div class="ss-hdr">
          <div class="ss-title"><i class="fas fa-question-circle"></i> Practice Quiz</div>
          <div class="quiz-score-display"><i class="fas fa-star"></i> <span id="quizScoreNum">0</span> / ${this.quizData.length}</div>
        </div>
        <div class="ss-body" id="quizBody">${this._renderQuizQ(0)}</div>
      </div>
      ${data.key_concepts?.length ? this._secConcepts(data.key_concepts) : ''}`;
  }

  _renderQuizQ(idx) {
    if (idx >= this.quizData.length) return this._renderQuizResult();
    const q       = this.quizData[idx];
    const options = q.options || [];
    const pct     = (idx / this.quizData.length * 100).toFixed(0);
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const diffCol = q.difficulty === 'hard' ? '#ff4444' : q.difficulty === 'easy' ? '#00ff88' : '#ffae00';

    return `
      <div class="quiz-q-card">
        <div class="quiz-top-bar">
          <div class="quiz-progress-track">
            <div class="quiz-progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="quiz-top-meta">
            <span class="quiz-q-counter">Q ${idx + 1} / ${this.quizData.length}</span>
            ${q.difficulty ? `<span class="quiz-diff-badge" style="color:${diffCol};background:${diffCol}18">${q.difficulty}</span>` : ''}
          </div>
        </div>
        <div class="quiz-question-wrap">
          <div class="quiz-question-num">Question ${idx + 1}</div>
          <div class="quiz-question-text">${this._esc(q.question)}</div>
        </div>
        <div class="quiz-options-grid" id="quizOpts_${idx}">
          ${options.map((opt, oi) => `
            <button class="quiz-opt-btn" onclick="window._app._quizSelect(${idx}, ${oi})" ${q.answered ? 'disabled' : ''}>
              <span class="quiz-opt-letter">${letters[oi]}</span>
              <span class="quiz-opt-text">${this._esc(opt)}</span>
            </button>`).join('')}
        </div>
        <div class="quiz-answer-area" id="quizAns_${idx}" style="display:none"></div>
        <div class="quiz-nav-area" id="quizNav_${idx}" style="display:none">
          <button class="quiz-nav-btn" onclick="window._app._quizAdvance(${idx})">
            ${idx + 1 < this.quizData.length ? 'Next Question →' : 'See Results'}
          </button>
        </div>
      </div>`;
  }

  _quizSelect(qIdx, optIdx) {
    const q = this.quizData[qIdx];
    if (q.answered) return;
    q.answered    = true;
    q.selectedIdx = optIdx;
    const selected = q.options?.[optIdx];
    q.correct = selected === q.correct_answer;

    if (q.correct) {
      this.quizScore++;
      this._toast('success', 'fa-check-circle', '✓ Correct! Well done!');
    } else {
      this._toast('info', 'fa-book-open', `✗ Incorrect — see explanation below`);
    }

    const sn = this._el('quizScoreNum') || this.el.quizScoreNum;
    if (sn) sn.textContent = this.quizScore;

    const oc = this._el(`quizOpts_${qIdx}`);
    if (oc) {
      oc.querySelectorAll('.quiz-opt-btn').forEach((btn, oi) => {
        btn.disabled = true;
        if (q.options[oi] === q.correct_answer) btn.classList.add('correct');
        else if (oi === optIdx && !q.correct)    btn.classList.add('wrong');
      });
    }

    const aa = this._el(`quizAns_${qIdx}`);
    if (aa) {
      aa.style.display = 'block';
      aa.innerHTML = `
        <div class="quiz-explanation ${q.correct ? 'correct' : 'incorrect'}">
          <div class="quiz-exp-header">
            <i class="fas ${q.correct ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <strong>${q.correct ? '✓ Correct!' : '✗ Incorrect'}</strong>
          </div>
          <div class="quiz-exp-label">Correct Answer: <strong>${this._esc(q.correct_answer)}</strong></div>
          <div class="quiz-exp-label">Explanation</div>
          <div class="quiz-exp-text">${this._renderMd(q.explanation || q.answer || '')}</div>
        </div>`;
      setTimeout(() => aa.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }

    const na = this._el(`quizNav_${qIdx}`);
    if (na) na.style.display = 'flex';
  }

  _quizAdvance(curr) {
    this.quizIdx = curr + 1;
    const qb = this._el('quizBody') || this.el.quizBody;
    if (!qb) return;
    if (this.quizIdx >= this.quizData.length) {
      qb.innerHTML = this._renderQuizResult();
    } else {
      qb.innerHTML = this._renderQuizQ(this.quizIdx);
      qb.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  _renderQuizResult() {
    const total = this.quizData.length;
    const score = this.quizScore;
    const pct   = Math.round((score / total) * 100);
    const emoji = pct >= 90 ? '🏆' : pct >= 75 ? '🎓' : pct >= 60 ? '📚' : pct >= 40 ? '💪' : '📖';
    const grade = pct >= 90 ? 'Outstanding!' : pct >= 75 ? 'Excellent!' : pct >= 60 ? 'Good Progress!' : pct >= 40 ? 'Keep Studying!' : 'More Practice Needed';
    const color = pct >= 75 ? '#00ff88' : pct >= 50 ? '#ffae00' : '#ff4444';

    if (score === total) this._confetti();

    return `
      <div class="quiz-result-wrap">
        <div class="quiz-result-score-wrap">
          <div class="quiz-result-emoji">${emoji}</div>
          <div class="quiz-result-big-score" style="color:${color}">
            ${score}<span class="quiz-result-denom"> / ${total}</span>
          </div>
          <div class="quiz-result-pct">${pct}% Correct</div>
          <div class="quiz-result-grade">${grade}</div>
        </div>
        <div class="quiz-result-stats">
          <div class="quiz-result-stat">
            <div class="quiz-result-stat-val" style="color:#00ff88">${score}</div>
            <div class="quiz-result-stat-lbl"><i class="fas fa-check-circle"></i> Correct</div>
          </div>
          <div class="quiz-result-stat">
            <div class="quiz-result-stat-val" style="color:#ff4444">${total - score}</div>
            <div class="quiz-result-stat-lbl"><i class="fas fa-times-circle"></i> Wrong</div>
          </div>
          <div class="quiz-result-stat">
            <div class="quiz-result-stat-val" style="color:#d4af37">${pct}%</div>
            <div class="quiz-result-stat-lbl"><i class="fas fa-percentage"></i> Score</div>
          </div>
        </div>
        <div class="quiz-result-actions">
          <button class="fc-btn primary" onclick="window._app._quizRestart()">
            <i class="fas fa-redo"></i> Try Again
          </button>
          <button class="fc-btn" onclick="window._app._quizToggleReview()">
            <i class="fas fa-eye"></i> <span id="quizReviewToggleLabel">Show Review</span>
          </button>
          <button class="fc-btn" onclick="window._app._openWizard()">
            <i class="fas fa-magic"></i> New Material
          </button>
        </div>
        <div id="quizReviewSection" style="display:none">
          <div class="quiz-review-list">
            ${this.quizData.map((q, i) => `
              <div class="quiz-review-item ${q.correct ? 'correct' : 'incorrect'}">
                <div class="quiz-review-hdr">
                  <span><i class="fas ${q.correct ? 'fa-check-circle' : 'fa-times-circle'}"
                           style="color:${q.correct ? '#00ff88' : '#ff4444'}"></i></span>
                  <span class="quiz-review-num">Q${i + 1}</span>
                  <span class="quiz-review-q">${this._esc(q.question?.slice(0, 80))}${q.question?.length > 80 ? '…' : ''}</span>
                </div>
                <div class="quiz-review-correct">✓ Correct: ${this._esc(q.correct_answer)}</div>
                ${!q.correct && q.selectedIdx >= 0 ? `<div class="quiz-review-wrong">✗ You answered: ${this._esc(q.options?.[q.selectedIdx] || 'Not answered')}</div>` : ''}
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  _quizToggleReview() {
    const rs = this._el('quizReviewSection') || this.el.quizReviewSection;
    const rl = this._el('quizReviewToggleLabel') || this.el.quizReviewToggleLabel;
    if (!rs) return;
    const hidden = rs.style.display === 'none';
    rs.style.display = hidden ? 'block' : 'none';
    if (rl) rl.textContent = hidden ? 'Hide Review' : 'Show Review';
  }

  _quizRestart() {
    this.quizScore = 0;
    this.quizIdx   = 0;
    this.quizData.forEach(q => { q.answered = false; q.correct = false; q.selectedIdx = -1; });
    const qb = this._el('quizBody') || this.el.quizBody;
    if (qb) qb.innerHTML = this._renderQuizQ(0);
    const sn = this._el('quizScoreNum') || this.el.quizScoreNum;
    if (sn) sn.textContent = '0';
  }

  // ── SUMMARY — BEAUTIFUL TL;DR ───────────────────────────────────────────────
  _buildSummaryHTML(data) {
    let h = '';
    if (data.ultra_long_notes) {
      const paragraphs = data.ultra_long_notes.split('\n\n');
      const tldr = paragraphs.find(p => p.includes('TL;DR') || p.includes('Summary') || p.includes('Executive')) || paragraphs[0] || '';
      h += `
        <div class="study-sec" id="sec-tldr">
          <div class="ss-hdr">
            <div class="ss-title"><i class="fas fa-bolt"></i> TL;DR — Executive Summary</div>
            <button class="ss-copy-btn" onclick="window._app._copyTxt(this.closest('.study-sec').querySelector('.summary-tldr-content').innerText)">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
          <div class="ss-body">
            <div class="summary-tldr-box">
              <div class="summary-tldr-icon"><i class="fas fa-align-left"></i></div>
              <div class="summary-tldr-content">${this._renderMd(tldr)}</div>
            </div>
          </div>
        </div>
        <div class="study-sec" id="sec-notes">
          <div class="ss-hdr">
            <div class="ss-title"><i class="fas fa-book-open"></i> Full Summary</div>
            <button class="ss-copy-btn" onclick="window._app._copyTxt(this.closest('.study-sec').querySelector('.md-content').innerText)">
              <i class="fas fa-copy"></i> Copy
            </button>
          </div>
          <div class="ss-body"><div class="md-content">${this._renderMd(data.ultra_long_notes)}</div></div>
        </div>`;
    }
    if (data.key_concepts?.length) {
      h += `<div class="study-sec">
        <div class="ss-hdr"><div class="ss-title"><i class="fas fa-list-check"></i> Key Points</div></div>
        <div class="ss-body">
          <div class="summary-points-list">
            ${data.key_concepts.map((c, i) => `
              <div class="summary-point">
                <div class="summary-point-num">${i + 1}</div>
                <div class="summary-point-text">${this._esc(c)}</div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
    }
    return h || this._buildNotesHTML(data);
  }

  _normalizeMindmapForUI(mm, fallbackTopic = 'Topic') {
    const palette = ['#00d4ff', '#bf00ff', '#00ff88', '#ffae00', '#d4af37', '#ff4444', '#e84393'];
    const raw = mm && typeof mm === 'object' ? mm : {};
    const central = typeof raw.central === 'string' && raw.central.trim()
      ? raw.central.trim()
      : fallbackTopic;

    const branches = (Array.isArray(raw.branches) ? raw.branches : []).map((branch, index) => {
      if (typeof branch === 'string') {
        const name = branch.trim();
        return name ? { name, color: palette[index % palette.length], items: [] } : null;
      }
      if (!branch || typeof branch !== 'object') return null;

      const name = [branch.name, branch.title, branch.branch, branch.label]
        .find(v => typeof v === 'string' && v.trim()) || `Branch ${index + 1}`;

      const itemsSource = Array.isArray(branch.items) ? branch.items
        : Array.isArray(branch.points) ? branch.points
        : Array.isArray(branch.children) ? branch.children
        : [];

      const items = itemsSource
        .map(item => {
          if (typeof item === 'string') return item.trim();
          if (item && typeof item === 'object') {
            const val = [item.text, item.name, item.label, item.value, item.title]
              .find(v => typeof v === 'string' && v.trim());
            return val ? val.trim() : '';
          }
          return '';
        })
        .filter(Boolean)
        .slice(0, 8);

      if (!name && !items.length) return null;
      return {
        name: String(name).trim(),
        color: typeof branch.color === 'string' && branch.color.trim() ? branch.color.trim() : palette[index % palette.length],
        items,
      };
    }).filter(Boolean);

    let connections = (Array.isArray(raw.connections) ? raw.connections : []).map((conn) => {
      if (!conn) return null;
      if (typeof conn === 'string') {
        const clean = conn.trim();
        if (!clean) return null;
        const match = clean.match(/(.+?)(?:↔|<->|->|—|-)\s*(.+?)(?::\s*(.+))?$/);
        if (!match) return null;
        return {
          from: match[1].trim(),
          to: match[2].trim(),
          description: (match[3] || 'These concepts are closely related within the topic.').trim(),
        };
      }
      if (typeof conn !== 'object') return null;
      const from = [conn.from, conn.source, conn.branch1, conn.a, conn.left]
        .find(v => typeof v === 'string' && v.trim());
      const to = [conn.to, conn.target, conn.branch2, conn.b, conn.right]
        .find(v => typeof v === 'string' && v.trim());
      const description = [conn.description, conn.relation, conn.reason, conn.note, conn.link, conn.why]
        .find(v => typeof v === 'string' && v.trim());
      if (!from || !to) return null;
      return {
        from: from.trim(),
        to: to.trim(),
        description: description ? description.trim() : 'These concepts are closely related within the topic.',
      };
    }).filter(conn => conn && conn.from && conn.to);

    if (!connections.length && branches.length >= 2) {
      connections = branches.slice(0, Math.min(branches.length - 1, 4)).map((branch, index) => ({
        from: branch.name,
        to: branches[index + 1].name,
        description: 'These ideas build on one another and should be revised together.',
      }));
    }

    return { central, branches, connections };
  }

  _renderMindmapConnections(connections) {
    if (!connections?.length) return '';
    return `
      <div class="mm-connections">
        <div class="mm-conn-title"><i class="fas fa-link"></i> Cross-Connections</div>
        <div class="mm-conn-list">
          ${connections.map(c => `
            <div class="mm-conn-item">
              <strong>${this._esc(c.from)}</strong> ↔ <strong>${this._esc(c.to)}</strong>
              <span class="mm-conn-desc">${this._esc(c.description || 'These concepts are closely related within the topic.')}</span>
            </div>`).join('')}
        </div>
      </div>`;
  }

  // ── MINDMAP — ONLY MINDMAP OUTPUT ──────────────────────────────────────────
  _buildMindmapHTML(data) {
    const topic = data.topic || 'Topic';
    const mm = this._normalizeMindmapForUI(data.mindmap, topic);

    if (mm.branches.length) {
      const branchHtml = mm.branches.map(b => `
        <div class="mm-branch" style="border-top:3px solid ${b.color || '#d4af37'}">
          <div class="mm-branch-hdr" style="color:${b.color || '#d4af37'}">
            <i class="fas fa-sitemap"></i> ${this._esc(b.name)}
          </div>
          <div class="mm-nodes-list">
            ${(b.items || []).map(item => `
              <div class="mm-node">
                <span class="mm-node-dot" style="background:${b.color || '#d4af37'}"></span>
                <span class="mm-node-text">${this._esc(item)}</span>
              </div>`).join('')}
          </div>
        </div>`).join('');

      return `
        <div class="study-sec" id="sec-mm">
          <div class="ss-hdr">
            <div class="ss-title"><i class="fas fa-project-diagram"></i> Visual Mind Map — ${this._esc(mm.central || topic)}</div>
            <span class="mm-meta-count">${mm.branches.length} branches · ${mm.connections?.length || 0} connections</span>
          </div>
          <div class="ss-body">
            <div class="mm-root"><i class="fas fa-brain"></i> ${this._esc(mm.central || topic)}</div>
            <div class="mm-branches">${branchHtml}</div>
            ${this._renderMindmapConnections(mm.connections)}
          </div>
        </div>
        ${data.key_concepts?.length ? this._secConcepts(data.key_concepts) : ''}
        ${data.key_tricks?.length ? this._secTricks(data.key_tricks) : ''}`;
    }

    const branches = [
      { name: 'Core Concepts',  items: data.key_concepts || [],            color: '#d4af37' },
      { name: 'Study Tricks',   items: data.key_tricks || [],              color: '#00ff88' },
      { name: 'Applications',   items: data.real_world_applications || [], color: '#00d4ff' },
      { name: 'Misconceptions', items: data.common_misconceptions || [],   color: '#ff4444' },
    ].filter(b => b.items.length > 0);

    const bh = branches.map(b => `
      <div class="mm-branch" style="border-top:3px solid ${b.color}">
        <div class="mm-branch-hdr" style="color:${b.color}">
          <i class="fas fa-sitemap"></i> ${this._esc(b.name)}
        </div>
        <div class="mm-nodes-list">
          ${b.items.slice(0, 6).map(item => `
            <div class="mm-node">
              <span class="mm-node-dot" style="background:${b.color}"></span>
              <span class="mm-node-text">${this._esc(String(item).slice(0, 120))}</span>
            </div>`).join('')}
        </div>
      </div>`).join('');

    const derivedConnections = branches.length >= 2
      ? branches.slice(0, Math.min(branches.length - 1, 3)).map((b, i) => ({
          from: b.name,
          to: branches[i + 1].name,
          description: 'These sections overlap and should be revised together.',
        }))
      : [];

    return `
      <div class="study-sec" id="sec-mm">
        <div class="ss-hdr">
          <div class="ss-title"><i class="fas fa-project-diagram"></i> Visual Mind Map — ${this._esc(topic)}</div>
        </div>
        <div class="ss-body">
          <div class="mm-root"><i class="fas fa-brain"></i> ${this._esc(topic)}</div>
          <div class="mm-branches">${bh || '<p style="color:rgba(255,255,255,.4);padding:16px">Mind map content generated…</p>'}</div>
          ${this._renderMindmapConnections(derivedConnections)}
        </div>
      </div>`;
  }

  // ── MEGA BUNDLE — ALL 5 TOOLS ────────────────────────────────────────────────
  _buildAllHTML(data) {
    const normalizedMM  = this._normalizeMindmapForUI(data.mindmap, data.topic || 'Topic');
    const hasFlashcards = data.flashcards?.length > 0;
    const hasQuiz       = data.quiz_questions?.length > 0;
    const hasMindmap    = normalizedMM.branches.length > 0;
    const hasNotes      = !!data.ultra_long_notes;

    let h = `<div class="mega-result-banner" style="background:linear-gradient(135deg,rgba(212,175,55,.12),rgba(191,0,255,.08));border:1px solid rgba(212,175,55,.25);border-radius:20px;padding:16px 24px;margin-bottom:24px;display:flex;flex-wrap:wrap;align-items:center;gap:12px">
      <span style="font-size:1.4rem">⚡</span>
      <span style="font-family:'Orbitron',sans-serif;font-size:.85rem;font-weight:700;color:#d4af37;letter-spacing:.06em">Mega Study Bundle — All 5 Tools Generated</span>
      <span class="mega-result-count" style="margin-left:auto;display:flex;flex-wrap:wrap;gap:8px">
        ${hasNotes       ? `<span style="padding:3px 12px;background:rgba(0,212,255,.1);border:1px solid rgba(0,212,255,.2);border-radius:20px;font-size:.7rem;color:#00d4ff">📚 Notes</span>` : ''}
        ${hasFlashcards  ? `<span style="padding:3px 12px;background:rgba(191,0,255,.1);border:1px solid rgba(191,0,255,.2);border-radius:20px;font-size:.7rem;color:#bf00ff">🃏 ${data.flashcards.length} Cards</span>` : ''}
        ${hasQuiz        ? `<span style="padding:3px 12px;background:rgba(0,255,136,.1);border:1px solid rgba(0,255,136,.2);border-radius:20px;font-size:.7rem;color:#00ff88">❓ ${data.quiz_questions.length} Qs</span>` : ''}
        ${hasMindmap     ? `<span style="padding:3px 12px;background:rgba(212,175,55,.1);border:1px solid rgba(212,175,55,.2);border-radius:20px;font-size:.7rem;color:#d4af37">🗺️ ${normalizedMM.branches.length} Branches</span>` : ''}
      </span>
    </div>`;

    // 1. NOTES
    if (data.ultra_long_notes) {
      h += `<div class="study-sec section-anchor mega-section" id="sec-notes">
        <div class="ss-hdr mega-hdr">
          <div class="ss-title"><span class="mega-num">1</span><i class="fas fa-book-open"></i> Comprehensive Notes</div>
          <button class="ss-copy-btn" onclick="window._app._copyTxt(this.closest('.study-sec').querySelector('.md-content').innerText)">
            <i class="fas fa-copy"></i> Copy
          </button>
        </div>
        <div class="ss-body"><div class="md-content">${this._renderMd(data.ultra_long_notes)}</div></div>
      </div>`;
    }

    // 2. FLASHCARDS (interactive)
    if (data.flashcards?.length) {
      this.fcCards   = data.flashcards;
      this.fcCurrent = 0;
      this.fcFlipped = false;
      h += `<div class="study-sec section-anchor mega-section" id="sec-fc">
        <div class="ss-hdr mega-hdr">
          <div class="ss-title"><span class="mega-num">2</span><i class="fas fa-layer-group"></i> Flashcards (${data.flashcards.length} cards)</div>
        </div>
        <div class="ss-body">${this._buildFcMode(data.flashcards)}</div>
      </div>`;
    }

    // 3. QUIZ (interactive)
    if (data.quiz_questions?.length) {
      this.quizData  = data.quiz_questions.map(q => ({ ...q, answered: false, correct: false, selectedIdx: -1 }));
      this.quizIdx   = 0;
      this.quizScore = 0;
      h += `<div class="study-sec section-anchor mega-section" id="sec-quiz">
        <div class="ss-hdr mega-hdr">
          <div class="ss-title"><span class="mega-num">3</span><i class="fas fa-question-circle"></i> Practice Quiz (${data.quiz_questions.length} questions)</div>
          <div class="quiz-score-display"><i class="fas fa-star"></i> <span id="quizScoreNum">0</span> / ${data.quiz_questions.length}</div>
        </div>
        <div class="ss-body" id="quizBody">${this._renderQuizQ(0)}</div>
      </div>`;
    }

    // 4. SUMMARY
    if (data.ultra_long_notes) {
      const tldr = data.ultra_long_notes.split('\n\n').find(p => p.includes('TL;DR') || p.includes('Summary')) || data.ultra_long_notes.split('\n\n')[0] || '';
      h += `<div class="study-sec section-anchor mega-section" id="sec-summary">
        <div class="ss-hdr mega-hdr">
          <div class="ss-title"><span class="mega-num">4</span><i class="fas fa-align-left"></i> Smart Summary</div>
        </div>
        <div class="ss-body">
          <div class="summary-tldr-box">
            <div class="summary-tldr-icon"><i class="fas fa-bolt"></i></div>
            <div class="summary-tldr-content">${this._renderMd(tldr)}</div>
          </div>
          ${data.key_concepts?.length ? `<div class="summary-points-list">${data.key_concepts.map((c, i) => `<div class="summary-point"><div class="summary-point-num">${i + 1}</div><div class="summary-point-text">${this._esc(c)}</div></div>`).join('')}</div>` : ''}
        </div>
      </div>`;
    }

    // 5. MIND MAP
    if (normalizedMM.branches.length) {
      const mm = normalizedMM;
      h += `<div class="study-sec section-anchor mega-section" id="sec-mm">
        <div class="ss-hdr mega-hdr">
          <div class="ss-title"><span class="mega-num">5</span><i class="fas fa-project-diagram"></i> Visual Mind Map</div>
          <span class="mm-meta-count">${mm.branches.length} branches · ${mm.connections?.length || 0} connections</span>
        </div>
        <div class="ss-body">
          <div class="mm-root"><i class="fas fa-brain"></i> ${this._esc(mm.central || data.topic || 'Topic')}</div>
          <div class="mm-branches">
            ${(mm.branches || []).map(b => `
              <div class="mm-branch" style="border-top:3px solid ${b.color || '#d4af37'}">
                <div class="mm-branch-hdr" style="color:${b.color || '#d4af37'}">
                  <i class="fas fa-sitemap"></i> ${this._esc(b.name)}
                </div>
                <div class="mm-nodes-list">
                  ${(b.items || []).map(item => `
                    <div class="mm-node">
                      <span class="mm-node-dot" style="background:${b.color || '#d4af37'}"></span>
                      <span class="mm-node-text">${this._esc(item)}</span>
                    </div>`).join('')}
                </div>
              </div>`).join('')}
          </div>
          ${this._renderMindmapConnections(mm.connections)}
        </div>
      </div>`;
    }

    // Supporting
    if (data.key_tricks?.length)              h += this._secTricks(data.key_tricks);
    if (data.practice_questions?.length)      h += this._secQA(data.practice_questions);
    if (data.real_world_applications?.length) h += this._secApps(data.real_world_applications);
    if (data.common_misconceptions?.length)   h += this._secMisc(data.common_misconceptions);

    return h;
  }

  // ─── REUSABLE SECTION BUILDERS ──────────────────────────────────────────────

  _secConcepts(arr) {
    return `<div class="study-sec section-anchor" id="sec-concepts">
      <div class="ss-hdr"><div class="ss-title"><i class="fas fa-lightbulb"></i> Key Concepts (${arr.length})</div></div>
      <div class="ss-body">
        <div class="concepts-grid">
          ${arr.map((c, i) => `
            <div class="concept-card">
              <div class="concept-num">${i + 1}</div>
              <div class="concept-text">${this._esc(c)}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  _secTricks(arr) {
    return `<div class="study-sec section-anchor" id="sec-tricks">
      <div class="ss-hdr"><div class="ss-title"><i class="fas fa-magic"></i> Study Tricks & Memory Aids</div></div>
      <div class="ss-body">
        <div class="tricks-list">
          ${arr.map(t => `
            <div class="trick-item">
              <div class="trick-icon"><i class="fas fa-magic"></i></div>
              <div class="trick-text">${this._esc(t)}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  _secQA(arr) {
    return `<div class="study-sec section-anchor" id="sec-qa">
      <div class="ss-hdr"><div class="ss-title"><i class="fas fa-pen-alt"></i> Practice Q&A (${arr.length})</div></div>
      <div class="ss-body">
        <div class="qa-list">
          ${arr.map((qa, i) => `
            <div class="qa-card">
              <div class="qa-head" onclick="this.nextElementSibling.classList.toggle('visible')">
                <div class="qa-num">${i + 1}</div>
                <div class="qa-q">${this._esc(qa.question)}</div>
                <button class="qa-toggle"><i class="fas fa-chevron-down"></i> Answer</button>
              </div>
              <div class="qa-answer">
                <div class="qa-albl"><i class="fas fa-check-circle"></i> Answer</div>
                <div class="qa-answer-inner">${this._renderMd(qa.answer)}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  _secApps(arr) {
    return `<div class="study-sec section-anchor" id="sec-apps">
      <div class="ss-hdr"><div class="ss-title"><i class="fas fa-globe"></i> Real-World Applications</div></div>
      <div class="ss-body">
        <div class="items-list">
          ${arr.map((a, i) => `
            <div class="list-item app">
              <i class="fas fa-globe li-ico"></i>
              <div class="li-text"><strong>${i + 1}.</strong> ${this._esc(a)}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  _secMisc(arr) {
    return `<div class="study-sec section-anchor" id="sec-misc">
      <div class="ss-hdr"><div class="ss-title"><i class="fas fa-exclamation-triangle"></i> Common Misconceptions</div></div>
      <div class="ss-body">
        <div class="items-list">
          ${arr.map(m => `
            <div class="list-item misc">
              <i class="fas fa-exclamation-triangle li-ico"></i>
              <div class="li-text">${this._esc(m)}</div>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  // ─── WORLD-CLASS PDF GENERATION ─────────────────────────────────────────────
  // Keep a PDF blob URL and expose a user-gesture-safe viewer action for iPhone/Safari.
  _rememberGeneratedPdf(doc, filename, sourceData = this.currentData) {
    try {
      const URLApi = window.URL || URL;
      if (!doc || !URLApi || typeof URLApi.createObjectURL !== 'function') {
        this._closePendingPdfWindow();
        return false;
      }
      let blob = null;
      try { blob = doc.output('blob'); } catch (e) {}
      if ((!blob || !blob.size) && typeof Blob === 'function') {
        try { blob = new Blob([doc.output('arraybuffer')], { type: 'application/pdf' }); } catch (e) {}
      }
      if (!blob || !blob.size) {
        this._closePendingPdfWindow();
        return false;
      }

      const previousUrl = this._lastPdfUrl;
      this._lastPdfUrl = URLApi.createObjectURL(blob);
      this._lastPdfFilename = filename || 'Savoiré AI study material.pdf';
      this._lastPdfData = sourceData;
      this._pdfOpenPreparing = false;
      if (previousUrl) window.setTimeout(() => { try { URLApi.revokeObjectURL(previousUrl); } catch (e) {} }, 300000);

      const pendingWindow = this._pendingPdfWindow;
      this._pendingPdfWindow = null;
      if (pendingWindow && !pendingWindow.closed) {
        try { pendingWindow.location.replace(this._lastPdfUrl); }
        catch (e) { try { pendingWindow.location.href = this._lastPdfUrl; } catch (ignore) {} }
      }

      const label = 'Open the latest PDF: ' + this._lastPdfFilename;
      const resultButton = document.getElementById('openPdfResultBtn');
      if (resultButton) {
        resultButton.title = 'Open the latest PDF in a new tab: ' + this._lastPdfFilename;
        resultButton.setAttribute('aria-label', label);
      }

      const toolbar = this.el.outToolbar || document.getElementById('outToolbar');
      if (!toolbar) return true;
      let button = document.getElementById('openPdfBtn');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.id = 'openPdfBtn';
        button.className = 'otb-btn otb-open-pdf';
        button.title = 'Open the most recently generated PDF';
        button.setAttribute('aria-label', 'Open the most recently generated PDF');
        const icon = document.createElement('i');
        icon.className = 'fas fa-arrow-up-right-from-square';
        icon.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.textContent = 'Open PDF';
        button.append(icon, text);
        button.addEventListener('click', e => { e.preventDefault(); this._openPdfAction(); });
      }
      const downloadButton = document.getElementById('pdfBtn');
      if (downloadButton && downloadButton.parentElement === toolbar) downloadButton.insertAdjacentElement('afterend', button);
      else if (button.parentElement !== toolbar) toolbar.appendChild(button);
      button.hidden = false;
      button.dataset.ready = 'true';
      button.title = 'Open the latest PDF in a new tab: ' + this._lastPdfFilename;
      button.setAttribute('aria-label', label);
      return true;
    } catch (err) {
      this._closePendingPdfWindow();
      console.warn('Could not prepare the PDF open action:', err);
      return false;
    }
  }

  _closePendingPdfWindow() {
    const pendingWindow = this._pendingPdfWindow;
    this._pendingPdfWindow = null;
    this._pdfOpenPreparing = false;
    try { if (pendingWindow && !pendingWindow.closed) pendingWindow.close(); } catch (e) {}
  }

  _openPdfAction() {
    if (!this.currentData) {
      this._toast('info', 'fa-info-circle', 'Generate study material first.');
      return;
    }
    if (this._pendingPdfWindow && this._pendingPdfWindow.closed) this._pendingPdfWindow = null;
    if (this._pdfOpenPreparing) {
      this._toast('info', 'fa-spinner fa-pulse', 'Your PDF is already being prepared.');
      return;
    }

    if (this._lastPdfUrl && this._lastPdfData === this.currentData) {
      let viewer = null;
      try { viewer = window.open(this._lastPdfUrl, '_blank'); } catch (e) {}
      if (viewer) { try { viewer.opener = null; } catch (e) {} return; }

      // Fallback for browsers that allow anchor navigation but return no WindowProxy.
      const link = document.createElement('a');
      link.href = this._lastPdfUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', 'Open ' + (this._lastPdfFilename || 'PDF'));
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    // Reserve the tab synchronously inside the tap; Safari blocks tabs opened after async PDF work.
    this._pdfOpenPreparing = true;
    let pendingWindow = null;
    try { pendingWindow = window.open('about:blank', '_blank'); } catch (e) {}
    if (pendingWindow && !pendingWindow.closed) {
      this._pendingPdfWindow = pendingWindow;
      try {
        pendingWindow.document.open();
        pendingWindow.document.write('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Preparing PDF</title></head><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;color:#e8eef8;font:600 16px system-ui,sans-serif"><main style="text-align:center;padding:24px">Preparing your PDF…<br><small style="display:block;margin-top:8px;opacity:.65">This tab will open the PDF when it is ready.</small></main></body></html>');
        pendingWindow.document.close();
      } catch (e) {}
    } else {
      this._toast('info', 'fa-info-circle', 'Preparing PDF. If Safari blocks the tab, tap Open PDF again when it is ready.');
    }
    this._downloadPDF();
  }

  _openGeneratedPdf() { return this._openPdfAction(); }

  async _downloadPDF(mode = null) {
    try {
    const data = this.currentData;
    if (!data) { this._toast('info', 'fa-info-circle', 'Generate some content first.'); return; }

    const hasLiveNotes = !!(data._live_notes_buffer && data._live_notes_buffer.length > 50);
    if (!mode && hasLiveNotes) {
      this._showDownloadChoiceModal();
      return;
    }

    if (typeof window.jspdf === 'undefined' || !window.jspdf?.jsPDF) {
      this._toast('info', 'fa-spinner fa-pulse', 'Loading PDF library…');
      await new Promise((resolve) => {
        const sc    = document.createElement('script');
        sc.src      = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        sc.onload   = resolve;
        sc.onerror  = () => { this._toast('error', 'fa-times', 'Could not load PDF library.'); resolve(); };
        document.head.appendChild(sc);
      });
      if (!window.jspdf?.jsPDF) { this._closePendingPdfWindow(); return; }
    }
    const fontData = await this._ensurePdfUnicodeFont();

    if (mode === 'live') {
      const liveData = {
        ...data,
        topic: `${data.topic || 'Study Material'} — Live Notes`,
        ultra_long_notes: data._live_notes_buffer || data.ultra_long_notes || '',
        flashcards: [],
        quiz_questions: [],
        mindmap: null,
        key_concepts: [],
        key_tricks: [],
        practice_questions: [],
        real_world_applications: [],
        common_misconceptions: [],
      };
      const packL = { labelOverride: 'Live Notes', fileSuffix: 'live_notes' };
      if (this._needsShapedPdf(liveData)) await this._generatePdfFromHtml(liveData, this.pdfTheme, packL);
      else this._generatePDF(liveData, this.pdfTheme, fontData, packL);
      return;
    }

    const pack = { labelOverride: 'Final Output', fileSuffix: 'final_output' };
    if (this._needsShapedPdf(data)) await this._generatePdfFromHtml(data, this.pdfTheme, pack);
    else this._generatePDF(data, this.pdfTheme, fontData, pack);
    } catch (err) {
      this._closePendingPdfWindow();
      console.error('PDF download failed', err);
      this._toast('error', 'fa-times', 'Download failed. Try again.');
    }
  }

  // Loads a Unicode font (Noto Sans — covers Latin + Cyrillic + Greek, so
  // Russian/European-language content actually renders) once, and caches it
  // on the instance. Falls back silently to jsPDF's built-in Latin-only
  // 'helvetica' if the font can't be fetched (e.g. offline).
  async _ensurePdfUnicodeFont() {
    if (this._pdfFontCache !== undefined) return this._pdfFontCache;
    try {
      this._toast('info', 'fa-spinner fa-pulse', 'Loading fonts…');
      const toBase64 = (buf) => {
        let binary = '';
        const bytes = new Uint8Array(buf);
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
          binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
        }
        return btoa(binary);
      };
      const FONT_URLS = [
        ['https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@main/fonts/NotoSansDevanagari/full/ttf/NotoSansDevanagari-Regular.ttf',
         'https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@main/fonts/NotoSansDevanagari/full/ttf/NotoSansDevanagari-Bold.ttf'],
        ['https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@main/fonts/NotoSans/full/ttf/NotoSans-Regular.ttf',
         'https://cdn.jsdelivr.net/gh/notofonts/notofonts.github.io@main/fonts/NotoSans/full/ttf/NotoSans-Bold.ttf'],
        ['https://cdn.jsdelivr.net/gh/openmaptiles/fonts@master/noto-sans/NotoSans-Regular.ttf',
         'https://cdn.jsdelivr.net/gh/openmaptiles/fonts@master/noto-sans/NotoSans-Bold.ttf'],
      ];
      let regRes, boldRes;
      for (const [ru, bu] of FONT_URLS) {
        const pair = await Promise.all([fetch(ru), fetch(bu)]);
        if (pair[0].ok && pair[1].ok) { regRes = pair[0]; boldRes = pair[1]; break; }
      }
      if (!regRes || !boldRes) throw new Error('font fetch failed');
      if (!regRes.ok || !boldRes.ok) throw new Error('font fetch failed');
      const [regBuf, boldBuf] = await Promise.all([regRes.arrayBuffer(), boldRes.arrayBuffer()]);
      this._pdfFontCache = { regular: toBase64(regBuf), bold: toBase64(boldBuf) };
    } catch (err) {
      console.warn('Unicode PDF font unavailable, falling back to Latin-only font:', err);
      this._pdfFontCache = null;
    }
    return this._pdfFontCache;
  }

  _showDownloadChoiceModal() {
    const existing = document.getElementById('downloadChoiceModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'downloadChoiceModal';
    modal.className = 'download-choice-overlay';
    modal.innerHTML = `
      <div class="download-choice-modal">
        <button class="download-choice-close" aria-label="Close" onclick="window._app?._closePendingPdfWindow(); document.getElementById('downloadChoiceModal')?.remove()">
          <i class="fas fa-times"></i>
        </button>
        <div class="download-choice-badge">PREMIUM DOWNLOAD</div>
        <h3>Choose what to download</h3>
        <p>Download the polished final output or the original live notes stream captured during generation.</p>
        <div class="download-choice-grid">
          <button class="download-choice-card final" onclick="document.getElementById('downloadChoiceModal')?.remove(); window._app._downloadPDF('final');">
            <div class="download-choice-icon"><i class="fas fa-gem"></i></div>
            <div class="download-choice-title">Final Output PDF</div>
            <div class="download-choice-desc">Beautiful formatted export with your polished result and premium layout.</div>
          </button>
          <button class="download-choice-card live" onclick="document.getElementById('downloadChoiceModal')?.remove(); window._app._downloadPDF('live');">
            <div class="download-choice-icon"><i class="fas fa-bolt"></i></div>
            <div class="download-choice-title">Live Notes PDF</div>
            <div class="download-choice-desc">Download the original live stream notes exactly as they were generated.</div>
          </button>
        </div>
      </div>`;
    modal.addEventListener('click', (e) => {
      if (e.target === modal) { this._closePendingPdfWindow(); modal.remove(); }
    });
    document.body.appendChild(modal);
  }


  _needsShapedPdf(data) {
    const blob = [data?.topic, data?.ultra_long_notes, data?._language, JSON.stringify(data?.flashcards||[]), JSON.stringify(data?.quiz_questions||[])].join(' ');
    return /[^\u0000-\u024F]/.test(blob);
  }

  async _loadHtml2Canvas() {
    if (window.html2canvas) return window.html2canvas;
    await new Promise((resolve, reject) => {
      const sc = document.createElement('script');
      sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      sc.onload = resolve; sc.onerror = reject;
      document.head.appendChild(sc);
    });
    return window.html2canvas;
  }

  async _generatePdfFromHtml(data, theme, options = {}) {
    this._toast('info', 'fa-spinner fa-pulse', 'Composing language-perfect PDF…');
    const h2c = await this._loadHtml2Canvas();
    const { jsPDF } = window.jspdf;
    const light = theme !== 'dark';
    const bg = light ? '#ffffff' : '#0b1020';
    const ink = light ? '#1a2030' : '#e8eef8';
    const muted = light ? '#5b6478' : '#9aa3b8';
    const gold = '#b8860b';
    const wrap = document.createElement('div');
    wrap.setAttribute('dir', /urdu|arabic|persian|farsi/i.test(String(data._language||'')) ? 'rtl' : 'ltr');
    wrap.style.cssText = `position:fixed;left:-16000px;top:0;width:794px;padding:48px 52px 64px;background:${bg};color:${ink};font-family:'Noto Sans Devanagari','Noto Naskh Arabic','Noto Sans',Inter,'Nirmala UI',serif;line-height:1.75;font-size:15px;z-index:-1;`;
    const topic = this._esc(data.topic || 'Study notes');
    const notes = this._renderMd(data.ultra_long_notes || '');
    let extra = '';
    if (data.mindmap?.branches?.length) {
      extra += `<h2 style="color:${gold};margin:28px 0 12px">Mind map</h2>` + data.mindmap.branches.map(b =>
        `<div style="border-left:4px solid ${b.color||gold};padding:10px 14px;margin:8px 0;background:${light?'#f6f7fb':'#151b2e'};border-radius:10px"><strong style="color:${b.color||gold}">${this._esc(b.name)}</strong><div>${(b.items||[]).map(i=>`• ${this._esc(i)}`).join('<br>')}</div></div>`
      ).join('');
    }
    if (data.flashcards?.length) {
      extra += `<h2 style="color:${gold};margin:28px 0 12px">Flashcards</h2>` + data.flashcards.map((c,i)=>
        `<p><strong>Q${i+1}.</strong> ${this._esc(c.front||c.question||'')}<br><span style="color:${muted}">${this._esc(c.back||c.answer||'')}</span></p>`
      ).join('');
    }
    wrap.innerHTML = `
      <div style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:${gold};margin-bottom:10px">SAVOIRÉ AI · STUDY PACK</div>
      <div style="font-size:28px;font-weight:800;line-height:1.2;margin-bottom:8px">${topic}</div>
      <div style="color:${muted};margin-bottom:22px">${this._esc(data._language||'')} · ${new Date().toLocaleDateString()} · Think less. Know more.</div>
      <div class="pdf-notes">${notes}</div>
      ${extra}
      <div style="margin-top:28px;font-size:12px;color:${muted}">Sooban Talha Technologies · savoireai.vercel.app</div>`;
    wrap.querySelectorAll('h1,h2,h3').forEach(h => { h.style.color = gold; h.style.margin = '1.1em 0 .4em'; });
    document.body.appendChild(wrap);
    try {
      try { await document.fonts.ready; } catch(e) {}
      await new Promise(r => setTimeout(r, 250));
      const canvas = await h2c(wrap, { scale: 2, backgroundColor: bg, useCORS: true, windowWidth: 794, onclone: (doc) => {
        const n = doc.createElement('link');
        n.rel = 'stylesheet';
        n.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap';
        doc.head.appendChild(n);
      }});
      const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
      const pageW = 210, pageH = 297;
      const imgW = pageW;
      const imgH = canvas.height * (pageW / canvas.width);
      const pageCanvas = document.createElement('canvas');
      const pagePxH = Math.floor(canvas.width * (pageH / pageW));
      pageCanvas.width = canvas.width;
      let y = 0, first = true;
      while (y < canvas.height - 4) {
        const slice = Math.min(pagePxH, canvas.height - y);
        pageCanvas.height = slice;
        const ctx = pageCanvas.getContext('2d');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, pageCanvas.width, slice);
        ctx.drawImage(canvas, 0, y, canvas.width, slice, 0, 0, canvas.width, slice);
        const img = pageCanvas.toDataURL('image/jpeg', 0.92);
        if (!first) doc.addPage();
        first = false;
        doc.addImage(img, 'JPEG', 0, 0, imgW, slice * (pageW / canvas.width));
        y += slice;
      }
      const safe = (data.topic || 'Study').replace(/[^\w\s]/g, '').replace(/\s+/g, '_').slice(0, 40);
      const filename = `SavoireAI_${safe}_${new Date().toISOString().slice(0,10)}_${options.fileSuffix||'notes'}.pdf`;
      doc.save(filename);
      this._rememberGeneratedPdf(doc, filename, data);
      this._toast('success', 'fa-file-pdf', `PDF ready — ${doc.getNumberOfPages()} pages. Tap Open PDF to view.`);
    } finally {
      wrap.remove();
    }
  }

  _generatePDF(data, theme = 'dark', fontData = null, options = {}) {
    const useDark = theme === 'dark';
    this._toast('info', 'fa-spinner fa-pulse', 'Building study PDF…');
    try {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });

      let FONT = 'helvetica';
      if (fontData) {
        try {
          doc.addFileToVFS('NotoSans-Regular.ttf', fontData.regular);
          doc.addFont('NotoSans-Regular.ttf', 'NotoSans', 'normal');
          doc.addFileToVFS('NotoSans-Bold.ttf', fontData.bold);
          doc.addFont('NotoSans-Bold.ttf', 'NotoSans', 'bold');
          FONT = 'NotoSans';
        } catch (e) { FONT = 'helvetica'; }
      }
      const setF = (bold, size) => {
        doc.setFont(FONT, bold ? 'bold' : 'normal');
        doc.setFontSize(size);
      };
      const clean = (s) => String(s == null ? '' : s)
        .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F]/gu, '')
        .replace(/[^\S\n]+/g, ' ')
        .replace(/[ \t]+\n/g, '\n')
        .trim();

      const PW = 210, PH = 297, ML = 18, MR = 18, CW = PW - ML - MR;
      const HEADER = 16, FOOTER = 14;
      const ink = useDark ? [232, 236, 245] : [28, 32, 44];
      const muted = useDark ? [150, 158, 176] : [90, 96, 112];
      const paper = useDark ? [12, 16, 28] : [255, 255, 255];
      const gold = useDark ? [212, 175, 55] : [140, 108, 20];
      const rule = useDark ? [50, 58, 78] : [220, 224, 232];
      const accent = useDark ? [34, 211, 238] : [14, 116, 180];
      const card = useDark ? [20, 26, 42] : [246, 247, 251];

      let Y = HEADER + 6;
      const bg = () => { doc.setFillColor(...paper); doc.rect(0, 0, PW, PH, 'F'); };

      const need = (h) => {
        if (Y + h > PH - FOOTER - 4) {
          doc.addPage();
          bg();
          Y = HEADER + 8;
        }
      };

      const para = (text, size, bold, color, indent = 0, lhMul = 0.42, gap = 2.2) => {
        const t = clean(text);
        if (!t) return;
        setF(bold, size);
        doc.setTextColor(...color);
        const lines = doc.splitTextToSize(t, CW - indent);
        const lh = size * lhMul;
        need(lines.length * lh + gap);
        doc.text(lines, ML + indent, Y);
        Y += lines.length * lh + gap;
      };

      const tCfg = options.labelOverride
        ? { sfpName: options.labelOverride }
        : (TOOL_CONFIG[this.tool] || TOOL_CONFIG.notes);
      const topic = clean(data.topic || 'Study notes').replace(/[A-Za-zÀ-ÿ]+/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
      const wc = this._wordCount(this._stripMd(data.ultra_long_notes || ''));

      // COVER
      bg();
      doc.setFillColor(...gold);
      doc.rect(0, 0, 8, PH, 'F');
      setF(true, 9);
      doc.setTextColor(...gold);
      doc.text('SAVOIRÉ AI  ·  STUDY PACK', ML + 6, 28);
      setF(true, 22);
      doc.setTextColor(...ink);
      const titleLines = doc.splitTextToSize(topic, CW - 10);
      doc.text(titleLines.slice(0, 4), ML + 6, 44);
      Y = 44 + titleLines.slice(0, 4).length * 9 + 8;
      setF(false, 11);
      doc.setTextColor(...muted);
      doc.text(`${tCfg.sfpName}   ·   ${data._language || 'English'}   ·   ${new Date().toLocaleDateString()}`, ML + 6, Y);
      Y += 14;
      setF(true, 14);
      doc.setTextColor(...gold);
      doc.text('Think less.  Know more.', ML + 6, Y);
      Y += 16;
      const stats = [
        ['Score', String(data.study_score || 96)],
        ['Words', `~${wc.toLocaleString()}`],
        ['Flashcards', String(data.flashcards?.length || 0)],
        ['Quiz', String(data.quiz_questions?.length || 0)],
      ];
      stats.forEach((st, i) => {
        const x = ML + 6 + (i % 2) * 85;
        const y = Y + Math.floor(i / 2) * 22;
        doc.setFillColor(...card);
        doc.roundedRect(x, y, 78, 18, 2, 2, 'F');
        setF(true, 12); doc.setTextColor(...gold);
        doc.text(st[1], x + 8, y + 8);
        setF(false, 7.5); doc.setTextColor(...muted);
        doc.text(st[0].toUpperCase(), x + 8, y + 14);
      });
      Y += 56;
      para(data.curriculum_alignment || 'Personal study dossier. Verify facts against your syllabus.', 10, false, muted);
      setF(false, 8);
      doc.setTextColor(...muted);
      doc.text('Sooban Talha Technologies  ·  savoireai.vercel.app', ML + 6, PH - 22);

      const stripMdInline = (t) => clean(t)
        .replace(/\*\*\*(.+?)\*\*\*/g, '$1')
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .replace(/\*(.+?)\*/g, '$1')
        .replace(/`(.+?)`/g, '$1')
        .replace(/_{1,2}(.+?)_{1,2}/g, '$1');

      const renderNotes = (raw) => {
        if (!raw) return;
        doc.addPage(); bg(); Y = HEADER + 8;
        setF(true, 11); doc.setTextColor(...gold);
        doc.text('STUDY NOTES', ML, Y);
        doc.setDrawColor(...gold); doc.setLineWidth(0.5);
        doc.line(ML, Y + 2.5, ML + 28, Y + 2.5);
        Y += 10;

        const src = String(raw).replace(/\r\n/g, '\n');
        for (let rawLine of src.split('\n')) {
          let line = rawLine.replace(/\t/g, ' ').replace(/^\uFEFF/, '');
          const tr = line.trim();
          if (!tr) { Y += 2.6; continue; }

          const hMatch = tr.match(/^(#{1,6})\s*(.+)$/);
          if (hMatch) {
            const lv = hMatch[1].length;
            const txt = stripMdInline(hMatch[2]);
            Y += lv <= 2 ? 5 : 3;
            if (lv === 1) para(txt, 14, true, gold, 0, 0.48, 3.5);
            else if (lv === 2) para(txt, 12, true, accent, 0, 0.46, 3);
            else para(txt, 11, true, ink, 0, 0.44, 2.4);
            continue;
          }
          if (/^(-|\*|•|–|—)\s+/.test(tr)) {
            const txt = stripMdInline(tr.replace(/^(-|\*|•|–|—)\s+/, ''));
            doc.setFillColor(...gold);
            need(8);
            doc.circle(ML + 1.8, Y - 1.2, 0.85, 'F');
            para(txt, 10.5, false, ink, 6, 0.42, 1.8);
            continue;
          }
          const nMatch = tr.match(/^(\d+)[.)]\s+(.+)$/);
          if (nMatch) {
            setF(true, 10.5); doc.setTextColor(...gold);
            need(8);
            doc.text(`${nMatch[1]}.`, ML, Y);
            para(stripMdInline(nMatch[2]), 10.5, false, ink, 8, 0.42, 1.8);
            continue;
          }
          if (tr.startsWith('>')) {
            para(stripMdInline(tr.replace(/^>\s*/, '')), 10, false, muted, 6, 0.42, 2.5);
            continue;
          }
          if (/^(-{3,}|\*{3,}|_{3,})$/.test(tr)) {
            need(6);
            doc.setDrawColor(...rule); doc.setLineWidth(0.2);
            doc.line(ML, Y, PW - MR, Y);
            Y += 5;
            continue;
          }
          if (tr.startsWith('```')) continue;
          para(stripMdInline(tr), 10.5, false, ink, 0, 0.43, 2.4);
        }
      };

      renderNotes(data.ultra_long_notes);

      if (data.key_concepts?.length) {
        need(20);
        Y += 4;
        setF(true, 11); doc.setTextColor(...gold);
        doc.text('KEY CONCEPTS', ML, Y); Y += 8;
        data.key_concepts.slice(0, 18).forEach((c, i) => {
          need(16);
          doc.setFillColor(...card);
          doc.roundedRect(ML, Y - 4, CW, 13, 1.8, 1.8, 'F');
          setF(true, 9); doc.setTextColor(...gold);
          doc.text(String(i + 1).padStart(2, '0'), ML + 4, Y + 3);
          setF(false, 9); doc.setTextColor(...ink);
          const ls = doc.splitTextToSize(clean(c).slice(0, 220), CW - 16);
          doc.text(ls.slice(0, 2), ML + 14, Y + 3);
          Y += 15;
        });
      }

      if (data.flashcards?.length) {
        doc.addPage(); bg(); Y = HEADER + 8;
        setF(true, 11); doc.setTextColor(...gold);
        doc.text('FLASHCARDS', ML, Y); Y += 10;
        data.flashcards.forEach((fc, i) => {
          need(30);
          doc.setFillColor(...card);
          doc.roundedRect(ML, Y, CW, 26, 2, 2, 'F');
          setF(true, 7.5); doc.setTextColor(...gold);
          doc.text(`CARD ${i + 1}`, ML + 5, Y + 6);
          setF(true, 10); doc.setTextColor(...ink);
          const q = doc.splitTextToSize(clean(fc.front || fc.question || ''), CW - 12);
          doc.text(q.slice(0, 2), ML + 5, Y + 12);
          setF(false, 9); doc.setTextColor(...muted);
          const a = doc.splitTextToSize(stripMdInline(fc.back || fc.answer || ''), CW - 12);
          doc.text(a.slice(0, 2), ML + 5, Y + 20);
          Y += 30;
        });
      }

      if (data.quiz_questions?.length) {
        doc.addPage(); bg(); Y = HEADER + 8;
        setF(true, 11); doc.setTextColor(...gold);
        doc.text('PRACTICE QUIZ', ML, Y); Y += 10;
        const letters = ['A', 'B', 'C', 'D', 'E'];
        data.quiz_questions.forEach((q, i) => {
          need(22);
          para(`Q${i + 1}.  ${clean(q.question)}`, 10.5, true, ink, 0, 0.42, 2);
          (q.options || []).forEach((opt, oi) => {
            const ok = opt === q.correct_answer;
            para(`${letters[oi]}.  ${clean(opt)}${ok ? '   (correct)' : ''}`, 9.5, ok, ok ? accent : ink, 6, 0.4, 1.4);
          });
          if (q.explanation) para('Note: ' + stripMdInline(String(q.explanation).slice(0, 260)), 8.5, false, muted, 6, 0.4, 4);
        });
      }

      if (data.mindmap?.branches?.length) {
        doc.addPage(); bg(); Y = HEADER + 8;
        setF(true, 11); doc.setTextColor(...gold);
        doc.text('MIND MAP', ML, Y); Y += 10;
        para(data.mindmap.central || topic, 12, true, ink);
        data.mindmap.branches.forEach((b) => {
          para(b.name, 11, true, gold);
          (b.items || []).slice(0, 8).forEach((item) => {
            doc.setFillColor(...gold);
            need(7);
            doc.circle(ML + 2, Y - 1.2, 0.8, 'F');
            para(String(item), 9.5, false, ink, 7, 0.4, 1.4);
          });
          Y += 2;
        });
      }

      const total = doc.getNumberOfPages();
      for (let i = 1; i <= total; i++) {
        doc.setPage(i);
        doc.setFillColor(...paper);
        doc.rect(0, PH - FOOTER, PW, FOOTER, 'F');
        doc.setDrawColor(...gold);
        doc.setLineWidth(0.5);
        doc.line(ML, PH - FOOTER + 1, PW - MR, PH - FOOTER + 1);
        if (i > 1) {
          doc.setFillColor(...paper);
          doc.rect(0, 0, PW, HEADER, 'F');
          doc.line(ML, HEADER - 2, PW - MR, HEADER - 2);
          setF(true, 7.5); doc.setTextColor(...gold);
          doc.text('SAVOIRÉ AI', ML, 10);
          setF(false, 7.5); doc.setTextColor(...muted);
          doc.text(topic.slice(0, 48), PW - MR, 10, { align: 'right' });
        }
        setF(false, 7.5); doc.setTextColor(...muted);
        doc.text('Think less. Know more.', ML, PH - 6);
        doc.text(`${i} / ${total}`, PW - MR, PH - 6, { align: 'right' });
      }

      const safeName = topic.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_').slice(0, 40);
      const dateStr = new Date().toISOString().slice(0, 10);
      const suffix = options.fileSuffix ? `_${options.fileSuffix}` : `_${useDark ? 'dark' : 'light'}`;
      const filename = `SavoireAI_${safeName}_${dateStr}${suffix}.pdf`;
      doc.save(filename);
      this._rememberGeneratedPdf(doc, filename, data);
      this._toast('success', 'fa-file-pdf', `PDF ready — ${total} pages. Tap Open PDF to view.`);
    } catch (err) {
      this._closePendingPdfWindow();
      console.error('PDF error:', err);
      this._toast('error', 'fa-times', `PDF failed: ${(err.message || 'unknown error').slice(0, 60)}`);
    }
  }

  // ─── COPY / SAVE / SHARE / CLEAR ────────────────────────────────────────────

  _copyResult() {
    if (!this.currentData) { this._toast('info', 'fa-info-circle', 'Nothing to copy.'); return; }
    const parts = [];
    if (this.currentData.topic)            parts.push(`# ${this.currentData.topic}\n`);
    if (this.currentData.ultra_long_notes) parts.push(this._stripMd(this.currentData.ultra_long_notes));
    if (this.currentData.key_concepts?.length) {
      parts.push('\n\n## Key Concepts\n' + this.currentData.key_concepts.map((c, i) => `${i+1}. ${c}`).join('\n'));
    }
    if (this.currentData.flashcards?.length) {
      parts.push('\n\n## Flashcards\n' + this.currentData.flashcards.map((c, i) => `Q${i+1}: ${c.front||c.question}\nA: ${c.back||c.answer}`).join('\n\n'));
    }
    if (this.currentData.quiz_questions?.length) {
      parts.push('\n\n## Quiz\n' + this.currentData.quiz_questions.map((q, i) => `Q${i+1}: ${q.question}\nAnswer: ${q.correct_answer}`).join('\n\n'));
    }
    parts.push(`\n\n---\nGenerated by ${SAVOIRÉ.BRAND} | ${SAVOIRÉ.DEVELOPER} | ${SAVOIRÉ.DEVSITE}`);
    navigator.clipboard.writeText(parts.join('\n'))
      .then(() => this._toast('success', 'fa-check', 'Copied to clipboard!'))
      .catch(() => {
        const ta = document.createElement('textarea');
        ta.value = parts.join('\n');
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); document.body.removeChild(ta);
        this._toast('success', 'fa-check', 'Copied!');
      });
  }

  _copyTxt(text) {
    navigator.clipboard.writeText(text || '')
      .then(() => this._toast('success', 'fa-check', 'Section copied!'))
      .catch(() => this._toast('error', 'fa-times', 'Copy failed.'));
  }

  // ── LIVE NOTES MODAL ───────────────────────────────────────────
  _closeLiveNotesModal() {
    const modal = document.getElementById('liveNotesModal');
    if (modal) { modal.style.display = 'none'; modal.classList.remove('open'); }
  }

  _showLiveNotesModal() {
    const notes = this.currentData?._live_notes_buffer || this.currentData?.ultra_long_notes || '';
    if (!notes || notes.length < 10) { this._toast('info', 'fa-info-circle', 'No live notes available yet.'); return; }

    let modal = document.getElementById('liveNotesModal');
    if (modal) modal.remove();
    modal = document.createElement('div');
    modal.id = 'liveNotesModal';
    modal.className = 'modal-overlay open';
    modal.style.cssText = 'display:flex;align-items:center;justify-content:center;position:fixed;inset:0;z-index:50000;background:rgba(0,0,0,.72);padding:16px;pointer-events:auto';
    modal.innerHTML = `
      <div class="live-notes-modal-box" style="pointer-events:auto;width:min(860px,100%);max-height:82dvh;overflow:hidden;display:flex;flex-direction:column;background:#0b0d12;border-radius:22px;border:1px solid rgba(255,255,255,.12)">
        <div style="display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid rgba(255,255,255,.08);flex:none">
          <i class="fas fa-bolt" style="color:#00ff88"></i>
          <span style="font-weight:800;color:#00ff88">Live Notes</span>
          <button type="button" id="lnClose" style="margin-left:auto;pointer-events:auto;cursor:pointer;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#fff;padding:8px 14px;border-radius:10px;font-weight:700">✕ Close</button>
        </div>
        <div id="liveNotesContent" style="flex:1;overflow-y:auto;padding:20px 24px;line-height:1.7;scrollbar-color:rgba(34,211,238,.35) transparent"></div>
        <div style="padding:12px 20px;border-top:1px solid rgba(255,255,255,.06);display:flex;gap:8px;flex-wrap:wrap;flex:none">
          <button type="button" id="lnCopy" style="pointer-events:auto;cursor:pointer;background:rgba(0,255,136,.12);border:1px solid rgba(0,255,136,.35);color:#00ff88;padding:10px 16px;border-radius:10px;font-weight:800"><i class="fas fa-copy"></i> Copy Live Notes</button>
          <button type="button" id="lnDl" style="pointer-events:auto;cursor:pointer;background:linear-gradient(135deg,#f0d27a,#d4af37);border:0;color:#140f00;padding:10px 16px;border-radius:10px;font-weight:800"><i class="fas fa-file-pdf"></i> Download Live Notes</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const contentEl = document.getElementById('liveNotesContent');
    if (contentEl) contentEl.innerHTML = this._renderMd(notes);
    const close = () => this._closeLiveNotesModal();
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.getElementById('lnClose')?.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); close(); });
    document.getElementById('lnCopy')?.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      this._copyTxt(contentEl ? contentEl.innerText : notes);
    });
    document.getElementById('lnDl')?.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      close();
      this._downloadPDF('live');
    });
  }

  _showLiveNotesNudge() {
    if (!this.currentData?._live_notes_buffer || this.currentData._live_notes_buffer.length < 10) return;
    const existing = document.getElementById('liveNotesNudge');
    if (existing) existing.remove();

    const nudge = document.createElement('div');
    nudge.id = 'liveNotesNudge';
    nudge.className = 'live-notes-nudge';
    nudge.innerHTML = `
      <div class="live-notes-nudge-copy">
        <div class="live-notes-nudge-title"><i class="fas fa-bolt"></i> View Live Notes Also</div>
        <div class="live-notes-nudge-sub">Open the original live stream notes captured during generation.</div>
      </div>
      <div class="live-notes-nudge-actions">
        <button class="live-notes-nudge-btn" onclick="window._app._showLiveNotesModal(); document.getElementById('liveNotesNudge')?.remove();">View Live Notes</button>
        <button class="live-notes-nudge-close" onclick="document.getElementById('liveNotesNudge')?.remove();">✕</button>
      </div>`;
    document.body.appendChild(nudge);
    setTimeout(() => nudge.classList.add('visible'), 40);
    setTimeout(() => {
      if (nudge.parentNode) {
        nudge.classList.remove('visible');
        setTimeout(() => nudge.parentNode && nudge.remove(), 300);
      }
    }, 18000);
  }

  _saveNote() {
    if (!this.currentData) { this._toast('info', 'fa-info-circle', 'Nothing to save.'); return; }
    if (this.saved.find(s => s.topic === this.currentData.topic && s.tool === this.tool)) {
      this._toast('info', 'fa-star', 'Already saved!'); return;
    }
    if (this.saved.length > 30) {
      this.saved = this.saved.slice(0, 30);
      this._save('sv_saved', this.saved);
    }
    const note = {
      id:      this._genId(),
      topic:   this.currentData.topic || 'Untitled',
      tool:    this.tool,
      data:    this.currentData,
      savedAt: Date.now(),
    };
    this.saved.unshift(note);
    if (this.saved.length > 30) this.saved = this.saved.slice(0, 30);
    this._save('sv_saved', this.saved);
    this._updateAllStats();
    this._renderSidebarSaved();
    this._renderSavedModal();
    this._toast('success', 'fa-star', 'Saved to your library!');
    try { this._saveSavedToCloud(note); } catch(e){}
  }

  _shareResult() {
    if (!this.currentData) { this._toast('info', 'fa-info-circle', 'Nothing to share.'); return; }
    const sd = {
      title: `${this.currentData.topic||'Study Notes'} — ${SAVOIRÉ.BRAND}`,
      text:  `My study notes on "${this.currentData.topic}" — generated with ${SAVOIRÉ.BRAND}`,
      url:   `https://${SAVOIRÉ.WEBSITE}`,
    };
    if (navigator.share) {
      navigator.share(sd).catch(() => this._fallbackShare(sd));
    } else {
      this._fallbackShare(sd);
    }
  }

  _fallbackShare(sd) {
    navigator.clipboard.writeText(`${sd.title}\n${sd.url}`)
      .then(() => this._toast('success', 'fa-link', 'Link copied to clipboard!'))
      .catch(() => this._toast('info', 'fa-info-circle', `Share: ${SAVOIRÉ.WEBSITE}`));
  }

  _clearOutput() {
    if (!this.currentData) { this._showState('empty'); this._showToolbar(false); return; }
    this._confirm('Clear the current output?', () => {
      this.currentData = null;
      this._showState('empty');
      this.fcCards  = [];
      this.quizData = [];
      if (this.el.resultArea) this.el.resultArea.innerHTML = '';
      this._showToolbar(false);
      this._toast('info', 'fa-trash', 'Output cleared.');
    });
  }

  // ─── HISTORY & SAVED ─────────────────────────────────────────────────────────

  _histKey(h) {
    return `${String(h.tool||'notes')}|${String(h.topic||'').trim().toLowerCase()}`;
  }

  _dedupeHistory() {
    const seen = new Set();
    const next = [];
    for (const h of (this.history || []).sort((a,b)=>(b.ts||0)-(a.ts||0))) {
      const k = this._histKey(h);
      if (seen.has(k)) continue;
      seen.add(k);
      next.push(h);
    }
    this.history = next.slice(0, 30);
    this._save('sv_history', this.history);
  }

  _addHistory(item) {
    const old = this.history.filter(h => this._histKey(h) === this._histKey(item));
    this.history = this.history.filter(h => this._histKey(h) !== this._histKey(item));
    this.history.unshift(item);
    if (this.history.length > 30) this.history = this.history.slice(0, 30);
    this._save('sv_history', this.history);
    this._renderSidebarHistory();
    this._updateAllStats();
    try {
      this._saveHistoryToCloud(item);
      old.forEach(o => { if (o.id && o.id !== item.id) this._deleteHistoryFromCloud(o.id); });
    } catch(e){}
  }

  _renderSidebarHistory() {
    if (!this.el.lpHistList) return;
    const ICONS = { notes:'fa-book-open', flashcards:'fa-layer-group', quiz:'fa-question-circle', summary:'fa-align-left', mindmap:'fa-project-diagram', all:'fa-bolt' };
    if (!this.history.length) {
      this.el.lpHistList.innerHTML = '<div class="lp-hist-empty">No history yet — start studying!</div>';
      return;
    }
    this.el.lpHistList.innerHTML = this.history.slice(0, 6).map(h => `
      <div class="lp-hist-item" onclick="window._app._loadHistory('${h.id}')">
        <i class="fas ${ICONS[h.tool]||'fa-book'} lp-hist-icon"></i>
        <div class="lp-hist-body">
          <div class="lp-hist-topic">${this._esc(h.topic||'Untitled')}</div>
          <div class="lp-hist-time">${this._relTime(h.ts)}</div>
        </div>
        <button class="lp-hist-delete" onclick="event.stopPropagation();window._app._delHistory('${h.id}')" aria-label="Delete">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join('');
  }

  _renderSidebarSaved() {
    if (!this.el.lpSavedList) return;
    const ICONS = { notes:'fa-book-open', flashcards:'fa-layer-group', quiz:'fa-question-circle', summary:'fa-align-left', mindmap:'fa-project-diagram', all:'fa-bolt' };
    if (!this.saved.length) {
      this.el.lpSavedList.innerHTML = '<div class="lp-hist-empty">No saved notes yet.</div>';
      return;
    }
    this.el.lpSavedList.innerHTML = this.saved.slice(0, 5).map(s => `
      <div class="lp-hist-item" onclick="window._app._loadSaved('${s.id}')">
        <i class="fas ${ICONS[s.tool]||'fa-star'} lp-hist-icon"></i>
        <div class="lp-hist-body">
          <div class="lp-hist-topic">${this._esc(s.topic||'Untitled')}</div>
          <div class="lp-hist-time">${this._relTime(s.savedAt)}</div>
        </div>
        <button class="lp-hist-delete" onclick="event.stopPropagation();window._app._delSaved('${s.id}')" aria-label="Delete">
          <i class="fas fa-times"></i>
        </button>
      </div>`).join('');
  }

  _openHistModal()   { this._renderHistModal(); this._openModal('histModal'); }

  _renderHistModal(filter='all', query='') {
    if (!this.el.histList) return;
    const ICONS = { notes:'fa-book-open', flashcards:'fa-layer-group', quiz:'fa-question-circle', summary:'fa-align-left', mindmap:'fa-project-diagram', all:'fa-bolt' };
    let filt = this.history;
    if (filter !== 'all') filt = filt.filter(h => h.tool === filter);
    if (query)            filt = filt.filter(h => (h.topic||'').toLowerCase().includes(query.toLowerCase()));

    if (!filt.length) {
      this.el.histList.innerHTML = '';
      if (this.el.histEmpty) this.el.histEmpty.style.display = 'flex';
      return;
    }
    if (this.el.histEmpty) this.el.histEmpty.style.display = 'none';

    const groups = {};
    filt.forEach(h => { const g = this._dateGroup(h.ts); if (!groups[g]) groups[g] = []; groups[g].push(h); });

    this.el.histList.innerHTML = Object.entries(groups).map(([g, items]) =>
      `<div class="hist-group-lbl">${g}</div>
       ${items.map(h => `
         <div class="hist-item" onclick="window._app._loadHistory('${h.id}')">
           <div class="hist-tool-av" ${h.tool==='all'?'style="color:#d4af37;background:rgba(212,175,55,.1)"':''}>
             <i class="fas ${ICONS[h.tool]||'fa-book'}"></i>
           </div>
           <div class="hist-info">
             <div class="hist-topic">${this._esc((h.topic||'').slice(0,65))}</div>
             <div class="hist-meta">
               <span class="hist-tag">${h.tool}</span>
               <span class="hist-time">${this._relTime(h.ts)}</span>
             </div>
           </div>
           <div class="hist-acts">
             <button class="hist-del" onclick="event.stopPropagation();window._app._delHistory('${h.id}')">
               <i class="fas fa-trash"></i>
             </button>
           </div>
         </div>`).join('')}`
    ).join('');
  }

  _loadHistory(id)   { const h = this.history.find(x=>x.id===id); if(!h?.data)return; this._closeModal('histModal'); this.currentData=h.data; this.tool=h.tool||'notes'; this._renderResult(h.data); this._showToolbar(true); this._toast('info','fa-history',`Loaded: ${(h.topic||'').slice(0,40)}`); }
  _delHistory(id)    { this.history=this.history.filter(x=>x.id!==id); this._save('sv_history',this.history); this._renderSidebarHistory(); this._updateAllStats(); this._renderHistModal(); try { this._deleteHistoryFromCloud(id); } catch(e){} }
  _openSavedModal()  { this._renderSavedModal(); this._openModal('savedModal'); }

  _renderSavedModal() {
    if (!this.el.savedList) return;
    if (this.el.savedCount) this.el.savedCount.textContent = `${this.saved.length} note${this.saved.length!==1?'s':''}`;
    if (!this.saved.length) {
      this.el.savedList.innerHTML = '';
      if (this.el.savedEmpty) this.el.savedEmpty.style.display = 'flex';
      return;
    }
    if (this.el.savedEmpty) this.el.savedEmpty.style.display = 'none';
    const ICONS = { notes:'fa-book-open', flashcards:'fa-layer-group', quiz:'fa-question-circle', summary:'fa-align-left', mindmap:'fa-project-diagram', all:'fa-bolt' };
    this.el.savedList.innerHTML = this.saved.map(s => `
      <div class="hist-item" onclick="window._app._loadSaved('${s.id}')">
        <div class="hist-tool-av" style="color:#d4af37;background:rgba(212,175,55,.1)">
          <i class="fas ${ICONS[s.tool]||'fa-star'}"></i>
        </div>
        <div class="hist-info">
          <div class="hist-topic">${this._esc((s.topic||'').slice(0,65))}</div>
          <div class="hist-meta">
            <span class="hist-tag">${s.tool}</span>
            <span class="hist-time">Saved ${this._relTime(s.savedAt)}</span>
          </div>
        </div>
        <div class="hist-acts">
          <button class="hist-del" onclick="event.stopPropagation();window._app._delSaved('${s.id}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>`).join('');
  }

  _loadSaved(id)    { const s=this.saved.find(x=>x.id===id); if(!s?.data)return; this._closeModal('savedModal'); this.currentData=s.data; this.tool=s.tool||'notes'; this._renderResult(s.data); this._showToolbar(true); this._toast('success','fa-star','Loaded saved note!'); }
  _delSaved(id)     { this.saved=this.saved.filter(x=>x.id!==id); this._save('sv_saved',this.saved); this._updateAllStats(); this._renderSavedModal(); this._renderSidebarSaved(); try { this._deleteSavedFromCloud(id); } catch(e){} }

  // ─── SETTINGS ────────────────────────────────────────────────────────────────

  _openSettingsModal() {
    if (this.el.nameInput) this.el.nameInput.value = this.userName;
    if (this.el.defaultLangSel) this.el.defaultLangSel.value = this.prefs.defaultLanguage || 'English';

    const theme = document.documentElement.dataset.theme || 'dark';
    this._qsa('[data-theme-btn]').forEach(b => b.classList.toggle('active', b.dataset.themeBtn === theme));

    const pdft = this.pdfTheme || 'dark';
    this._qsa('[data-pdf-theme]').forEach(b => b.classList.toggle('active', b.dataset.pdfTheme === pdft));

    const fs = document.documentElement.dataset.font || 'small';
    this._qsa('.font-sz').forEach(b => b.classList.toggle('active', b.dataset.size === fs));

    if (this.el.dsStats) {
      const kb = Math.round((JSON.stringify(this.history).length + JSON.stringify(this.saved).length) / 1024);
      const best = this.streak.bestStreak || this.streak.count || 0;
      const streakCount = this.streak.count || 0;
      const balance = (window.PAID_TOKENS?.remaining ?? window.PAID_REMAINING ?? 0);
      this.el.dsStats.innerHTML = `
        <div class="ds-stat"><span class="ds-val">${this.history.length}</span><div class="ds-lbl">History</div></div>
        <div class="ds-stat"><span class="ds-val">${this.saved.length}</span><div class="ds-lbl">Saved</div></div>
        <div class="ds-stat"><span class="ds-val">${this.sessions}</span><div class="ds-lbl">Sessions</div></div>
        <div class="ds-stat"><span class="ds-val">${kb}KB</span><div class="ds-lbl">Storage</div></div>
        <div class="ds-stat"><span class="ds-val">${this.totalWords.toLocaleString()}</span><div class="ds-lbl">Words</div></div>
        <div class="ds-stat"><span class="ds-val">${streakCount}</span><div class="ds-lbl">Streak</div></div>
        <div class="ds-stat"><span class="ds-val">${best}</span><div class="ds-lbl">Best</div></div>
        <div class="ds-stat"><span class="ds-val" style="color:#f0d383">${balance.toLocaleString()}</span><div class="ds-lbl">Credits</div></div>`;
    }

    this._renderAvatarPickerInSettings();
    this._openModal('settingsModal');
  }

  _renderAvatarPickerInSettings() {
    const container = this._el('avatarPickerSettings');
    if (!container) return;
    container.innerHTML = `
      <div style="margin-bottom:8px;font-size:.75rem;color:#00d4ff;text-transform:uppercase;letter-spacing:.06em">Choose Emoji</div>
      <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:12px">
        ${AVATAR_EMOJIS.map((emoji, i) => `
          <button style="width:36px;height:36px;border-radius:50%;border:2px solid ${i===this.avatarEmojiIdx?'#d4af37':'rgba(255,255,255,.1)'};background:rgba(255,255,255,.05);font-size:1.1rem;cursor:pointer;transition:all .2s"
                  onclick="window._app._setAvatarEmoji(${i})">${emoji}</button>
        `).join('')}
      </div>`;
  }

  _saveName() {
    const name = this.el.nameInput?.value?.trim();
    if (!name || name.length < 2) { this._toast('error', 'fa-times', 'Name must be at least 2 characters.'); return; }
    this.userName = name;
    this._lsSet('sv_user', name);
    this._updateUserUI();
    this._warmupAndTrack();
    this._toast('success', 'fa-check', 'Name updated!');
  }

  _saveDefaultLang() {
    const lang = this.el.defaultLangSel?.value;
    if (!lang) return;
    this.prefs.defaultLanguage = lang;
    this._save('sv_prefs', this.prefs);
    this._toast('success', 'fa-check', `Default language: ${lang}`);
  }

  _setPdfTheme(theme) {
    this.pdfTheme = theme;
    this.prefs.pdfTheme = theme;
    this._save('sv_prefs', this.prefs);
    this._qsa('[data-pdf-theme]').forEach(b => b.classList.toggle('active', b.dataset.pdfTheme === theme));
    if (this.el.pdfBtn) this.el.pdfBtn.setAttribute('data-theme', theme === 'dark' ? '🌙' : '☀️');
    this._toast('info', 'fa-file-pdf', `PDF theme: ${theme === 'dark' ? '🌙 Dark' : '☀️ Light'}`);
  }

  _exportData() {
    const obj = {
      exported:    new Date().toISOString(),
      app:         SAVOIRÉ.BRAND,
      developer:   SAVOIRÉ.DEVELOPER,
      website:     SAVOIRÉ.WEBSITE,
      userName:    this.userName,
      sessions:    this.sessions,
      history:     this.history,
      saved:       this.saved,
      preferences: this.prefs,
      streak:      this.streak,
      totalWords:  this.totalWords,
    };
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `savoiré-ai-backup-${Date.now()}.json`;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this._toast('success', 'fa-download', 'Backup exported!');
  }

  _importData(file) {
    const r = new FileReader();
    r.onload = e => {
      try {
        const d = JSON.parse(e.target.result);
        if (d.history)     this.history    = d.history;
        if (d.saved)       this.saved      = d.saved;
        if (d.preferences) this.prefs      = d.preferences;
        if (d.streak)      this.streak     = d.streak;
        if (d.userName)    this.userName   = d.userName;
        if (d.totalWords)  this.totalWords = d.totalWords;
        if (d.sessions)    this.sessions   = d.sessions;
        this._save('sv_history', this.history);
        this._save('sv_saved', this.saved);
        this._save('sv_prefs', this.prefs);
        this._saveStreak();
        this._saveSessions();
        this._lsSet('sv_total_words', String(this.totalWords));
        if (d.userName) this._lsSet('sv_user', d.userName);
        this._updateAllStats();
        this._renderSidebarHistory();
        this._renderSidebarSaved();
        this._updateUserUI();
        this._toast('success', 'fa-check', 'Backup restored! Reloading…');
        setTimeout(() => location.reload(), 1600);
      } catch { this._toast('error', 'fa-times', 'Invalid backup file.'); }
    };
    r.readAsText(file);
  }

  _clearAllData() {
    this._confirm('Clear all chats & saved notes? Your credits and account will NOT be deleted. This only clears local history.', () => {
      // Clear only history and saved - not user, streak, sessions, prefs
      this.history = [];
      this.saved = [];
      this._lsDel('sv_history');
      this._lsDel('sv_saved');
      this._lsDel('sv_wiz_draft');
      // Also clear from cloud if possible
      try {
        if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
          const uid = window.firebaseAuthInstance.currentUser.uid;
          import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js").then(({ collection, getDocs, deleteDoc }) => {
            getDocs(collection(window.firebaseDB, `users/${uid}/history`)).then(snap => snap.forEach(d => deleteDoc(d.ref).catch(()=>{})));
            getDocs(collection(window.firebaseDB, `users/${uid}/saved`)).then(snap => snap.forEach(d => deleteDoc(d.ref).catch(()=>{})));
          });
        }
      } catch(e){}
      // Also call cloud APIs to delete
      try {
        const tok = this._getFbToken();
        if (tok) {
          fetch('/api/history', { method: 'DELETE', headers: { 'Authorization': 'Bearer ' + tok } }).catch(()=>{});
          fetch('/api/saved', { method: 'DELETE', headers: { 'Authorization': 'Bearer ' + tok } }).catch(()=>{});
        }
      } catch(e){}
      this._renderSidebarHistory();
      this._renderSidebarSaved();
      this._updateAllStats();
      this._toast('info', 'fa-trash', 'Chats & saved notes cleared. Credits are safe.');
    });
  }

  _clearAllDataFull() {
    // Full clear - only used internally if user really wants
    this._confirm('⚠️ Delete ALL local data? This cannot be undone.', () => {
      Object.keys(localStorage).filter(k => k.startsWith('sv_')).forEach(k => localStorage.removeItem(k));
      this._toast('info', 'fa-trash', 'All data cleared. Reloading…');
      setTimeout(() => window.location.reload(), 1500);
    });
  }

  // ─── DELETE ACCOUNT 3-STEP (Prevent exploit) ───────────────────────────────
  _deleteAccountFlow() {
    const step1 = () => {
      this._confirm('⚠️ Delete Account? This will delete ALL your credits, history, saved notes and cannot be undone. Are you sure?', () => step2());
    };
    const step2 = () => {
      // Create custom modal for typing DELETE
      const existing = document.getElementById('deleteStep2Modal');
      if (existing) existing.remove();
      const modal = document.createElement('div');
      modal.id = 'deleteStep2Modal';
      modal.className = 'modal-overlay';
      modal.style.display = 'flex';
      modal.style.zIndex = '20000';
      modal.innerHTML = `
        <div class="modal modal-sm" style="max-width:400px">
          <div class="modal-header"><div class="modal-title" style="color:#ff4444"><i class="fas fa-exclamation-triangle"></i> Type DELETE to confirm</div><button class="modal-close" onclick="document.getElementById('deleteStep2Modal').remove()"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <p style="color:#aab2cc;font-size:.85rem;margin-bottom:12px">This action is irreversible. Type <b style="color:#ff4444">DELETE</b> in capital letters to confirm.</p>
            <input id="deleteConfirmInput" type="text" placeholder="Type DELETE" style="width:100%;padding:10px 12px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.1);border-radius:8px;color:#fff;margin-bottom:12px">
            <div style="display:flex;gap:8px">
              <button id="deleteStep2Btn" style="flex:1;padding:10px;background:#ff4444;color:#fff;border:none;border-radius:10px;font-weight:700;opacity:.5" disabled>Confirm DELETE</button>
              <button onclick="document.getElementById('deleteStep2Modal').remove()" style="padding:10px 16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#aab2cc;border-radius:10px">Cancel</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      const input = document.getElementById('deleteConfirmInput');
      const btn = document.getElementById('deleteStep2Btn');
      input?.addEventListener('input', () => {
        if (input.value === 'DELETE') { btn.disabled = false; btn.style.opacity = '1'; }
        else { btn.disabled = true; btn.style.opacity = '.5'; }
      });
      btn?.addEventListener('click', () => {
        modal.remove();
        step3();
      });
    };
    const step3 = () => {
      const modal = document.createElement('div');
      modal.id = 'deleteStep3Modal';
      modal.className = 'modal-overlay';
      modal.style.display = 'flex';
      modal.style.zIndex = '20000';
      modal.innerHTML = `
        <div class="modal modal-sm" style="max-width:400px">
          <div class="modal-header"><div class="modal-title" style="color:#ff4444">Final Confirmation</div><button class="modal-close" onclick="document.getElementById('deleteStep3Modal').remove()"><i class="fas fa-times"></i></button></div>
          <div class="modal-body">
            <p style="color:#ffae00;font-size:.85rem;margin-bottom:12px">⚠️ Last chance! Your <b>${(window.PAID_TOKENS?.remaining||window.PAID_REMAINING||0).toLocaleString()} credits</b> will be lost forever.</p>
            <p style="color:#aab2cc;font-size:.8rem;margin-bottom:16px">Re-authenticate to delete account. Enter your password if you signed up via Email, or just click Delete if you used Google.</p>
            <input id="deletePasswordInput" type="password" placeholder="Enter password (if email login)" style="width:100%;padding:10px 12px;background:rgba(0,0,0,.3);border:1px solid rgba(255,255,255,.1);border-radius:8px;color:#fff;margin-bottom:12px">
            <div style="display:flex;gap:8px">
              <button id="deleteFinalBtn" style="flex:1;padding:10px;background:linear-gradient(135deg,#ff4444,#cc0000);color:#fff;border:none;border-radius:10px;font-weight:700">Yes, Delete My Account Forever</button>
              <button onclick="document.getElementById('deleteStep3Modal').remove()" style="padding:10px 16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#aab2cc;border-radius:10px">Cancel</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('deleteFinalBtn')?.addEventListener('click', async () => {
        try {
          // Try Firebase delete
          const { getAuth, deleteUser, reauthenticateWithCredential, EmailAuthProvider } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
          const auth = getAuth();
          const user = auth.currentUser;
          if (!user) throw new Error('Not logged in');
          const pwd = document.getElementById('deletePasswordInput')?.value;
          if (pwd && user.email) {
            try {
              const cred = EmailAuthProvider.credential(user.email, pwd);
              await reauthenticateWithCredential(user, cred);
            } catch(e) { console.log('Reauth failed, trying delete anyway', e.message); }
          }
          // Delete Firestore data via API
          try {
            const token = localStorage.getItem('sv_firebase_token');
            await fetch('/api/delete-account', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token } });
          } catch(e) { console.log('API delete failed', e.message); }
          await deleteUser(user);
          modal.remove();
          try { localStorage.removeItem('sv_firebase_token'); } catch(e){}
          alert('Account deleted. Redirecting to login.');
          window.location.href = '/login.html';
        } catch(err) {
          alert('Delete failed: ' + err.message + '. Try logout and login again.');
          console.error(err);
        }
      });
    };
    step1();
  }


  _toggleTheme() {
    const cur = document.documentElement.dataset.theme || 'dark';
    this._setTheme(cur === 'dark' ? 'light' : cur === 'light' ? 'golden' : 'dark');
  }

  _setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (this.el.themeIcon) {
      this.el.themeIcon.className = theme === 'dark' ? 'fas fa-moon' : theme === 'golden' ? 'fas fa-star' : 'fas fa-sun';
    }
    this._qsa('[data-theme-btn]').forEach(b => b.classList.toggle('active', b.dataset.themeBtn === theme));
    this.prefs.theme = theme;
    this._save('sv_prefs', this.prefs);
    try { localStorage.setItem('sv_site_theme', theme); } catch(e){}
    document.body.setAttribute('data-theme', theme);
    const names = { dark: 'Obsidian · Deep midnight aurora', light: 'Paper · Warm editorial', golden: 'Regal · Royal gold luxury' };
    this._toast('info', theme==='light'?'fa-sun':theme==='golden'?'fa-star':'fa-moon', names[theme] || theme);
    const next = theme === 'dark' ? 'light' : theme === 'light' ? 'golden' : 'dark';
    if (this.el.themeBtn) this.el.themeBtn.title = 'Switch to ' + next;
  }

  _setFontSize(size) {
    const root = document.documentElement;
    const fontPx = { 'xs-1': 10, xs: 13, small: 15, medium: 16, large: 18, xlarge: 20 }[size];
    root.setAttribute('data-font', size);
    // Apply to both root/rem sizing and inherited body text; the linked stylesheet may be a sibling copy.
    if (Number.isFinite(fontPx)) {
      root.style.fontSize = `${fontPx}px`;
      if (document.body) document.body.style.fontSize = `${fontPx}px`;
    } else {
      root.style.removeProperty('font-size');
      if (document.body) document.body.style.removeProperty('font-size');
    }
    this._qsa('.font-sz').forEach(b => b.classList.toggle('active', b.dataset.size === size));
    this.prefs.fontSize = size;
    this._save('sv_prefs', this.prefs);
  }

  _applyPrefs() {
    this._setTheme(this.prefs.theme || 'dark');
    this._setFontSize(this.prefs.fontSize || 'small');
    if (this.prefs.pdfTheme) this.pdfTheme = this.prefs.pdfTheme;
  }


  // ─── PAID TOKEN SYSTEM (Added for Razorpay + Firebase) ────────────────────
  _bindGoogleCloud(data) {
    if (!data) return;
    const uid = data.uid || '';
    const prev = localStorage.getItem('sv_uid') || '';
    if (uid) {
      this._uidCache = uid;
      localStorage.setItem('sv_uid', uid);
      this._migrateUidKeys();
    }
    if (uid && prev && prev !== uid) {
      this.history = this._load('sv_history', []);
      this.saved = this._load('sv_saved', []);
      this.sessions = this._loadNum('sv_sessions', 0);
      this.totalWords = this._loadNum('sv_total_words', 0);
      this.streak = this._loadStreak();
    }
    if (uid) localStorage.setItem('sv_uid', uid);
    if (data.displayName) {
      this.userName = data.displayName;
      this._lsSet('sv_user', data.displayName);
    }
    this.sessions = Math.max(Number(this.sessions)||0, Number(data.sessions)||0);
    this.totalWords = Math.max(Number(this.totalWords)||0, Number(data.totalWords)||0);
    this.streak.count = Math.max(this.streak.count||0, Number(data.streak)||0);
    this.streak.bestStreak = Math.max(this.streak.bestStreak||0, Number(data.bestStreak)||0);
    if (data.lastStreakDate) this.streak.lastDate = data.lastStreakDate;
    this.lastActive = this._getISTDate();
    this._lsSet('sv_sessions', String(this.sessions));
    this._lsSet('sv_total_words', String(this.totalWords));
    this._save('sv_streak', this.streak);
    this._lsSet('sv_last_active', this.lastActive);
    this._save('sv_history', this.history);
    if (!this._sessBound) { this._sessBound = true; this._tickSessionOnce(); }
    else { this._updateAllStats(); }
    this._refreshWelcomeStats();
    if (this.userName && this.userName !== 'Scholar') {
      if (this.el.welcomeOverlay) {
        this.el.welcomeOverlay.style.display = 'none';
        this.el.welcomeOverlay.classList.remove('visible');
      }
    }
    this._renderSidebarHistory();
    this._renderSidebarSaved();
    this._pushStatsCloud();
  }

  async _fetchPaidTokenBalance() {
    try {
      const fbToken = localStorage.getItem('sv_firebase_token');
      if (!fbToken) return;
      try {
        const res = await fetch('/api/user-tokens', { headers: { 'Authorization': 'Bearer ' + fbToken } });
        if (res.ok) {
          const data = await res.json();
          window.PAID_TOKENS = data;
          if (window._updatePaidTokenBar) window._updatePaidTokenBar(data.remaining, data.limit, data.plan);
          try {
            this._bindGoogleCloud(data);
            this._updateAllStats();
            this._updateUserUI();
          } catch(e){}
          if (this._fetchCloudHistory) { try { await this._fetchCloudHistory(); } catch(e){} }
          if (this._fetchCloudSaved) { try { await this._fetchCloudSaved(); } catch(e){} }
          return;
        }
      } catch(e) { console.log('API token fetch failed, trying client SDK', e.message); }

      // Fallback to client SDK directly - also sync streak/sessions
      try {
        if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
          const { doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
          const uid = window.firebaseAuthInstance.currentUser.uid;
          const snap = await getDoc(doc(window.firebaseDB, `users/${uid}`));
          if (snap.exists()) {
            const data = snap.data();
            const remaining = data.balance ?? ((data.tokens_limit||0)-(data.tokens_used||0));
            const limit = (data.balance||0) + (data.totalUsed||0) || data.tokens_limit || 10000;
            if (window._updatePaidTokenBar) window._updatePaidTokenBar(remaining, limit, data.plan||'free');
            window.PAID_TOKENS = { remaining, limit, plan: data.plan, balance: data.balance, totalUsed: data.totalUsed, totalPurchased: data.totalPurchased };
            // Sync streak, sessions, words from cloud if cloud is newer/bigger
            try {
              if (data.streak !== undefined || data.bestStreak !== undefined) {
                const cloudStreak = { count: data.streak||0, bestStreak: data.bestStreak||0, lastDate: data.lastStreakDate||null };
                const localBest = this.streak.bestStreak||0;
                const cloudBest = cloudStreak.bestStreak||0;
                if (cloudBest > localBest || (cloudStreak.count||0) > (this.streak.count||0)) {
                  this.streak.count = Math.max(this.streak.count||0, cloudStreak.count||0);
                  this.streak.bestStreak = Math.max(localBest, cloudBest);
                  if (cloudStreak.lastDate) this.streak.lastDate = cloudStreak.lastDate;
                  this._save('sv_streak', this.streak);
                  this._save('sv_streak', this.streak);
                  console.log(`☁️ Synced streak from cloud: ${this.streak.count} (best ${this.streak.bestStreak})`);
                }
              }
              if (data.sessions !== undefined) {
                const cloudSessions = data.sessions||0;
                this.sessions = Math.max(this.sessions||0, cloudSessions);
                this._lsSet('sv_sessions', String(this.sessions));
              }
              if (data.totalWords !== undefined) {
                const cloudWords = data.totalWords||0;
                this.totalWords = Math.max(this.totalWords||0, cloudWords);
                this._lsSet('sv_total_words', String(this.totalWords));
              }
              this._updateAllStats();
            } catch(e) { console.log('streak sync failed', e.message); }

            if (this._fetchCloudHistory) { try { await this._fetchCloudHistory(); } catch(e){} }
            if (this._fetchCloudSaved) { try { await this._fetchCloudSaved(); } catch(e){} }
            console.log(`☁️ Fetched balance via client SDK: ${remaining}`);
          }
        }
      } catch(e) { console.log('client SDK balance fetch failed', e.message); }
    } catch(e) { console.log('token balance fetch failed', e.message); }
  }

  // ─── CLOUD SYNC - History & Saved across devices ─────────────────────────
  _getFbToken() { try { return localStorage.getItem('sv_firebase_token')||''; } catch{ return ''; } }

  async _uploadLocalToCloud() {
    const tok = this._getFbToken();
    if (!tok) { this._toast('error','fa-lock','Login required'); return; }
    const items = [...(this.history||[]),];
    const saved = [...(this.saved||[])];
    const total = items.length + saved.length;
    if (!total) { this._toast('info','fa-info','Nothing to upload'); return; }
    let n = 0;
    this._toast('info','fa-cloud-upload-alt',`Uploading 0/${total}…`);
    for (const h of items) {
      try { await this._saveHistoryToCloud(h); } catch(e){}
      n++;
      if (n % 5 === 0) this._toast('info','fa-cloud-upload-alt',`Uploading ${n}/${total}…`);
    }
    for (const s of saved) {
      try { await this._saveSavedToCloud(s); } catch(e){}
      n++;
    }
    this._lsSet('sv_last_sync', new Date().toISOString());
    const el = document.getElementById('svLastSync');
    if (el) el.textContent = 'Last synced: just now';
    this._toast('success','fa-check', `${total} items uploaded`);
  }

  async _downloadCloudToLocal() {
    await this._fetchCloudHistory();
    await this._fetchCloudSaved();
    this._lsSet('sv_last_sync', new Date().toISOString());
    const el = document.getElementById('svLastSync');
    if (el) el.textContent = 'Last synced: just now';
    this._toast('success','fa-cloud-download-alt','Cloud data merged');
  }

  async _openCreditHistory() {
    const tok = this._getFbToken();
    const modal = document.getElementById('creditHistoryModal');
    if (modal) { modal.style.display = 'flex'; modal.classList.add('open'); }
    const list = document.getElementById('creditHistoryList');
    if (list) list.innerHTML = '<div style="text-align:center;padding:28px;color:rgba(255,255,255,.45)">Loading usage…</div>';
    if (!tok) return;
    try {
      const res = await fetch('/api/credit-history', {
        headers: { 'Authorization': 'Bearer ' + tok }
      });
      if (res.ok) {
        const data = await res.json();
        this.creditHistory = data.history || [];
        this._renderCreditHistoryModal(data);
      } else if (list) list.innerHTML = '<div style="padding:24px;color:#f87171">Could not load history.</div>';
    } catch(e) { console.error('Credit history fetch failed', e); }
  }

  _renderCreditHistoryModal(data) {
    const items = (data && data.history) || this.creditHistory || [];
    const list = document.getElementById('creditHistoryList');
    const sum = document.getElementById('creditHistorySummary');
    const filt = this._creditHistFilter || 'all';
    const shown = items.filter(it => filt === 'all' || it.type === filt);
    if (sum && data && data.summary) {
      sum.innerHTML = `<span>Total: ${Number(data.summary.total||0).toLocaleString()}</span><span>Used: ${Number(data.summary.used||0).toLocaleString()}</span><span>Left: ${Number(data.summary.remaining||0).toLocaleString()}</span>`;
    }
    if (!list) return;
    if (!shown.length) {
      list.innerHTML = '<div style="text-align:center;padding:32px;color:rgba(255,255,255,.4)">No usage yet.</div>';
      return;
    }
    list.innerHTML = shown.map(it => {
      const ts = it.timestamp ? new Date(it.timestamp).toLocaleString() : '';
      const delta = Number(it.creditsChange || it.creditsUsed || 0);
      const sign = delta > 0 ? '+' : '';
      const col = delta > 0 ? '#34d399' : '#fbbf24';
      return `<div class="ch-row" style="display:flex;gap:10px;align-items:flex-start;padding:12px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)">
        <div style="font-size:1.2rem">${it.icon||'•'}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:750;color:#fff;font-size:.88rem">${this._esc(it.topic||it.description||it.type)}</div>
          <div style="font-size:.72rem;color:rgba(255,255,255,.45);margin-top:2px">${this._esc(it.description||'')} · ${ts}</div>
        </div>
        <div style="font-weight:800;color:${col};white-space:nowrap">${sign}${Math.abs(delta).toLocaleString()}</div>
      </div>`;
    }).join('');
  }

  async _fetchCloudHistory() {
    const tok = this._getFbToken();
    if (!tok) return;
    let cloudHist = [];
    let fetchedVia = 'none';

    // Try API first
    try {
      const res = await fetch('/api/history', { headers: { 'Authorization': 'Bearer ' + tok } });
      if (res.ok) {
        const j = await res.json();
        cloudHist = j.history || [];
        fetchedVia = 'api';
      } else {
        console.log('cloud history API failed status', res.status, 'trying client SDK');
      }
    } catch(e) { console.log('cloud history API error, trying client SDK', e.message); }

    // Fallback to client-side Firestore directly (works even if admin key broken, as long as frontend config ok)
    if (!cloudHist.length) {
      try {
        if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
          const { collection, getDocs, query, orderBy, limit } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
          const uid = window.firebaseAuthInstance.currentUser.uid;
          const q = query(collection(window.firebaseDB, `users/${uid}/history`), orderBy('ts','desc'), limit(60));
          const snap = await getDocs(q);
          cloudHist = snap.docs.map(d => ({ id: d.id, ...d.data(), ts: d.data().ts || d.data().createdAt?.toMillis?.() || Date.now() }));
          fetchedVia = 'client-sdk';
          console.log(`☁️ Fetched ${cloudHist.length} history via client SDK`);
        }
      } catch(e) { console.log('client SDK history fetch failed', e.message); }
    }

    if (!cloudHist.length) return;

    const localIds = new Set(this.history.map(h=>h.id));
    const cloudIds = new Set(cloudHist.map(h=>h.id));
    let addedFromCloud = 0;
    let pushedToCloud = 0;

    const localKeys = new Set(this.history.map(h => this._histKey(h)));
    for (const ch of cloudHist) {
      const key = this._histKey(ch);
      if (localIds.has(ch.id) || localKeys.has(key)) continue;
      this.history.push({
        id: ch.id,
        topic: ch.topic||'Untitled',
        tool: ch.tool||'notes',
        data: ch.data||null,
        ts: ch.ts||Date.now(),
        dur: ch.dur||0
      });
      localKeys.add(key);
      addedFromCloud++;
    }
    this._dedupeHistory();

    const localToPush = this.history.filter(h => !cloudIds.has(h.id)).slice(0,20);
    for (const lh of localToPush) {
      try { await this._saveHistoryToCloud(lh); pushedToCloud++; await new Promise(r=>setTimeout(r,200)); } catch(e){}
    }

    if (addedFromCloud>0 || pushedToCloud>0) {
      this.history.sort((a,b)=> (b.ts||0)-(a.ts||0));
      if (this.history.length > 30) this.history = this.history.slice(0,60);
      this._save('sv_history', this.history);
      this._renderSidebarHistory();
      this._updateAllStats();
      if (addedFromCloud>0) console.log(`☁️ Synced ${addedFromCloud} history from cloud (${fetchedVia}) to local`);
      if (pushedToCloud>0) console.log(`☁️ Pushed ${pushedToCloud} local history to cloud (${fetchedVia})`);
    }
  }

  async _fetchCloudSaved() {
    const tok = this._getFbToken();
    if (!tok) return;
    let cloudSaved = [];
    let fetchedVia = 'none';
    try {
      const res = await fetch('/api/saved', { headers: { 'Authorization': 'Bearer ' + tok } });
      if (res.ok) {
        const j = await res.json();
        cloudSaved = j.saved || [];
        fetchedVia = 'api';
      }
    } catch(e) { console.log('saved API failed, trying client SDK', e.message); }

    if (!cloudSaved.length) {
      try {
        if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
          const { collection, getDocs, query, orderBy, limit } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
          const uid = window.firebaseAuthInstance.currentUser.uid;
          const q = query(collection(window.firebaseDB, `users/${uid}/saved`), orderBy('savedAt','desc'), limit(120));
          const snap = await getDocs(q);
          cloudSaved = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          fetchedVia = 'client-sdk';
          console.log(`☁️ Fetched ${cloudSaved.length} saved via client SDK`);
        }
      } catch(e) { console.log('client SDK saved fetch failed', e.message); }
    }

    if (!cloudSaved.length) return;

    const localIds = new Set(this.saved.map(s=>s.id));
    const cloudIds = new Set(cloudSaved.map(s=>s.id));
    let addedFromCloud = 0;
    let pushedToCloud = 0;

    for (const cs of cloudSaved) {
      if (!localIds.has(cs.id)) {
        this.saved.push({
          id: cs.id,
          topic: cs.topic||'Untitled',
          tool: cs.tool||'notes',
          data: cs.data||null,
          savedAt: cs.savedAt||Date.now()
        });
        addedFromCloud++;
      }
    }

    const localToPush = this.saved.filter(s => !cloudIds.has(s.id)).slice(0,15);
    for (const ls of localToPush) {
      try { await this._saveSavedToCloud(ls); pushedToCloud++; await new Promise(r=>setTimeout(r,200)); } catch(e){}
    }

    if (addedFromCloud>0 || pushedToCloud>0) {
      this.saved.sort((a,b)=> (b.savedAt||0)-(a.savedAt||0));
      if (this.saved.length > 30) this.saved = this.saved.slice(0, 30);
      this._save('sv_saved', this.saved);
      this._renderSidebarSaved();
      this._updateAllStats();
      if (addedFromCloud>0) console.log(`☁️ Synced ${addedFromCloud} saved from cloud (${fetchedVia})`);
      if (pushedToCloud>0) console.log(`☁️ Pushed ${pushedToCloud} saved to cloud (${fetchedVia})`);
    }
  }

  async _saveHistoryToCloud(item) {
    const tok = this._getFbToken();
    if (!tok) return;
    // Try API first
    try {
      const res = await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
        body: JSON.stringify({ id: item.id, topic: item.topic, tool: item.tool, data: item.data, ts: item.ts, dur: item.dur })
      });
      if (res.ok) return;
    } catch(e){ console.log('API history save failed, trying client SDK', e.message); }
    // Fallback to client SDK
    try {
      if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
        const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
        const uid = window.firebaseAuthInstance.currentUser.uid;
        let dataToSave = item.data;
        if (dataToSave && dataToSave.ultra_long_notes && dataToSave.ultra_long_notes.length > 20000) {
          dataToSave = { ...dataToSave, ultra_long_notes: dataToSave.ultra_long_notes.slice(0,20000) + '... [truncated]' };
        }
        await setDoc(doc(window.firebaseDB, `users/${uid}/history/${item.id}`), {
          id: item.id, topic: String(item.topic).slice(0,200), tool: item.tool, data: dataToSave||null, ts: item.ts||Date.now(), dur: item.dur||0
        }, { merge: true });
        console.log('☁️ Saved history via client SDK', item.id);
      }
    } catch(e){ console.log('client SDK history save failed', e.message); }
  }

  async _deleteHistoryFromCloud(id) {
    const tok = this._getFbToken();
    if (!tok) return;
    try {
      await fetch('/api/history?id=' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + tok }
      });
    } catch(e){ console.log('cloud history delete failed', e.message); }
  }

  async _saveSavedToCloud(note) {
    const tok = this._getFbToken();
    if (!tok) return;
    try {
      const res = await fetch('/api/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
        body: JSON.stringify({ id: note.id, topic: note.topic, tool: note.tool, data: note.data, savedAt: note.savedAt })
      });
      if (res.ok) return;
    } catch(e){ console.log('API saved save failed, trying client SDK', e.message); }
    try {
      if (window.firebaseDB && window.firebaseAuthInstance && window.firebaseAuthInstance.currentUser) {
        const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
        const uid = window.firebaseAuthInstance.currentUser.uid;
        let dataToSave = note.data;
        if (dataToSave && dataToSave.ultra_long_notes && dataToSave.ultra_long_notes.length > 20000) {
          dataToSave = { ...dataToSave, ultra_long_notes: dataToSave.ultra_long_notes.slice(0,20000) + '... [truncated]' };
        }
        await setDoc(doc(window.firebaseDB, `users/${uid}/saved/${note.id}`), {
          id: note.id, topic: String(note.topic).slice(0,200), tool: note.tool, data: dataToSave||null, savedAt: note.savedAt||Date.now()
        }, { merge: true });
        console.log('☁️ Saved note via client SDK', note.id);
      }
    } catch(e){ console.log('client SDK saved save failed', e.message); }
  }

  async _deleteSavedFromCloud(id) {
    const tok = this._getFbToken();
    if (!tok) return;
    try {
      await fetch('/api/saved?id=' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + tok }
      });
    } catch(e){ console.log('cloud saved delete failed', e.message); }
  }


  _showPaidUpgradeNudge(remaining) {
    if (document.getElementById('paidUpgradeNudge')) return;
    const n = document.createElement('div');
    n.id = 'paidUpgradeNudge';
    n.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:9999;background:linear-gradient(135deg,#1a1408,#0d1330);border:1px solid rgba(212,175,55,.4);border-radius:16px;padding:16px 20px;max-width:320px;box-shadow:0 20px 60px rgba(0,0,0,.5)';
    n.innerHTML = `<div style="display:flex;gap:12px;align-items:flex-start"><div style="font-size:1.4rem">⚠️</div><div style="flex:1"><div style="font-weight:800;color:#22d3ee;font-size:.9rem">Tokens Low! ${remaining||0} left</div><div style="font-size:.78rem;color:#aab2cc;margin:4px 0 12px;line-height:1.5">Top up with the Popular plan - 1M credits for just Rs 99 via UPI and keep studying.</div><div style="display:flex;gap:8px"><a href="#" onclick="event.preventDefault();window.openBuyCreditsModal&&window.openBuyCreditsModal()" style="padding:8px 16px;background:linear-gradient(135deg,#22d3ee,#1970ff);color:#fff;border-radius:10px;font-weight:800;font-size:.8rem;text-decoration:none">View Plans</a><button onclick="this.closest('#paidUpgradeNudge').remove()" style="padding:8px 12px;background:transparent;border:1px solid rgba(255,255,255,.1);color:#aab2cc;border-radius:10px;font-size:.8rem">Later</button></div></div></div>`;
    document.body.appendChild(n);
  }

  // ─── END PAID SYSTEM ────────────────────────────────────────────────────────

  // ─── SIDEBAR & FOCUS MODE ────────────────────────────────────────────────────


  _toggleSidebar() {
    if (!this.el.leftPanel) return;
    if (window.innerWidth <= 1024) {
      const isOpen = !this.el.leftPanel.classList.contains('mobile-open');
      this.el.leftPanel.classList.toggle('mobile-open', isOpen);
      this.el.leftPanel.classList.toggle('open', isOpen);
      if (this.el.sbBackdrop) this.el.sbBackdrop.classList.toggle('visible', isOpen);
      if (this.el.sbToggle) this.el.sbToggle.setAttribute('aria-expanded', String(isOpen));
      const mobileToggle = document.querySelector('.mobile-menu-btn');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(isOpen));
      return;
    }
    this._setFocusMode(!this.focusMode);
  }

  _setFocusMode(on) {
    this.focusMode = !!on;
    try { localStorage.setItem('sv_focus_mode', this.focusMode ? '1' : '0'); } catch(e){}
    if (this.el.leftPanel) this.el.leftPanel.classList.toggle('collapsed', this.focusMode);
    document.body.classList.toggle('focus-on', this.focusMode);
    document.querySelector('.dash-body')?.classList.toggle('focus-on', this.focusMode);
    if (this.el.focusModeBtn) {
      this.el.focusModeBtn.innerHTML = this.focusMode
        ? '<i class="fas fa-compress-alt"></i> <span>Exit</span>'
        : '<i class="fas fa-expand-alt"></i> <span>Focus</span>';
    }
    const nav = this.el.navFocus;
    if (nav) {
      const t = nav.querySelector('.nav-text');
      if (t) t.textContent = this.focusMode ? 'Exit Focus' : 'Focus Mode';
    }
  }

  _closeSidebar() {
    if (!this.el.leftPanel) return;
    this.el.leftPanel.classList.remove('mobile-open', 'open');
    if (this.el.sbBackdrop) this.el.sbBackdrop.classList.remove('visible');
    if (this.el.sbToggle) this.el.sbToggle.setAttribute('aria-expanded', 'false');
    const mobileToggle = document.querySelector('.mobile-menu-btn');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
  }

  _toggleFocus() {
    if (window.innerWidth <= 1024) return;
    this._setFocusMode(!this.focusMode);
  }

  _initSwipeGestures() {
    let startX = null;
    let startY = 0;
    let startTarget = null;
    const reset = () => { startX = null; startY = 0; startTarget = null; };

    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) { reset(); return; }
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTarget = e.target;
    }, { passive: true });

    document.addEventListener('touchend', e => {
      if (window.innerWidth > 1024 || startX === null || !e.changedTouches.length) { reset(); return; }
      const touch = e.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      const horizontalIntent = Math.abs(dx) >= 68 && Math.abs(dx) > Math.abs(dy) * 1.35;
      if (!horizontalIntent || !this.el.leftPanel) { reset(); return; }

      const isOpen = this.el.leftPanel.classList.contains('mobile-open');
      const targetElement = startTarget instanceof Element ? startTarget : null;
      const startedInDrawer = this.el.leftPanel.contains(startTarget);
      const startedOnControl = !!targetElement?.closest('button,a,input,textarea,select,[role="button"]');
      const startedInHorizontalScroller = !!targetElement?.closest('#outToolbar,.out-toolbar,#resultArea .result-nav,#resultArea .export-bar');

      // Open only from the screen edge, without stealing toolbar/tab scrolling;
      // close only on a deliberate left swipe from non-interactive drawer content.
      // Vertical scrolls never toggle it.
      if (dx > 0 && startX <= 32 && !isOpen && !startedOnControl && !startedInHorizontalScroller) {
        this._toggleSidebar();
      } else if (dx < 0 && isOpen && startedInDrawer && !startedOnControl) {
        this._closeSidebar();
      }
      reset();
    }, { passive: true });

    document.addEventListener('touchcancel', reset, { passive: true });
  }

  // ─── BACK TO TOP ─────────────────────────────────────────────────────────────

  _initBackToTop() {
    if (!this.el.outArea || !this.el.backToTopBtn) return;
    this.el.outArea.addEventListener('scroll', () => {
      if (this.el.outArea.scrollTop > 400) this.el.backToTopBtn.classList.add('is-visible');
      else this.el.backToTopBtn.classList.remove('is-visible');
    });
    this.el.backToTopBtn.onclick = () => {
      this.el.outArea.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  // ─── ABOUT SECTION ───────────────────────────────────────────────────────────

  _toggleAbout() {
    const content = this.el.aboutContent;
    const chevron = this.el.aboutChevron;
    if (!content) return;
    const isOpen = content.classList.toggle('open');
    if (chevron) chevron.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
  }

  // ─── DEMO SYSTEM ─────────────────────────────────────────────────────────────

  _initDemoSystem() {
    if (!document.getElementById('svPremiumTourStyles')) {
      const style = document.createElement('style');
      style.id = 'svPremiumTourStyles';
      style.textContent = `
        #demoCanvas{display:none;position:fixed;inset:0;width:100%;height:100%;z-index:2147483000;pointer-events:all;cursor:default}
        #demoTooltip{display:none;position:fixed;z-index:2147483004;width:min(430px,calc(100vw - 28px));max-width:calc(100vw - 28px);color:#f7f5ef;pointer-events:auto;box-sizing:border-box}
        #svDemoArrowSvg{display:none;position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483001;overflow:visible;pointer-events:none}
        #svDemoArrowPath{fill:none;stroke:url(#svDemoArrowGradient);stroke-width:3;stroke-linecap:round;stroke-dasharray:8 10;filter:drop-shadow(0 0 8px rgba(212,175,55,.7));animation:svTourArrowFlow 1.2s linear infinite}
        #svDemoArrowHead{fill:var(--sv-tour-accent,#d4af37);filter:drop-shadow(0 0 5px rgba(212,175,55,.75))}
        #svDemoHalo{display:none;position:fixed;z-index:2147483002;pointer-events:none;border:1.5px solid rgba(255,226,142,.96);border-radius:16px;box-shadow:0 0 0 5px rgba(212,175,55,.12),0 0 34px rgba(212,175,55,.5),inset 0 0 22px rgba(212,175,55,.08);animation:svTourHalo 2s ease-in-out infinite}
        #demoTooltip{--sv-tour-accent:#d4af37;--sv-tour-text:#f7f5ef;--sv-tour-muted:#a7afbf;--sv-tour-line:rgba(255,255,255,.11)}
        html[data-theme="light"] #demoTooltip{--sv-tour-accent:#16798a;--sv-tour-text:#12202a;--sv-tour-muted:#5b6875;--sv-tour-line:rgba(21,58,75,.15)}
        html[data-theme="golden"] #demoTooltip{--sv-tour-accent:#ec4899;--sv-tour-text:#fff3f8;--sv-tour-muted:#c5aebe;--sv-tour-line:rgba(236,72,153,.2)}
        .sv-tour-panel{position:relative;box-sizing:border-box;width:100%;max-height:inherit;overflow-y:auto;overscroll-behavior:contain;padding:22px 22px 16px;border-radius:26px;border:1px solid rgba(212,175,55,.28);background:radial-gradient(ellipse at 100% 0%,rgba(212,175,55,.13),transparent 46%),linear-gradient(145deg,rgba(15,22,39,.985),rgba(7,11,21,.99));color:var(--sv-tour-text);box-shadow:0 34px 100px rgba(0,0,0,.58),0 0 0 1px rgba(255,255,255,.035),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(24px);animation:svTourPanelIn .46s cubic-bezier(.2,.75,.25,1) both;scrollbar-width:thin;scrollbar-color:rgba(212,175,55,.35) transparent}
        html[data-theme="light"] .sv-tour-panel{border-color:rgba(22,121,138,.22);background:radial-gradient(ellipse at 100% 0%,rgba(22,121,138,.12),transparent 46%),linear-gradient(145deg,rgba(255,255,255,.99),rgba(240,247,250,.99));box-shadow:0 34px 90px rgba(20,40,55,.22),0 0 0 1px rgba(20,40,55,.04),inset 0 1px 0 rgba(255,255,255,.9)}
        html[data-theme="golden"] .sv-tour-panel{border-color:rgba(236,72,153,.3);background:radial-gradient(ellipse at 100% 0%,rgba(236,72,153,.16),transparent 46%),linear-gradient(145deg,rgba(28,16,34,.99),rgba(14,10,22,.99));box-shadow:0 34px 100px rgba(0,0,0,.6),0 0 0 1px rgba(236,72,153,.07),inset 0 1px 0 rgba(255,255,255,.08)}
        .sv-tour-topline{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:19px}
        .sv-tour-brand{display:flex;align-items:center;gap:9px;color:var(--sv-tour-muted);font:800 .63rem/1 Inter,system-ui,sans-serif;letter-spacing:.17em;text-transform:uppercase}
        .sv-tour-mark{width:25px;height:25px;display:grid;place-items:center;border-radius:8px;color:#0b0b0b;background:linear-gradient(135deg,#f8df9c,#b88a2d);font-size:.95rem;box-shadow:0 4px 16px rgba(212,175,55,.25)}
        html[data-theme="light"] .sv-tour-mark{color:#fff;background:linear-gradient(135deg,#249eb0,#126b80)}
        html[data-theme="golden"] .sv-tour-mark{color:#fff;background:linear-gradient(135deg,#f472b6,#a855f7)}
        .sv-tour-close{width:34px;height:34px;display:grid;place-items:center;border-radius:11px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.045);color:var(--sv-tour-muted);font-size:1.1rem;cursor:pointer;transition:all .2s ease}
        .sv-tour-close:hover{color:var(--sv-tour-text);border-color:var(--sv-tour-accent);transform:rotate(7deg)}
        .sv-tour-meta{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:9px;color:var(--sv-tour-accent);font:800 .63rem/1.3 Inter,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
        .sv-tour-counter{color:var(--sv-tour-muted);letter-spacing:.12em;white-space:nowrap}
        .sv-tour-title{margin:0 0 10px;color:var(--sv-tour-text);font:600 clamp(1.45rem,3.1vw,2rem)/1.08 Georgia,"Times New Roman",serif;letter-spacing:-.035em}
        .sv-tour-copy{margin:0;color:var(--sv-tour-muted);font:400 .91rem/1.6 Inter,system-ui,sans-serif;letter-spacing:.005em}
        .sv-tour-visual{position:relative;min-height:98px;margin:17px 0 14px;padding:13px 14px;border:1px solid var(--sv-tour-line);border-radius:17px;background:linear-gradient(135deg,rgba(255,255,255,.055),rgba(255,255,255,.018));overflow:hidden;display:flex;align-items:center;justify-content:center}
        html[data-theme="light"] .sv-tour-visual{background:linear-gradient(135deg,rgba(22,121,138,.055),rgba(255,255,255,.55))}
        html[data-theme="golden"] .sv-tour-visual{background:linear-gradient(135deg,rgba(236,72,153,.09),rgba(168,85,247,.045))}
        .sv-tour-visual::after{content:"";position:absolute;inset:-40% auto -40% -35%;width:35%;transform:rotate(18deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.065),transparent);animation:svTourShimmer 4.5s ease-in-out infinite;pointer-events:none}
        .sv-mini-flow{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;position:relative;z-index:1}
        .sv-mini-node{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:74px;color:var(--sv-tour-text);font:700 .66rem/1.2 Inter,system-ui,sans-serif;text-align:center}
        .sv-mini-node i{width:31px;height:31px;display:grid;place-items:center;border-radius:11px;color:var(--sv-tour-accent);background:rgba(212,175,55,.12);font-size:.84rem}
        html[data-theme="light"] .sv-mini-node i{background:rgba(22,121,138,.1)}
        html[data-theme="golden"] .sv-mini-node i{background:rgba(236,72,153,.12)}
        .sv-mini-line{width:23px;height:1px;background:linear-gradient(90deg,transparent,var(--sv-tour-accent),transparent);position:relative}
        .sv-mini-line::after{content:"";position:absolute;left:0;top:-2px;width:5px;height:5px;border-radius:50%;background:var(--sv-tour-accent);animation:svTourPing 1.6s ease-in-out infinite}
        .sv-mini-route{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:9px;position:relative;z-index:1}
        .sv-mini-route-card{display:flex;align-items:center;gap:10px;min-height:54px;padding:9px 11px;border-radius:13px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.035);color:var(--sv-tour-text);font:700 .72rem/1.25 Inter,system-ui,sans-serif}
        .sv-mini-route-card i{font-size:1rem;color:var(--sv-tour-accent)}
        .sv-mini-route-card small{display:block;margin-top:3px;color:var(--sv-tour-muted);font-size:.59rem;font-weight:500}
        .sv-mini-chiprow{width:100%;display:flex;justify-content:center;align-items:center;gap:7px;flex-wrap:wrap;position:relative;z-index:1}
        .sv-mini-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--sv-tour-line);border-radius:999px;padding:8px 10px;color:var(--sv-tour-text);background:rgba(255,255,255,.035);font:700 .65rem/1 Inter,system-ui,sans-serif;animation:svTourChipIn .45s both}
        .sv-mini-chip i{color:var(--sv-tour-accent)}
        .sv-mini-input{width:100%;max-width:340px;padding:11px 13px;border-radius:12px;border:1px solid rgba(212,175,55,.3);background:rgba(0,0,0,.14);color:var(--sv-tour-text);font:500 .72rem/1.5 Inter,system-ui,sans-serif;position:relative;z-index:1}
        html[data-theme="light"] .sv-mini-input{background:rgba(255,255,255,.72);border-color:rgba(22,121,138,.25)}
        .sv-mini-input span{display:block;color:var(--sv-tour-muted);font-size:.58rem;margin-top:4px}
        .sv-mini-caret{display:inline-block;width:1px;height:12px;margin-left:3px;vertical-align:-2px;background:var(--sv-tour-accent);animation:svTourBlink .8s steps(2,end) infinite}
        .sv-mini-tune{width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;position:relative;z-index:1}
        .sv-mini-tune div{padding:10px 8px;border-radius:12px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.035);text-align:center;color:var(--sv-tour-muted);font:700 .59rem/1.25 Inter,system-ui,sans-serif}
        .sv-mini-tune i{display:block;margin-bottom:7px;color:var(--sv-tour-accent);font-size:.95rem}
        .sv-mini-output{width:100%;display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:7px;position:relative;z-index:1}
        .sv-mini-output-card{min-height:47px;padding:8px 9px;border-radius:12px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.035);color:var(--sv-tour-muted);font:700 .59rem/1.25 Inter,system-ui,sans-serif}
        .sv-mini-output-card strong{display:block;margin-top:5px;color:var(--sv-tour-text);font-size:.68rem}
        .sv-mini-output-card i{color:var(--sv-tour-accent);margin-right:4px}
        .sv-tour-focus{display:flex;align-items:center;gap:10px;margin:2px 0 13px;padding:10px 11px;border-radius:13px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.025)}
        .sv-tour-focus-icon{width:30px;height:30px;display:grid;place-items:center;flex:none;border-radius:10px;background:rgba(212,175,55,.11);color:var(--sv-tour-accent)}
        html[data-theme="light"] .sv-tour-focus-icon{background:rgba(22,121,138,.1)}
        html[data-theme="golden"] .sv-tour-focus-icon{background:rgba(236,72,153,.12)}
        .sv-tour-focus-copy{min-width:0;display:flex;flex-direction:column;gap:3px}
        .sv-tour-focus-copy small{color:var(--sv-tour-muted);font:800 .53rem/1 Inter,system-ui,sans-serif;letter-spacing:.15em}
        .sv-tour-focus-copy strong{color:var(--sv-tour-text);font:700 .74rem/1.25 Inter,system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .sv-tour-focus-arrow{margin-left:auto;color:var(--sv-tour-accent);font-size:.94rem;animation:svTourNudge .9s ease-in-out infinite alternate}
        .sv-tour-progress{width:100%;height:3px;margin:0 0 13px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
        .sv-tour-progress-fill{height:100%;border-radius:inherit;background:linear-gradient(90deg,#a87925,var(--sv-tour-accent),#ffe6aa);box-shadow:0 0 14px rgba(212,175,55,.5);transition:width .45s cubic-bezier(.2,.75,.25,1)}
        html[data-theme="light"] .sv-tour-progress-fill{background:linear-gradient(90deg,#147384,#40bac1)}
        html[data-theme="golden"] .sv-tour-progress-fill{background:linear-gradient(90deg,#a855f7,#ec4899,#f9a8d4)}
        .sv-tour-controls{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .sv-tour-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:0 15px;border-radius:12px;border:1px solid var(--sv-tour-line);background:rgba(255,255,255,.045);color:var(--sv-tour-text);font:750 .76rem/1 Inter,system-ui,sans-serif;cursor:pointer;transition:transform .2s,border-color .2s,background .2s}
        .sv-tour-btn:hover{transform:translateY(-1px);border-color:var(--sv-tour-accent)}
        .sv-tour-btn:focus-visible,.sv-tour-close:focus-visible,.sv-tour-offer-x:focus-visible{outline:2px solid var(--sv-tour-accent,#d4af37);outline-offset:3px}
        .sv-tour-btn:disabled{opacity:.38;cursor:default;transform:none}
        .sv-tour-btn-primary{border-color:transparent;color:#17130a;background:linear-gradient(135deg,#f3d992,#c69a41);box-shadow:0 8px 26px rgba(212,175,55,.18)}
        html[data-theme="light"] .sv-tour-btn-primary{color:#fff;background:linear-gradient(135deg,#248fa0,#126b80);box-shadow:0 8px 24px rgba(22,121,138,.18)}
        html[data-theme="golden"] .sv-tour-btn-primary{color:#fff;background:linear-gradient(135deg,#ec4899,#a855f7);box-shadow:0 8px 24px rgba(236,72,153,.2)}
        .sv-tour-step-count{color:var(--sv-tour-muted);font:700 .62rem/1 Inter,system-ui,sans-serif;letter-spacing:.14em}
        .sv-tour-footnote{margin-top:12px;padding-top:10px;border-top:1px solid var(--sv-tour-line);color:var(--sv-tour-muted);font:500 .61rem/1.45 Inter,system-ui,sans-serif;letter-spacing:.015em}
        #svTourOffer{--sv-tour-accent:#d4af37;--sv-tour-text:#f8f5ed;--sv-tour-muted:#a7afbf;--sv-tour-line:rgba(255,255,255,.12);display:none;position:fixed;inset:0;z-index:2147483006;align-items:center;justify-content:center;padding:24px;background:rgba(3,6,14,.78);backdrop-filter:blur(14px);box-sizing:border-box}
        html[data-theme="light"] #svTourOffer{--sv-tour-accent:#16798a;--sv-tour-text:#13202a;--sv-tour-muted:#637280;--sv-tour-line:rgba(22,121,138,.18)}
        html[data-theme="golden"] #svTourOffer{--sv-tour-accent:#ec4899;--sv-tour-text:#fff3f8;--sv-tour-muted:#c5aebe;--sv-tour-line:rgba(236,72,153,.2)}
        .sv-tour-offer-card{position:relative;isolation:isolate;overflow:hidden;width:min(560px,100%);max-height:min(88vh,800px);overflow-y:auto;padding:34px 38px 28px;border-radius:30px;border:1px solid rgba(212,175,55,.29);background:radial-gradient(ellipse at 50% -14%,rgba(212,175,55,.2),transparent 52%),linear-gradient(145deg,#121a2c,#080d18);color:#f8f5ed;box-shadow:0 40px 120px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,255,255,.1);text-align:center;animation:svTourPanelIn .58s cubic-bezier(.2,.75,.25,1) both}
        html[data-theme="light"] .sv-tour-offer-card{border-color:rgba(22,121,138,.22);background:radial-gradient(ellipse at 50% -14%,rgba(22,121,138,.15),transparent 52%),linear-gradient(145deg,#fff,#f0f7f9);color:#13202a;box-shadow:0 40px 100px rgba(20,40,55,.24),inset 0 1px 0 #fff}
        html[data-theme="golden"] .sv-tour-offer-card{border-color:rgba(236,72,153,.32);background:radial-gradient(ellipse at 50% -14%,rgba(236,72,153,.2),transparent 52%),linear-gradient(145deg,#211326,#100b18);color:#fff3f8}
        .sv-tour-offer-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.045);color:inherit;font-size:1.15rem;cursor:pointer}
        .sv-tour-offer-brand{display:inline-flex;align-items:center;gap:8px;color:var(--sv-tour-accent,#d4af37);font:800 .64rem/1 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase}
        .sv-tour-offer-brand b{display:grid;place-items:center;width:24px;height:24px;border-radius:8px;background:linear-gradient(135deg,#f3d992,#c69a41);color:#15110a;font-size:.9rem}
        html[data-theme="light"] .sv-tour-offer-brand b{background:linear-gradient(135deg,#248fa0,#126b80);color:#fff}
        html[data-theme="golden"] .sv-tour-offer-brand b{background:linear-gradient(135deg,#ec4899,#a855f7);color:#fff}
        .sv-tour-orb{position:relative;width:94px;height:94px;margin:23px auto 19px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff4d1,#e7c675 34%,#a97927 75%,#4d351a);box-shadow:0 0 0 9px rgba(212,175,55,.07),0 0 55px rgba(212,175,55,.32);animation:svTourOrb 4.8s ease-in-out infinite}
        .sv-tour-orb::before,.sv-tour-orb::after{content:"";position:absolute;inset:-12px;border:1px solid rgba(232,195,105,.36);border-radius:50%;animation:svTourOrbit 3.6s ease-out infinite}
        .sv-tour-orb::after{inset:-23px;animation-delay:1.5s;opacity:.52}
        .sv-tour-orb i{color:#37240b;font-size:1.7rem;filter:drop-shadow(0 1px 0 rgba(255,255,255,.6))}
        html[data-theme="light"] .sv-tour-orb{background:radial-gradient(circle at 35% 30%,#eaffff,#68c7cf 38%,#16798a 78%,#0e4452);box-shadow:0 0 0 9px rgba(22,121,138,.07),0 0 55px rgba(22,121,138,.23)}
        html[data-theme="light"] .sv-tour-orb i{color:#fff}
        html[data-theme="golden"] .sv-tour-orb{background:radial-gradient(circle at 35% 30%,#ffe4f3,#f472b6 38%,#a855f7 78%,#4b1f59);box-shadow:0 0 0 9px rgba(236,72,153,.08),0 0 55px rgba(236,72,153,.28)}
        html[data-theme="golden"] .sv-tour-orb i{color:#fff}
        .sv-tour-offer-kicker{margin:0 0 10px;color:var(--sv-tour-accent,#d4af37);font:800 .64rem/1.3 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase}
        .sv-tour-offer-title{margin:0 auto 12px;max-width:480px;font:600 clamp(2rem,7vw,3rem)/1.02 Georgia,"Times New Roman",serif;letter-spacing:-.045em}
        .sv-tour-offer-title em{color:#e6c778;font-style:italic}
        html[data-theme="light"] .sv-tour-offer-title em{color:#16798a}
        html[data-theme="golden"] .sv-tour-offer-title em{color:#f472b6}
        .sv-tour-offer-copy{max-width:430px;margin:0 auto;color:#aeb6c7;font:400 .91rem/1.65 Inter,system-ui,sans-serif}
        html[data-theme="light"] .sv-tour-offer-copy{color:#5b6875}
        html[data-theme="golden"] .sv-tour-offer-copy{color:#c5aebe}
        .sv-tour-offer-pills{display:flex;justify-content:center;gap:7px;flex-wrap:wrap;margin:20px 0 22px}
        .sv-tour-offer-pills span{padding:7px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.035);color:inherit;font:700 .64rem/1 Inter,system-ui,sans-serif}
        html[data-theme="light"] .sv-tour-offer-pills span{border-color:rgba(22,121,138,.15);background:rgba(22,121,138,.04)}
        .sv-tour-offer-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
        .sv-tour-offer-actions .sv-tour-btn{min-height:48px;padding-inline:20px}
        .sv-tour-offer-note{margin:15px 0 0;color:#8c95a7;font:500 .65rem/1.45 Inter,system-ui,sans-serif}
        html[data-theme="light"] .sv-tour-offer-note{color:#697887}
        @keyframes svTourPanelIn{from{opacity:0;transform:translateY(15px) scale(.985);filter:blur(4px)}to{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
        @keyframes svTourArrowFlow{to{stroke-dashoffset:-36}}
        @keyframes svTourHalo{0%,100%{box-shadow:0 0 0 4px rgba(212,175,55,.1),0 0 25px rgba(212,175,55,.38),inset 0 0 18px rgba(212,175,55,.05)}50%{box-shadow:0 0 0 8px rgba(212,175,55,.04),0 0 42px rgba(212,175,55,.62),inset 0 0 24px rgba(212,175,55,.1)}}
        @keyframes svTourShimmer{0%,45%{left:-45%;opacity:0}55%{opacity:.8}100%{left:120%;opacity:0}}
        @keyframes svTourPing{0%{left:0;opacity:0}20%{opacity:1}100%{left:calc(100% - 5px);opacity:0}}
        @keyframes svTourChipIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        @keyframes svTourBlink{50%{opacity:0}}
        @keyframes svTourNudge{from{transform:translateX(-2px)}to{transform:translateX(3px)}}
        @keyframes svTourOrb{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-4px) scale(1.03)}}
        @keyframes svTourOrbit{0%{transform:scale(.88);opacity:.7}100%{transform:scale(1.2);opacity:0}}
        @media(max-width:760px){
          #demoTooltip{width:calc(100vw - 20px);max-width:calc(100vw - 20px)}
          .sv-tour-panel{padding:16px 16px 13px;border-radius:23px;max-height:62dvh}
          .sv-tour-topline{margin-bottom:13px}
          .sv-tour-title{font-size:clamp(1.38rem,6vw,1.8rem);margin-bottom:7px}
          .sv-tour-copy{font-size:.82rem;line-height:1.48}
          .sv-tour-visual{display:none}
          .sv-tour-focus{margin:11px 0;padding:8px 9px}
          .sv-tour-progress{margin-bottom:10px}
          .sv-tour-footnote{font-size:.56rem;margin-top:9px;padding-top:8px}
          .sv-tour-btn{min-height:43px;padding:0 12px;font-size:.72rem}
          .sv-tour-offer-card{width:100%;padding:28px 20px 22px;border-radius:26px;max-height:90dvh}
          .sv-tour-orb{width:76px;height:76px;margin:18px auto 16px}
          .sv-tour-offer-copy{font-size:.84rem}
          .sv-tour-offer-actions{flex-direction:column}
          .sv-tour-offer-actions .sv-tour-btn{width:100%}
        }
        @media(prefers-reduced-motion:reduce){#demoTooltip *,#svTourOffer *{animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important;transition-duration:.01ms!important}}
      `;
      document.head.appendChild(style);
    }

    this.demoCanvas = document.createElement('canvas');
    this.demoCanvas.id = 'demoCanvas';
    this.demoCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.demoCanvas);

    this.demoArrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.demoArrowSvg.id = 'svDemoArrowSvg';
    this.demoArrowSvg.setAttribute('aria-hidden', 'true');
    this.demoArrowSvg.innerHTML = `
      <defs>
        <linearGradient id="svDemoArrowGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#fff0bd" stop-opacity=".72"></stop>
          <stop offset="55%" stop-color="#d4af37"></stop>
          <stop offset="100%" stop-color="#fff0bd"></stop>
        </linearGradient>
        <marker id="svDemoArrowMarker" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto">
          <path id="svDemoArrowHead" d="M1 1 L10 6 L1 11 Z"></path>
        </marker>
      </defs>
      <path id="svDemoArrowPath" d=""></path>
      <circle id="svDemoArrowDot" r="4.5" cx="0" cy="0" fill="#fff2c2"></circle>`;
    document.body.appendChild(this.demoArrowSvg);
    this.demoArrowPath = this.demoArrowSvg.querySelector('#svDemoArrowPath');
    this.demoArrowDot = this.demoArrowSvg.querySelector('#svDemoArrowDot');

    this.demoHalo = document.createElement('div');
    this.demoHalo.id = 'svDemoHalo';
    this.demoHalo.setAttribute('aria-hidden', 'true');
    document.body.appendChild(this.demoHalo);

    this.demoTooltip = document.createElement('div');
    this.demoTooltip.id = 'demoTooltip';
    this.demoTooltip.setAttribute('role', 'dialog');
    this.demoTooltip.setAttribute('aria-modal', 'true');
    this.demoTooltip.setAttribute('aria-label', 'Guided tour of the study workspace');
    document.body.appendChild(this.demoTooltip);

    this.demoOffer = document.createElement('div');
    this.demoOffer.id = 'svTourOffer';
    this.demoOffer.setAttribute('role', 'dialog');
    this.demoOffer.setAttribute('aria-modal', 'true');
    this.demoOffer.setAttribute('aria-labelledby', 'svTourOfferTitle');
    document.body.appendChild(this.demoOffer);

    this._tourActive = false;
    this._tourOfferOpen = false;
    this._tourWizardOpened = false;
    this._tourState = null;
    this._tourOfferBodySnapshot = null;

    this.demoCanvas.onclick = e => { e.preventDefault(); e.stopPropagation(); };
    window.addEventListener('resize', () => { if (this._tourActive) this._updateDemoGeometry(); });
    window.addEventListener('scroll', () => { if (this._tourActive) this._updateDemoGeometry(); }, true);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => { if (this._tourActive) this._updateDemoGeometry(); });
      window.visualViewport.addEventListener('scroll', () => { if (this._tourActive) this._updateDemoGeometry(); });
    }
  }

  _premiumTourStorageKey() {
    let uid = '', email = '', identity = '';
    try {
      const user = window.firebaseAuthInstance?.currentUser;
      uid = user?.uid || localStorage.getItem('sv_uid') || '';
      email = user?.email || '';
      if (!uid && !email) {
        const rawName = user?.displayName || this.userName || localStorage.getItem('sv_user') || 'device';
        identity = String(rawName).trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64) || 'device';
      }
    } catch(e) { identity = 'device'; }
    const raw = uid ? `uid_${uid}` : email ? `email_${email.toLowerCase()}` : `name_${identity || 'device'}`;
    let hash = 2166136261;
    for (let i = 0; i < raw.length; i++) { hash ^= raw.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return `sv_premium_tour_v3_${(hash >>> 0).toString(36)}`;
  }

  _hasSeenPremiumTour() {
    try { return localStorage.getItem(this._premiumTourStorageKey()) === '1'; } catch(e) { return false; }
  }

  _markPremiumTourSeen() {
    try { localStorage.setItem(this._premiumTourStorageKey(), '1'); } catch(e){}
  }

  _maybeOfferFirstDemo() {
    if (this._tourActive || this._tourOfferOpen || this._hasSeenPremiumTour()) return;
    this._showTourOffer();
  }

  _showTourOffer() {
    if (!this.demoOffer || this._tourOfferOpen || this._hasSeenPremiumTour()) return;
    const rawName = this.userName || this._lsGet('sv_user') || '';
    const firstName = String(rawName).trim().split(/\s+/)[0];
    const greeting = firstName && firstName !== 'Scholar' ? `Welcome, <strong>${this._esc(firstName)}</strong>.` : 'Welcome to your study studio.';
    this.demoOffer.innerHTML = `
      <div class="sv-tour-offer-card">
        <button class="sv-tour-offer-x" type="button" data-offer-action="later" aria-label="Close guided tour offer">×</button>
        <div class="sv-tour-offer-brand"><b>✦</b> SAVOIRÉ · GUIDED MODE</div>
        <div class="sv-tour-orb" aria-hidden="true"><i class="fas fa-graduation-cap"></i></div>
        <div class="sv-tour-offer-kicker">YOUR FIRST STUDY SESSION</div>
        <h1 class="sv-tour-offer-title" id="svTourOfferTitle">${greeting}<br>Want to see a <em>demo?</em></h1>
        <p class="sv-tour-offer-copy">Take a short, animated walkthrough of the real dashboard. See how one topic becomes a complete, interactive study session.</p>
        <div class="sv-tour-offer-pills" aria-label="Included in the tour">
          <span><i class="fas fa-book-open"></i> Notes</span>
          <span><i class="fas fa-layer-group"></i> Flashcards</span>
          <span><i class="fas fa-question-circle"></i> Quizzes</span>
          <span><i class="fas fa-project-diagram"></i> Mind maps</span>
        </div>
        <div class="sv-tour-offer-actions">
          <button class="sv-tour-btn sv-tour-btn-primary" type="button" data-offer-action="start"><i class="fas fa-play"></i> Yes — show me around</button>
          <button class="sv-tour-btn" type="button" data-offer-action="later">Not now</button>
        </div>
        <p class="sv-tour-offer-note">About a minute · replay anytime from <strong>Watch Demo</strong> in the sidebar</p>
      </div>`;
    this.demoOffer.style.display = 'flex';
    this._tourOfferOpen = true;
    this._tourOfferBodySnapshot = { overflow: document.body.style.overflow, hadModalClass: document.body.classList.contains('sv-modal-open') };
    document.body.style.overflow = 'hidden';
    document.body.classList.add('sv-modal-open');
    const handleOfferAction = action => {
      this._markPremiumTourSeen();
      this._closeTourOffer();
      if (action === 'start') setTimeout(() => this._openDemo(), 120);
    };
    this.demoOffer.querySelectorAll('[data-offer-action="start"]').forEach(btn => btn.addEventListener('click', () => handleOfferAction('start')));
    this.demoOffer.querySelectorAll('[data-offer-action="later"]').forEach(btn => btn.addEventListener('click', () => handleOfferAction('later')));
    this.demoOffer.onclick = e => { if (e.target === this.demoOffer) handleOfferAction('later'); };
    setTimeout(() => this.demoOffer.querySelector('[data-offer-action="start"]')?.focus(), 100);
  }

  _closeTourOffer() {
    if (!this.demoOffer || !this._tourOfferOpen) return;
    this._markPremiumTourSeen();
    this.demoOffer.style.display = 'none';
    this._tourOfferOpen = false;
    this.demoOffer.onclick = null;
    const snapshot = this._tourOfferBodySnapshot;
    const otherModalOpen = [...document.querySelectorAll('.modal-overlay')].some(m => getComputedStyle(m).display !== 'none');
    if (!otherModalOpen) {
      document.body.style.overflow = snapshot?.overflow || '';
      if (snapshot?.hadModalClass) document.body.classList.add('sv-modal-open');
      else document.body.classList.remove('sv-modal-open');
    }
    this._tourOfferBodySnapshot = null;
  }

  _drawDemoSpotlight(rect) {
    const canvas = this.demoCanvas;
    if (!canvas) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    ctx.fillStyle = 'rgba(3,6,14,.78)';
    ctx.fillRect(0, 0, vw, vh);
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const pad = Math.max(7, Math.min(14, Math.min(rect.width, rect.height) * .035));
    const x = Math.max(4, rect.left - pad), y = Math.max(4, rect.top - pad);
    const w = Math.min(vw - x - 4, rect.width + pad * 2), h = Math.min(vh - y - 4, rect.height + pad * 2);
    const r = Math.min(22, Math.max(10, Math.min(w, h) * .08));
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = document.documentElement.dataset.theme === 'golden' ? 'rgba(244,132,191,.98)' : document.documentElement.dataset.theme === 'light' ? 'rgba(71,183,194,.98)' : 'rgba(235,201,121,.98)';
    ctx.lineWidth = 2;
    ctx.shadowColor = document.documentElement.dataset.theme === 'golden' ? '#ec4899' : document.documentElement.dataset.theme === 'light' ? '#16899a' : '#d4af37';
    ctx.shadowBlur = 17;
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); ctx.stroke();
    ctx.restore();

    if (this.demoHalo) {
      Object.assign(this.demoHalo.style, { display: 'block', left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: r + 'px' });
    }
  }

  _getDemoTarget(step) {
    const selectors = step?.target || [];
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (!el) continue;
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (cs.display !== 'none' && cs.visibility !== 'hidden' && rect.width > 0 && rect.height > 0) return el;
    }
    return null;
  }

  _scrollDemoTargetIntoView(target) {
    if (!target) return;
    const r = target.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.top < 48 || r.bottom > vh - 48) {
      try { target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }); } catch(e){}
    }
  }

  _getDemoVisual(type) {
    switch (type) {
      case 'workspace':
        return `<div class="sv-mini-flow"><div class="sv-mini-node"><i class="fas fa-lightbulb"></i>One topic</div><span class="sv-mini-line"></span><div class="sv-mini-node"><i class="fas fa-sparkles"></i>Study session</div><span class="sv-mini-line"></span><div class="sv-mini-node"><i class="fas fa-brain"></i>Learn it</div></div>`;
      case 'routes':
        return `<div class="sv-mini-route"><div class="sv-mini-route-card"><i class="fas fa-magic"></i><span>Study Wizard<small>Step-by-step control</small></span></div><div class="sv-mini-route-card"><i class="fas fa-bolt"></i><span>All 5 formats<small>One complete pack</small></span></div></div>`;
      case 'formats':
        return `<div class="sv-mini-chiprow"><span class="sv-mini-chip"><i class="fas fa-book-open"></i>Notes</span><span class="sv-mini-chip"><i class="fas fa-layer-group"></i>Cards</span><span class="sv-mini-chip"><i class="fas fa-question-circle"></i>Quiz</span><span class="sv-mini-chip"><i class="fas fa-align-left"></i>Summary</span><span class="sv-mini-chip"><i class="fas fa-project-diagram"></i>Mind map</span></div>`;
      case 'topic':
        return `<div class="sv-mini-input"><i class="fas fa-pen" style="color:var(--sv-tour-accent)"></i> &nbsp;Photosynthesis — how plants make energy<span>Question, concept, or your own notes<span class="sv-mini-caret"></span></span></div>`;
      case 'personalize':
        return `<div class="sv-mini-tune"><div><i class="fas fa-globe"></i>Language<strong>English</strong></div><div><i class="fas fa-chart-line"></i>Depth<strong>Detailed</strong></div><div><i class="fas fa-pen-fancy"></i>Style<strong>Simple</strong></div></div>`;
      default:
        return `<div class="sv-mini-output"><div class="sv-mini-output-card"><i class="fas fa-book-open"></i> NOTES<strong>Ready to review</strong></div><div class="sv-mini-output-card"><i class="fas fa-layer-group"></i> CARDS<strong>Flip to recall</strong></div><div class="sv-mini-output-card"><i class="fas fa-file-pdf"></i> EXPORT<strong>Save or share</strong></div></div>`;
    }
  }

  _openDemo() {
    if (!this.demoCanvas || !this.demoTooltip || this._tourActive) return;
    this._markPremiumTourSeen();
    const wizard = this.el.wizardModal;
    const wizardWasOpen = !!wizard && getComputedStyle(wizard).display !== 'none';
    const savedData = this.wizardData ? JSON.parse(JSON.stringify(this.wizardData)) : null;
    this._tourState = {
      wizardWasOpen,
      wizardData: savedData,
      wizardStep: this.wizardStep,
      wizardFile: this.wizardFile,
      bodyOverflow: document.body.style.overflow,
      hadModalClass: document.body.classList.contains('sv-modal-open'),
    };
    if (wizardWasOpen) this._closeModal('wizardModal');
    this._tourWizardOpened = false;
    this._tourActive = true;
    this.demoStep = 0;
    this.demoCanvas.style.display = 'block';
    this.demoTooltip.style.display = 'block';
    this.demoArrowSvg.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('sv-modal-open');
    this._renderDemoStep();
  }

  _renderDemoStep() {
    const step = DEMO_STEPS[this.demoStep];
    if (!step || !this.demoTooltip) return;

    if (!step.openWizard && this._tourWizardOpened) {
      this._closeModal('wizardModal');
      this._tourWizardOpened = false;
      document.body.style.overflow = 'hidden';
      document.body.classList.add('sv-modal-open');
    }

    if (step.openWizard) {
      if (!this._tourWizardOpened || !this.el.wizardModal || getComputedStyle(this.el.wizardModal).display === 'none') {
        this._openWizard();
        this._tourWizardOpened = true;
      }
      if (typeof step.wizardStep === 'number' && this.wizardStep !== step.wizardStep) {
        this.wizardStep = step.wizardStep;
        this._renderWizardStep();
      }
    }

    const pct = Math.round(((this.demoStep + 1) / DEMO_STEPS.length) * 100);
    const count = String(step.step).padStart(2, '0');
    const isLast = !!step.isLast;
    this.demoTooltip.innerHTML = `
      <section class="sv-tour-panel" aria-label="${step.kicker}">
        <div class="sv-tour-topline">
          <div class="sv-tour-brand"><span class="sv-tour-mark">✦</span><span>SAVOIRÉ · GUIDED TOUR</span></div>
          <button class="sv-tour-close" type="button" data-tour-action="close" aria-label="Close guided tour">×</button>
        </div>
        <div class="sv-tour-meta"><span>${step.kicker}</span><span class="sv-tour-counter">${count} / ${String(DEMO_STEPS.length).padStart(2, '0')}</span></div>
        <h2 class="sv-tour-title">${step.title}</h2>
        <p class="sv-tour-copy">${step.body}</p>
        <div class="sv-tour-visual" aria-hidden="true">${this._getDemoVisual(step.visual)}</div>
        <div class="sv-tour-focus">
          <span class="sv-tour-focus-icon"><i class="fas ${step.focusIcon}"></i></span>
          <span class="sv-tour-focus-copy"><small>FOLLOW THE GLOW</small><strong>${step.targetLabel}</strong></span>
          <i class="fas fa-arrow-up-right-from-square sv-tour-focus-arrow" aria-hidden="true"></i>
        </div>
        <div class="sv-tour-progress" aria-label="Tour progress"><div class="sv-tour-progress-fill" style="width:${pct}%"></div></div>
        <div class="sv-tour-controls">
          <button class="sv-tour-btn" type="button" data-tour-action="back" ${this.demoStep === 0 ? 'disabled' : ''}><i class="fas fa-arrow-left"></i> Back</button>
          <span class="sv-tour-step-count">${count} / ${String(DEMO_STEPS.length).padStart(2, '0')}</span>
          <button class="sv-tour-btn sv-tour-btn-primary" type="button" data-tour-action="next">${isLast ? '<i class="fas fa-rocket"></i> Start studying' : 'Continue <i class="fas fa-arrow-right"></i>'}</button>
        </div>
        <div class="sv-tour-footnote">← / → to move · Esc to close · Replay anytime from <strong>Watch Demo</strong></div>
      </section>`;

    this.demoTooltip.querySelector('[data-tour-action="close"]')?.addEventListener('click', () => this._closeDemo());
    this.demoTooltip.querySelector('[data-tour-action="back"]')?.addEventListener('click', () => this._prevDemo());
    this.demoTooltip.querySelector('[data-tour-action="next"]')?.addEventListener('click', () => isLast ? this._finishDemoAndStart() : this._nextDemo());
    setTimeout(() => { if (this._tourActive) this.demoTooltip.querySelector('[data-tour-action="next"]')?.focus({ preventScroll: true }); }, 170);

    const target = this._getDemoTarget(step);
    this._scrollDemoTargetIntoView(target);
    this.demoTooltip.style.display = 'block';
    this.demoCanvas.style.display = 'block';
    this.demoArrowSvg.style.display = 'block';
    requestAnimationFrame(() => this._updateDemoGeometry());
  }

  _updateDemoGeometry() {
    if (!this._tourActive) return;
    const step = DEMO_STEPS[this.demoStep];
    const target = this._getDemoTarget(step);
    if (!target) {
      this._drawDemoSpotlight(null);
      if (this.demoHalo) this.demoHalo.style.display = 'none';
      this._placeDemoTooltip(null, null);
      if (this.demoArrowPath) this.demoArrowPath.setAttribute('d', '');
      return;
    }
    const rect = target.getBoundingClientRect();
    this._drawDemoSpotlight(rect);
    this._placeDemoTooltip(rect, step.arrow);
    this._drawDemoArrow(rect);
  }

  _placeDemoTooltip(rect, preferredArrow) {
    if (!this.demoTooltip) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const mobile = vw <= 760;
    const margin = mobile ? 10 : 18;
    const width = mobile ? Math.max(280, vw - 20) : Math.min(430, vw - margin * 2);
    const maxH = mobile ? Math.max(260, Math.round(vh * .62)) : Math.max(320, vh - margin * 2);
    this.demoTooltip.style.width = width + 'px';
    this.demoTooltip.style.maxWidth = `calc(100vw - ${margin * 2}px)`;
    this.demoTooltip.style.maxHeight = maxH + 'px';
    this.demoTooltip.style.transform = 'none';
    this.demoTooltip.style.left = margin + 'px';
    this.demoTooltip.style.top = margin + 'px';
    this.demoTooltip.style.right = 'auto';
    this.demoTooltip.style.bottom = 'auto';
    const panel = this.demoTooltip.firstElementChild;
    if (panel) { panel.style.maxHeight = maxH + 'px'; panel.style.overflowY = 'auto'; }
    const h = Math.min(Math.max(panel?.getBoundingClientRect().height || 360, 220), maxH);

    if (!rect) {
      this.demoTooltip.style.left = Math.max(margin, (vw - width) / 2) + 'px';
      this.demoTooltip.style.top = Math.max(margin, (vh - h) / 2) + 'px';
      return;
    }

    if (mobile) {
      const above = Math.max(0, rect.top - margin);
      const below = Math.max(0, vh - rect.bottom - margin);
      const placeAtTop = above >= h + 14 || (above >= below && rect.top > vh * .42);
      this.demoTooltip.style.left = margin + 'px';
      this.demoTooltip.style.top = (placeAtTop ? margin : Math.max(margin, vh - h - margin)) + 'px';
      return;
    }

    const targetCx = rect.left + rect.width / 2;
    const targetCy = rect.top + rect.height / 2;
    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
    const dirOrder = [];
    if (preferredArrow) dirOrder.push(preferredArrow);
    const fallback = rect.left < vw * .36 ? ['right','down','up','left'] : rect.right > vw * .64 ? ['left','down','up','right'] : ['down','up','right','left'];
    fallback.forEach(d => { if (!dirOrder.includes(d)) dirOrder.push(d); });
    const candidates = dirOrder.map(dir => {
      let left = targetCx - width / 2, top = targetCy - h / 2;
      if (dir === 'right') { left = rect.right + 18; top = targetCy - h / 2; }
      if (dir === 'left')  { left = rect.left - width - 18; top = targetCy - h / 2; }
      if (dir === 'down')  { left = targetCx - width / 2; top = rect.bottom + 18; }
      if (dir === 'up')    { left = targetCx - width / 2; top = rect.top - h - 18; }
      const rawLeft = left, rawTop = top;
      left = clamp(left, margin, Math.max(margin, vw - width - margin));
      top = clamp(top, margin, Math.max(margin, vh - h - margin));
      const ix = Math.max(0, Math.min(left + width, rect.right) - Math.max(left, rect.left));
      const iy = Math.max(0, Math.min(top + h, rect.bottom) - Math.max(top, rect.top));
      const overlap = ix * iy;
      const fits = rawLeft >= margin && rawTop >= margin && rawLeft + width <= vw - margin && rawTop + h <= vh - margin;
      return { left, top, fits, overlap, dir };
    });
    const chosen = candidates.find(c => c.fits && c.overlap < width * h * .08) || candidates.find(c => c.fits) || candidates.sort((a,b) => a.overlap - b.overlap)[0];
    this.demoTooltip.style.left = chosen.left + 'px';
    this.demoTooltip.style.top = chosen.top + 'px';
  }

  _drawDemoArrow(rect) {
    const svg = this.demoArrowSvg, path = this.demoArrowPath;
    if (!svg || !path || !rect) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    svg.setAttribute('width', String(vw));
    svg.setAttribute('height', String(vh));
    const card = this.demoTooltip.getBoundingClientRect();
    const tx = rect.left + rect.width / 2, ty = rect.top + rect.height / 2;
    const cx = card.left + card.width / 2, cy = card.top + card.height / 2;
    const dx = tx - cx, dy = ty - cy;
    let sx, sy, ex, ey;
    if (Math.abs(dx) > Math.abs(dy)) {
      sx = dx > 0 ? card.right : card.left;
      sy = Math.max(card.top + 24, Math.min(card.bottom - 24, ty));
      ex = dx > 0 ? rect.left : rect.right;
      ey = Math.max(rect.top + 8, Math.min(rect.bottom - 8, sy));
    } else {
      sx = Math.max(card.left + 28, Math.min(card.right - 28, tx));
      sy = dy > 0 ? card.bottom : card.top;
      ex = Math.max(rect.left + 8, Math.min(rect.right - 8, sx));
      ey = dy > 0 ? rect.top : rect.bottom;
    }
    const bend = Math.max(36, Math.min(125, Math.hypot(ex - sx, ey - sy) * .34));
    const c1x = sx + (Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) * bend : 0);
    const c1y = sy + (Math.abs(dx) > Math.abs(dy) ? 0 : Math.sign(dy) * bend);
    const c2x = ex - (Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) * bend : 0);
    const c2y = ey - (Math.abs(dx) > Math.abs(dy) ? 0 : Math.sign(dy) * bend);
    path.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    path.setAttribute('marker-end', 'url(#svDemoArrowMarker)');
    if (this.demoArrowDot) { this.demoArrowDot.setAttribute('cx', ex.toFixed(1)); this.demoArrowDot.setAttribute('cy', ey.toFixed(1)); }
  }

  _nextDemo() {
    if (this.demoStep < DEMO_STEPS.length - 1) { this.demoStep++; this._renderDemoStep(); }
  }

  _prevDemo() {
    if (this.demoStep > 0) { this.demoStep--; this._renderDemoStep(); }
  }

  _jumpDemo(step) {
    const n = Math.max(0, Math.min(DEMO_STEPS.length - 1, Number(step) || 0));
    this.demoStep = n;
    this._renderDemoStep();
  }

  _finishDemoAndStart() {
    if (!this._tourWizardOpened) {
      this._openWizard();
      this._tourWizardOpened = true;
    }
    this.wizardData.topic = '';
    this.wizardStep = 1;
    this._renderWizardStep();
    this._closeDemo(true);
    if (window.innerWidth > 760) setTimeout(() => this._el('wTopicInp')?.focus(), 180);
  }

  _closeDemo(keepWizard = false, force = false) {
    if (this.demoCanvas) this.demoCanvas.style.display = 'none';
    if (this.demoTooltip) this.demoTooltip.style.display = 'none';
    if (this.demoArrowSvg) this.demoArrowSvg.style.display = 'none';
    if (this.demoHalo) this.demoHalo.style.display = 'none';
    this._qsa('.demo-highlighted').forEach(el => el.classList.remove('demo-highlighted'));

    const state = this._tourState;
    if (state && !keepWizard && !force) {
      if (state.wizardWasOpen) {
        this.wizardData = state.wizardData || this.wizardData;
        this.wizardStep = state.wizardStep;
        this.wizardFile = state.wizardFile || null;
        this._renderWizardStep();
        this._openModal('wizardModal');
      } else if (this._tourWizardOpened) {
        this._closeModal('wizardModal');
      }
    }
    this._tourActive = false;
    this._tourWizardOpened = false;

    if (!keepWizard && !force && !state?.wizardWasOpen) {
      const otherModalOpen = [...document.querySelectorAll('.modal-overlay')].some(m => getComputedStyle(m).display !== 'none');
      if (!otherModalOpen) {
        document.body.style.overflow = state?.bodyOverflow || '';
        if (state?.hadModalClass) document.body.classList.add('sv-modal-open');
        else document.body.classList.remove('sv-modal-open');
      }
    }
    this._tourState = null;
  }

  // ─── MODAL SYSTEM ────────────────────────────────────────────────────────────

  _openModal(id) {
    const el = this._el(id);
    if (!el) return;
    el.style.display = 'flex';
    document.body.classList.add('sv-modal-open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const f = el.querySelector('input, textarea, button, [tabindex]');
      if (f) f.focus();
    }, 120);
  }

  _closeModal(id) {
    const el = this._el(id);
    if (!el) return;
    el.style.display = 'none';
    const any = [...document.querySelectorAll('.modal-overlay')].some(m => m.style.display === 'flex');
    if (!any) {
      document.body.style.overflow = '';
      document.body.classList.remove('sv-modal-open');
    }
  }

  _closeAllModals() {
    this._qsa('.modal-overlay').forEach(m => { m.style.display = 'none'; });
    document.body.style.overflow = '';
    document.body.classList.remove('sv-modal-open');
    this._closeDropdown();
    this._closeDemo(false, true);
    if (this._tourOfferOpen) this._closeTourOffer();
    this._closeLiveNotesModal();
  }

  _confirm(msg, cb) {
    if (this.el.confirmMsg) this.el.confirmMsg.textContent = msg;
    this.confirmCb = cb;
    this._openModal('confirmModal');
  }

  _toggleDropdown() { if (this.el.avDropdown) this.el.avDropdown.classList.toggle('open'); }
  _closeDropdown()  { if (this.el.avDropdown) this.el.avDropdown.classList.remove('open'); }

  // ─── TOAST NOTIFICATIONS ─────────────────────────────────────────────────────

  _toast(type, icon, msg, dur=4200) {
    if (!this.el.toastContainer) return;
    while (this.el.toastContainer.children.length >= 4) {
      this.el.toastContainer.removeChild(this.el.toastContainer.firstChild);
    }
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<i class="fas ${icon}"></i><span>${this._esc(msg)}</span>`;
    t.setAttribute('role', 'alert');
    t.addEventListener('click', () => { t.classList.add('removing'); setTimeout(() => t.remove(), 300); });
    this.el.toastContainer.appendChild(t);
    setTimeout(() => {
      if (t.parentNode) { t.classList.add('removing'); setTimeout(() => { if (t.parentNode) t.remove(); }, 300); }
    }, dur);
  }

  // ─── ALL EVENT BINDINGS ──────────────────────────────────────────────────────

  _bindAll() {
    const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };
    document.addEventListener('click', (e) => {
      const nav = e.target.closest('.nav-item[data-nav]');
      if (nav && !e.defaultPrevented) {
        const k = nav.getAttribute('data-nav');
        if (k === 'wizard') this._openWizard();
        else if (k === 'all') this._openMega();
        else if (k === 'history') this._openHistModal();
        else if (k === 'saved') this._openSavedModal();
        else if (k === 'settings') this._openSettingsModal();
        else if (k === 'focus') this._toggleFocus();
      }
    }, true);

    on(this.el.sbToggle,   'click', () => this._toggleSidebar());
    on(this.el.sbBackdrop, 'click', () => this._closeSidebar());
    if (this.el.sbToggle) this.el.sbToggle.setAttribute('aria-expanded', 'false');
    const mobileMenuToggle = document.querySelector('.mobile-menu-btn');
    if (mobileMenuToggle) {
      // Replace the legacy inline class-toggles so backdrop and aria state stay in sync.
      mobileMenuToggle.onclick = null;
      mobileMenuToggle.addEventListener('click', e => { e.preventDefault(); this._toggleSidebar(); });
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }

    on(this.el.navWizard,  'click', () => this._openWizard());
    on(this.el.navAll,     'click', () => this._openMega());
    on(this.el.navHistory, 'click', () => this._openHistModal());
    const shb = document.getElementById('statHistBtn');
    const ssb = document.getElementById('statSavedBtn');
    if (shb) shb.addEventListener('click', () => this._openHistModal());
    if (ssb) ssb.addEventListener('click', () => this._openSavedModal());
    on(this.el.navSaved,   'click', () => this._openSavedModal());
    on(this.el.navSettings,'click', () => this._openSettingsModal());
    on(this.el.navFocus,   'click', () => this._toggleFocus());
    on(this.el.demoReplayBtn,'click', () => this._openDemo());

    on(this.el.themeBtn,        'click', () => this._toggleTheme());
    on(this.el.settingsBtn,     'click', () => this._openSettingsModal());
    on(this.el.wizardHeaderBtn, 'click', () => this._openWizard());
    on(this.el.megaHeaderBtn,   'click', () => this._openMega());

    const emptyWizBtn = this._el('emptyWizardBtn');
    on(emptyWizBtn, 'click', () => this._openWizard());
    const emptyMegBtn = this._el('emptyMegaBtn');
    on(emptyMegBtn, 'click', () => this._openMega());

    this._qsa('.es-feat-chip[data-tool]').forEach(chip => {
      chip.addEventListener('click', () => {
        const tool = chip.dataset.tool;
        if (tool) this._showFeatureDetails(tool);
      });
      chip.style.cursor = 'pointer';
    });

    if (this.el.homeLink) this.el.homeLink.addEventListener('click', e => { e.preventDefault(); this._clearOutput(); this._showToolbar(false); });
    if (this.el.dhLogo)   this.el.dhLogo.addEventListener('click', () => { this._clearOutput(); this._showToolbar(false); });

    on(this.el.lpHistAll,  'click', () => this._openHistModal());
    on(this.el.lpSavedAll, 'click', () => this._openSavedModal());
    on(this.el.aboutToggleBtn, 'click', () => this._toggleAbout());

    on(this.el.avBtn, 'click', e => { e.stopPropagation(); this._toggleDropdown(); });
    on(this.el.avHist,     'click', () => { this._closeDropdown(); this._openHistModal(); });
    on(this.el.avSaved,    'click', () => { this._closeDropdown(); this._openSavedModal(); });
    on(this.el.avSettings, 'click', () => { this._closeDropdown(); this._openSettingsModal(); });
    on(this.el.avClear,    'click', () => { this._closeDropdown(); /* Clear data hidden, use logout instead */ if (window.performLogout) window.performLogout(); else this._confirm('Clear ALL data? Cannot be undone.', () => this._clearAllData()); });
    const avLogout = this._el('avLogout');
    if (avLogout) avLogout.addEventListener('click', () => { this._closeDropdown(); if (window.performLogout) window.performLogout(); });
    document.addEventListener('click', e => {
      if (!e.target.closest('#avBtn') && !e.target.closest('#avDropdown')) this._closeDropdown();
    });

    on(this.el.copyBtn,     'click', () => this._copyResult());
    on(this.el.pdfBtn,      'click', () => this._downloadPDF());
    on(this.el.saveBtn,     'click', () => this._saveNote());
    on(this.el.shareBtn,    'click', () => this._shareResult());
    on(this.el.clearBtn,    'click', () => this._clearOutput());
    on(this.el.newWizardBtn,'click', () => this._openWizard());
    on(this.el.focusModeBtn,'click', () => this._toggleFocus());
    const lnBtn = document.getElementById('liveNotesBtn');
    if (lnBtn) lnBtn.addEventListener('click', () => this._showLiveNotesModal());
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this._closeLiveNotesModal();
    });
    const up = document.getElementById('svUploadCloud');
    const dn = document.getElementById('svDownloadCloud');
    const cl = document.getElementById('svClearLocalOnly');
    if (up) up.addEventListener('click', () => this._uploadLocalToCloud());
    if (dn) dn.addEventListener('click', () => this._downloadCloudToLocal());
    if (cl) cl.addEventListener('click', () => this._confirm('Clear local history & saved on this device? Cloud stays.', () => {
      this.history = []; this.saved = [];
      this._lsDel('sv_history'); this._lsDel('sv_saved');
      this._renderSidebarHistory(); this._renderSidebarSaved(); this._updateAllStats();
      this._toast('success','fa-broom','Local history cleared');
    }));
    const exitF = document.getElementById('svExitFocus');
    if (exitF) exitF.addEventListener('click', () => this._setFocusMode(false));
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        this._toggleFocus();
      }
    });

    on(this.el.histSearchInput, 'input', e => {
      const active = this._qs('.hist-filter.active')?.dataset?.filter || 'all';
      this._renderHistModal(active, e.target.value);
    });
    const hsc = this._el('histSearchClear');
    on(hsc, 'click', () => { if (this.el.histSearchInput) this.el.histSearchInput.value = ''; this._renderHistModal(); });
    on(this.el.clearHistBtn, 'click', () => {
      this._confirm('Clear all history?', () => {
        this.history = [];
        this._save('sv_history', this.history);
        this._renderHistModal();
        this._renderSidebarHistory();
        this._updateAllStats();
        this._toast('info', 'fa-trash', 'History cleared.');
      });
    });
    on(this.el.exportHistBtn, 'click', () => this._exportData());
    this._qsa('.hist-filter').forEach(b => {
      b.addEventListener('click', () => {
        this._qsa('.hist-filter').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        this._renderHistModal(b.dataset.filter, this.el.histSearchInput?.value || '');
      });
    });

    on(this.el.saveNameBtn,       'click', () => this._saveName());
    on(this.el.saveDefaultLangBtn,'click', () => this._saveDefaultLang());
    on(this.el.exportDataBtn,     'click', () => this._exportData());
    on(this.el.importBackupBtn,   'click', () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.json';
      inp.onchange = e => { if (e.target.files[0]) this._importData(e.target.files[0]); };
      inp.click();
    });
    on(this.el.clearDataBtn, 'click', () => this._confirm('Delete ALL data? Cannot be undone.', () => this._clearAllData()));
    this._qsa('[data-theme-btn]').forEach(b => b.addEventListener('click', () => this._setTheme(b.dataset.themeBtn)));
    this._qsa('[data-pdf-theme]').forEach(b => b.addEventListener('click', () => this._setPdfTheme(b.dataset.pdfTheme)));
    this._qsa('.font-sz').forEach(b => b.addEventListener('click', () => this._setFontSize(b.dataset.size)));

    on(this.el.welcomeBtn,      'click',   () => this._submitWelcome());
    on(this.el.welcomeSkip,     'click',   () => this._skipWelcome());
    on(this.el.welcomeNameInput,'keydown', e => { if (e.key === 'Enter') this._submitWelcome(); });
    on(this.el.welcomeBackBtn,  'click',   () => this._dismissOverlay('welcomeBackOverlay'));

    if (this.el.megaTopicInput) {
      this.el.megaTopicInput.addEventListener('input', e => {
        const v = e.target.value.slice(0, 4000);
        e.target.value = v;
        if (this.el.megaCharCount) this.el.megaCharCount.textContent = `${v.length} / 4000`;
      });
    }
    on(this.el.megaGenerateBtn, 'click', () => this._runMega());
    this._qsa('.mega-sugg-pill').forEach(b => {
      b.addEventListener('click', () => {
        const t = b.dataset.topic;
        if (t && this.el.megaTopicInput) {
          this.el.megaTopicInput.value = t;
          if (this.el.megaCharCount) this.el.megaCharCount.textContent = `${t.length} / 4000`;
        }
      });
    });

    this._qsa('[data-close]').forEach(b => b.addEventListener('click', () => this._closeModal(b.dataset.close)));
    this._qsa('.modal-close').forEach(b => {
      const ov = b.closest('.modal-overlay');
      if (ov) b.addEventListener('click', () => this._closeModal(ov.id));
    });
    this._qsa('.modal-overlay').forEach(ov => {
      ov.addEventListener('click', e => { if (e.target === ov) this._closeModal(ov.id); });
    });

    on(this.el.confirmOkBtn, 'click', () => {
      this._closeModal('confirmModal');
      if (typeof this.confirmCb === 'function') this.confirmCb();
      this.confirmCb = null;
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) this._closeSidebar();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { if (this._tourOfferOpen) this._closeTourOffer(); this._closeAllModals(); return; }
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'k': e.preventDefault(); this._openWizard();    break;
          case 'h': e.preventDefault(); this._openHistModal(); break;
          case 'b': e.preventDefault(); this._toggleSidebar(); break;
          case 's': e.preventDefault(); this._saveNote();      break;
          case 'p': e.preventDefault(); this._downloadPDF();   break;
          case 'm': e.preventDefault(); this._openMega();      break;
        }
      }

      if (this._tourActive) {
        if (e.key === 'ArrowRight') this._nextDemo();
        else if (e.key === 'ArrowLeft') this._prevDemo();
        return;
      }

      if (this.fcCards.length) {
        if (e.key === 'ArrowRight') this._fcNav(1);
        else if (e.key === 'ArrowLeft')  this._fcNav(-1);
        else if (e.key === ' ')          { e.preventDefault(); this._fcFlip(); }
        else if (e.key === 's' || e.key === 'S') this._fcShuffle();
      }
    });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// INITIALIZATION
// ─────────────────────────────────────────────────────────────────────────────

window._welcomeSetAvatar = function(idx) {
  if (!window._app) return;
  window._app.avatarEmojiIdx = idx;
  window._app._lsSet('sv_avatar_emoji', String(idx));
  document.querySelectorAll('.wavatarBtn').forEach((btn, i) => {
    btn.classList.toggle('active', i === idx);
  });
  window._app._updateUserUI();
};

window._welcomeValidateName = function() {
  const inp  = document.getElementById('welcomeNameInput');
  const hint = document.getElementById('welcomeNameHint');
  if (!inp || !hint) return;
  const val = inp.value.trim();
  if (val.length === 0) {
    hint.textContent = '';
    inp.classList.remove('name-ok', 'name-err');
  } else if (val.length < 2) {
    hint.textContent = '⚠️ Please enter at least 2 characters';
    hint.style.color = '#ffae00';
    inp.classList.add('name-err'); inp.classList.remove('name-ok');
  } else {
    hint.textContent = `✓ Hello, ${val}! Let's get started 🎓`;
    hint.style.color = '#00ff88';
    inp.classList.add('name-ok'); inp.classList.remove('name-err');
  }
};

window.addEventListener('DOMContentLoaded', () => {
  window._app = new SavoireApp();
  window._sav = window._app;

  const wInp = document.getElementById('welcomeNameInput');
  if (wInp) wInp.addEventListener('input', window._welcomeValidateName);

    console.log('%c✅ Savoiré AI v2.0 — All Systems Online', 'color:#00ff88;font-size:13px;font-weight:bold');
  try {
    if (window.visualViewport) {
      const syncDock = () => {
        const vv = window.visualViewport;
        const kb = vv.height < window.innerHeight - 80;
        document.body.classList.toggle('sv-kb', kb);
      };
      window.visualViewport.addEventListener('resize', syncDock);
    }
  } catch(e){}
  console.log('%c📊 Sessions tracked | 🔥 Streak monitored | 📄 World-class PDF | 📡 Live streaming', 'color:#00d4ff;font-size:11px');
});


// ─────────────────────────────────────────────────────────────────────────────
// SECTION v2.1 (A) · VOICE INPUT ENGINE
// Mounts a mic on every topic field. Web Speech API — no extra API key.
// Added in v2.1. Self-contained IIFE so nothing above it is touched.
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// SECTION v2.1 (B) · WIZARD CHROME
// Upper rail, segmented progress, summary chips, quick-generate, ← → keys.
// Decorates the markup _renderWizardStep() already produces.
// ─────────────────────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────
// SECTION v2.1 (C) · INSTANT ASK BAR (voice-first home input) + icon fallback
// ─────────────────────────────────────────────────────────────────────────────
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


// ═══════════════════════════════════════════════════════════════════════════════
// v2.1 — VERSION STAMP
// ═══════════════════════════════════════════════════════════════════════════════
console.log('%c🛠 v2.1 · voice input + new wizard GUI active', 'color:#22d3ee;font-size:12px');

// ═══════════════════════════════════════════════════════════════════════════════════════════════════
// END OF FILE — app.js v2.1  (voice input · wizard GUI · phone GUI)
// Built by Sooban Talha Technologies | soobantalhatech.xyz
// Founder: Sooban Talha | "Think Less. Know More."
// Free forever for every student on Earth.
// ═══════════════════════════════════════════════════════════════════════════════════════════════════�

window.performLogout = async function(){
  try { localStorage.removeItem('sv_firebase_token'); sessionStorage.removeItem('sv_firebase_token'); } catch(e){}
  try {
    const { getAuth, signOut } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js");
    await signOut(window.firebaseAuthInstance || getAuth());
  } catch(e){}
  window.location.href = '/login.html';
};
window.openCreditHistory = function(){
  if (window._app && window._app._openCreditHistory) return window._app._openCreditHistory();
};
// On phones, move the live plan-expiry chip and token meter into the sidebar Credits card.
(function installMobilePlanStatus(){
  const styleId = 'sv-mobile-plan-status-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      html body #mobilePlanStatus { display:none !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus { display:flex !important; flex-direction:column !important; align-items:stretch !important; gap:8px !important; width:100% !important; margin:0 0 3px !important; }
      html body.sv-mobile-plan-status #leftPanel #creditSidebar { background:radial-gradient(120% 90% at 0% 0%,rgba(34,211,238,.17),transparent 54%),radial-gradient(90% 90% at 100% 100%,rgba(168,85,247,.11),transparent 55%),linear-gradient(145deg,#101b2b,#0b111d 65%,#141327) !important; border-color:rgba(66,211,238,.34) !important; box-shadow:0 16px 38px rgba(0,0,0,.30),inset 0 1px 0 rgba(255,255,255,.055) !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip { position:relative !important; inset:auto !important; transform:none !important; align-self:flex-start !important; display:inline-flex !important; align-items:center !important; justify-content:flex-start !important; width:max-content !important; max-width:100% !important; min-width:0 !important; height:40px !important; min-height:40px !important; margin:0 !important; padding:0 14px 0 8px !important; gap:8px !important; border-radius:13px !important; background:linear-gradient(135deg,rgba(0,217,255,.16),rgba(59,130,246,.10)) !important; border:1px solid rgba(0,217,255,.33) !important; color:#D9F8FF !important; box-shadow:0 5px 18px rgba(0,217,255,.10),inset 0 1px 0 rgba(255,255,255,.08) !important; white-space:nowrap !important; font-size:.72rem !important; font-weight:750 !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip i { display:grid !important; place-items:center !important; flex:0 0 24px !important; width:24px !important; height:24px !important; border-radius:8px !important; color:#00D9FF !important; background:rgba(0,217,255,.13) !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #daysLeftVal { color:#F2FCFF !important; font-weight:850 !important; font-variant-numeric:tabular-nums !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #daysLeftLbl { margin-left:-4px !important; color:#9EC4D2 !important; font-size:.66rem !important; font-weight:650 !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip::after { content:none !important; display:none !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter { position:relative !important; inset:auto !important; transform:none !important; display:grid !important; grid-template-columns:25px minmax(0,1fr) !important; grid-template-rows:auto 6px !important; align-items:center !important; gap:7px 10px !important; width:100% !important; max-width:100% !important; min-width:0 !important; min-height:62px !important; margin:0 !important; padding:9px 11px !important; box-sizing:border-box !important; border-radius:15px !important; background:linear-gradient(135deg,rgba(255,255,255,.075),rgba(255,255,255,.025)) !important; border:1px solid rgba(173,215,239,.19) !important; color:#EAF5FC !important; font-size:.66rem !important; box-shadow:inset 0 1px 0 rgba(255,255,255,.065),0 8px 20px rgba(0,0,0,.14) !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter > i { grid-column:1 !important; grid-row:1 !important; display:grid !important; place-items:center !important; width:24px !important; height:24px !important; border-radius:8px !important; color:#31E2F4 !important; background:rgba(0,217,255,.13) !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter #tokenCount { grid-column:2 !important; grid-row:1 !important; display:block !important; min-width:0 !important; justify-self:stretch !important; text-align:right !important; white-space:normal !important; overflow-wrap:anywhere !important; font-family:var(--font-mono,ui-monospace,monospace) !important; font-size:.64rem !important; font-weight:750 !important; line-height:1.25 !important; color:#EAF5FC !important; font-variant-numeric:tabular-nums !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter .token-track { display:block !important; position:relative !important; grid-column:1/-1 !important; grid-row:2 !important; flex:none !important; width:100% !important; min-width:0 !important; min-height:6px !important; height:6px !important; overflow:hidden !important; border-radius:999px !important; background:rgba(225,240,250,.14) !important; box-shadow:inset 0 1px 2px rgba(0,0,0,.35) !important; }
      html body.sv-mobile-plan-status #mobilePlanStatus #tokenBar { display:block !important; height:100% !important; min-height:6px !important; border-radius:999px !important; box-shadow:0 0 9px rgba(0,217,255,.42) !important; background:linear-gradient(90deg,#00D9FF,#3B82F6 58%,#A855F7); }
      html body.sv-mobile-plan-status #leftPanel #creditSidebar #creditBalance, html body.sv-mobile-plan-status #leftPanel #creditSidebar .credit-progress, html body.sv-mobile-plan-status #leftPanel #creditSidebar .credit-meta, html body.sv-mobile-plan-status #leftPanel #creditSidebar #creditPlanBadge { display:none !important; }
      html body.sv-mobile-plan-status:has(#leftPanel.mobile-open) #leftPanel .user-profile-sidebar { margin:0 12px 10px !important; min-height:76px !important; align-items:center !important; }
      html body.sv-mobile-plan-status #leftPanel .user-info-sidebar { display:flex !important; flex-direction:column !important; justify-content:center !important; align-self:center !important; min-width:0 !important; }
      html body.sv-mobile-plan-status #leftPanel .user-name-sidebar { display:block !important; margin:0 0 3px !important; line-height:1.15 !important; font-size:.91rem !important; }
      html body.sv-mobile-plan-status #leftPanel .user-tagline-sidebar { margin:0 !important; line-height:1.25 !important; }
      html[data-theme="light"] body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip { background:linear-gradient(135deg,rgba(0,150,175,.09),rgba(59,130,246,.06)) !important; border-color:rgba(25,111,129,.25) !important; color:#1E4752 !important; }
      html[data-theme="light"] body.sv-mobile-plan-status #mobilePlanStatus #daysLeftVal { color:#12343E !important; }
      html[data-theme="light"] body.sv-mobile-plan-status #mobilePlanStatus #daysLeftLbl { color:#42616B !important; }
      html[data-theme="light"] body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter { background:linear-gradient(135deg,rgba(32,70,78,.07),rgba(255,255,255,.65)) !important; border-color:rgba(32,70,78,.18) !important; color:#213A43 !important; }
      html[data-theme="light"] body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter #tokenCount { color:#263F48 !important; }
      html[data-theme="golden"] body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip { background:linear-gradient(135deg,rgba(236,72,153,.15),rgba(168,85,247,.10)) !important; border-color:rgba(236,72,153,.34) !important; color:#FCE7F3 !important; }
      html[data-theme="golden"] body.sv-mobile-plan-status #mobilePlanStatus #daysLeftChip i, html[data-theme="golden"] body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter > i { color:#F9A8D4 !important; background:rgba(236,72,153,.13) !important; }
      html[data-theme="golden"] body.sv-mobile-plan-status #mobilePlanStatus #tokenMeter { background:linear-gradient(135deg,rgba(236,72,153,.09),rgba(168,85,247,.045)) !important; border-color:rgba(236,72,153,.23) !important; color:#FCE7F3 !important; }
      html[data-theme="golden"] body.sv-mobile-plan-status #mobilePlanStatus #tokenBar { background:linear-gradient(90deg,#EC4899,#A855F7 58%,#F9A8D4); }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function mount(){
    const days = document.getElementById('daysLeftChip');
    const meter = document.getElementById('tokenMeter');
    const host = document.getElementById('mobilePlanStatus');
    if (!days || !meter || !host) return;

    let daysMarker = days.__svHomeMarker;
    if (!daysMarker) {
      daysMarker = document.createComment('daysLeftChip home position');
      days.parentNode.insertBefore(daysMarker, days);
      days.__svHomeMarker = daysMarker;
    }
    let meterMarker = meter.__svHomeMarker;
    if (!meterMarker) {
      meterMarker = document.createComment('tokenMeter home position');
      meter.parentNode.insertBefore(meterMarker, meter);
      meter.__svHomeMarker = meterMarker;
    }

    function applyLayout(){
      const mobile = window.matchMedia ? window.matchMedia('(max-width: 1024px)').matches : window.innerWidth <= 1024;
      document.body.classList.toggle('sv-mobile-plan-status', mobile);
      if (mobile) {
        if (days.parentNode !== host) host.appendChild(days);
        if (meter.parentNode !== host) host.appendChild(meter);
      } else {
        if (daysMarker.parentNode) daysMarker.parentNode.insertBefore(days, daysMarker.nextSibling);
        if (meterMarker.parentNode) meterMarker.parentNode.insertBefore(meter, meterMarker.nextSibling);
      }
    }
    let resizeFrame = 0;
    const schedule = () => {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => { resizeFrame = 0; applyLayout(); });
    };
    applyLayout();
    window.addEventListener('resize', schedule, {passive:true});
    window.addEventListener('orientationchange', schedule, {passive:true});
    if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule, {passive:true});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
