/* ==========================================================================
   أبو الخير للتقنية — مكوّن الفوتر الموحّد والربط العكسي (Hub & Spoke)
   طريقة الاستخدام في أي موقع فرعي:
   <div id="abuelkher-unified-footer"></div>
   <script src="https://abuelkher3344-del.github.io/components/unified-footer.js" defer></script>
   ========================================================================== */
(function () {
  var target = document.getElementById('abuelkher-unified-footer');
  if (!target) return;

  var styleId = 'abuelkher-unified-footer-style';
  if (!document.getElementById(styleId)) {
    var style = document.createElement('style');
    style.id = styleId;
    style.textContent =
      '.akt-unified-footer{direction:rtl;text-align:right;font-family:Cairo,Tajawal,system-ui,-apple-system,Segoe UI,sans-serif;background:#0f172a;color:#cbd5e1;border-top:1px solid rgba(148,163,184,0.18);padding:34px 20px 22px;line-height:1.7;margin-top:40px;}' +
      '.akt-unified-footer *{box-sizing:border-box;}' +
      '.akt-uf-inner{max-width:1200px;margin:0 auto;}' +
      '.akt-uf-grid{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(2,minmax(0,1fr));gap:22px;padding-bottom:20px;border-bottom:1px solid rgba(148,163,184,0.14);}' +
      '.akt-uf-brand{display:inline-flex;align-items:center;gap:10px;color:#f8fafc;text-decoration:none;font-weight:800;font-size:1.05rem;}' +
      '.akt-uf-brand img{width:38px;height:38px;border-radius:10px;}' +
      '.akt-uf-desc{font-size:0.87rem;color:#94a3b8;margin:10px 0 14px;}' +
      '.akt-uf-back{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:10px;background:linear-gradient(135deg,#10b981 0%,#059669 100%);color:#fff;text-decoration:none;font-size:0.85rem;font-weight:800;}' +
      '.akt-uf-back:hover{opacity:0.92;}' +
      '.akt-uf-col h4{color:#f8fafc;font-size:0.92rem;margin:0 0 10px;font-weight:800;}' +
      '.akt-uf-col ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;}' +
      '.akt-uf-col a{color:#cbd5e1;text-decoration:none;font-size:0.86rem;}' +
      '.akt-uf-col a:hover{color:#34d399;}' +
      '.akt-uf-legal{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 18px;padding:14px 0;border-bottom:1px solid rgba(148,163,184,0.14);font-size:0.84rem;font-weight:700;}' +
      '.akt-uf-legal a{color:#cbd5e1;text-decoration:none;}' +
      '.akt-uf-legal a:hover{color:#34d399;text-decoration:underline;}' +
      '.akt-uf-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding-top:16px;font-size:0.83rem;color:#94a3b8;}' +
      '.akt-uf-sig{color:#34d399;font-weight:800;}' +
      '.akt-uf-platforms{padding:18px 0;border-bottom:1px solid rgba(148,163,184,0.14);}' +
      '.akt-uf-platforms h4{color:#f8fafc;font-size:0.92rem;margin:0 0 12px;font-weight:800;}' +
      '.akt-uf-platforms-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}' +
      '.akt-uf-plat{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:rgba(30,41,59,0.65);border:1px solid rgba(148,163,184,0.16);color:#e2e8f0;text-decoration:none;font-size:0.78rem;font-weight:700;min-width:0;transition:border-color 0.2s,background 0.2s,transform 0.2s;}' +
      '.akt-uf-plat:hover{border-color:rgba(52,211,153,0.48);background:rgba(30,41,59,0.95);transform:translateY(-1px);}' +
      '.akt-uf-plat-main{display:flex;align-items:center;gap:7px;min-width:0;flex:1;}' +
      '.akt-uf-plat-ico{width:24px;height:24px;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:#fff;}' +
      '.akt-uf-plat-ico svg{width:14px;height:14px;display:block;}' +
      '.akt-uf-web{background:linear-gradient(135deg,#10b981,#059669);}' +
      '.akt-uf-tg{background:linear-gradient(135deg,#37aee2,#1e96c8);}' +
      '.akt-uf-li{background:linear-gradient(135deg,#0a66c2,#004182);}' +
      '.akt-uf-yt{background:linear-gradient(135deg,#ff1a1a,#cc0000);}' +
      '.akt-uf-tt{background:#0b0f17;border:1px solid rgba(37,244,238,0.45);}' +
      '.akt-uf-ig{background:linear-gradient(135deg,#f09433,#dc2743,#bc1888);}' +
      '.akt-uf-sc{background:#FFFC00;color:#111827;}' +
      '.akt-uf-fb{background:linear-gradient(135deg,#2d88ff,#1877f2);}' +
      '.akt-uf-x{background:#0b0f17;border:1px solid rgba(248,250,252,0.24);}' +
      '.akt-uf-wa{background:linear-gradient(135deg,#25D366,#128C7E);}' +
      '.akt-uf-th{background:linear-gradient(135deg,#18181b,#09090b);border:1px solid rgba(226,232,240,0.24);}' +
      '.akt-uf-plat-name{overflow-wrap:anywhere;line-height:1.3;}' +
      '.akt-uf-plat-open{color:#34d399;font-size:0.7rem;font-weight:800;flex-shrink:0;white-space:nowrap;}' +
      '@media (max-width:960px){.akt-uf-platforms-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}' +
      '@media (max-width:780px){.akt-uf-grid{grid-template-columns:1fr;}}' +
      '@media (max-width:580px){.akt-uf-platforms-grid{grid-template-columns:1fr;}}';
    document.head.appendChild(style);
  }

  target.innerHTML =
    '<footer class="akt-unified-footer" aria-label="تذييل منظومة أبو الخير للتقنية">' +
      '<div class="akt-uf-inner">' +
        '<div class="akt-uf-grid">' +
          '<div>' +
            '<a class="akt-uf-brand" href="https://abuelkher3344-del.github.io/">' +
              '<img src="https://abuelkher3344-del.github.io/assets/brand/logo.svg" alt="شعار أبو الخير للتقنية" width="38" height="38">' +
              '<span>أبو الخير للتقنية | Abu Elkher Tech</span>' +
            '</a>' +
            '<p class="akt-uf-desc">هذا الموقع جزء من منظومة المواقع والتطبيقات والأنظمة الرقمية الرسمية للمطور محمود أبو الخير.</p>' +
            '<a class="akt-uf-back" href="https://abuelkher3344-del.github.io/">← العودة إلى البوابة الرئيسية (أبو الخير للتقنية)</a>' +
          '</div>' +
          '<div class="akt-uf-col">' +
            '<h4>أقسام الموسوعة الرئيسية</h4>' +
            '<ul>' +
              '<li><a href="https://abuelkher3344-del.github.io/#websites">مواقع وأدوات المنظومة</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/#free-apps">التطبيقات المجانية المفتوحة</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/#commercial-apps">الأنظمة التجارية والرقابية</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/#contact-order">طلب نسخة / تواصل رسمي</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="akt-uf-col">' +
            '<h4>المواقع الشقيقة في المنظومة</h4>' +
            '<ul>' +
              '<li><a href="https://abuelkher3344-del.github.io/fast-safe-moving-sa/">فاست سيف لنقل العفش</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/contracts-builder-pro/">صانع العقود والنماذج الرسمية</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/construction-calculator-pro/">حاسبات البناء والتشطيب</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/mirath-zakat-calc/">حاسبة المواريث والزكاة والحقوق الشرعية</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/mirath-zakat-app/">تطبيق المواريث والزكاة برو (المستقل)</a></li>' +
              '<li><a href="https://abuelkher3344-del.github.io/ayat-studio/">آيات ستوديو — استوديو التصميم القرآني</a></li>' +
              '<li><a href="mailto:abuelkher3344@gmail.com">abuelkher3344@gmail.com</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="akt-uf-platforms" aria-label="منصاتنا وقنواتنا الرسمية">' +
          '<h4>منصاتنا وقنواتنا الرسمية</h4>' +
          '<div class="akt-uf-platforms-grid">' +
            '<a class="akt-uf-plat" href="https://abuelkher3344-del.github.io/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-web" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><span class="akt-uf-plat-name">موقع أبو الخير للتقنية</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://abuelkher3344-del.github.io/fast-safe-moving-sa/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-web" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><span class="akt-uf-plat-name">موقع نقل العفش</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://t.me/abu_elkher_tech_hub" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-tg" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.66c.29-1.22-.45-1.7-1.25-1.4L2.88 10.12c-1.21.48-1.2 1.15-.22 1.45l4.57 1.42 10.6-6.68c.5-.3.96-.14.58.2l-8.58 7.75-.32 4.74c.47 0 .67-.22.93-.47l2.24-2.18 4.66 3.44c.86.47 1.48.23 1.69-.8l3.01-14.37z"/></svg></span><span class="akt-uf-plat-name">قناة تليجرام الرسمية (أبو الخير للتقنية والحلول الرقمية)</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.linkedin.com/in/mahmoud-abu-elkher-5a660a456" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-li" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg></span><span class="akt-uf-plat-name">لينكدإن (LinkedIn)</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.youtube.com/@kikaaa120" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — كيكاتي (Kikaty)</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.youtube.com/@mishkatalnubuwa" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — مشكاة النبوة</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.youtube.com/@KhabayaMobile" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — خبايا الموبايل</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://youtube.com/@aklwshurbsah?si=L0aCyDH1znKNcCEH" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — أكل وشرب صح</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://youtube.com/@phoneconfessions?si=ji9TSjxhz8_eb9ZX" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — اعترافات الهاتف</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://youtube.com/@laqtaminaltarikh-h5p?si=7VVOX072dkaHSOBz" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — لقطة من التاريخ</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.youtube.com/@ElmElMatbakh" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-yt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg></span><span class="akt-uf-plat-name">يوتيوب — علم المطبخ</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.tiktok.com/@abuelkher2233" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-tt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg></span><span class="akt-uf-plat-name">تيك توك — الحساب الأول</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.tiktok.com/@tota2sat" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-tt" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg></span><span class="akt-uf-plat-name">تيك توك — الحساب الثاني</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.instagram.com/kikaty232" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-ig" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></span><span class="akt-uf-plat-name">إنستغرام</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.snapchat.com/add/kikaty232?share_id=VCciozzUDzU&amp;locale=ar-AE" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-sc" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.02 2.5c-2.64 0-4.96 1.85-5.05 5.1-.03.98.05 1.98.12 2.75-.38.17-.91.02-1.3-.15-.3-.13-.62-.15-.82.06-.22.23-.15.65.17.87.48.33 1.24.53 1.56.85.18.18.08.56-.07.88-.58 1.22-1.76 2.53-3.11 2.94-.32.1-.45.42-.3.7.14.27.49.4.96.48.13.02.21.14.24.31.06.34.18.67.53.72.52.07 1.15.01 1.79.22.64.21 1.07.86 1.86 1.22.84.38 1.95.36 3.43.36s2.59.02 3.43-.36c.79-.36 1.22-1.01 1.86-1.22.64-.21 1.27-.15 1.79-.22.35-.05.47-.38.53-.72.03-.17.11-.29.24-.31.47-.08.82-.21.96-.48.15-.28.02-.6-.3-.7-1.35-.41-2.53-1.72-3.11-2.94-.15-.32-.25-.7-.07-.88.32-.32 1.08-.52 1.56-.85.32-.22.39-.64.17-.87-.2-.21-.52-.19-.82-.06-.39.17-.92.32-1.3.15.07-.77.15-1.77.12-2.75-.09-3.25-2.41-5.1-5.05-5.1z" fill="#ffffff"/></svg></span><span class="akt-uf-plat-name">سناب شات</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.facebook.com/share/1ANyffyWdZ/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-fb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></span><span class="akt-uf-plat-name">فيسبوك 1</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.facebook.com/share/1AP2f9zCzU/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-fb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></span><span class="akt-uf-plat-name">فيسبوك 2</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.facebook.com/share/1HJUTgCWv4/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-fb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></span><span class="akt-uf-plat-name">فيسبوك 3</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://t.me/elkher_fx" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-tg" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.66c.29-1.22-.45-1.7-1.25-1.4L2.88 10.12c-1.21.48-1.2 1.15-.22 1.45l4.57 1.42 10.6-6.68c.5-.3.96-.14.58.2l-8.58 7.75-.32 4.74c.47 0 .67-.22.93-.47l2.24-2.18 4.66 3.44c.86.47 1.48.23 1.69-.8l3.01-14.37z"/></svg></span><span class="akt-uf-plat-name">تليجرام (التداول MT5)</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://x.com/MahmoudAbuv8" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-x" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></span><span class="akt-uf-plat-name">X (تويتر)</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://whatsapp.com/channel/0029Vb9ulZl23n3oe1DsxA3b" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-wa" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg></span><span class="akt-uf-plat-name">قناة واتساب</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.instagram.com/abuelkher_tech/" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-ig" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></span><span class="akt-uf-plat-name">إنستغرام الجديد</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
            '<a class="akt-uf-plat" href="https://www.threads.net/@abuelkher_tech" target="_blank" rel="noopener noreferrer"><span class="akt-uf-plat-main"><span class="akt-uf-plat-ico akt-uf-th" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg></span><span class="akt-uf-plat-name">Threads</span></span><span class="akt-uf-plat-open">فتح ↗</span></a>' +
          '</div>' +
        '</div>' +
        '<div class="akt-uf-legal" aria-label="الصفحات القانونية الرسمية">' +
          '<a href="https://abuelkher3344-del.github.io/privacy-policy.html">سياسة الخصوصية</a>' +
          '<a href="https://abuelkher3344-del.github.io/terms.html">الشروط والأحكام</a>' +
          '<a href="https://abuelkher3344-del.github.io/about.html">من نحن</a>' +
          '<a href="https://abuelkher3344-del.github.io/contact.html">اتصل بنا</a>' +
          '<a href="https://abuelkher3344-del.github.io/sitemap.xml">خريطة الموقع</a>' +
        '</div>' +
        '<div class="akt-uf-bottom">' +
          '<span>© 2026 أبو الخير للتقنية | Abu Elkher Tech — جميع الحقوق محفوظة.</span>' +
          '<span class="akt-uf-sig">محمود أبو الخير — مطوّر التطبيقات والأنظمة الرقمية</span>' +
        '</div>' +
      '</div>' +
    '</footer>';
})();
