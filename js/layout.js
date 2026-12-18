async function loadSiteLayout() {
  let config = {
    lawyerName: 'עו"ד דרור',
    firmTitle: 'משרד עורכי דין',
    tagline: 'ייצוג משפטי מדויק ואישי',
    phone: '050-0000000',
    whatsappNumber: '972500000000',
    email: 'office@example.com',
    address: 'תל אביב'
  };

  try {
    const response = await fetch('./data/site-config.json');
    if (response.ok) {
      config = await response.json();
    }
  } catch (error) {
    console.warn('נטענו נתוני ברירת מחדל', error);
  }

  // שמירת ההגדרות זמינות גם למודול הנגישות ולמודולים עתידיים
  window.siteConfig = config;

  const cleanPhone = config.phone.replace(/[^0-9+]/g, '');
  const waLink = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('שלום, הגעתי דרך האתר ואשמח לתיאום ייעוץ')}`;

  document.querySelectorAll('[data-config]').forEach(el => {
    const key = el.getAttribute('data-config');
    if (config[key]) el.textContent = config[key];
  });

  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <nav aria-label="ניווט ראשי" class="bg-navy text-white sticky top-0 z-40 border-b border-white/10 shadow-md">
        <div class="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="index.html" class="flex flex-col">
            <span class="font-luxury text-xl md:text-2xl font-bold tracking-wide text-gold">${config.lawyerName}</span>
            <span class="text-xs text-slate-300">${config.firmTitle}</span>
          </a>

          <div class="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="index.html" class="hover:text-gold transition">דף הבית</a>
            <a href="#services" class="hover:text-gold transition">תחומי עיסוק</a>
            <a href="#videos" class="hover:text-gold transition">סרטוני ייעוץ</a>
            <a href="#small-claim" class="bg-gold text-navy font-bold px-5 py-2.5 rounded transition">הגשת תביעה קטנה</a>
          </div>

          <button id="mobile-menu-btn" class="md:hidden text-gold p-2 focus:outline-none" aria-label="פתח תפריט ניווט" aria-expanded="false">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        <div id="mobile-menu" class="hidden md:hidden bg-navy-light border-t border-white/10 px-4 py-4 space-y-3 text-sm">
          <a href="index.html" class="block py-2 hover:text-gold">דף הבית</a>
          <a href="#services" class="block py-2 hover:text-gold">תחומי עיסוק</a>
          <a href="#videos" class="block py-2 hover:text-gold">סרטוני ייעוץ</a>
          <a href="#small-claim" class="block py-2 text-gold font-bold">הגשת תביעה קטנה</a>
        </div>
      </nav>
    `;

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        menuBtn.setAttribute('aria-expanded', String(!isHidden));
      });
    }
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <footer class="bg-navy text-slate-300 py-10 mt-16 border-t-2 border-gold">
        <div class="max-w-6xl mx-auto px-4 text-center md:text-right grid md:grid-cols-2 gap-8">
          <div>
            <h3 class="font-luxury text-xl text-gold font-bold mb-2">${config.lawyerName}</h3>
            <p class="text-sm mb-1">${config.address}</p>
            <p class="text-sm mb-3">טלפון: <a href="tel:${cleanPhone}" class="text-white hover:text-gold">${config.phone}</a> | דוא"ל: ${config.email}</p>
            <button type="button" onclick="window.openAccessibilityStatement && window.openAccessibilityStatement()" class="text-xs text-gold underline hover:text-white cursor-pointer">
              הצהרת נגישות
            </button>
          </div>
          <div class="text-xs text-slate-400 leading-relaxed">
            <p class="font-bold text-slate-300 mb-1">הבהרה משפטית:</p>
            <p>המידע, המאמרים והסרטונים המוצגים באתר זה הינם למידע כללי בלבד ואינם מהווים ייעוץ משפטי, חוות דעת משפטית או תחליף לייעוץ משפטי אישי. פנייה דרך האתר אינה יוצרת יחסי עורך דין-לקוח.</p>
          </div>
        </div>
      </footer>
    `;
  }

  const mobileBar = document.getElementById('mobile-sticky-bar');
  if (mobileBar) {
    mobileBar.innerHTML = `
      <div class="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-navy border-t border-gold/40 shadow-2xl grid grid-cols-3 text-center text-xs font-medium text-white">
        <a href="tel:${cleanPhone}" class="py-3 flex flex-col items-center justify-center border-l border-white/10 active:bg-navy-light">
          <span class="text-gold text-base mb-0.5" aria-hidden="true">📞</span>
          <span>התקשרו</span>
        </a>
        <a href="${waLink}" target="_blank" rel="noopener" class="py-3 flex flex-col items-center justify-center border-l border-white/10 active:bg-navy-light">
          <span class="text-gold text-base mb-0.5" aria-hidden="true">💬</span>
          <span>וואטסאפ</span>
        </a>
        <a href="#small-claim" class="py-3 flex flex-col items-center justify-center bg-gold text-navy font-bold">
          <span class="text-base mb-0.5" aria-hidden="true">⚖️</span>
          <span>תביעה קטנה</span>
        </a>
      </div>
    `;
  }

  // טעינה אוטומטית של מודול הנגישות בכל עמוד באתר
  if (!document.getElementById('a11y-script')) {
    const a11yScript = document.createElement('script');
    a11yScript.id = 'a11y-script';
    a11yScript.src = 'js/accessibility.js';
    document.body.appendChild(a11yScript);
  }
}

document.addEventListener('DOMContentLoaded', loadSiteLayout);
