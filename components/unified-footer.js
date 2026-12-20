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
      '.akt-uf-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding-top:16px;font-size:0.83rem;color:#94a3b8;}' +
      '.akt-uf-sig{color:#34d399;font-weight:800;}' +
      '@media (max-width:780px){.akt-uf-grid{grid-template-columns:1fr;}}';
    document.head.appendChild(style);
  }

  target.innerHTML =
    '<footer class="akt-unified-footer" aria-label="تذييل منظومة أبو الخير للتقنية">' +
      '<div class="akt-uf-inner">' +
        '<div class="akt-uf-grid">' +
          '<div>' +
            '<a class="akt-uf-brand" href="https://abuelkher3344-del.github.io/">' +
              '<img src="https://abuelkher3344-del.github.io/assets/brand/logo.svg" alt="شعار أبو الخير للتقنية" width="38" height="38">' +
              '<span>أبو الخير للتقنية — Abuelkher Tech</span>' +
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
              '<li><a href="mailto:abuelkher3344@gmail.com">abuelkher3344@gmail.com</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="akt-uf-bottom">' +
          '<span>© 2026 أبو الخير للتقنية — جميع الحقوق محفوظة.</span>' +
          '<span class="akt-uf-sig">محمود أبو الخير — مطوّر التطبيقات والأنظمة الرقمية</span>' +
        '</div>' +
      '</div>' +
    '</footer>';
})();
