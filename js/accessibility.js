(function initAccessibilityWidget() {
  if (document.getElementById('a11y-root')) return;

  const STORAGE_KEY = 'lawyer_site_a11y_v1';
  const defaultState = {
    fontLevel: 0, // 0, 1, 2, 3
    highContrast: false,
    grayscale: false,
    highlightLinks: false,
    readableFont: false,
    stopAnimations: false,
    focusRing: false
  };

  let state = { ...defaultState };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) state = { ...defaultState, ...JSON.parse(saved) };
  } catch (e) {}

  // הוספת עוגן לדילוג לתוכן הראשי
  const mainEl = document.querySelector('main');
  if (mainEl) {
    if (!mainEl.id) mainEl.id = 'main-content';
    if (!mainEl.hasAttribute('tabindex')) mainEl.setAttribute('tabindex', '-1');
  }

  // הזרקת סגנונות הנגישות
  const style = document.createElement('style');
  style.id = 'a11y-styles';
  style.textContent = `
    .a11y-skip-link {
      position: fixed;
      top: -100px;
      right: 16px;
      z-index: 10000;
      background: #0F172A;
      color: #FACC15;
      border: 2px solid #FACC15;
      padding: 10px 18px;
      border-radius: 8px;
      font-weight: 700;
      text-decoration: none;
      transition: top 0.15s ease;
    }
    .a11y-skip-link:focus {
      top: 16px;
      outline: 3px solid #FFFFFF;
    }

    /* הגדלת טקסט */
    html.a11y-font-1 { font-size: 112%; }
    html.a11y-font-2 { font-size: 125%; }
    html.a11y-font-3 { font-size: 138%; }

    /* גווני אפור (מוחל על אזורי התוכן כדי לא לשבור מיקום צף) */
    html.a11y-grayscale #site-header,
    html.a11y-grayscale main,
    html.a11y-grayscale #site-footer,
    html.a11y-grayscale #mobile-sticky-bar {
      filter: grayscale(100%);
    }

    /* ניגודיות גבוהה */
    html.a11y-high-contrast body,
    html.a11y-high-contrast main,
    html.a11y-high-contrast section,
    html.a11y-high-contrast nav,
    html.a11y-high-contrast footer,
    html.a11y-high-contrast #site-header div,
    html.a11y-high-contrast main div,
    html.a11y-high-contrast #site-footer div {
      background-color: #000000 !important;
      color: #FFFFFF !important;
      border-color: #FACC15 !important;
    }
    html.a11y-high-contrast h1,
    html.a11y-high-contrast h2,
    html.a11y-high-contrast h3,
    html.a11y-high-contrast a,
    html.a11y-high-contrast button {
      color: #FACC15 !important;
    }
    html.a11y-high-contrast a,
    html.a11y-high-contrast button {
      border-color: #FACC15 !important;
    }

    /* הדגשת קישורים וכפתורים */
    html.a11y-highlight-links main a,
    html.a11y-highlight-links main button,
    html.a11y-highlight-links nav a,
    html.a11y-highlight-links footer a {
      text-decoration: underline !important;
      outline: 2px solid #FACC15 !important;
      outline-offset: 2px !important;
    }

    /* פונט קריא */
    html.a11y-readable-font body,
    html.a11y-readable-font h1,
    html.a11y-readable-font h2,
    html.a11y-readable-font h3,
    html.a11y-readable-font p,
    html.a11y-readable-font a,
    html.a11y-readable-font span,
    html.a11y-readable-font button {
      font-family: Arial, Helvetica, sans-serif !important;
      letter-spacing: 0.02em !important;
    }

    /* עצירת אנימציות */
    html.a11y-stop-animations *,
    html.a11y-stop-animations *::before,
    html.a11y-stop-animations *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }

    /* הדגשת פוקוס למקלדת */
    html.a11y-focus-ring *:focus {
      outline: 3px solid #FACC15 !important;
      outline-offset: 3px !important;
    }

    /* כפתור הנגישות הצף */
    #a11y-trigger {
      position: fixed;
      left: 16px;
      bottom: 82px; /* מעל סרגל המובייל */
      z-index: 9990;
      width: 52px;
      height: 52px;
      border-radius: 9999px;
      background-color: #0F172A;
      color: #FFFFFF;
      border: 2px solid #C5A059;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s ease, background-color 0.2s ease;
    }
    #a11y-trigger:hover {
      background-color: #1E293B;
      transform: scale(1.06);
    }
    #a11y-trigger:focus-visible {
      outline: 3px solid #FACC15;
      outline-offset: 3px;
    }
    @media (min-width: 768px) {
      #a11y-trigger {
        left: 24px;
        bottom: 24px;
        width: 56px;
        height: 56px;
      }
    }

    /* תפריט הנגישות */
    #a11y-panel {
      position: fixed;
      left: 12px;
      right: 12px;
      bottom: 142px;
      z-index: 9995;
      max-width: 340px;
      max-height: 70vh;
      overflow-y: auto;
      background: #FFFFFF;
      color: #0F172A;
      border: 2px solid #0F172A;
      border-radius: 16px;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.3);
      padding: 18px;
      direction: rtl;
    }
    @media (min-width: 768px) {
      #a11y-panel {
        left: 24px;
        right: auto;
        bottom: 92px;
        width: 340px;
      }
    }

    .a11y-option-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid #CBD5E1;
      background: #F8FAFC;
      color: #0F172A;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      text-align: right;
    }
    .a11y-option-btn:hover {
      border-color: #C5A059;
      background: #F1F5F9;
    }
    .a11y-option-btn[aria-pressed="true"] {
      background: #0F172A;
      color: #FFFFFF;
      border-color: #C5A059;
      font-weight: 700;
    }
  `;
  document.head.appendChild(style);

  // קישור דילוג לתוכן
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.className = 'a11y-skip-link';
  skipLink.textContent = 'דלג לתוכן המרכזי';
  document.body.insertBefore(skipLink, document.body.firstChild);

  // שליפת פרטי רכז הנגישות מקובץ ההגדרות
  const cfg = window.siteConfig || {};
  const lawyerName = cfg.lawyerName || 'משרד עורכי דין';
  const phone = cfg.phone || '050-0000000';
  const email = cfg.email || 'office@example.com';
  const address = cfg.address || '';

  // יצירת רכיבי הממשק
  const root = document.createElement('div');
  root.id = 'a11y-root';
  root.innerHTML = `
    <!-- כפתור נגישות צף -->
    <button
      id="a11y-trigger"
      type="button"
      aria-label="פתח תפריט נגישות"
      aria-expanded="false"
      aria-controls="a11y-panel"
      title="תפריט נגישות"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z"/>
      </svg>
    </button>

    <!-- חלונית תפריט הנגישות -->
    <div id="a11y-panel" role="dialog" aria-label="כלי נגישות" hidden>
      <div style="display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #E2E8F0; padding-bottom:10px; margin-bottom:12px;">
        <strong style="font-size:16px; color:#0F172A;">כלי נגישות</strong>
        <button id="a11y-close" type="button" aria-label="סגור תפריט נגישות" style="background:none; border:none; font-size:20px; cursor:pointer; color:#475569; padding:2px 6px;">✕</button>
      </div>

      <!-- שליטה בגודל טקסט -->
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; padding:8px 10px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px;">
        <span style="font-size:14px; font-weight:500;">גודל טקסט (<span id="a11y-font-label">100%</span>)</span>
        <div style="display:flex; gap:6px;">
          <button id="a11y-font-dec" type="button" aria-label="הקטן טקסט" style="width:32px; height:32px; border-radius:8px; border:1px solid #0F172A; background:#FFFFFF; color:#0F172A; font-weight:700; cursor:pointer;">א-</button>
          <button id="a11y-font-inc" type="button" aria-label="הגדל טקסט" style="width:32px; height:32px; border-radius:8px; border:1px solid #0F172A; background:#0F172A; color:#FFFFFF; font-weight:700; cursor:pointer;">א+</button>
        </div>
      </div>

      <!-- אפשרויות נגישות -->
      <div style="display:grid; gap:8px;">
        <button type="button" class="a11y-option-btn" data-a11y-toggle="highContrast" aria-pressed="false">
          <span>ניגודיות גבוהה</span><span class="a11y-status">כבוי</span>
        </button>
        <button type="button" class="a11y-option-btn" data-a11y-toggle="grayscale" aria-pressed="false">
          <span>גווני אפור</span><span class="a11y-status">כבוי</span>
        </button>
        <button type="button" class="a11y-option-btn" data-a11y-toggle="highlightLinks" aria-pressed="false">
          <span>הדגשת קישורים וכפתורים</span><span class="a11y-status">כבוי</span>
        </button>
        <button type="button" class="a11y-option-btn" data-a11y-toggle="readableFont" aria-pressed="false">
          <span>פונט קריא (Arial)</span><span class="a11y-status">כבוי</span>
        </button>
        <button type="button" class="a11y-option-btn" data-a11y-toggle="stopAnimations" aria-pressed="false">
          <span>עצירת אנימציות ותנועה</span><span class="a11y-status">כבוי</span>
        </button>
        <button type="button" class="a11y-option-btn" data-a11y-toggle="focusRing" aria-pressed="false">
          <span>הדגשת ניווט מקלדת</span><span class="a11y-status">כבוי</span>
        </button>
      </div>

      <!-- כפתורי פעולה תחתונים -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px; padding-top:12px; border-top:1px solid #E2E8F0;">
        <button id="a11y-reset" type="button" style="padding:9px; border-radius:8px; border:1px solid #DC2626; background:#FEF2F2; color:#B91C1C; font-size:13px; font-weight:700; cursor:pointer;">איפוס הגדרות</button>
        <button id="a11y-open-statement" type="button" style="padding:9px; border-radius:8px; border:1px solid #0F172A; background:#0F172A; color:#C5A059; font-size:13px; font-weight:700; cursor:pointer;">הצהרת נגישות</button>
      </div>
    </div>

    <!-- חלון הצהרת נגישות -->
    <div id="a11y-statement-modal" role="dialog" aria-modal="true" aria-labelledby="a11y-statement-title" hidden style="position:fixed; inset:0; z-index:10000; background:rgba(15,23,42,0.75); display:none; align-items:center; justify-content:center; padding:16px; direction:rtl;">
      <div style="background:#FFFFFF; color:#0F172A; max-width:640px; width:100%; max-height:85vh; overflow-y:auto; border-radius:16px; padding:24px; border-top:4px solid #C5A059; box-shadow:0 25px 50px rgba(0,0,0,0.4);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h2 id="a11y-statement-title" style="font-size:22px; font-weight:700; color:#0F172A;">הצהרת נגישות</h2>
          <button id="a11y-statement-close" type="button" aria-label="סגור הצהרת נגישות" style="background:none; border:none; font-size:22px; cursor:pointer; color:#475569;">✕</button>
        </div>

        <div style="font-size:14px; line-height:1.75; color:#334155; display:grid; gap:12px;">
          <p><strong>${lawyerName}</strong> רואה חשיבות רבה במתן שירות שוויוני, מכבד, נגיש ומקצועי לכלל לקוחותיו והגולשים באתר, לרבות אנשים עם מוגבלויות, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, תשנ"ח-1998 והתקנות שהותקנו מכוחו.</p>
          <p><strong>התאמות הנגישות שבוצעו באתר:</strong><br>
          האתר נבנה בהתאמה להנחיות הנגישות בתקן הישראלי ת"י 5568 (המבוסס על WCAG 2.0/2.1 ברמה AA). בין ההתאמות שבוצעו: מבנה סמנטי ברור, התאמה למובייל, ניווט מקלדת ואפשרות דילוג לתוכן המרכזי, וכן תפריט נגישות המאפשר הגדלת טקסט, ניגודיות גבוהה, גווני אפור, הדגשת קישורים, מעבר לפונט קריא ועצירת אנימציות.</p>
          <p><strong>הבהרה בנוגע לתכנים חיצוניים:</strong><br>
          ייתכן כי חלק מהתכנים המוטמעים באתר שמקורם בשירותי צד שלישי (כגון סרטוני YouTube או Instagram) אינם בשליטתנו המלאה ורמת נגישותם תלויה בספקים החיצוניים.</p>
          <p><strong>פנייה לרכז הנגישות ודיווח על תקלות:</strong><br>
          אנו ממשיכים לפעול לשיפור נגישות האתר. אם נתקלתם בקושי בגלישה באתר או שיש לכם הצעה לשיפור, נשמח שתפנו אלינו ונפעל לטפל בפנייה בהקדם:<br>
          • <strong>איש קשר / רכז נגישות:</strong> ${lawyerName}<br>
          • <strong>טלפון:</strong> ${phone}<br>
          • <strong>דוא"ל:</strong> ${email}${address ? `<br>• <strong>כתובת המשרד:</strong> ${address}` : ''}</p>
          <p style="font-size:12px; color:#64748B;">הצהרת הנגישות עודכנה לאחרונה בתאריך: דצמבר 2026.</p>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const html = document.documentElement;
  const trigger = document.getElementById('a11y-trigger');
  const panel = document.getElementById('a11y-panel');
  const closeBtn = document.getElementById('a11y-close');
  const fontLabel = document.getElementById('a11y-font-label');
  const fontInc = document.getElementById('a11y-font-inc');
  const fontDec = document.getElementById('a11y-font-dec');
  const resetBtn = document.getElementById('a11y-reset');
  const openStatementBtn = document.getElementById('a11y-open-statement');
  const statementModal = document.getElementById('a11y-statement-modal');
  const statementCloseBtn = document.getElementById('a11y-statement-close');

  const fontPercents = ['100%', '112%', '125%', '138%'];

  function applyState() {
    html.classList.remove('a11y-font-1', 'a11y-font-2', 'a11y-font-3');
    if (state.fontLevel > 0) html.classList.add(`a11y-font-${state.fontLevel}`);
    fontLabel.textContent = fontPercents[state.fontLevel] || '100%';

    html.classList.toggle('a11y-high-contrast', state.highContrast);
    html.classList.toggle('a11y-grayscale', state.grayscale);
    html.classList.toggle('a11y-highlight-links', state.highlightLinks);
    html.classList.toggle('a11y-readable-font', state.readableFont);
    html.classList.toggle('a11y-stop-animations', state.stopAnimations);
    html.classList.toggle('a11y-focus-ring', state.focusRing);

    root.querySelectorAll('[data-a11y-toggle]').forEach(btn => {
      const key = btn.getAttribute('data-a11y-toggle');
      const active = Boolean(state[key]);
      btn.setAttribute('aria-pressed', String(active));
      const statusEl = btn.querySelector('.a11y-status');
      if (statusEl) statusEl.textContent = active ? 'פעיל' : 'כבוי';
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function togglePanel(forceOpen) {
    const isHidden = panel.hasAttribute('hidden');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isHidden;
    if (shouldOpen) {
      panel.removeAttribute('hidden');
      trigger.setAttribute('aria-expanded', 'true');
    } else {
      panel.setAttribute('hidden', '');
      trigger.setAttribute('aria-expanded', 'false');
    }
  }

  function openStatement() {
    togglePanel(false);
    statementModal.removeAttribute('hidden');
    statementModal.style.display = 'flex';
    statementCloseBtn.focus();
  }

  function closeStatement() {
    statementModal.setAttribute('hidden', '');
    statementModal.style.display = 'none';
  }

  // חשיפת פתיחת ההצהרה גם לקישור בתחתית האתר
  window.openAccessibilityStatement = openStatement;

  trigger.addEventListener('click', () => togglePanel());
  closeBtn.addEventListener('click', () => togglePanel(false));

  fontInc.addEventListener('click', () => {
    if (state.fontLevel < 3) {
      state.fontLevel++;
      applyState();
    }
  });

  fontDec.addEventListener('click', () => {
    if (state.fontLevel > 0) {
      state.fontLevel--;
      applyState();
    }
  });

  root.querySelectorAll('[data-a11y-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-a11y-toggle');
      state[key] = !state[key];
      applyState();
    });
  });

  resetBtn.addEventListener('click', () => {
    state = { ...defaultState };
    applyState();
  });

  openStatementBtn.addEventListener('click', openStatement);
  statementCloseBtn.addEventListener('click', closeStatement);
  statementModal.addEventListener('click', (e) => {
    if (e.target === statementModal) closeStatement();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      togglePanel(false);
      closeStatement();
    }
  });

  applyState();
})();
