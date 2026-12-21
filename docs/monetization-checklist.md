# فحص وتجهيز الربط (AdMob / Play Console / AdSense)

> **تنبيه أمان:** هذا الملف مرجعي تنظيمي داخلي داخل المستودع وخالٍ تماماً من أي أسرار أو مفاتيح توقيع أو كلمات مرور أو معرّفات ناشر فعلية. لا تضع أي بيانات حساسة أو مفاتيح أو معرّفات خاصة داخل هذا الملف أو داخل أي مستودع عام.

---

## 1. روابط الدخول السريعة

| المنصة | الغرض | رابط الدخول المباشر |
|---|---|---|
| **Google AdSense** | إدارة إعلانات مواقع الويب وحالة مراجعة النطاق | https://www.google.com/adsense/ |
| **Google Play Console** | إدارة تطبيقات أندرويد (AAB/TWA) وإصدارات المتجر | https://play.google.com/console/ |
| **Google AdMob** | إدارة إعلانات تطبيقات أندرويد فقط (معزولة عن الويب) | https://admob.google.com/ |

---

## 2. حالة الحساب الحالية (ملاحظة مهمة)

> **الحساب الظاهر حالياً مرتبط بـ Google AdMob (لتطبيقات أندرويد)، وليس منتج AdSense للمواقع مفعّلاً بشكل مؤكد بعد.**
> إن ترقية الحساب أو إضافة منتج **AdSense للمواقع** تتم **يدوياً** من داخل الحساب بعد التحقق من استيفاء سياسات البرنامج واعتماد النطاق.

---

## 3. سياسة العزل الصارم بين AdMob و AdSense

1. **إعدادات AdMob لتطبيقات أندرويد (`AAB` / `TWA`) معزولة تماماً:**
   - تبقى جميع إعدادات AdMob الخاصة بتطبيقات أندرويد وملف `app-ads.txt` كما هي **دون أي تعديل**.
   - لا يُخلط بين ملف `app-ads.txt` (الخاص بتطبيقات المتاجر) وملف `ads.txt` (الخاص بمواقع الويب عبر AdSense).
2. **إبقاء إعلانات الويب معطّلة حالياً (`ADS_ENABLED = false`):**
   - يبقى ملف `ads-config.js` في بوابة أبو الخير للتقنية وفي جميع المواقع الستة مضبوطاً على `ADS_ENABLED: false`.
   - تبقى أسطر `ads.txt` معلّقة (مع الرمز `#` وقيم تجريبية `pub-XXXXXXXXXXXXXXXX`) حتى تأكيد وجود منتج AdSense للمواقع واعتماده في لوحة التحكم.
3. **حماية أوضاع الاستخدام الحرجة:**
   - لا تُعرض أي إعلانات أو نوافذ ملفات تعريف ارتباط داخل وضع التطبيق المستقل (PWA Standalone).
   - لا تُعرض إعلانات داخل مسارات التطبيقات الفرعية `/app/` أو أثناء الطباعة وحفظ ملفات PDF.

---

## 4. المواقع الستة المشمولة وملفات الإعداد (البوابة + 5 مواقع)

