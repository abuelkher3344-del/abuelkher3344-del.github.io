/* ==========================================================================
   أبو الخير للتقنية — Abuelkher Tech
   التفاعلات: البحث الفوري، تصفية التصنيفات، معرض الصور (Lightbox)، والوضع الليلي/النهاري
   ========================================================================== */

(function () {
  // 1. Theme Toggle (Low-Glare Dark Default + Optional Warm Light Mode)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('abuelkher_theme');
  if (savedTheme === 'light') {
    root.setAttribute('data-theme', 'light');
  }

  const themeBtn = document.getElementById('themeToggle');
  function updateThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-label', isLight ? 'التبديل إلى الوضع الليلي الهادئ' : 'التبديل إلى الوضع النهاري الدافئ');
    themeBtn.title = isLight ? 'الوضع الليلي الهادئ' : 'الوضع النهاري الدافئ';
    themeBtn.innerHTML = isLight
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  }
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'light') {
        root.setAttribute('data-theme', 'light');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('abuelkher_theme', next);
      updateThemeIcon();
    });
  }

  // 2. Mobile Menu Toggle
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Instant Search & Category Filtering (Home Page)
  const searchInput = document.getElementById('appSearch');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const appCards = document.querySelectorAll('.app-card');
  const resultsCount = document.getElementById('resultsCount');
  const emptyState = document.getElementById('emptyState');

  if (appCards.length > 0 && (searchInput || filterButtons.length > 0)) {
    let activeCategory = 'all';

    function normalizeAr(str) {
      return (str || '')
        .toLowerCase()
        .replace(/[إأآا]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[\u064B-\u065F]/g, '')
        .trim();
    }

    function applyFilter() {
      const q = normalizeAr(searchInput ? searchInput.value : '');
      let visible = 0;

      appCards.forEach(function (card) {
        const cats = (card.getAttribute('data-categories') || '').split(',');
        const hay = normalizeAr(card.getAttribute('data-search') || card.textContent);
        const catMatch = activeCategory === 'all' || cats.includes(activeCategory);
        const searchMatch = !q || hay.includes(q);

        if (catMatch && searchMatch) {
          card.style.display = '';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });

      if (resultsCount) {
        resultsCount.textContent = 'عرض ' + visible + ' من ' + appCards.length + ' تطبيقاً';
      }
      if (emptyState) {
        emptyState.classList.toggle('visible', visible === 0);
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category') || 'all';
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    applyFilter();
  }

  // 4. Interactive Screenshot Lightbox (App Detail Pages)
  const thumbs = Array.from(document.querySelectorAll('.shot-thumb img'));
  if (thumbs.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="إغلاق">&times;</button>' +
      '<button class="lightbox-nav lightbox-prev" type="button" aria-label="السابق">&#10095;</button>' +
      '<div class="lightbox-content"><img src="" alt="لقطة شاشة مكبرة"></div>' +
      '<button class="lightbox-nav lightbox-next" type="button" aria-label="التالي">&#10094;</button>';
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let currentIdx = 0;

    function showImage(idx) {
      currentIdx = (idx + thumbs.length) % thumbs.length;
      lbImg.src = thumbs[currentIdx].src;
      lbImg.alt = thumbs[currentIdx].alt || 'لقطة شاشة التطبيق';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    thumbs.forEach(function (img, idx) {
      img.parentElement.addEventListener('click', function () {
        showImage(idx);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', function () { showImage(currentIdx - 1); });
    nextBtn.addEventListener('click', function () { showImage(currentIdx + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showImage(currentIdx - 1);
      if (e.key === 'ArrowLeft') showImage(currentIdx + 1);
    });
  }

  // 5. Copy Link / Share Button
  const shareBtn = document.getElementById('shareAppBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async function () {
      const url = window.location.href;
      const title = document.title;
      if (navigator.share) {
        try {
          await navigator.share({ title: title, url: url });
          return;
        } catch (e) {}
      }
      try {
        await navigator.clipboard.writeText(url);
        const orig = shareBtn.textContent;
        shareBtn.textContent = 'تم نسخ الرابط بنجاح ✓';
        setTimeout(function () { shareBtn.textContent = orig; }, 2200);
      } catch (e) {}
    });
  }
})();
