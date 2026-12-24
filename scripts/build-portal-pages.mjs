/* ============================================================================
   أبو الخير للتقنية | Abu Elkher Tech
   سكربت توليد وتحديث صفحات البوابة القانونية وصفحات الشرح العميقة وخريطة الموقع
   يُشغَّل عبر: node scripts/build-portal-pages.mjs
   ============================================================================ */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://abuelkher3344-del.github.io';
const TODAY = '2026-12-24';

// Load catalog.js safely in VM sandbox
const catalogSource = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'catalog.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(catalogSource, sandbox);
const CATALOG = sandbox.window.ABUELKHER_CATALOG || [];
const CONTACT = sandbox.window.ABUELKHER_CONTACT || {};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function writeUtf8(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

function renderAdSlot(siteKey, slotKey) {
  return `<aside class="akt-ad-slot no-print" aria-label="مساحة إعلانية" data-ad-site="${esc(siteKey)}" data-ad-slot="${esc(slotKey)}" data-ads-active="false">
  <span class="akt-ad-slot-label">إعلان | ADVERTISEMENT</span>
  <div class="akt-ad-slot-inner"></div>
</aside>`;
}

function renderHeader(prefix = '', active = '') {
  return `<header class="site-header">
  <div class="container nav-inner">
    <a class="brand-link" href="${prefix}index.html" aria-label="أبو الخير للتقنية | Abu Elkher Tech">
      <img class="brand-logo" src="${prefix}assets/brand/logo.svg" alt="شعار أبو الخير للتقنية | Abu Elkher Tech" width="40" height="40">
      <div class="brand-text">
        <span class="brand-ar">أبو الخير للتقنية</span>
        <span class="brand-en">Abu Elkher Tech</span>
      </div>
    </a>

    <nav aria-label="القائمة الرئيسية">
      <ul class="nav-links" id="navLinks">
        <li><a href="${prefix}index.html"${active === 'home' ? ' class="active"' : ''}>الرئيسية</a></li>
        <li><a href="${prefix}index.html#websites"${active === 'websites' ? ' class="active"' : ''}>المواقع والأدوات</a></li>
        <li><a href="${prefix}index.html#free-apps"${active === 'free' ? ' class="active"' : ''}>المجاني</a></li>
        <li><a href="${prefix}index.html#commercial-apps"${active === 'commercial' ? ' class="active"' : ''}>التجاري</a></li>
        <li><a href="${prefix}about.html"${active === 'about' ? ' class="active"' : ''}>من نحن</a></li>
        <li><a href="${prefix}contact.html"${active === 'contact' ? ' class="active"' : ''}>اتصل بنا</a></li>
        <li class="nav-contact-mobile"><a href="${prefix}privacy-policy.html">سياسة الخصوصية</a></li>
      </ul>
    </nav>

    <div class="nav-actions">
      <button class="icon-btn" id="themeToggle" type="button" aria-label="تبديل مظهر الألوان"></button>
      <a class="btn btn-primary btn-sm nav-contact-desktop" href="${prefix}contact.html">تواصل معنا</a>
      <button class="icon-btn menu-toggle" id="menuToggle" type="button" aria-label="فتح القائمة"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg></button>
    </div>
  </div>
</header>`;
}

function renderFooter(prefix = '') {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-columns">
      <div class="footer-col">
        <a class="brand-link" href="${prefix}index.html">
          <img class="brand-logo" src="${prefix}assets/brand/logo.svg" alt="شعار أبو الخير للتقنية | Abu Elkher Tech" width="36" height="36">
          <div class="brand-text">
            <span class="brand-ar">أبو الخير للتقنية</span>
            <span class="brand-en">Abu Elkher Tech</span>
          </div>
        </a>
        <p class="footer-brand-desc">
          الموسوعة والبوابة المركزية الرسمية لمنظومة مواقع وتطبيقات وأنظمة <span class="footer-signature">محمود أبو الخير — مطوّر التطبيقات والأنظمة الرقمية</span>.
        </p>
      </div>

      <div class="footer-col">
        <h4>أقسام المنظومة</h4>
        <ul>
          <li><a href="${prefix}index.html#websites">مواقع وأدوات المنظومة</a></li>
          <li><a href="${prefix}index.html#free-apps">المجاني المفتوح (18)</a></li>
          <li><a href="${prefix}index.html#commercial-apps">التجاري والرقابي (10)</a></li>
          <li><a href="${prefix}index.html#guides">الأدلة والمقالات الإرشادية</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>مواقع المنظومة المرتبطة</h4>
        <ul>
          <li><a href="${BASE}/fast-safe-moving-sa/" target="_blank" rel="noopener noreferrer">فاست سيف لنقل العفش</a></li>
          <li><a href="${BASE}/al-khair-real-estate/" target="_blank" rel="noopener noreferrer">شركة آل الخير للتسويق العقاري</a></li>
          <li><a href="${BASE}/contracts-builder-pro/" target="_blank" rel="noopener noreferrer">صانع العقود والنماذج</a></li>
          <li><a href="${BASE}/construction-calculator-pro/" target="_blank" rel="noopener noreferrer">حاسبات البناء والتشطيب</a></li>
          <li><a href="${BASE}/mirath-zakat-calc/" target="_blank" rel="noopener noreferrer">حاسبة المواريث والزكاة</a></li>
          <li><a href="${BASE}/ayat-studio/" target="_blank" rel="noopener noreferrer">آيات ستوديو</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>الصفحات القانونية والتواصل</h4>
        <ul>
          <li><a href="${prefix}privacy-policy.html">سياسة الخصوصية</a></li>
          <li><a href="${prefix}terms.html">الشروط والأحكام</a></li>
          <li><a href="${prefix}about.html">من نحن</a></li>
          <li><a href="${prefix}contact.html">اتصل بنا</a></li>
          <li><a href="${prefix}sitemap.xml">خريطة الموقع (Sitemap)</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 أبو الخير للتقنية | Abu Elkher Tech — جميع الحقوق محفوظة.</p>
      <p class="footer-signature">محمود أبو الخير — مطوّر التطبيقات والأنظمة الرقمية</p>
    </div>
  </div>
</footer>`;
}

function renderLegalNavPills(activeKey) {
  const links = [
    { key: 'privacy-policy', href: 'privacy-policy.html', label: 'سياسة الخصوصية وملفات الارتباط' },
    { key: 'terms', href: 'terms.html', label: 'الشروط والأحكام وإخلاء المسؤولية' },
    { key: 'about', href: 'about.html', label: 'من نحن' },
    { key: 'contact', href: 'contact.html', label: 'اتصل بنا' }
  ];
  return `<nav class="legal-nav-pills" aria-label="التنقل بين الصفحات القانونية">${links
    .map(l => `<a class="legal-pill${l.key === activeKey ? ' active' : ''}" href="${l.href}">${esc(l.label)}</a>`)
    .join('')}</nav>`;
}

function buildHead({ title, desc, canonical, ogImage, prefix = '', jsonLd }) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="author" content="محمود أبو الخير — أبو الخير للتقنية | Abu Elkher Tech">
  <meta name="theme-color" content="#091315">
  <link rel="canonical" href="${esc(canonical)}">

  <link rel="icon" type="image/svg+xml" href="${prefix}assets/brand/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="${prefix}assets/brand/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${prefix}assets/brand/apple-touch-icon.png">
  <link rel="manifest" href="${prefix}manifest.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="ar_AR">
  <meta property="og:site_name" content="أبو الخير للتقنية | Abu Elkher Tech">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${esc(ogImage)}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="${prefix}assets/css/styles.css">
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>`;
}

const PLAY_APPS_LIST = [
  ['مِشكاة القرآن برو', 'io.github.abuelkher3344_del.mishkatpro', `${BASE}/mishkat-pro/privacy.html`],
  ['نور التلاوة', 'io.github.abuelkher3344_del.twa', `${BASE}/-noor-tilawah/privacy.html`],
  ['موسوعة قصص النور برو', 'io.github.abuelkher3344_del.qasasalnoor', `${BASE}/qasas-al-noor/privacy.html`],
  ['رفيق الطالب الذكي', 'io.github.abuelkher3344_del.smartstudycompanion', `${BASE}/smart-study-companion/privacy.html`],
  ['مسار برو لصيانة السيارات', 'io.github.abuelkher3344_del.masarpro', `${BASE}/masar-pro/privacy.html`],
  ['ديوان الإسلام برو', 'io.github.abuelkher3344_del.diwanalislam', `${BASE}/diwan-al-islam/privacy.html`],
  ['أطلس الحضارات الكبرى', 'io.github.abuelkher3344_del.atlasofcivilizations', `${BASE}/atlas-of-civilizations/privacy.html`],
  ['موسوعة عصور المجد', 'io.github.abuelkher3344_del.epochsofglory', `${BASE}/epochs-of-glory/privacy.html`],
  ['موسوعة آفاق التاريخ', 'io.github.abuelkher3344_del.horizonsofhistory', `${BASE}/horizons-of-history/privacy.html`],
  ['موسوعة آفاق التاريخ ومصر الحديثة', 'io.github.abuelkher3344_del.horizonsmodernegypt', `${BASE}/horizons-modern-egypt/privacy.html`],
  ['فاتورة برو', 'io.github.abuelkher3344_del.fatorapro', `${BASE}/fatora-pro/privacy.html`],
  ['ماسح الملفات برو', 'io.github.abuelkher3344_del.scanpro', `${BASE}/scan-pro/privacy.html`],
  ['حارس العائلة برو', 'io.github.abuelkher3344_del.homeguardpro', `${BASE}/homeguard-pro/privacy.html`],
  ['صوت برو', 'io.github.abuelkher3344_del.sawtpro', `${BASE}/sawt-pro/privacy.html`],
  ['مدار ستوديو', 'io.github.abuelkher3344_del.madarstudio', `${BASE}/Madar-Studio-/privacy.html`],
  ['محطم الطوب الذكي', 'io.github.abuelkher3344_del.zenbrickbreaker', `${BASE}/zen-brick-breaker/privacy.html`]
];

const SISTER_SITES_LIST = [
  ['حاسبات البناء والتشطيب', `${BASE}/construction-calculator-pro/privacy.html`],
  ['صانع العقود والنماذج الرسمية', `${BASE}/contracts-builder-pro/privacy.html`],
  ['حاسبة المواريث والزكاة والحقوق الشرعية', `${BASE}/mirath-zakat-calc/privacy.html`],
  ['آيات ستوديو — استوديو التصميم القرآني', `${BASE}/ayat-studio/privacy.html`],
  ['فاست سيف لنقل العفش', `${BASE}/fast-safe-moving-sa/privacy.html`]
];

/* ==================== 1. Build 4 Legal Pages + Sync privacy.html ==================== */
function renderPrivacyPolicyContent(isAlias = false) {
  const appsListHtml = PLAY_APPS_LIST.map(([name, pkg, url]) =>
    `<li><strong>${esc(name)}</strong> (<span dir="ltr">${esc(pkg)}</span>) — <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-emerald-light)">السياسة التفصيلية</a></li>`
  ).join('\n      ');
  const sitesListHtml = SISTER_SITES_LIST.map(([name, url]) =>
    `<li><strong>${esc(name)}</strong> — <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-emerald-light)">سياسة الموقع</a></li>`
  ).join('\n      ');

  return `${isAlias ? `<div class="disclaimer-box"><strong>ملاحظة:</strong> هذه الصفحة متوافقة مع روابط متجر Google Play السابقة. يمكنك أيضاً الاطّلاع على النسخة المرجعية الكاملة في <a href="privacy-policy.html" style="color:var(--accent-emerald-light);font-weight:800;">صفحة سياسة الخصوصية الرسمية (privacy-policy.html)</a>.</div>` : ''}
    <p>
      نلتزم في <strong>أبو الخير للتقنية | Abu Elkher Tech</strong> بحماية خصوصية مستخدمي بوابة المنظومة وجميع المواقع والتطبيقات المرتبطة بها على الويب ونظام أندرويد، وفق أعلى معايير الشفافية ومتطلبات <strong>Google AdSense</strong> و<strong>Google Play Console</strong>.
    </p>

    <h2>1. مبدأ الخصوصية أولاً والتخزين المحلي (Local-First)</h2>
    <p>
      تعمل الغالبية العظمى من أدواتنا وتطبيقاتنا (الحاسبات الهندسية، صانع العقود، حاسبة المواريث والزكاة، آيات ستوديو، الموسوعات التاريخية والإسلامية، أدوات المسح الضوئي والفواتير والأصوات) وفق مبدأ <strong>المعالجة والتخزين المحلي على جهاز المستخدم فقط</strong> عبر <code>LocalStorage</code> و<code>IndexedDB</code>. لا نقوم بجمع أو بيع أو تأجير بياناتك الشخصية أو مسودات عقودك أو صورك أو حساباتك المالية لأي طرف ثالث.
    </p>

    <h2>2. استخدام ملفات تعريف الارتباط (Cookies)</h2>
    <p>قد نستخدم نوعين محدودين من تقنيات التخزين وملفات تعريف الارتباط على نسخ الويب فقط:</p>
    <ul>
      <li><strong>ملفات وتخزين أساسي (Essential):</strong> لحفظ تفضيلاتك مثل الوضع الليلي/النهاري، اختيار اللغة/المنطقة والعملة، مسودات العقود والمقايسات المحلية، وخيارك في شريط الموافقة على ملفات تعريف الارتباط.</li>
      <li><strong>ملفات تعريف الارتباط الإعلانية (عند تفعيل الإعلانات فقط):</strong> قد تستخدم شبكات الإعلانات المعتمدة مثل Google AdSense ملفات تعريف الارتباط لقياس الأداء أو عرض إعلانات ملائمة لاهتمامات الزائر على صفحات الويب العامة، دون الوصول إلى محتوى أدواتك المحلية.</li>
    </ul>

    <h2>3. إعلانات Google AdSense وطرق التحكم بها</h2>
    <div class="disclaimer-box">
      <strong>إفصاح صريح عن Google AdSense:</strong>
      قد تعرض نسخ الويب العامة في بوابة «أبو الخير للتقنية» والمواقع الخدمية المرتبطة بها إعلانات عبر خدمة <strong>Google AdSense</strong> (عند تفعيلها بعد اعتماد الحساب) لدعم استمرار تقديم الأدوات مجاناً. تستخدم Google وموردو الطرف الثالث ملفات تعريف الارتباط (بما في ذلك ملف تعريف الارتباط DART / DoubleClick) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو مواقع أخرى على الإنترنت.
    </div>
    <ul>
      <li><strong>إيقاف الإعلانات المخصصة:</strong> يمكنك إدارة أو تعطيل الإعلانات المخصصة من Google في أي وقت عبر <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style="color:var(--accent-emerald-light);font-weight:700;">إعدادات إعلانات Google (adssettings.google.com)</a>.</li>
      <li><strong>سياسة تقنيات الإعلانات لدى Google:</strong> يمكنك الاطّلاع على كيفية استخدام Google لملفات تعريف الارتباط في الإعلانات عبر <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" style="color:var(--accent-emerald-light);font-weight:700;">policies.google.com/technologies/ads</a>.</li>
      <li><strong>التحكم عبر المتصفح:</strong> يمكنك حذف أو حظر ملفات تعريف الارتباط من إعدادات متصفحك (Chrome، Safari، Edge، Firefox) في أي وقت.</li>
      <li><strong>التزامنا الأخلاقي والتقني:</strong> لا تُعرض أي إعلانات عائمة أو نوافذ مزعجة تغطي المحتوى أو أزرار التثبيت، وتُحظر الإعلانات تماماً داخل أوضاع الطباعة وملفات PDF. كما تبقى <strong>التطبيقات الدينية والقرآنية المستقلة مجانية ومفتوحة وخالية من الإعلانات المزعجة</strong>.</li>
    </ul>

    <h2>4. الأذونات الاختيارية في بعض التطبيقات</h2>
    <p>لا يطلب أي تطبيق إذناً إلا عند الحاجة الوظيفية المباشرة وبموافقة صريحة من المستخدم، وتشمل حسب طبيعة كل تطبيق:</p>
    <ul>
      <li><strong>الكاميرا ومعرض الصور:</strong> في «ماسح الملفات برو» و«حاسبات البناء» و«حاسبة المواريث» و«فاتورة برو» و«حارس العائلة برو» لمسح المستندات أو المعاينة البصرية أو الباركود محلياً.</li>
      <li><strong>الميكروفون والصوت:</strong> في «مِشكاة القرآن برو» (للتسميع الصوتي) و«صوت برو» (لتسجيل الصوت وتطبيق الفلاتر محلياً) و«حارس العائلة برو».</li>
      <li><strong>الموقع الجغرافي الاختياري:</strong> في «نور التلاوة» و«مِشكاة القرآن برو» (مواقيت الصلاة والقبلة)، و«مسار برو»، و«حارس العائلة برو» (مناطق الأمان بموافقة صريحة).</li>
      <li><strong>التخزين والملفات:</strong> لحفظ وتصدير ملفات PDF والفواتير والصور التي ينشئها المستخدم بنفسه.</li>
    </ul>

    <h2>5. خصوصية الأطفال والعائلة</h2>
    <p>تُصمّم منصاتنا التعليمية والإسلامية والتاريخية والألعاب لتكون آمنة ومناسبة للأسرة. نحن لا نجمع عن قصد أي بيانات شخصية تعريفية من الأطفال دون سن 13 عاماً.</p>

    <h2>6. تحكم المستخدم وحذف البيانات</h2>
    <p>نظراً لأن بياناتك وسجلاتك محفوظة محلياً على جهازك، يمكنك حذفها في أي وقت عبر زر مسح/إعادة الضبط داخل الأداة، أو من إعدادات المتصفح/الجهاز، أو بإلغاء تثبيت التطبيق. كما يمكنك مراجعة <a href="terms.html" style="color:var(--accent-emerald-light);font-weight:700;">الشروط والأحكام</a> لمزيد من التفاصيل.</p>

    <h2>7. المواقع والتطبيقات المشمولة بهذه السياسة</h2>
    <h3>أولاً: مواقع الويب المرتبطة (5 مواقع + البوابة)</h3>
    <ul>
      ${sitesListHtml}
    </ul>
    <h3>ثانياً: التطبيقات والمنصات (16 تطبيقاً بصفحات خصوصية مستقلة)</h3>
    <ul>
      ${appsListHtml}
    </ul>

    <h2>8. التواصل معنا</h2>
    <p>لأي استفسار حول سياسة الخصوصية أو ملفات تعريف الارتباط أو الإعلانات، تواصل مع المطور <strong>محمود أبو الخير</strong> عبر <a href="contact.html" style="color:var(--accent-emerald-light);font-weight:700;">صفحة اتصل بنا</a> أو البريد الرسمي: <a href="mailto:abuelkher3344@gmail.com" style="color:var(--accent-emerald-light);font-weight:700;">abuelkher3344@gmail.com</a>.</p>`;
}

function buildLegalPages() {
  const ogImg = `${BASE}/assets/brand/og-banner.png`;

  // 1) privacy-policy.html
  const privacyPolicyHtml = `${buildHead({
    title: 'سياسة الخصوصية وملفات الارتباط (Cookies) وإعلانات Google AdSense | أبو الخير للتقنية',
    desc: 'سياسة الخصوصية الرسمية لبوابة أبو الخير للتقنية وجميع المواقع والتطبيقات المرتبطة بها، شاملة استخدام ملفات تعريف الارتباط Cookies وإعلانات Google AdSense وطرق التحكم بها.',
    canonical: `${BASE}/privacy-policy.html`,
    ogImage: ogImg,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'سياسة الخصوصية — أبو الخير للتقنية',
      url: `${BASE}/privacy-policy.html`,
      inLanguage: 'ar',
      dateModified: TODAY,
      publisher: { '@type': 'Organization', name: 'أبو الخير للتقنية | Abu Elkher Tech', url: BASE, email: 'mailto:abuelkher3344@gmail.com' }
    }
  })}
<body>
${renderHeader('', 'privacy')}
<main class="container" style="padding-top:34px;">
  ${renderLegalNavPills('privacy-policy')}
  <article class="prose-card">
    <span class="section-kicker">سياسة الخصوصية والأمان والشفافية</span>
    <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:8px;">سياسة الخصوصية وملفات تعريف الارتباط — أبو الخير للتقنية</h1>
    <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:22px;">آخر تحديث: ${TODAY} • المسؤول: محمود أبو الخير (abuelkher3344@gmail.com)</p>
    ${renderPrivacyPolicyContent(false)}
  </article>
</main>
${renderFooter('')}
<script src="assets/js/main.js" defer></script>
<script src="assets/js/ads-config.js" defer></script>
</body>
</html>`;
  writeUtf8('privacy-policy.html', privacyPolicyHtml);

  // 2) Keep privacy.html synced for existing Google Play links
  const privacyAliasHtml = `${buildHead({
    title: 'سياسة الخصوصية الموحدة | أبو الخير للتقنية | Abu Elkher Tech',
    desc: 'سياسة الخصوصية الموحدة المتوافقة مع Google Play Console وGoogle AdSense لجميع تطبيقات ومواقع أبو الخير للتقنية.',
    canonical: `${BASE}/privacy.html`,
    ogImage: ogImg,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'سياسة الخصوصية الموحدة — أبو الخير للتقنية',
      url: `${BASE}/privacy.html`,
      inLanguage: 'ar',
      dateModified: TODAY
    }
  })}
<body>
${renderHeader('', 'privacy')}
<main class="container" style="padding-top:34px;">
  ${renderLegalNavPills('privacy-policy')}
  <article class="prose-card">
    <span class="section-kicker">سياسة الخصوصية والأمان</span>
    <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:8px;">سياسة الخصوصية الموحدة — أبو الخير للتقنية | Abu Elkher Tech</h1>
    <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:22px;">آخر تحديث: ${TODAY} • المطور المسؤول: محمود أبو الخير (abuelkher3344@gmail.com)</p>
    ${renderPrivacyPolicyContent(true)}
  </article>
</main>
${renderFooter('')}
<script src="assets/js/main.js" defer></script>
<script src="assets/js/ads-config.js" defer></script>
</body>
</html>`;
  writeUtf8('privacy.html', privacyAliasHtml);

  // 3) terms.html
  const termsHtml = `${buildHead({
    title: 'الشروط والأحكام وإخلاء المسؤولية | أبو الخير للتقنية | Abu Elkher Tech',
    desc: 'الشروط والأحكام الرسمية وإخلاء المسؤولية القانونية والهندسية والشرعية لاستخدام بوابة أبو الخير للتقنية وجميع الأدوات والحاسبات والمنصات المرتبطة بها.',
    canonical: `${BASE}/terms.html`,
    ogImage: ogImg,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'الشروط والأحكام — أبو الخير للتقنية',
      url: `${BASE}/terms.html`,
      inLanguage: 'ar',
      dateModified: TODAY
    }
  })}
<body>
${renderHeader('', 'terms')}
<main class="container" style="padding-top:34px;">
  ${renderLegalNavPills('terms')}
  <article class="prose-card">
    <span class="section-kicker">الوثائق القانونية والضوابط</span>
    <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:8px;">الشروط والأحكام وإخلاء المسؤولية</h1>
    <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:22px;">آخر تحديث: ${TODAY} • تنطبق على بوابة أبو الخير للتقنية وجميع المواقع المرتبطة بها</p>

    <p>باستخدامك لبوابة <strong>أبو الخير للتقنية | Abu Elkher Tech</strong> أو أي من المواقع والأدوات والتطبيقات المرتبطة بها، فإنك توافق على الشروط والأحكام التالية.</p>

    <h2>1. إخلاء المسؤولية عن الأدوات والحاسبات والنماذج</h2>
    <div class="disclaimer-box">
      <strong>تنبيه مهم:</strong> تُقدَّم جميع الحاسبات والنماذج والتقارير في منظومتنا لأغراض التخطيط المبدئي والاسترشاد والتثقيف فقط، ولا تترتب على المطور أي مسؤولية قانونية أو مالية أو هندسية أو شرعية ناتجة عن الاعتماد المنفرد على النتائج دون مراجعة المختصين.
    </div>
    <ul>
      <li><strong>حاسبات البناء والتشطيب (Construction Calculator Pro):</strong> جميع الكميات والأسعار والتقييمات البصرية بالكاميرا أرقام تقديرية واسترشادية أولية تختلف حسب طبيعة التربة وتقلبات السوق وجودة الخامات، ولا تغني عن المخططات الهندسية المعتمدة أو فحوصات التربة أو التراخيص الرسمية.</li>
      <li><strong>صانع العقود والنماذج الرسمية (Contracts Builder Pro):</strong> جميع العقود والإيصالات وحاسبات نهاية الخدمة نماذج استرشادية مساعدة، ولا تُعد استشارة قانونية متخصصة أو بديلاً عن التوثيق الرسمي لدى الجهات المختصة (مثل الشهر العقاري والمحاكم في مصر، أو منصات ناجز وإيجار وقوى وأبشر في السعودية).</li>
      <li><strong>حاسبة المواريث والزكاة والحقوق الشرعية (Mirath &amp; Zakat Calc):</strong> جميع الحسابات والعدة وصانع مسودة الوصية أدوات توعوية واسترشادية مساعدة، ولا تغني عن الفتوى الشرعية المعتمدة من دور الإفتاء أو أهل العلم أو القضاء الشرعي المختص.</li>
      <li><strong>حاسبة نقل العفش (FastSafe Moving SA):</strong> الأسعار المعروضة عبر الحاسبة المبدئية تقديرية ويتم تأكيد السعر النهائي وموعد التنفيذ مباشرة عند التواصل وتحديد تفاصيل الحمولة والمسافة.</li>
    </ul>

    <h2>2. سياسة المسارين: المجاني المفتوح مقابل الأنظمة التجارية</h2>
    <ul>
      <li><strong>المسار المجاني المفتوح:</strong> جميع التطبيقات الإسلامية والدينية (مثل آيات ستوديو، مِشكاة القرآن، نور التلاوة، ديوان الإسلام، قصص النور) والموسوعات التاريخية والأدوات التعليمية متاحة للجميع مجاناً دون أي رسوم إجبارية أو أكواد تفعيل.</li>
      <li><strong>المسار التجاري والرقابي:</strong> بعض الأنظمة الإدارية والمحاسبية والرقابية (مثل بُنيان ERP، فاتورة برو، فاتورتي، تسعير المتاجر، حارس العائلة، ميديكال بلس برو) تتطلب تواصلاً رسمياً للحصول على النسخة الكاملة أو كود التفعيل أو نسخة أوفلاين USB.</li>
    </ul>

    <h2>3. حقوق الملكية الفكرية والاستخدام المقبول</h2>
    <p>التصميمات البرمجية والشعارات والهوية البصرية والنصوص الأصلية في المنظومة مملوكة لـ <strong>أبو الخير للتقنية | محمود أبو الخير</strong>. يُسمح باستخدام الأدوات في أغراضك الشخصية والمهنية المشروعة وتصدير مستنداتك وطباعتها بحرية. يُحظر إساءة استخدام الموقع أو محاولة تعطيله أو نسخ الشيفرات التجارية وإعادة بيعها بدون إذن خطي.</p>

    <h2>4. الإعلانات والروابط الخارجية</h2>
    <p>قد تحتوي نسخ الويب العامة على مساحات مخصصة لإعلانات Google AdSense منظمة وغير مزعجة (خارج مناطق الطباعة ووضع التطبيق المستقل)، كما تتضمن روابط لمواقع خارجية أو منصات تواصل اجتماعي تخضع لسياسات وشروط تلك الجهات. راجع <a href="privacy-policy.html" style="color:var(--accent-emerald-light);font-weight:700;">سياسة الخصوصية</a> لفهم كيفية التعامل مع ملفات تعريف الارتباط.</p>

    <h2>5. تحديث الشروط والتواصل</h2>
    <p>نحتفظ بالحق في تحديث هذه الشروط في أي وقت بما يعكس تطوير الخدمات أو التزامات الأنظمة والإعلانات. للاستفسارات، راسلنا عبر <a href="contact.html" style="color:var(--accent-emerald-light);font-weight:700;">صفحة اتصل بنا</a> أو البريد <a href="mailto:abuelkher3344@gmail.com" style="color:var(--accent-emerald-light);font-weight:700;">abuelkher3344@gmail.com</a>.</p>
  </article>
</main>
${renderFooter('')}
<script src="assets/js/main.js" defer></script>
<script src="assets/js/ads-config.js" defer></script>
</body>
</html>`;
  writeUtf8('terms.html', termsHtml);

  // 4) about.html
  const aboutHtml = `${buildHead({
    title: 'من نحن | أبو الخير للتقنية — محمود أبو الخير',
    desc: 'تعرف على منظومة أبو الخير للتقنية | Abu Elkher Tech ومؤسسها المطور محمود أبو الخير ورسالتنا في بناء أدوات ويب وتطبيقات عربية عملية ومجانية وآمنة.',
    canonical: `${BASE}/about.html`,
    ogImage: ogImg,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'من نحن — أبو الخير للتقنية',
      url: `${BASE}/about.html`,
      inLanguage: 'ar',
      mainEntity: {
        '@type': 'Organization',
        name: 'أبو الخير للتقنية | Abu Elkher Tech',
        url: BASE,
        email: 'mailto:abuelkher3344@gmail.com',
        founder: { '@type': 'Person', name: 'محمود أبو الخير', jobTitle: 'مطوّر التطبيقات والأنظمة الرقمية' }
      }
    }
  })}
<body>
${renderHeader('', 'about')}
<main class="container" style="padding-top:34px;">
  ${renderLegalNavPills('about')}
  <article class="prose-card">
    <span class="section-kicker">الهوية والرسالة</span>
    <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:8px;">من نحن — أبو الخير للتقنية | Abu Elkher Tech</h1>
    <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:22px;">المؤسس والمطور الرئيسي: محمود أبو الخير — مطوّر التطبيقات والأنظمة الرقمية</p>

    <p>
      <strong>أبو الخير للتقنية | Abu Elkher Tech</strong> هي مبادرة ومنظومة برمجية عربية مستقلة أسّسها المطوّر <strong>محمود أبو الخير</strong> لتكون مرجعاً موحّداً وموثوقاً يجمع مواقع الأدوات اليومية، والتطبيقات الإسلامية والتعليمية والموسوعية المجانية، والأنظمة المحاسبية والتجارية والرقابية الاحترافية تحت سقف واحد بتصميم عربي أصيل (RTL) ومريح للعين.
    </p>

    <h2>رسالتنا وقيمنا الأساسية</h2>
    <ul>
      <li><strong>الفائدة العملية أولاً:</strong> نبني أدوات تحل مشكلات حقيقية للمستخدم العربي في البناء والتشطيب، صياغة العقود، المواريث والزكاة، صناعة المحتوى القرآني، الفوترة وإدارة الأعمال.</li>
      <li><strong>الخصوصية والمعالجة المحلية:</strong> نعتمد مبدأ <em>Local-First</em>؛ معظم أدواتنا تعمل بالكامل داخل متصفحك أو هاتفك بدون رفع بياناتك الشخصية أو مستنداتك لأي سيرفر خارجي.</li>
      <li><strong>دعم المحتوى الديني والعلمي المفتوح:</strong> نحرص على إبقاء تطبيقاتنا الدينية والقرآنية والموسوعية مجانية ومفتوحة للجميع بلا عوائق، بينما نعتمد نموذج استدامة شفاف عبر الإعلانات المنظمة في نسخ الويب ومسارات الأنظمة التجارية الاختيارية.</li>
      <li><strong>جودة الهندسة والطباعة النظيفة:</strong> دعم كامل للغة العربية (RTL)، الوضع الليلي والنهاري المريح للعين، تطبيقات الويب التقدمية (PWA) القابلة للتثبيت أوفلاين، وطباعة A4/PDF خالية من التشويش والإعلانات.</li>
    </ul>

    <h2>محاور المنظومة الرئيسية</h2>
    <div class="contact-grid">
      <div class="contact-card">
        <h3>1. مواقع وأدوات الويب المستقلة (5+1)</h3>
        <p>تشمل البوابة الرئيسية، حاسبات البناء والتشطيب (16 حاسبة مستقلة)، صانع العقود والنماذج الرسمية (38 نموذجاً)، حاسبة المواريث والزكاة، آيات ستوديو، وفاست سيف لنقل العفش.</p>
        <a class="btn btn-secondary btn-sm" href="index.html#websites">تصفّح المواقع</a>
      </div>
      <div class="contact-card">
        <h3>2. التطبيقات المجانية المفتوحة (18)</h3>
        <p>تطبيقات القرآن الكريم (مِشكاة القرآن، نور التلاوة)، ديوان الإسلام، قصص النور، موسوعات التاريخ، رفيق الطالب الذكي، منصة القمة، توازن الحياة، مسار برو، ماسح الملفات برو، صوت برو، ومدار ستوديو.</p>
        <a class="btn btn-secondary btn-sm" href="index.html#free-apps">استكشف التطبيقات المجانية</a>
      </div>
      <div class="contact-card">
        <h3>3. الأنظمة التجارية والرقابية (10)</h3>
        <p>حلول متقدمة للشركات والمتاجر مثل نظام بُنيان ERP، فاتورة برو (ZATCA)، فاتورتي، تسعير المتاجر، مجمع المنصات، حارس العائلة برو، ميديكال بلس برو، وحجز العيادات — متاحة أونلاين أو أوفلاين USB.</p>
        <a class="btn btn-gold btn-sm" href="index.html#commercial-apps">عرض الأنظمة التجارية</a>
      </div>
      <div class="contact-card">
        <h3>4. قنوات التواصل الرسمية</h3>
        <p>يسعدنا تواصلك لأي استفسار تقني أو اقتراح تطوير أو طلب نظام تجاري مخصص عبر صفحة اتصل بنا أو البريد الإلكتروني المباشر.</p>
        <a class="btn btn-primary btn-sm" href="contact.html">انتقل لصفحة اتصل بنا</a>
      </div>
    </div>

    <h2>التزام الشفافية والأمان</h2>
    <p>تُستضاف جميع صفحات المنظومة العامة عبر <strong>GitHub Pages</strong> ببروتوكول HTTPS الآمن، وتُعزل ملفات التوقيع والمفاتيح السرية والحزم الخاصة تماماً خارج المستودعات العامة. لمزيد من التفاصيل راجع <a href="privacy-policy.html" style="color:var(--accent-emerald-light);font-weight:700;">سياسة الخصوصية</a> و<a href="terms.html" style="color:var(--accent-emerald-light);font-weight:700;">الشروط والأحكام</a>.</p>
  </article>
</main>
${renderFooter('')}
<script src="assets/js/main.js" defer></script>
<script src="assets/js/ads-config.js" defer></script>
</body>
</html>`;
  writeUtf8('about.html', aboutHtml);

  // 5) contact.html
  const contactHtml = `${buildHead({
    title: 'اتصل بنا | أبو الخير للتقنية | Abu Elkher Tech',
    desc: 'تواصل مباشرة مع فريق أبو الخير للتقنية والمطور محمود أبو الخير للدعم الفني، الاستفسارات العامة، اقتراحات التطوير، أو طلب نسخ الأنظمة التجارية.',
    canonical: `${BASE}/contact.html`,
    ogImage: ogImg,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'اتصل بنا — أبو الخير للتقنية',
      url: `${BASE}/contact.html`,
      inLanguage: 'ar',
      mainEntity: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'abuelkher3344@gmail.com',
        availableLanguage: ['Arabic', 'English']
      }
    }
  })}
<body>
${renderHeader('', 'contact')}
<main class="container" style="padding-top:34px;">
  ${renderLegalNavPills('contact')}
  <article class="prose-card">
    <span class="section-kicker">الدعم الفني والاستفسارات</span>
    <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);font-weight:900;margin-bottom:8px;">اتصل بنا — أبو الخير للتقنية</h1>
    <p>يسعدنا استقبال رسائلك وملاحظاتك واقتراحاتك حول أي موقع أو تطبيق في منظومة <strong>أبو الخير للتقنية</strong>، وكذلك استفسارات طلب الأنظمة التجارية أو التطوير المخصص. نرد عادةً خلال <strong>24 إلى 48 ساعة عمل</strong>.</p>

    <div class="contact-grid">
      <div class="contact-card">
        <h3>البريد الإلكتروني الرسمي</h3>
        <p>القناة الأساسية للدعم الفني، البلاغات، الشراكات، وطلبات النسخ التجارية وأكواد التفعيل.</p>
        <p><strong dir="ltr">abuelkher3344@gmail.com</strong></p>
        <a class="btn btn-primary btn-sm" href="mailto:abuelkher3344@gmail.com">إرسال بريد مباشر</a>
      </div>

      <div class="contact-card">
        <h3>قناة تليجرام الرسمية</h3>
        <p>لمتابعة التحديثات الفورية والإصدارات الجديدة لجميع التطبيقات والمواقع في المنظومة.</p>
        <p><strong dir="ltr">@abu_elkher_tech_hub</strong></p>
        <a class="btn btn-secondary btn-sm" href="https://t.me/abu_elkher_tech_hub" target="_blank" rel="noopener noreferrer">فتح قناة تليجرام ↗</a>
      </div>

      <div class="contact-card">
        <h3>قناة واتساب الرسمية</h3>
        <p>إشعارات مباشرة بأحدث الأدوات والإضافات والنصائح العملية لمنظومة أبو الخير للتقنية.</p>
        <a class="btn btn-secondary btn-sm" href="https://whatsapp.com/channel/0029Vb9ulZl23n3oe1DsxA3b" target="_blank" rel="noopener noreferrer">متابعة قناة واتساب ↗</a>
      </div>

      <div class="contact-card">
        <h3>حساب GitHub ولينكدإن</h3>
        <p>للاطلاع على المشاريع المنشورة والتواصل المهني المباشر مع المطور محمود أبو الخير.</p>
        <div class="related-inline-links">
          <a class="btn btn-secondary btn-sm" href="https://github.com/abuelkher3344-del" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a class="btn btn-secondary btn-sm" href="https://www.linkedin.com/in/mahmoud-abu-elkher-5a660a456" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        </div>
      </div>
    </div>

    <section class="contact-form-card" aria-labelledby="contactFormHeading">
      <h2 id="contactFormHeading">نموذج إرسال رسالة سريعة</h2>
      <p>املأ البيانات التالية ثم اضغط «إرسال عبر البريد الرسمي» أو «نسخ نص الرسالة» لمشاركتها عبر القناة التي تناسبك. لا تُخزَّن رسالتك على أي خادم.</p>
      <form id="portalContactForm">
        <div class="contact-form-grid">
          <div>
            <label for="cfName">الاسم الكامل</label>
            <input type="text" id="cfName" placeholder="مثال: أحمد محمد" required>
          </div>
          <div>
            <label for="cfEmail">بريدك الإلكتروني أو وسيلة الرد</label>
            <input type="text" id="cfEmail" placeholder="name@example.com" required>
          </div>
          <div class="full">
            <label for="cfTopic">موضوع الرسالة</label>
            <select id="cfTopic">
              <option value="استفسار عام">استفسار عام حول المنظومة</option>
              <option value="دعم فني لتطبيق أو موقع">دعم فني لتطبيق أو موقع</option>
              <option value="طلب نظام تجاري أو كود تفعيل">طلب نظام تجاري أو كود تفعيل</option>
              <option value="ملاحظة على حاسبة أو نموذج">ملاحظة أو تعديل على حاسبة أو نموذج</option>
              <option value="اقتراح تطوير أو شراكة">اقتراح تطوير أو شراكة إعلانية</option>
            </select>
          </div>
          <div class="full">
            <label for="cfMessage">نص الرسالة</label>
            <textarea id="cfMessage" rows="5" placeholder="اكتب رسالتك أو تفاصيل طلبك بوضوح..." required></textarea>
          </div>
        </div>
        <div class="contact-form-actions">
          <button type="submit" class="btn btn-primary">إرسال عبر البريد الرسمي</button>
          <button type="button" class="btn btn-secondary" id="cfCopyBtn">نسخ نص الرسالة</button>
        </div>
        <div id="cfFeedback" style="margin-top:12px;font-size:0.88rem;font-weight:700;color:var(--accent-mint);" role="status" aria-live="polite"></div>
      </form>
    </section>
  </article>
</main>
${renderFooter('')}
<script src="assets/js/main.js" defer></script>
<script src="assets/js/ads-config.js" defer></script>
<script>
(function () {
  var form = document.getElementById('portalContactForm');
  var copyBtn = document.getElementById('cfCopyBtn');
  var feedback = document.getElementById('cfFeedback');
  function buildText() {
    var name = (document.getElementById('cfName').value || '').trim() || 'زائر';
    var email = (document.getElementById('cfEmail').value || '').trim() || 'غير محدد';
    var topic = document.getElementById('cfTopic').value || 'استفسار عام';
    var msg = (document.getElementById('cfMessage').value || '').trim();
    return 'الاسم: ' + name + '\\nوسيلة الرد: ' + email + '\\nالموضوع: ' + topic + '\\n\\nالرسالة:\\n' + msg;
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var topic = document.getElementById('cfTopic').value || 'استفسار عام';
      var body = buildText();
      var subject = 'رسالة من بوابة أبو الخير للتقنية — ' + topic;
      window.location.href = 'mailto:abuelkher3344@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      if (feedback) feedback.textContent = 'تم فتح تطبيق البريد الرسمي برسالتك المنسّقة ✓';
    });
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = buildText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (feedback) feedback.textContent = 'تم نسخ نص الرسالة بنجاح ✓';
        }).catch(function () {
          if (feedback) feedback.textContent = 'تعذر النسخ التلقائي — يرجى نسخ النص يدوياً.';
        });
      }
    });
  }
})();
</script>
</body>
</html>`;
  writeUtf8('contact.html', contactHtml);
}

/* ==================== 2. Deep Rich Content Profiles for New Detail Pages ==================== */
const EXTRA_PROFILES = {
  'fast-safe-moving-sa': {
    summary: [
      'موقع «فاست سيف لنقل العفش — أبو الخير» منصة خدمية متخصصة في تقديم حلول نقل الأثاث والأجهزة المنزلية والمكتبية داخل المدن وبين جميع مناطق المملكة العربية السعودية (الرياض، جدة، القصيم، الدمام، الخبر، مكة، المدينة وغيرها).',
      'يركّز الموقع على تسهيل طلب الخدمة خلال ثوانٍ عبر حاسبة تقدير مبدئية لتكلفة النقل ونموذج طلب سريع يجهّز رسالة واتساب منظّمة تتضمن المدينة، نوع الأثاث، والخدمات الإضافية المطلوبة مثل الفك والتركيب والتغليف.'
    ],
    steps: [
      ['افتح الموقع وحدّد منطقتك', 'تصفّح تغطية مدن المملكة واختر مدينة الانطلاق والوصول المناسبة لطلبك.'],
      ['احسب التكلفة المبدئية', 'استخدم حاسبة النقل التقديرية باختيار نوع الوحدة (شقة، فيلا، مكتب) ونطاق النقل داخل أو بين المدن.'],
      ['أضف خدمات التغليف والفك والتركيب', 'اختر الخدمات الإضافية لحماية الزجاج والأجهزة الكهربائية والقطع الحساسة.'],
      ['تواصل مباشرة للتأكيد', 'اضغط زر الاتصال أو واتساب المباشر (0507430284) لتأكيد الموعد والسعر النهائي.']
    ],
    comparison: [
      ['ويب (المتصفح)', 'مدعوم بالكامل', 'لا يتطلب تثبيتاً؛ يفتح فوراً من الجوال أو الكمبيوتر', 'متاح أونلاين'],
      ['تطبيق ويب (PWA)', 'وصول سريع', 'يمكن إضافته للشاشة الرئيسية لسهولة الرجوع', 'تصفح أساسي'],
      ['أندرويد (Google Play)', 'غير لازم حالياً', 'الخدمة مصممة لتعمل مباشرة عبر الويب السريع', '—'],
      ['العمل أوفلاين', 'جزئي', 'حساب التكلفة وإرسال الطلب يتطلبان اتصالاً عند الإرسال', 'يفضّل الإنترنت']
    ],
    faqs: [
      ['هل تغطي الخدمة جميع مدن المملكة العربية السعودية؟', 'نعم، تتوفر خدمات نقل العفش داخل المدينة وبين مختلف مناطق المملكة من الباب للباب.'],
      ['هل الأسعار في حاسبة النقل نهائية؟', 'لا، الأرقام الصادرة من الحاسبة تقديرية واسترشادية، ويُؤكَّد السعر النهائي مباشرة عند التواصل وتفصيل حجم الأثاث والمسافة.'],
      ['هل توجد خدمات تغليف وفك وتركيب؟', 'نعم، تتوفر خيارات تغليف وحماية للزجاج والأجهزة وفك وتركيب الأثاث عند الطلب.'],
      ['كيف أتواصل بسرعة لحجز موعد؟', 'يمكنك الاتصال أو إرسال رسالة واتساب مباشرة عبر الرقم المعتمد 0507430284 من داخل الموقع.']
    ]
  },
  'contracts-builder-pro': {
    summary: [
      '«صانع العقود والنماذج الرسمية الجاهزة» منظومة قانونية وإدارية عربية متكاملة تضم الموقع الرسمي (38 صفحة عقد ونموذج مستقل + قسم مستقل لحاسبات الموظفين ومكافأة نهاية الخدمة) بالإضافة إلى تطبيق مستقل أوفلاين (Contracts Builder Pro App v3.0.0).',
      'صُمّمت المنصة لتوفير الوقت عند صياغة المسودات الرسمية بصياغات قابلة للتبديل الفوري بين العامة والسعودية ومصر، مع تفقيط تلقائي للمبالغ بالعربية، مبدّل للخطوط العربية الأصيلة (نسخ، رقعة، حديث)، وضع ليلي/نهاري، وطباعة A4/PDF نظيفة خالية تماماً من الإعلانات أو القوائم.'
    ],
    steps: [
      ['اختر العقد أو الحاسبة المناسبة', 'ابحث فوراً في 6 أقسام (السيارات، العقارات، المالية، العمل، التجارة، الخطابات) أو افتح حاسبات الموظفين ونهاية الخدمة.'],
      ['اضبط الدولة والصياغة القانونية', 'بدّل بين الصياغة العامة أو السعودية أو المصرية لتحديث العملة وحقول الهوية والمرجعية تلقائياً.'],
      ['عبّئ البيانات وراجع المعاينة الحية', 'تتحدث ورقة A4 لحظياً أثناء الكتابة مع حفظ تلقائي للمسودة محلياً داخل جهازك دون إرسالها لأي سيرفر.'],
      ['اطبع أو احفظ PDF أو شارك', 'استخدم زر طباعة/حفظ PDF للحصول على مستند أبيض نظيف خالٍ من الإعلانات، أو انسخ النص وشاركه عبر واتساب.']
    ],
    comparison: [
      ['ويب (المتصفح)', '38 نموذجاً + 4 حاسبات', 'وصول فوري عبر SEO وصفحات مستقلة لكل عقد', 'حفظ المسودة محلياً'],
      ['تطبيق PWA مستقل', 'v3.0.0 كامل', 'خزنة عقود أوفلاين + سجل أطراف متكرر + مفكرة أقساط', 'يعمل 100% أوفلاين'],
      ['أندرويد (TWA/PWA)', 'جاهز للتثبيت المباشر', 'يثبّت عبر Chrome كـ تطبيق مستقل بملء الشاشة', 'نعم بدون إنترنت'],
      ['الأوفلاين والخصوصية', 'محلي 100%', 'لا تُرفع أي أسماء أو أرقام هوية أو مبالغ لأي خادم', 'أقصى درجة خصوصية']
    ],
    faqs: [
      ['هل العقود والنماذج تغني عن المحامي أو التوثيق الرسمي؟', 'لا، جميع النماذج استرشادية لتنظيم المسودات الأولية، ويُوصى بمراجعة محامٍ مختص والتوثيق لدى الجهات الرسمية (مثل ناجز/إيجار أو الشهر العقاري).'],
      ['هل تُرسل بيانات العقود التي أكتبها لأي خادم خارجي؟', 'لا مطلقاً، جميع البيانات والمسودات تُعالج وتُحفظ محلياً في متصفحك فقط عبر LocalStorage.'],
      ['ما الفرق بين الموقع والتطبيق المستقل؟', 'الموقع ممتاز للبحث السريع والطباعة الفورية لكل عقد، بينما يضيف التطبيق المستقل خزنة العقود والمسودات وسجل الأطراف المتكرر وشيك-ليست المراجعة ومفكرة الأقساط.'],
      ['هل تظهر الإعلانات داخل ورقة العقد المطبوعة PDF؟', 'لا، تنسيق @media print يخفي جميع الإعلانات والقوائم والأزرار ويخرج ورقة A4 بيضاء ونظيفة حتى في الوضع الليلي.']
    ]
  },
  'construction-calculator-pro': {
    summary: [
      '«حاسبات البناء والتشطيب — حاسبة المقاول» منظومة هندسية عربية متكاملة تضم الموقع الرسمي (16 حاسبة هندسية مستقلة تماماً لكل منها صفحة ومعادلات خاصة) وتطبيقاً مستقلاً أوفلاين (Construction Calculator Pro v3.0.0) يضيف تفصيل تكاليف 1–4 أدوار واستوديو 3D تفاعلي.',
      'تغطي المنصة كافة مراحل المشروع: مساحة الأرض وتحويل الوحدات (فدان، قيراط، سهم، م²)، مساحة الشقة والغرفة، الحفر والردم والخرسانة، حديد التسليح والإسمنت، الطوب والبلوك، المحارة، السيراميك، الرخام، الدهانات والجبس بورد، الكهرباء، السباكة، الواجهات، المصاعد، الإضاءة والتكييف BTU، العزل، وحاسبة تكلفة البناء الشاملة بفصل صريح بين المواد والمصنعية.'
    ],
    steps: [
      ['اختر المنطقة والعملة', 'بدّل بين 6 مناطق تسعير (مصر ريف/محافظات/بندر/القاهرة الكبرى، السعودية ر.س، وعام $) لتحديث الأسعار والمصطلحات تلقائياً.'],
      ['افتح الحاسبة المطلوبة وأدخل المقاسات', 'أدخل الأبعاد يدوياً أو استخدم وحدة المعاينة البصرية (كاميرا/صور/فيديو) مع المعايرة بنقطتين، وعدّل أسعار الوحدات إن رغبت.'],
      ['راجع 3 سيناريوهات وفصل المواد والمصنعية', 'قارن فوراً بين الاقتصادي والمتوسط والفاخر، واضبط نسبة الهالك/الاحتياطي من شريط التمرير.'],
      ['أضف إلى سلة المقايسة وصدّر PDF', 'اجمع عدة بنود في سلة المقايسة (BOQ) واطبع تقريراً أبيض نظيفاً A4 أو شاركه مباشرة عبر واتساب.']
    ],
    comparison: [
      ['ويب (المتصفح)', '16 حاسبة مستقلة', 'تفتح فوراً بملفات JS مستقلة ومقارنة 3 سيناريوهات', 'حفظ محلي للسلة'],
      ['تطبيق PWA مستقل', 'v3.0.0 شامل', 'تفصيل 1–4 أدوار + استوديو 3D + دفعات المقاول ومقارنة عروض', 'يعمل 100% أوفلاين'],
      ['أندرويد (TWA/PWA)', 'جاهز للتثبيت', 'تثبيت فوري بوضع Standalone من المتصفح', 'كامل أوفلاين'],
      ['الأوفلاين والخصوصية', 'محلي 100%', 'جميع القياسات وصور الكاميرا تُعالج محلياً عبر Canvas فقط', 'لا رفع للصور']
    ],
    faqs: [
      ['هل تغني النتائج عن المخططات الهندسية المعتمدة؟', 'لا، الأرقام تقديرية واسترشادية للتخطيط المبدئي وإعداد المقايسات الأولية فقط ولا تغني عن الإشراف الهندسي وتقارير التربة والتراخيص.'],
      ['هل تُرفع صور الكاميرا التي أستخدمها في المعاينة للإنترنت؟', 'لا مطلقاً، وحدة المعاينة البصرية تعمل محلياً 100% داخل متصفحك ولا ترفع أي صورة أو فيديو.'],
      ['هل يمكن تعديل أسعار الطن والشكارة والمصنعية؟', 'نعم، تتوفر لوحة تعديل أسعار الوحدات داخل كل حاسبة لحفظ أسعار السوق الحالية في بلدك محلياً.'],
      ['هل ورقة طباعة المقايسة PDF نظيفة بدون إعلانات؟', 'نعم، يتم عزل الإعلانات والأزرار تلقائياً أثناء الطباعة حتى مع تفعيل الوضع الليلي.']
    ]
  },
  'mirath-zakat-calc': {
    summary: [
      '«حاسبة المواريث والزكاة والحقوق الشرعية» منصة عربية مجانية تعمل بالكامل داخل المتصفح (Client-Side) لمساعدة المستخدمين والأسر والباحثين على فهم وحساب أنصبة المواريث بالكسور المضبوطة والتفقيط العربي، تصفية التركة، حقوق الأسرة، العدة الشرعية، الزكاة الشاملة، زكاة الفطر والكفارات، وإعداد مسودة الوصية.',
      'تتميّز المنصة بدعم مذهب الجمهور ومذهب أبي حنيفة في مسألة الجد مع الإخوة، والتنبيه التلقائي لحد الثلث الشرعي في الوصية، مع أداة تصوير المستندات والوصايا بالكاميرا المحلية داخل الجهاز وحفظها في الأرشيف المحلي بأمان تام.'
    ],
    steps: [
      ['ابدأ بحساب المواريث أو الزكاة', 'أدخل قيمة التركة الصافية واختر العملة والمذهب، ثم حدّد عدد الورثة واضغط «حساب المواريث الآن».'],
      ['ارسل النتيجة لتصفية التركة', 'اخصم مؤن التجهيز والديون والوصية (مع فحص حد الثلث)، ووزّع الأعيان مثل العقار والأرض والأسهم.'],
      ['احسب الزكاة أو العدة الشرعية', 'استخدم قسم الزكاة الشاملة (نقد، ذهب، فضة، تجارة، أسهم) أو حاسبة العدة بالهجري والميلادي.'],
      ['جهّز مسودة الوصية أو صوّر المستند', 'صغ مسودة الوصية بخط أميري واطبعها A4/PDF نظيفاً، أو احفظ صوراً لمستنداتك محلياً بالكاميرا.']
    ],
    comparison: [
      ['ويب (المتصفح)', '8 أدوات شرعية وحقوقية', 'تعمل فوراً مع حفظ محلي وطباعة A4/PDF نظيفة', 'محلي بالكامل'],
      ['تطبيق PWA مستقل', 'mirath-zakat-app', 'تثبيت بوضع Standalone لتجربة أسرع وأهدأ', 'يعمل 100% أوفلاين'],
      ['أندرويد (TWA/PWA)', 'مهيأ لـ TWA', 'متوافق بالكامل مع الجوال والأجهزة اللوحية', 'كامل أوفلاين'],
      ['الأوفلاين والخصوصية', 'محلي 100%', 'لا تُرسل بيانات التركة أو صور الوصايا لأي خادم خارجي', 'خصوصية كاملة']
    ],
    faqs: [
      ['هل تغني الحاسبة عن دار الإفتاء أو القضاء الشرعي؟', 'لا، الأداة استرشادية وتثقيفية فقط، وعند التوزيع الفعلي أو المسائل المعقدة يجب الرجوع لأهل العلم أو دار الإفتاء أو المحكمة المختصة.'],
      ['هل تُحفظ صور الوصايا والمستندات على خادم؟', 'لا، تُخزَّن محلياً داخل متصفحك عبر IndexedDB/LocalStorage ولا تغادر جهازك أبداً.'],
      ['هل تدعم المنصة مذهب الجمهور ومذهب أبي حنيفة للجد مع الإخوة؟', 'نعم، يمكنك التبديل بين المذهبين ومقارنة النتيجة والتفقيط فوراً.'],
      ['كيف أطبع مسودة الوصية أو تقرير المواريث كملف PDF؟', 'استخدم زر «طباعة / حفظ PDF» في القسم المخصص، وستُخفى كافة القوائم والإعلانات تلقائياً لإخراج صفحة رسمية نظيفة.']
    ]
  },
  'ayat-studio': {
    summary: [
      '«آيات ستوديو — Ayat Studio v4.0» موقع ويب مفتوح ومفرود بالكامل (Full-Width) مع تطبيق PWA مستقل مخصص لخدمة القرآن الكريم وصنّاع المحتوى القرآني الهادئ. يجمع الموقع بين استوديو تصميم وتصدير الريلز القرآنية (9:16، 1:1، 16:9) والمصحف الشريف بنظام التجويد الملوّن الحقيقي.',
      'تتميّز المنصة بتوفير 20 قارئاً مصرياً وسعودياً مع ترشيح ذكي حسب مود المقطع، 4 أنظمة خطوط عربية كبيرة وواضحة، مكتبة تضم أكثر من 84 خلفية مصنفة، حقيبة النشر التلقائي وتوليد الصور المصغرة، مع التزام كامل بإبقاء نسخة التطبيق المستقلة (/ayat-studio/app/) مجانية ومفتوحة وخالية من أي إعلانات مزعجة.'
    ],
    steps: [
      ['اختر الآيات أو المقطع الجاهز', 'تصفّح مقاطع 2–3 آيات متصلة بالبحث الفوري أو حدّد نطاق الآيات من 114 سورة بالرسم العثماني.'],
      ['اختر القارئ والمود والخلفية', 'استخدم زر «ترشيح القارئ حسب المود» أو استورد صوتاً وخلفية (صورة/فيديو) محلياً من جهازك.'],
      ['اضبط الخط والفلاتر وتابع المعاينة', 'اختبر 4 أنظمة خطوط واضحة وحارس وضوح الآية مع التعتيم والظل والتأثيرات الهادئة.'],
      ['صدّر الفيديو أو الصورة المصغرة', 'صدّر فوراً بصيغة PNG أو MP4/WebM وحمّل حقيبة النشر (TXT) لمنصات يوتيوب وتيك توك وإنستغرام.']
    ],
    comparison: [
      ['موقع الويب الكامل', '8 أقسام مفرودة', 'الاستوديو + المصحف الملوّن + الخطوط + 84 خلفية + المدونة', 'تصفح وتصميم فوري'],
      ['تطبيق PWA المستقل (/app/)', 'تركيز كامل بلا مدونة', 'واجهة تطبيق صافية للقرآن والتصميم — خالية من الإعلانات', 'تخزين مؤقت أوفلاين'],
      ['أندرويد (TWA/PWA)', 'تثبيت من Chrome', 'يعمل كتطبيق مستقل بملء الشاشة على الهاتف', 'جزئي للسور المخزّنة'],
      ['معالجة الوسائط والخصوصية', 'محلية 100%', 'ملفات الفيديو والصوت والصور لا تُرفع لأي سيرفر', 'أمان وخصوصية عالية']
    ],
    faqs: [
      ['هل استخدام آيات ستوديو مجاني؟', 'نعم، الموقع وتطبيق القرآن والتصميم المستقل مجانيان بالكامل وبدون تسجيل حسابات.'],
      ['هل تُعرض إعلانات داخل نسخة التطبيق المستقلة /ayat-studio/app/؟', 'لا، تُحجب الإعلانات برمجياً بالكامل عن مسار التطبيق المستقل /app/ وعن وضع PWA Standalone حفاظاً على قدسية التلاوة وراحة المستخدم.'],
      ['هل تُرفع فيديوهاتي أو تسجيلاتي الصوتية لخوادم خارجية؟', 'لا، يتم المزج والتصدير بالكامل داخل متصفحك على جهازك فقط.'],
      ['ما مصادر النص القرآني؟', 'يتصل الموقع بمصادر قرآنية مفتوحة وموثوقة (api.alquran.cloud وapi.quran.com) لجلب النص العثماني المضبوط بالتشكيل.']
    ]
  },
  'al-khair-real-estate': {
    summary: [
      'الموقع الرسمي لشركة «آل الخير للتسويق العقاري والتشطيبات» — إدارة / أسامة أبو الخير (أبو مالك) — والمتخصصة في التسويق العقاري (بيع، شراء، إيجار) والتشطيبات السوبر لوكس تسليم مفتاح والاستشارات العقارية في مصر، مدينة جسر السويس الجديدة، شارع العشرين 2، جمعية 6 أكتوبر، منتجع أمنحتب والنخيل 2، خلف عطارة المغربي.',
      'يوفر الموقع تجربة تصفح عربية مفرودة (Full-Width RTL) تضم أحدث العروض المباشرة من جروب المنطقة (+17,420 عضو)، ودليل الوصول عبر طريق مصر الإسماعيلية الصحراوي ثم شارع العشرين 2 إلى المقر خلف عطارة المغربي، مع خريطة جوجل تفاعلية وروابط تواصل مباشرة عبر واتساب والهاتف.'
    ],
    steps: [
      ['تصفّح الخدمات وأحدث العروض', 'استعرض خدمات التسويق العقاري والتشطيبات والاستشارات والعروض الحقيقية المتاحة في مدينة جسر السويس الجديدة وأمنحتب والنخيل 2.'],
      ['راجع دليل المنطقة وطريقة الوصول', 'تابع مسار الوصول من طريق مصر الإسماعيلية الصحراوي ثم شارع العشرين 2 إلى مقر الشركة خلف عطارة المغربي.'],
      ['استعرض الموقع على خريطة جوجل', 'بدّل بين خريطة الطرق والقمر الصناعي أو افتح اللوكيشن مباشرة على تطبيق Google Maps عبر GPS.'],
      ['تواصل مباشرة عبر واتساب أو الهاتف', 'اضغط على زر الاستفسار أسفل أي عرض أو أرسل طلبك عبر نموذج واتساب السريع لحجز معاينة مجانية.']
    ],
    comparison: [
      ['ويب (الجوال والكمبيوتر)', 'موقع مفرود Full-Width', 'استعراض العروض والخدمات والخريطة والتواصل الفوري', 'أونلاين'],
      ['التواصل عبر واتساب', 'خطان رسميان', 'رسائل جاهزة باسم العرض أو نوع الطلب على 01142266059 و01070645512', 'استجابة سريعة'],
      ['خريطة الموقع (GPS)', 'Google Maps تفاعلي', 'تبديل الطرق / القمر الصناعي ورابط اتجاهات مباشر', 'دقة عالية'],
      ['تهيئة محركات البحث (SEO)', 'JSON-LD RealEstateAgent', 'وسوم Open Graph وخريطة موقع sitemap.xml وrobots.txt', 'مهيأ للفهرسة']
    ],
    faqs: [
      ['أين يقع مقر شركة آل الخير للتسويق العقاري والتشطيبات؟', 'مصر — مدينة جسر السويس الجديدة — شارع العشرين 2 — جمعية 6 أكتوبر — منتجع أمنحتب والنخيل 2 — خلف عطارة المغربي (الدخول من طريق مصر الإسماعيلية الصحراوي ثم شارع العشرين 2).'],
      ['ما هي أرقام التواصل المباشر والواتساب؟', 'يمكن التواصل اتصالاً أو واتساب على 01142266059 أو 01070645512، أو عبر البريد osamaabuelkheir9@gmail.com.'],
      ['هل تتوفر خدمات تشطيب شقق تسليم مفتاح؟', 'نعم، تقدم الشركة أعمال التأسيس (كهرباء وسباكة) والمحارة والحلوق والنقاشة والسيراميك والتشطيب السوبر لوكس تسليم مفتاح.'],
      ['هل المعاينة العقارية والتقييم السعري مجانية؟', 'نعم، توفر الشركة معاينة مجانية وتقييماً سعرياً دقيقاً مع متابعة قانونية وإدارية حتى الاستلام.']
    ]
  },
  'bunyan-erp': {
    summary: [
      '«بُنيان الإداري والمحاسبي — Bunyan ERP v3.1.0» نظام إدارة موارد مؤسسات (ERP) عربي متكامل مصمم للشركات والمتاجر والمقاولات والأنشطة المتعددة، مع ميزة حاسمة هي العزل الصارم بين العملاء (Multi-Tenant Isolation) في قواعد البيانات المحلية والنسخ الاحتياطية.',
      'يوفر النظام فواتير ضريبية ومبسطة من 9 أعمدة مع رمز ZATCA QR والتفقيط العربي، عروض أسعار تتحول لفاتورة بضغطة زر، كتالوج مخزون بالباركود، مشتريات وخزينة، وضع نهاري عاجي رايق وليلي زمردي هادئ، مع دعم الطباعة النظيفة A4/PDF.'
    ],
    steps: [
      ['جرّب النسخة الاستعراضية (Demo)', 'افتح رابط المعاينة لاستكشاف واجهة إنشاء الفاتورة من 3 بطاقات متماسكة ونظام الثيمين الهادئين.'],
      ['أضف بيانات المنشأة والأصناف', 'جهّز بيانات الشركة والرقم الضريبي والشعار وأصناف المخزون بالباركود.'],
      ['أصدر الفواتير وعروض الأسعار', 'حوّل عرض السعر إلى فاتورة ضريبية مع ZATCA QR وتفقيط عربي فوري وتصدير PDF متوافق مع Chrome وFirefox.'],
      ['اطلب النسخة الكاملة أو الأوفلاين USB', 'تواصل عبر نموذج الطلب الرسمي في البوابة لاختيار نسخة أونلاين مفعّلة أو نسخة أوفلاين محمولة (USB Portable).']
    ],
    comparison: [
      ['نسخة المعاينة (Demo)', 'مفتوحة للاستكشاف', 'استعراض الشاشات وتجربة سير العمل قبل الطلب', 'بيانات محلية تجريبية'],
      ['نسخة الويب / PWA المفعّلة', 'ترخيص تجاري رسمي', 'تعمل على الجوال والكمبيوتر مع تحديثات وتخصيص', 'تدعم العمل أوفلاين'],
      ['أندرويد / أجهزة الكاشير', 'عند الطلب والتخصيص', 'متوافقة مع التابلت والكمبيوتر وشاشات نقاط البيع', 'محلي وسريع'],
      ['نسخة أوفلاين USB', 'محمولة ومعزولة', 'تعمل بدون إنترنت على جهازك مع نسخ احتياطي معزول', 'كامل أوفلاين 100%']
    ],
    faqs: [
      ['هل يدعم النظام الفاتورة الضريبية مع ZATCA QR؟', 'نعم، يدعم توليد رمز ZATCA TLV QR مع فاتورة ضريبية ومبسطة من 9 أعمدة وتفقيط عربي.'],
      ['ما معنى العزل الصارم بين العملاء (Multi-Tenant)؟', 'يُحفظ كل عميل أو منشأة في نطاق معزول تماماً داخل IndexedDB وlocalStorage والنسخ الاحتياطية لمنع أي تداخل بيانات.'],
      ['هل تتوفر نسخة أوفلاين بدون اشتراك سحابي؟', 'نعم، يمكن طلب نسخة أوفلاين محمولة (USB Portable) تعمل محلياً على جهازك.'],
      ['كيف أطلب النسخة الكاملة أو عرض سعر للتخصيص؟', 'اضغط زر «اطلب النسخة الكاملة / كود التفعيل» للانتقال مباشرة إلى نموذج الطلب الرسمي بالبوابة.']
    ]
  }
};

function defaultProfileFor(item) {
  const isFree = item.section === 'free';
  const isCommercial = item.section === 'commercial';
  const hasOffline = (item.runModes || []).some(m => String(m).includes('أوفلاين'));
  const hasAndroid = (item.runModes || []).some(m => String(m).includes('أندرويد'));
  const hasPwa = (item.runModes || []).some(m => String(m).toLowerCase().includes('pwa'));

  return {
    summary: [
      item.fullDesc || item.shortDesc,
      isCommercial
        ? `ينتمي «${item.name}» إلى مسار الأنظمة التجارية والرقابية في منظومة أبو الخير للتقنية، ويُوفّر بمعايير عالية من الأمان والخصوصية مع إمكانية المعاينة (إن توفرت) وطلب النسخة الكاملة أو كود التفعيل أو نسخة أوفلاين USB.`
        : `ينتمي «${item.name}» إلى مسار التطبيقات والمنصات المجانية المفتوحة في منظومة أبو الخير للتقنية، ويُقدّم بتصميم عربي مريح للعين (RTL) وتركيز على السرعة وسهولة الاستخدام وحماية خصوصية المستخدم.`
    ],
    steps: [
      ['تعرّف على الإمكانيات والمزايا', `استعرض القائمة الكاملة لمزايا «${item.name}» وجدول مقارنة أوضاع التشغيل في هذه الصفحة.`],
      [isCommercial ? 'عاين النسخة التجريبية (Demo)' : 'افتح الأداة أو التطبيق مباشرة', isCommercial ? 'إن توفر رابط Demo فافتحه لتجربة الواجهة وسير العمل قبل طلب التفعيل.' : 'اضغط زر الفتح المباشر في الأعلى للانتقال إلى نسخة الويب أو متجر Google Play (إن توفر).'],
      ['ثبّت الاختصار على جهازك (PWA)', 'من متصفح Chrome على أندرويد أو Safari على آيفون اختر «الإضافة إلى الشاشة الرئيسية» لفتح سريع كتطبيق مستقل.'],
      [isCommercial ? 'اطلب النسخة الكاملة أو التخصيص' : 'استفد من العمل المريح والآمن', isCommercial ? 'تواصل عبر نموذج الطلب الرسمي في البوابة لاختيار خطة التسليم (أونلاين أو أوفلاين USB).' : 'تُحفظ إعداداتك وبياناتك محلياً على جهازك لحماية خصوصيتك الكاملة.']
    ],
    comparison: [
      ['ويب (المتصفح)', item.demoUrl || item.webUrl ? 'متاح مباشرة' : 'قيد التجهيز', 'وصول فوري من الجوال والكمبيوتر بدون تنزيل ملفات', hasOffline ? 'يدعم الحفظ المحلي' : 'يتطلب اتصالاً'],
      ['تطبيق PWA', hasPwa || item.webUrl || item.demoUrl ? 'قابل للتثبيت' : 'قيد التجهيز', 'واجهة مستقلة بملء الشاشة عبر المتصفح', hasOffline ? 'يعمل أوفلاين' : 'تخزين مؤقت سريع'],
      ['أندرويد', item.playUrl ? 'منشور على Google Play' : (hasAndroid ? 'مهيأ / قريباً' : 'اختياري عبر PWA'), item.playUrl ? 'تثبيت وتحديث رسمي آمن من المتجر' : (isCommercial ? 'يتاح عند الطلب والتخصيص' : 'متاح عبر التثبيت من المتصفح'), hasOffline ? 'يعمل أوفلاين' : 'حسب الوظيفة'],
      ['الأوفلاين والخصوصية', hasOffline ? 'محلي / أوفلاين' : 'أونلاين آمن', isCommercial ? 'خيارات USB/أونلاين بعزل بيانات وحماية مفاتيح' : 'تخزين محلي بدون بيع بيانات المستخدمين', hasOffline ? 'كامل أوفلاين' : 'جزئي']
    ],
    faqs: [
      [`هل «${item.name}» مجاني أم تجاري؟`, isFree ? 'نعم، هذا المشروع مجاني بالكامل ومفتوح ضمن مسار التطبيقات والمنصات المجانية في بوابة أبو الخير للتقنية.' : 'هذا النظام ضمن المسار التجاري والرقابي؛ تتوفر نسخة المعاينة (إن وجدت) وتُطلب النسخة الكاملة أو كود التفعيل رسمياً عبر البوابة.'],
      ['هل بياناتي الشخصية آمنة عند الاستخدام؟', 'نعم، تعتمد منظومتنا مبدأ الخصوصية أولاً والتخزين المحلي متى أمكن، ولا نبيع بيانات المستخدمين. لمزيد من التفاصيل راجع سياسة الخصوصية.'],
      ['كيف أستخدم المشروع على الهاتف والكمبيوتر؟', 'جميع الواجهات متجاوبة بالكامل وتدعم اللغة العربية (RTL) على شاشات الجوال والتابلت والكمبيوتر.'],
      ['كيف أتواصل مع المطور لاقتراح تحسين أو الإبلاغ عن مشكلة؟', 'يمكنك التواصل مباشرة عبر صفحة اتصل بنا أو البريد الرسمي abuelkher3344@gmail.com.']
    ]
  };
}

function renderComparisonTable(rows) {
  return `<div class="comparison-table-wrap">
  <table class="comparison-table">
    <thead>
      <tr>
        <th>وضع التشغيل</th>
        <th>التوفر</th>
        <th>أبرز المزايا</th>
        <th>الأوفلاين</th>
      </tr>
    </thead>
    <tbody>
      ${rows.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join('\n      ')}
    </tbody>
  </table>
</div>`;
}

function renderFaqAccordion(faqs) {
  return `<div class="faq-accordion">
  ${faqs.map((f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}>
    <summary>${esc(f[0])}</summary>
    <div class="faq-item-body">${esc(f[1])}</div>
  </details>`).join('\n  ')}