| # | الموقع / البوابة | الرابط المباشر | ملف إعداد الإعلانات | ملف `ads.txt` | الحالة الحالية |
|---|---|---|---|---|---|
| 1 | بوابة أبو الخير للتقنية (الرئيسية) | https://abuelkher3344-del.github.io/ | `assets/js/ads-config.js` | `ads.txt` | `ADS_ENABLED: false` |
| 2 | حاسبات البناء والتشطيب (Construction Calculator Pro) | https://abuelkher3344-del.github.io/construction-calculator-pro/ | `js/ads-config.js` | `ads.txt` | `ADS_ENABLED: false` |
| 3 | صانع العقود والنماذج الرسمية (Contracts Builder Pro) | https://abuelkher3344-del.github.io/contracts-builder-pro/ | `js/ads-config.js` | `ads.txt` | `ADS_ENABLED: false` |
| 4 | حاسبة المواريث والزكاة (Mirath & Zakat Calc) | https://abuelkher3344-del.github.io/mirath-zakat-calc/ | `js/ads-config.js` | `ads.txt` | `ADS_ENABLED: false` |
| 5 | آيات ستوديو (Ayat Studio) | https://abuelkher3344-del.github.io/ayat-studio/ | `public/ads-config.js` | `public/ads.txt` | `ADS_ENABLED: false` |
| 6 | فاست سيف لنقل العفش (FastSafe Moving SA) | https://abuelkher3344-del.github.io/fast-safe-moving-sa/ | `public/ads-config.js` | `public/ads.txt` | `ADS_ENABLED: false` |

---

## 5. قائمة فحص الصفحات القانونية والجاهزية التقنية

- [x] `ads.txt` متاح في الجذر ويعيد حالة `HTTP 200` (معلّق مؤقتاً بصيغة `pub-XXXXXXXXXXXXXXXX`).
- [x] `privacy-policy.html` (سياسة الخصوصية وملفات الارتباط وإفصاح AdSense) متاحة وتعيد `HTTP 200`.
- [x] `terms.html` (الشروط والأحكام وإخلاء المسؤولية) متاحة وتعيد `HTTP 200`.
- [x] `about.html` (من نحن والتعريف بالمنظومة والمطور) متاحة وتعيد `HTTP 200`.
- [x] `contact.html` (اتصل بنا وقنوات التواصل الرسمية) متاحة وتعيد `HTTP 200`.
- [x] `robots.txt` و `sitemap.xml` مهيّآن لفهرسة البوابة والمواقع المرتبطة.
- [x] فصل ملف `app-ads.txt` (AdMob) وعدم المساس به أو بإعدادات تطبيقات أندرويد.
- [x] تعطيل الإعلانات في وضع PWA Standalone ومسارات `/app/` ووضع الطباعة/PDF.

روابط التحقق المباشرة على النطاق الرسمي:
- https://abuelkher3344-del.github.io/ads.txt
- https://abuelkher3344-del.github.io/privacy-policy.html
- https://abuelkher3344-del.github.io/terms.html
- https://abuelkher3344-del.github.io/about.html
- https://abuelkher3344-del.github.io/contact.html

---

## 6. خطوات التفعيل اليدوي المستقبلية (بعد اعتماد AdSense للمواقع فقط)

> **لا تُنفَّذ هذه الخطوات إلا بعد ظهور منتج AdSense للمواقع مفعّلاً ومعتمداً في لوحة التحكم.**

1. إضافة النطاق الرئيسي `abuelkher3344-del.github.io` يدوياً من داخل لوحة Google AdSense والتحقق من ملكيته.
2. التحقق من مطابقة المحتوى وسياسات AdSense وانتظار اعتماد الموقع رسمياً.
3. إزالة علامة التعليق (`#`) من سطر `ads.txt` في جذر البوابة وفي كل موقع من المواقع المرتبطة بعد استبدال `pub-XXXXXXXXXXXXXXXX` بمعرّف الناشر الفعلي الخاص بـ AdSense.
4. إدخال قيمة `ADSENSE_CLIENT_ID` بصيغة `ca-pub-XXXXXXXXXXXXXXXX` وأرقام الوحدات الإعلانية (`SLOTS`) في ملفات `ads-config.js`.
5. تغيير `ADS_ENABLED` من `false` إلى `true` تدريجياً ومراجعة عدم ظهور أي إعلانات في وضع PWA Standalone أو `/app/` أو الطباعة/PDF.
6. التأكد من بقاء ملف `app-ads.txt` وإعدادات AdMob الخاصة بتطبيقات أندرويد (`AAB` / `TWA`) كما هي دون تعارض.
