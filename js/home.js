async function loadHomePage() {
  try {
    const [configRes, marketingRes] = await Promise.all([
      fetch('./data/site-config.json'),
      fetch('./data/marketing.json')
    ]);

    const config = configRes.ok ? await configRes.json() : {};
    const data = marketingRes.ok ? await marketingRes.json() : null;
    if (!data) return;

    // 1. תגית עליונה ותמונת עורך הדין
    const heroBadge = document.getElementById('hero-badge');
    if (heroBadge && data.heroBadge) heroBadge.textContent = data.heroBadge;

    const lawyerImg = document.getElementById('lawyer-portrait');
    if (lawyerImg && config.lawyerImage) {
      lawyerImg.src = config.lawyerImage;
      lawyerImg.alt = config.lawyerName || 'תמונת עורך הדין';
    }

    // 2. אזור אודות
    const aboutTitle = document.getElementById('about-title');
    const aboutSubtitle = document.getElementById('about-subtitle');
    const aboutText = document.getElementById('about-paragraphs');
    const aboutHighlights = document.getElementById('about-highlights');

    if (aboutTitle) aboutTitle.textContent = data.about.title;
    if (aboutSubtitle) aboutSubtitle.textContent = data.about.subtitle;
    if (aboutText) {
      aboutText.innerHTML = data.about.paragraphs
        .map(p => `<p class="text-slate-600 leading-relaxed text-base md:text-lg">${p}</p>`)
        .join('');
    }
    if (aboutHighlights) {
      aboutHighlights.innerHTML = data.about.highlights
        .map(item => `
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center">
            <div class="font-luxury text-xl font-bold text-navy mb-1">${item.value}</div>
            <div class="text-xs md:text-sm text-slate-500">${item.label}</div>
          </div>
        `).join('');
    }

    // 3. תחומי עיסוק
    const servicesTitle = document.getElementById('services-title');
    const servicesSubtitle = document.getElementById('services-subtitle');
    const servicesGrid = document.getElementById('services-grid');

    if (servicesTitle) servicesTitle.textContent = data.servicesTitle;
    if (servicesSubtitle) servicesSubtitle.textContent = data.servicesSubtitle;
    if (servicesGrid) {
      servicesGrid.innerHTML = data.services
        .map(service => `
          <div class="bg-white border border-slate-200 hover:border-gold rounded-2xl p-7 shadow-sm hover:shadow-md transition duration-300 flex flex-col">
            <div class="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center text-2xl mb-5 shadow-sm">
              ${service.icon}
            </div>
            <h3 class="font-luxury text-2xl font-bold text-navy mb-3">${service.title}</h3>
            <p class="text-slate-600 text-sm md:text-base leading-relaxed flex-grow">${service.description}</p>
          </div>
        `).join('');
    }

    // 4. תהליך העבודה
    const processTitle = document.getElementById('process-title');
    const processGrid = document.getElementById('process-grid');
    if (processTitle) processTitle.textContent = data.processTitle;
    if (processGrid) {
      processGrid.innerHTML = data.process
        .map(item => `
          <div class="bg-navy-light border border-white/10 rounded-2xl p-7 relative">
            <span class="font-luxury text-4xl font-bold text-gold/30 block mb-3">${item.step}</span>
            <h3 class="font-luxury text-xl font-bold text-gold mb-2">${item.title}</h3>
            <p class="text-slate-300 text-sm md:text-base leading-relaxed">${item.description}</p>
          </div>
        `).join('');
    }

    // 5. המלצות לקוחות
    const testimonialsTitle = document.getElementById('testimonials-title');
    const testimonialsGrid = document.getElementById('testimonials-grid');
    if (testimonialsTitle) testimonialsTitle.textContent = data.testimonialsTitle;
    if (testimonialsGrid) {
      testimonialsGrid.innerHTML = data.testimonials
        .map(item => `
          <div class="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div class="text-gold text-3xl font-luxury leading-none mb-3">״</div>
              <p class="text-slate-700 text-sm md:text-base leading-relaxed mb-6">${item.quote}</p>
            </div>
            <div class="text-xs font-bold text-navy border-t border-slate-100 pt-4">${item.author}</div>
          </div>
        `).join('');
    }

    // 6. קישור וואטסאפ בכפתור יצירת הקשר
    const ctaWa = document.getElementById('cta-whatsapp');
    if (ctaWa && config.whatsappNumber) {
      ctaWa.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent('שלום עו"ד דרור, הגעתי דרך האתר ואשמח לתיאום שיחה')}`;
    }
  } catch (error) {
    console.error('שגיאה בטעינת תוכן דף הבית:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadHomePage);