</div>`;
}

function renderRelatedCards(item) {
  const pool = CATALOG.filter(x => x.id !== item.id && x.detailUrl);
  const sameSec = pool.filter(x => x.section === item.section);
  const others = pool.filter(x => x.section !== item.section);
  const picks = [...sameSec.slice(0, 3), ...others.slice(0, Math.max(0, 3 - sameSec.length))].slice(0, 3);
  return picks.map(p => `<article class="app-card">
    <div class="app-card-head">
      <a class="app-icon-link" href="${esc(p.id)}.html">
        <img class="app-icon" src="../${esc(p.icon)}" alt="أيقونة ${esc(p.name)}" loading="lazy" width="52" height="52">
      </a>
      <div class="app-title-group">
        <h3 class="app-title"><a href="${esc(p.id)}.html">${esc(p.name)}</a></h3>
        <div class="app-meta-row">
          <span class="cat-tag">${esc(p.category)}</span>
          <span class="ver-tag">${esc(p.version)}</span>
        </div>
      </div>
    </div>
    <p class="app-desc">${esc(p.shortDesc)}</p>
    <div class="app-card-actions">
      <a class="btn btn-primary btn-sm" href="${esc(p.id)}.html">قراءة الشرح الكامل ←</a>
    </div>
  </article>`).join('\n');
}

function buildNewDetailPage(item) {
  const profile = EXTRA_PROFILES[item.id] || defaultProfileFor(item);
  const canonical = `${BASE}/apps/${item.id}.html`;
  const ogImg = `${BASE}/assets/brand/og-banner.png`;
  const sectionName = item.section === 'websites' ? 'مواقع وأدوات المنظومة' : (item.section === 'free' ? 'التطبيقات المجانية المفتوحة' : 'الأنظمة التجارية والرقابية');
  const sectionHash = item.section === 'websites' ? '#websites' : (item.section === 'free' ? '#free-apps' : '#commercial-apps');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': item.section === 'websites' ? 'WebApplication' : 'SoftwareApplication',
        name: item.name,
        alternateName: item.englishName,
        applicationCategory: item.category,
        operatingSystem: (item.runModes || []).join(', '),
        softwareVersion: item.version,
        description: item.shortDesc,
        url: canonical,
        author: { '@type': 'Person', name: 'محمود أبو الخير', email: 'mailto:abuelkher3344@gmail.com' },
        publisher: { '@type': 'Organization', name: 'أبو الخير للتقنية | Abu Elkher Tech', url: BASE }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${BASE}/` },
          { '@type': 'ListItem', position: 2, name: sectionName, item: `${BASE}/${sectionHash}` },
          { '@type': 'ListItem', position: 3, name: item.name, item: canonical }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: profile.faqs.map(f => ({
          '@type': 'Question',
          name: f[0],
          acceptedAnswer: { '@type': 'Answer', text: f[1] }
        }))
      }
    ]
  };

  const actionBtns = [];
  if (item.webUrl) {
    actionBtns.push(`<a class="btn btn-primary" href="${esc(item.webUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.webLabel || 'فتح الموقع / الأداة')} ↗</a>`);
  }
  if (item.appUrl) {
    actionBtns.push(`<a class="btn btn-gold" href="${esc(item.appUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.appLabel || 'فتح التطبيق المستقل')} ↗</a>`);
  }
  if (item.demoUrl) {
    actionBtns.push(`<a class="btn btn-secondary" href="${esc(item.demoUrl)}" target="_blank" rel="noopener noreferrer">معاينة / تجربة Demo ↗</a>`);
  }
  if (item.section === 'commercial') {
    actionBtns.push(`<a class="btn btn-commercial" href="../index.html?app=${encodeURIComponent(item.id)}#contact-order">اطلب النسخة الكاملة / كود التفعيل</a>`);
  }
  actionBtns.push(`<a class="btn btn-secondary" href="../index.html${sectionHash}">← العودة إلى القسم</a>`);

  const html = `${buildHead({
    title: `${item.name} (${item.englishName}) — شرح تفصيلي ومزايا | أبو الخير للتقنية`,
    desc: `${item.shortDesc} — ملخص تنفيذي، جميع المزايا، خطوات الاستخدام، مقارنة أوضاع التشغيل، وأسئلة شائعة من أبو الخير للتقنية.`,
    canonical,
    ogImage: ogImg,
    prefix: '../',
    jsonLd
  })}
<body>
${renderHeader('../', item.section)}
<main class="container">
  <nav class="breadcrumb" aria-label="مسار التنقل">
    <a href="../index.html">الرئيسية</a>
    <span>/</span>
    <a href="../index.html${sectionHash}">${esc(sectionName)}</a>
    <span>/</span>
    <span>${esc(item.name)}</span>
  </nav>

  <section class="app-hero-box">
    <div class="app-hero-top">
      <img class="app-hero-icon" src="../${esc(item.icon)}" alt="أيقونة ${esc(item.name)}" width="96" height="96">
      <div class="app-hero-info">
        <h1>${esc(item.name)}</h1>
        <p class="app-hero-tagline">${esc(item.shortDesc)}</p>
        <div class="badges-row">
          <span class="info-pill emerald">${esc(item.category)}</span>
          <span class="info-pill">${esc(item.version)}</span>
          <span class="info-pill ${item.section === 'commercial' ? 'gold' : 'emerald'}">${esc(item.statusLabel)}</span>
          ${(item.runModes || []).map(m => `<span class="info-pill">${esc(m)}</span>`).join('')}
        </div>
        <div class="download-actions">
          ${actionBtns.join('\n          ')}
        </div>
      </div>
    </div>
  </section>

  ${renderAdSlot('portalDetail', 'header')}

  <div class="detail-layout">
    <div>
      <section class="detail-card">
        <h2>الملخص التنفيذي</h2>
        ${profile.summary.map(p => `<p>${esc(p)}</p>`).join('\n        ')}
      </section>

      <section class="detail-card">
        <h2>جميع المزايا والإمكانيات</h2>
        <ul class="features-list">
          ${(item.features || []).map(f => `<li><span class="check-dot" aria-hidden="true">✓</span><span>${esc(f)}</span></li>`).join('\n          ')}
        </ul>
      </section>

      <section class="detail-card">
        <h2>خطوات الاستخدام خطوة بخطوة</h2>
        <ol class="steps-list">
          ${profile.steps.map((s, idx) => `<li><span class="step-num">${idx + 1}</span><div class="step-body"><h4>${esc(s[0])}</h4><p>${esc(s[1])}</p></div></li>`).join('\n          ')}
        </ol>
      </section>

      ${renderAdSlot('portalDetail', 'inContent')}

      <section class="detail-card">
        <h2>مقارنة أوضاع التشغيل (الويب / PWA / الأندرويد / الأوفلاين)</h2>
        <p>يوضّح الجدول التالي الفروقات العملية بين أوضاع التشغيل المتاحة لـ «${esc(item.name)}»:</p>
        ${renderComparisonTable(profile.comparison)}
      </section>

      <section class="detail-card">
        <h2>الأسئلة الشائعة (FAQ)</h2>
        ${renderFaqAccordion(profile.faqs)}
      </section>
    </div>

    <aside class="sidebar-card">
      <h3>بطاقة المشروع التقنية</h3>
      <div class="spec-list">
        <div class="spec-item"><span class="spec-label">الاسم العربي</span><span class="spec-value">${esc(item.name)}</span></div>
        <div class="spec-item"><span class="spec-label">الاسم الإنجليزي</span><span class="spec-value ltr">${esc(item.englishName)}</span></div>
        <div class="spec-item"><span class="spec-label">التصنيف</span><span class="spec-value">${esc(item.category)}</span></div>
        <div class="spec-item"><span class="spec-label">الإصدار / الحالة</span><span class="spec-value">${esc(item.version)} — ${esc(item.statusLabel)}</span></div>
        <div class="spec-item"><span class="spec-label">أوضاع التشغيل</span><span class="spec-value">${esc((item.runModes || []).join(' • '))}</span></div>
        <div class="spec-item"><span class="spec-label">المطور</span><span class="spec-value">محمود أبو الخير — أبو الخير للتقنية</span></div>
        <div class="spec-item"><span class="spec-label">الدعم والتواصل</span><span class="spec-value"><a href="../contact.html" style="color:var(--accent-emerald-light)">صفحة اتصل بنا ↗</a></span></div>
        <div class="spec-item"><span class="spec-label">الوثائق القانونية</span><span class="spec-value"><a href="../privacy-policy.html" style="color:var(--accent-emerald-light)">الخصوصية</a> • <a href="../terms.html" style="color:var(--accent-emerald-light)">الشروط</a></span></div>
      </div>
    </aside>
  </div>

  <section class="section">
    <div class="section-header">
      <div>
        <span class="section-kicker">روابط داخلية من المنظومة</span>
        <h2 class="section-title">مشاريع وأدوات ذات صلة</h2>
      </div>
      <a class="btn btn-secondary btn-sm" href="../index.html">عرض جميع المشاريع</a>
    </div>
    <div class="apps-grid">
      ${renderRelatedCards(item)}
    </div>
  </section>

  ${renderAdSlot('portalDetail', 'beforeFooter')}
</main>
${renderFooter('../')}
<script src="../assets/js/main.js" defer></script>
<script src="../assets/js/ads-config.js" defer></script>
</body>
</html>`;

  writeUtf8(`apps/${item.id}.html`, html);
}

