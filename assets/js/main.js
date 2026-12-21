/* ==========================================================================
   أبو الخير للتقنية | Abu Elkher Tech
   التفاعلات: الموسوعة الديناميكية، البحث الفوري، الفلاتر السريعة، النافذة التفصيلية،
   نموذج الطلب الذكي، معرض الصور (Lightbox)، والوضع الليلي/النهاري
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

  // 2. Mobile Menu Toggle + Navbar Dropdowns + Quick Tools Popover + Toast
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navDropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));
  const quickToolsPopover = document.getElementById('quickToolsPopover');
  const quickToolsDockBtn = document.getElementById('quickToolsDockBtn');
  const mobileToolsDockBtn = document.getElementById('mobileToolsDockBtn');
  const quickToolsCloseBtn = document.getElementById('quickToolsCloseBtn');
  const portalToast = document.getElementById('portalToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!portalToast) return;
    portalToast.textContent = msg;
    portalToast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      portalToast.classList.remove('show');
    }, 2400);
  }

  function closeAllDropdowns() {
    navDropdowns.forEach(function (dd) {
      dd.classList.remove('open');
      const trig = dd.querySelector('.nav-dropdown-trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  }

  function setQuickToolsOpen(isOpen) {
    if (!quickToolsPopover) return;
    quickToolsPopover.classList.toggle('open', isOpen);
    if (quickToolsDockBtn) quickToolsDockBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (mobileToolsDockBtn) mobileToolsDockBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      if (!navLinks.classList.contains('open')) closeAllDropdowns();
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        closeAllDropdowns();
      });
    });
  }

  navDropdowns.forEach(function (dd) {
    const trig = dd.querySelector('.nav-dropdown-trigger');
    if (!trig) return;
    trig.addEventListener('click', function (e) {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('open');
      closeAllDropdowns();
      setQuickToolsOpen(false);
      if (willOpen) {
        dd.classList.add('open');
        trig.setAttribute('aria-expanded', 'true');
      }
    });
  });

  if (quickToolsDockBtn) {
    quickToolsDockBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closeAllDropdowns();
      setQuickToolsOpen(!(quickToolsPopover && quickToolsPopover.classList.contains('open')));
    });
  }
  if (mobileToolsDockBtn) {
    mobileToolsDockBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      closeAllDropdowns();
      setQuickToolsOpen(!(quickToolsPopover && quickToolsPopover.classList.contains('open')));
    });
  }
  if (quickToolsCloseBtn) {
    quickToolsCloseBtn.addEventListener('click', function () {
      setQuickToolsOpen(false);
    });
  }
  if (quickToolsPopover) {
    quickToolsPopover.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setQuickToolsOpen(false);
      });
    });
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-dropdown')) {
      closeAllDropdowns();
    }
    if (quickToolsPopover && quickToolsPopover.classList.contains('open')) {
      if (!e.target.closest('#quickToolsPopover') && !e.target.closest('#quickToolsDockBtn') && !e.target.closest('#mobileToolsDockBtn')) {
        setQuickToolsOpen(false);
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns();
      setQuickToolsOpen(false);
    }
  });

  // Unified Quick Tool Actions (Search Focus / Copy Portal URL / Theme Toggle)
  async function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {}
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  document.addEventListener('click', function (e) {
    const toolBtn = e.target.closest('[data-tool-action]');
    if (!toolBtn) return;
    const action = toolBtn.getAttribute('data-tool-action');
    closeAllDropdowns();
    setQuickToolsOpen(false);
    if (navLinks) navLinks.classList.remove('open');

    if (action === 'focus-search') {
      const searchEl = document.getElementById('appSearch');
      if (window.scrollY > 120) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (searchEl) {
        setTimeout(function () {
          searchEl.focus();
          searchEl.select();
        }, window.scrollY > 120 ? 220 : 20);
      }
    } else if (action === 'copy-portal') {
      const portalUrl = (window.ABUELKHER_CONTACT && window.ABUELKHER_CONTACT.portalUrl) || 'https://abuelkher3344-del.github.io/';
      copyTextSafe(portalUrl).then(function (ok) {
        showToast(ok ? 'تم نسخ رابط بوابة أبو الخير للتقنية ✓' : 'تعذر النسخ التلقائي — يرجى نسخ الرابط يدوياً');
      });
    } else if (action === 'toggle-theme') {
      if (themeBtn) themeBtn.click();
      showToast('تم تبديل مظهر الألوان ✓');
    }
  });

  // Helpers
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeAr(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[إأآا]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[\u064B-\u065F]/g, '')
      .trim();
  }

  const ICONS = {
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    info: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.61 1.814L13.793 12 3.61 22.186a1.97 1.97 0 0 1-.61-1.436V3.25c0-.56.234-1.073.61-1.436zm11.27 11.27l2.927 2.927-11.22 6.384 8.293-9.31zm3.95-1.158l2.548 1.45c.83.472.83 1.676 0 2.148l-2.548 1.45-3.178-3.178 3.178-1.87zM6.587 1.605l11.22 6.384-2.927 2.927-8.293-9.31z"/></svg>',
    order: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    cart: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
  };

  // 3. Hub & Spoke Encyclopedia Renderer & Interactive Filtering (Home Page)
  const catalog = Array.isArray(window.ABUELKHER_CATALOG) ? window.ABUELKHER_CATALOG : [];
  const websitesGrid = document.getElementById('websitesGrid');
  const freeAppsGrid = document.getElementById('freeAppsGrid');
  const commercialAppsGrid = document.getElementById('commercialAppsGrid');

  if (catalog.length > 0 && websitesGrid && freeAppsGrid && commercialAppsGrid) {
    const grids = {
      websites: websitesGrid,
      free: freeAppsGrid,
      commercial: commercialAppsGrid
    };

    const sections = {
      websites: document.getElementById('websites'),
      free: document.getElementById('free-apps'),
      commercial: document.getElementById('commercial-apps')
    };

    const sectionCounts = {
      websites: document.getElementById('websitesCount'),
      free: document.getElementById('freeAppsCount'),
      commercial: document.getElementById('commercialAppsCount')
    };

    function buildActionsHtml(item, isModal) {
      const btns = [];

      if (isModal) {
        if (item.detailUrl) {
          btns.push(
            '<a class="btn btn-secondary" href="' + escapeHtml(item.detailUrl) + '">' +
              ICONS.info + ' صفحة الشرح والصور الكاملة' +
            '</a>'
          );
        }
        if (item.section === 'commercial') {
          if (item.demoUrl) {
            btns.push(
              '<a class="btn btn-secondary" href="' + escapeHtml(item.demoUrl) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.external + ' معاينة / تجربة Demo' +
              '</a>'
            );
          }
          btns.push(
            '<button class="btn btn-commercial" type="button" data-order-app="' + escapeHtml(item.name) + '">' +
              ICONS.cart + ' اطلب النسخة الكاملة / كود التفعيل' +
            '</button>'
          );
        } else if (item.section === 'free') {
          if (item.playUrl) {
            btns.push(
              '<a class="btn btn-play" href="' + escapeHtml(item.playUrl) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.play + ' تحميل رسمي من Google Play' +
              '</a>'
            );
          }
          if (item.webUrl) {
            btns.push(
              '<a class="btn btn-primary" href="' + escapeHtml(item.webUrl) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.external + ' ' + escapeHtml(item.webLabel || 'معاينة / فتح مباشر') +
              '</a>'
            );
          }
        } else {
          if (item.webUrl) {
            btns.push(
              '<a class="btn btn-primary" href="' + escapeHtml(item.webUrl) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.external + ' ' + escapeHtml(item.webLabel || 'زيارة الموقع') +
              '</a>'
            );
          } else {
            btns.push('<span class="btn btn-disabled">قريباً — قيد التجهيز</span>');
          }
          if (item.appUrl) {
            btns.push(
              '<a class="btn btn-secondary" href="' + escapeHtml(item.appUrl) + '" target="_blank" rel="noopener noreferrer">' +
                ICONS.external + ' ' + escapeHtml(item.appLabel || 'فتح التطبيق المستقل') +
              '</a>'
            );
          }
        }
        return btns.join('');
      }

      // تخطيط البطاقات المضغوط والمتناسق بدون قص النصوص
      if (item.section === 'commercial') {
        if (item.demoUrl) {
          btns.push(
            '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(item.demoUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.external + ' معاينة / تجربة Demo' +
            '</a>'
          );
          btns.push(
            '<button class="btn btn-secondary btn-sm" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
              ICONS.info + ' تفاصيل وإمكانيات' +
            '</button>'
          );
          btns.push(
            '<button class="btn btn-commercial btn-sm full-width" type="button" data-order-app="' + escapeHtml(item.name) + '">' +
              ICONS.cart + ' اطلب النسخة الكاملة / كود التفعيل' +
            '</button>'
          );
        } else {
          btns.push(
            '<button class="btn btn-secondary btn-sm" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
              ICONS.info + ' تفاصيل وإمكانيات' +
            '</button>'
          );
          btns.push(
            '<button class="btn btn-commercial btn-sm" type="button" data-order-app="' + escapeHtml(item.name) + '">' +
              ICONS.cart + ' اطلب النسخة الكاملة / كود التفعيل' +
            '</button>'
          );
        }
      } else if (item.section === 'free') {
        if (item.playUrl && item.webUrl) {
          btns.push(
            '<a class="btn btn-play btn-sm" href="' + escapeHtml(item.playUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.play + ' تحميل رسمي من Google Play' +
            '</a>'
          );
          btns.push(
            '<a class="btn btn-primary btn-sm" href="' + escapeHtml(item.webUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.external + ' ' + escapeHtml(item.webLabel || 'معاينة / فتح مباشر') +
            '</a>'
          );
          btns.push(
            '<button class="btn btn-secondary btn-sm full-width btn-detail-subtle" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
              ICONS.info + ' تفاصيل وإمكانيات' +
            '</button>'
          );
        } else if (item.webUrl) {
          btns.push(
            '<a class="btn btn-primary btn-sm" href="' + escapeHtml(item.webUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.external + ' ' + escapeHtml(item.webLabel || 'معاينة / فتح مباشر') +
            '</a>'
          );
          btns.push(
            '<button class="btn btn-secondary btn-sm" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
              ICONS.info + ' تفاصيل وإمكانيات' +
            '</button>'
          );
        } else {
          btns.push(
            '<button class="btn btn-secondary btn-sm full-width" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
              ICONS.info + ' تفاصيل وإمكانيات' +
            '</button>'
          );
        }
      } else {
        if (item.webUrl) {
          btns.push(
            '<a class="btn btn-primary btn-sm" href="' + escapeHtml(item.webUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.external + ' ' + escapeHtml(item.webLabel || 'زيارة الموقع') +
            '</a>'
          );
        } else {
          btns.push('<span class="btn btn-disabled btn-sm">قريباً — قيد التجهيز</span>');
        }
        if (item.appUrl) {
          btns.push(
            '<a class="btn btn-secondary btn-sm" href="' + escapeHtml(item.appUrl) + '" target="_blank" rel="noopener noreferrer">' +
              ICONS.external + ' ' + escapeHtml(item.appLabel || 'فتح التطبيق المستقل') +
            '</a>'
          );
        }
        btns.push(
          '<button class="btn btn-secondary btn-sm" type="button" data-open-modal="' + escapeHtml(item.id) + '">' +
            ICONS.info + ' تفاصيل وإمكانيات' +
          '</button>'
        );
      }

      return btns.join('');
    }

    function createCardHtml(item) {
      const searchText = [
        item.name,
        item.englishName,
        item.category,
        item.statusLabel,
        item.trackBadge,
        item.shortDesc,
        item.fullDesc,
        (item.features || []).join(' '),
        (item.runModes || []).join(' ')
      ].join(' ');

      const badgeParts = [];
      badgeParts.push('<span class="status-pill ' + escapeHtml(item.statusType) + '">' + escapeHtml(item.statusLabel) + '</span>');

      if (item.statusType === 'free' && String(item.statusLabel || '').indexOf('مجاني') === -1) {
        badgeParts.push('<span class="badge-chip badge-free">مجاني</span>');
      }
      if (item.demoUrl) {
        badgeParts.push('<span class="badge-chip badge-demo">Demo</span>');
      }
      if (item.playUrl) {
        badgeParts.push('<span class="badge-chip badge-play">Google Play</span>');
      }

      (item.runModes || []).forEach(function (m) {
        const isUsb = String(m).indexOf('USB') !== -1;
        badgeParts.push(
          '<span class="' + (isUsb ? 'badge-chip badge-usb' : 'mode-chip') + '">' +
            escapeHtml(m) +
          '</span>'
        );
      });

      const cardCls = 'app-card' + (item.section === 'commercial' ? ' card-commercial' : '');

      return (
        '<article id="card-' + escapeHtml(item.id) + '" class="' + cardCls + '" data-id="' + escapeHtml(item.id) + '" data-section="' + escapeHtml(item.section) + '" data-filters="' + escapeHtml((item.filters || []).join(',')) + '" data-search="' + escapeHtml(searchText) + '">' +
          '<div class="app-card-head">' +
            '<img class="app-icon" src="' + escapeHtml(item.icon) + '" alt="أيقونة ' + escapeHtml(item.name) + '" loading="lazy" width="48" height="48">' +
            '<div class="app-title-group">' +
              '<h3 class="app-title">' + escapeHtml(item.name) + '</h3>' +
              '<div class="app-meta-row">' +
                '<span class="cat-tag">' + escapeHtml(item.category) + '</span>' +
                '<span class="ver-tag">' + escapeHtml(item.version) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="app-badges-strip" aria-label="الحالة وطريقة التشغيل">' + badgeParts.join('') + '</div>' +
          '<p class="app-desc">' + escapeHtml(item.shortDesc) + '</p>' +
          '<div class="app-card-actions">' + buildActionsHtml(item, false) + '</div>' +
        '</article>'
      );
    }

    // Render items into their 3 dedicated sections
    const grouped = { websites: [], free: [], commercial: [] };
    catalog.forEach(function (item) {
      if (grouped[item.section]) grouped[item.section].push(createCardHtml(item));
    });
    websitesGrid.innerHTML = grouped.websites.join('');
    freeAppsGrid.innerHTML = grouped.free.join('');
    commercialAppsGrid.innerHTML = grouped.commercial.join('');

    // Populate commercial order select dropdown
    const orderAppSelect = document.getElementById('orderAppSelect');
    if (orderAppSelect) {
      const commercialItems = catalog.filter(function (i) { return i.section === 'commercial'; });
      orderAppSelect.innerHTML = commercialItems
        .map(function (i) {
          return '<option value="' + escapeHtml(i.name) + '">' + escapeHtml(i.name) + ' (' + escapeHtml(i.englishName) + ')</option>';
        })
        .join('') + '<option value="طلب تطوير نظام مخصص">طلب تطوير موقع أو نظام مخصص</option>';
    }

    // Populate accurate filter pill counts
    const filterButtons = Array.from(document.querySelectorAll('.filter-pill[data-filter]'));
    filterButtons.forEach(function (btn) {
      const f = btn.getAttribute('data-filter');
      const count = f === 'all'
        ? catalog.length
        : catalog.filter(function (item) { return (item.filters || []).includes(f); }).length;
      const badge = btn.querySelector('.pill-count');
      if (badge) badge.textContent = '(' + count + ')';
    });

    // Update hero stats accurately from catalog
    const statWebsites = document.getElementById('statWebsites');
    const statFree = document.getElementById('statFree');
    const statCommercial = document.getElementById('statCommercial');
    if (statWebsites) {
      const liveSites = catalog.filter(function (i) { return i.section === 'websites' && i.webUrl; }).length;
      statWebsites.textContent = liveSites + '+1';
    }
    if (statFree) {
      statFree.textContent = catalog.filter(function (i) { return i.section === 'free'; }).length;
    }
    if (statCommercial) {
      statCommercial.textContent = catalog.filter(function (i) { return i.section === 'commercial'; }).length;
    }

    // Filtering & Instant Search
    const searchInput = document.getElementById('appSearch');
    const searchClear = document.getElementById('searchClear');
    const resultsCount = document.getElementById('resultsCount');
    const globalEmpty = document.getElementById('globalEmptyState');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const allCards = Array.from(document.querySelectorAll('.app-card[data-id]'));

    let activeFilter = 'all';

    function applyFilter() {
      const rawQuery = searchInput ? searchInput.value : '';
      const q = normalizeAr(rawQuery);
      if (searchClear) searchClear.classList.toggle('visible', rawQuery.trim().length > 0);

      let totalVisible = 0;
      const secVisible = { websites: 0, free: 0, commercial: 0 };

      allCards.forEach(function (card) {
        const filters = (card.getAttribute('data-filters') || '').split(',');
        const sec = card.getAttribute('data-section');
        const hay = normalizeAr(card.getAttribute('data-search') || card.textContent);
        const filterMatch = activeFilter === 'all' || filters.includes(activeFilter);
        const searchMatch = !q || hay.includes(q);
        const show = filterMatch && searchMatch;

        card.style.display = show ? '' : 'none';
        if (show) {
          totalVisible++;
          if (secVisible[sec] !== undefined) secVisible[sec]++;
        }
      });

      Object.keys(sections).forEach(function (key) {
        if (sections[key]) {
          sections[key].style.display = secVisible[key] > 0 ? '' : 'none';
        }
        if (sectionCounts[key]) {
          sectionCounts[key].textContent = secVisible[key] + ' عنصر';
        }
      });

      if (resultsCount) {
        resultsCount.textContent = 'عرض ' + totalVisible + ' من ' + catalog.length;
      }
      if (globalEmpty) {
        globalEmpty.classList.toggle('visible', totalVisible === 0);
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        applyFilter();
        const firstVisible = document.getElementById('websites');
        if (firstVisible && activeFilter !== 'all') {
          const rect = firstVisible.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight * 0.7) {
            const targetSec = ['websites', 'free', 'commercial'].find(function (k) {
              return sections[k] && sections[k].style.display !== 'none';
            });
            if (targetSec && sections[targetSec]) {
              sections[targetSec].scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        applyFilter();
        searchInput.focus();
      });
    }
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        activeFilter = 'all';
        filterButtons.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
        });
        applyFilter();
      });
    }

    applyFilter();

    // Side Dock: Direct Card Jump with auto filter reset & highlight pulse
    document.addEventListener('click', function (e) {
      const jumpTrigger = e.target.closest('[data-jump-card]');
      if (!jumpTrigger) return;
      const targetId = jumpTrigger.getAttribute('data-jump-card');
      const cardEl = targetId ? document.getElementById('card-' + targetId) : null;
      if (!cardEl) return;

      e.preventDefault();
      if (cardEl.style.display === 'none' || activeFilter !== 'all' || (searchInput && searchInput.value.trim() !== '')) {
        if (searchInput) searchInput.value = '';
        activeFilter = 'all';
        filterButtons.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-filter') === 'all');
        });
        applyFilter();
      }

      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      try {
        history.replaceState(null, '', '#card-' + targetId);
      } catch (err) {}

      cardEl.classList.remove('card-highlight-pulse');
      void cardEl.offsetWidth;
      cardEl.classList.add('card-highlight-pulse');
      setTimeout(function () {
        cardEl.classList.remove('card-highlight-pulse');
      }, 1850);
    });

    // Side Dock & Mobile Bar: ScrollSpy for section links
    const spyLinks = Array.from(document.querySelectorAll('[data-spy-target]'));
    const spySectionIds = ['top', 'websites', 'free-apps', 'commercial-apps'];
    const spySections = spySectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    function setActiveSpy(id) {
      spyLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('data-spy-target') === id);
      });
    }

    if (spyLinks.length > 0 && spySections.length > 0) {
      if ('IntersectionObserver' in window) {
        const visibleMap = {};
        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            visibleMap[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
          });
          let bestId = '';
          let bestScore = 0;
          spySectionIds.forEach(function (id) {
            const score = visibleMap[id] || 0;
            if (score > bestScore) {
              bestScore = score;
              bestId = id;
            }
          });
          if (bestId) setActiveSpy(bestId);
        }, {
          rootMargin: '-18% 0px -55% 0px',
          threshold: [0, 0.15, 0.35, 0.6]
        });
        spySections.forEach(function (sec) { observer.observe(sec); });
      }

      window.addEventListener('scroll', function () {
        if (window.scrollY < 140) {
          setActiveSpy('top');
        }
      }, { passive: true });
    }

    // 4. Encyclopedic Details Modal
    const modalBackdrop = document.getElementById('encyclopediaModal');
    const modalContent = document.getElementById('encyclopediaModalContent');
    const modalClose = document.getElementById('encyclopediaModalClose');

    function closeModal() {
      if (!modalBackdrop) return;
      modalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    function openModal(itemId) {
      if (!modalBackdrop || !modalContent) return;
      const item = catalog.find(function (i) { return i.id === itemId; });
      if (!item) return;

      const featuresHtml = (item.features || [])
        .map(function (f) {
          return '<li><span class="check-dot" aria-hidden="true">✓</span><span>' + escapeHtml(f) + '</span></li>';
        })
        .join('');

      const modesHtml = (item.runModes || [])
        .map(function (m) { return '<span class="mode-chip">' + escapeHtml(m) + '</span>'; })
        .join('');

      const commercialNote = item.section === 'commercial'
        ? '<div class="section-notice" style="margin-top:16px;margin-bottom:0;"><div><strong>سياسة الحماية والتفعيل:</strong> هذه نسخة تجارية/رقابية محمية. لا تُنشر ملفات <code>.aab</code> أو الحزم الكاملة المدفوعة للعامة؛ تتوفر النسخة الكاملة وكود التفعيل عند الطلب (أونلاين أو أوفلاين USB).</div></div>'
        : '';

      modalContent.innerHTML =
        '<div class="ency-modal-head">' +
          '<img class="ency-modal-icon" src="' + escapeHtml(item.icon) + '" alt="أيقونة ' + escapeHtml(item.name) + '" width="74" height="74">' +
          '<div>' +
            '<h3 class="ency-modal-title" id="encyModalTitle">' + escapeHtml(item.name) + '</h3>' +
            '<div class="ency-modal-en">' + escapeHtml(item.englishName) + '</div>' +
            '<div class="app-status-row">' +
              '<span class="status-pill ' + escapeHtml(item.statusType) + '">' + escapeHtml(item.statusLabel) + '</span>' +
              '<span class="cat-tag">' + escapeHtml(item.category) + '</span>' +
              '<span class="ver-tag">' + escapeHtml(item.version) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="ency-modal-section">' +
          '<h4>نبذة موسوعية</h4>' +
          '<p class="ency-modal-desc">' + escapeHtml(item.fullDesc) + '</p>' +
        '</div>' +
        '<div class="ency-modal-section">' +
          '<h4>أهم الإمكانيات والمزايا</h4>' +
          '<ul class="ency-modal-features">' + featuresHtml + '</ul>' +
        '</div>' +
        '<div class="ency-modal-section">' +
          '<h4>طريقة التشغيل وحالة النشر</h4>' +
          '<div class="run-modes-row" style="margin-bottom:6px;">' + modesHtml + '</div>' +
          '<p class="ency-modal-desc" style="font-size:0.88rem;">الحالة الحالية: <strong>' + escapeHtml(item.statusLabel) + '</strong>' + (item.trackBadge ? ' — ' + escapeHtml(item.trackBadge) : '') + '</p>' +
        '</div>' +
        commercialNote +
        '<div class="ency-modal-actions">' + buildActionsHtml(item, true) + '</div>';

      modalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    // Event delegation for modals & commercial order buttons
    document.addEventListener('click', function (e) {
      const modalTrigger = e.target.closest('[data-open-modal]');
      if (modalTrigger) {
        openModal(modalTrigger.getAttribute('data-open-modal'));
        return;
      }

      const orderTrigger = e.target.closest('[data-order-app]');
      if (orderTrigger) {
        const appName = orderTrigger.getAttribute('data-order-app');
        closeModal();
        if (orderAppSelect && appName) {
          orderAppSelect.value = appName;
        }
        const orderSection = document.getElementById('contact-order');
        if (orderSection) {
          orderSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const nameInput = document.getElementById('orderClientName');
          if (nameInput) setTimeout(function () { nameInput.focus(); }, 450);
        }
      }
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) closeModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
        closeModal();
      }
    });

    // 5. Smart Order Form (Pre-fill via ?app=... + Mailto + Copy Formatted Message)
    const orderForm = document.getElementById('orderForm');
    const copyOrderBtn = document.getElementById('copyOrderMsgBtn');
    const orderFeedback = document.getElementById('orderFeedback');

    const params = new URLSearchParams(window.location.search);
    const requestedApp = params.get('app');
    if (requestedApp && orderAppSelect) {
      const match = catalog.find(function (i) {
        return i.id === requestedApp || i.name === requestedApp;
      });
      if (match) {
        orderAppSelect.value = match.name;
      }
    }

    function composeOrderMessage() {
      const appVal = document.getElementById('orderAppSelect')?.value || '';
      const modeVal = document.getElementById('orderModeSelect')?.value || '';
      const clientVal = document.getElementById('orderClientName')?.value.trim() || 'عميل جديد';
      const contactVal = document.getElementById('orderClientContact')?.value.trim() || 'غير محدد';
      const notesVal = document.getElementById('orderNotes')?.value.trim() || 'لا توجد ملاحظات إضافية';

      return [
        'طلب نسخة كاملة / كود تفعيل — منظومة أبو الخير للتقنية',
        '----------------------------------------',
        'النظام / التطبيق المطلوب: ' + appVal,
        'طريقة التسليم والتشغيل: ' + modeVal,
        'الاسم / الجهة: ' + clientVal,
        'وسيلة التواصل المفضلة: ' + contactVal,
        'تفاصيل وملاحظات إضافية: ' + notesVal,
        'المصدر: https://abuelkher3344-del.github.io/'
      ].join('\n');
    }

    if (orderForm) {
      orderForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const appVal = document.getElementById('orderAppSelect')?.value || 'نظام تجاري';
        const body = composeOrderMessage();
        const email = (window.ABUELKHER_CONTACT && window.ABUELKHER_CONTACT.email) || 'abuelkher3344@gmail.com';
        const subject = 'طلب نسخة / تفعيل: ' + appVal;
        window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        if (orderFeedback) {
          orderFeedback.textContent = 'تم تجهيز رسالة الطلب وفتح تطبيق البريد الرسمي للإرسال إلى ' + email + ' ✓';
        }
      });
    }

    if (copyOrderBtn) {
      copyOrderBtn.addEventListener('click', async function () {
        const msg = composeOrderMessage();
        try {
          await navigator.clipboard.writeText(msg);
          if (orderFeedback) {
            orderFeedback.textContent = 'تم نسخ رسالة الطلب المنسّقة ✓ يمكنك لصقها وإرسالها عبر واتساب أو خمسات أو كفيل أو البريد.';
          }
        } catch (err) {
          if (orderFeedback) {
            orderFeedback.textContent = 'تعذر النسخ التلقائي — يرجى استخدام زر إرسال الطلب عبر البريد الرسمي.';
          }
        }
      });
    }
  }

  // 6. Interactive Screenshot Lightbox (App Detail Pages)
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

  // 7. Copy Link / Share Button (App Detail Pages)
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