/* ==================== 3. Enhance Existing 19 Detail Pages Safely ==================== */
function enhanceExistingDetailPage(item) {
  const relPath = `apps/${item.id}.html`;
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) return false;

  let html = fs.readFileSync(fullPath, 'utf8');
  const profile = EXTRA_PROFILES[item.id] || defaultProfileFor(item);

  // Skip if already enhanced with akt-ad-slot & ads-config.js
  if (!html.includes('data-ad-site="portalDetail" data-ad-slot="header"')) {
    html = html.replace(
      /<!-- المحتوى التفصيلي والبطاقة التقنية -->/,
      `${renderAdSlot('portalDetail', 'header')}\n\n  <!-- المحتوى التفصيلي والبطاقة التقنية -->`
    );
  }

  if (!html.includes('comparison-table-wrap')) {
    const enrichmentBlock = `
      <!-- مقارنة أوضاع التشغيل وأسئلة شائعة -->
      ${renderAdSlot('portalDetail', 'inContent')}
      <section class="detail-card">
        <h2>مقارنة أوضاع التشغيل (الويب / PWA / الأندرويد / الأوفلاين)</h2>
        ${renderComparisonTable(profile.comparison)}
      </section>
      <section class="detail-card">
        <h2>الأسئلة الشائعة (FAQ)</h2>
        ${renderFaqAccordion(profile.faqs)}
      </section>
    </div>

    <!-- الشريط الجانبي التقني -->`;
    html = html.replace(/<\/div>\s*\r?\n\s*<!-- الشريط الجانبي التقني -->/, enrichmentBlock);
  }

  if (!html.includes('data-ad-site="portalDetail" data-ad-slot="beforeFooter"')) {
    html = html.replace(
      /<\/main>/,
      `  ${renderAdSlot('portalDetail', 'beforeFooter')}\n</main>`
    );
  }

  // Upgrade footer legal links inside existing detail page to include all 4 mandatory legal pages
  const legalReplacement = `<a href="../privacy-policy.html">سياسة الخصوصية</a>
        <a href="../terms.html">الشروط والأحكام</a>
        <a href="../about.html">من نحن</a>
        <a href="../contact.html">اتصل بنا</a>`;
  if (!html.includes('../terms.html')) {
    html = html.replace(/<a href="\.\.\/privacy\.html">سياسة الخصوصية<\/a>/g, legalReplacement);
  }

  // Ensure ads-config.js is loaded
  if (!html.includes('ads-config.js')) {
    html = html.replace(
      /<script src="\.\.\/assets\/js\/main\.js" defer><\/script>/,
      `<script src="../assets/js/main.js" defer></script>\n<script src="../assets/js/ads-config.js" defer></script>`
    );
  }

  // Inject FAQPage JSON-LD if missing
  if (!html.includes('"FAQPage"')) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: profile.faqs.map(f => ({
        '@type': 'Question',
        name: f[0],
        acceptedAnswer: { '@type': 'Answer', text: f[1] }
      }))
    };
    html = html.replace(
      /<\/head>/,
      `  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n</head>`
    );
  }

  writeUtf8(relPath, html);
  return true;
}

/* ==================== 4. Generate sitemap.xml & robots.txt ==================== */
function buildSitemapAndRobots() {
  const urls = [
    { loc: `${BASE}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${BASE}/privacy-policy.html`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${BASE}/terms.html`, priority: '0.7', changefreq: 'monthly' },
    { loc: `${BASE}/about.html`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${BASE}/contact.html`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${BASE}/privacy.html`, priority: '0.6', changefreq: 'monthly' }
  ];

  const appFiles = fs
    .readdirSync(path.join(ROOT, 'apps'))
    .filter(f => f.endsWith('.html'))
    .sort();

  for (const f of appFiles) {
    urls.push({
      loc: `${BASE}/apps/${f}`,
      priority: '0.9',
      changefreq: 'weekly'
    });
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
  writeUtf8('sitemap.xml', sitemap);

  const robots = `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
Sitemap: ${BASE}/fast-safe-moving-sa/sitemap.xml
Sitemap: ${BASE}/al-khair-real-estate/sitemap.xml
Sitemap: ${BASE}/contracts-builder-pro/sitemap.xml
Sitemap: ${BASE}/construction-calculator-pro/sitemap.xml
Sitemap: ${BASE}/mirath-zakat-calc/sitemap.xml
Sitemap: ${BASE}/ayat-studio/sitemap.xml
`;
  writeUtf8('robots.txt', robots);
  console.log(`Generated sitemap.xml with ${urls.length} URLs and robots.txt with 6 sitemaps.`);
}

/* ==================== Run ==================== */
buildLegalPages();

let createdCount = 0;
let enhancedCount = 0;

for (const item of CATALOG) {
  if (!item.detailUrl) continue;
  const relPath = item.detailUrl;
  const fullPath = path.join(ROOT, relPath);
  if (fs.existsSync(fullPath)) {
    enhanceExistingDetailPage(item);
    enhancedCount++;
  } else {
    buildNewDetailPage(item);
    createdCount++;
  }
}

buildSitemapAndRobots();
console.log(`SUCCESS: Built 4 legal pages + synced privacy.html | Created ${createdCount} new detail pages | Enhanced ${enhancedCount} existing detail pages.`);
