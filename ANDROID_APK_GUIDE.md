# دليل بناء تطبيق أندرويد (APK) جاهز للقبول على Uptodown

تم تجهيز مشروع الأندرويد بالكامل داخل مجلد `android/` بدلاً من مغلف الـ TWA القديم (`studio.ai.noor_ramadan.twa`):

- **اسم الحزمة الجديد:** `studio.ai.noorramadan`
- **الأيقونات الرسمية مدمجة بالفعل:** استُبدلت أيقونات Capacitor الافتراضية بأيقونة **نور رمضان** الرسمية بجميع المقاسات (`mipmap-mdpi` إلى `xxxhdpi`) + أيقونة دائرية + أيقونة تكيفية بخلفية `#0D1714`.
- **شاشة البداية (Splash Screen) الرسمية:** جميع المقاسات العمودية والأفقية بشعار **نور رمضان**.
- **أذان يعمل حتى لو التطبيق مغلق تماماً:** إعداد **Capacitor + Local Notifications** لجدولة **35 منبّهاً دقيقاً** (`AlarmManager` مع `allowWhileIdle: true`) لسبعة أيام قادمة.
- **ملفات الأذان السبعة مدمجة أوفلاين** داخل `android/app/src/main/res/raw/`:
  - `adhan_makkah.mp3` (أذان الحرم المكي)
  - `adhan_alafasy.mp3` (مشاري راشد العفاسي)
  - `adhan_nasser.mp3` (ناصر القطامي)
  - `adhan_abdulbasit.mp3` (عبد الباسط عبد الصمد)
  - `adhan_minshawi.mp3` (محمد صديق المنشاوي)
  - `adhan_refat.mp3` (الشيخ محمد رفعت)
  - `adhan_fajr_malek.mp3` (أذان الفجر — مالك شيبة)
- جميع صلاحيات الأندرويد المطلوبة مضافة داخل `android/app/src/main/AndroidManifest.xml`.
- أيقونة الإشعارات الصغيرة مضافة داخل `android/app/src/main/res/drawable/ic_stat_noor.xml`.

## لماذا رُفض الملف القديم على Uptodown؟

الملف السابق كان بحزمة `studio.ai.noor_ramadan.twa` وبحجم `3.47 MB` فقط — أي **مغلف ويب (TWA)** يفتقر لملف التحقق `assetlinks.json` ولا يضم أي ميزة أندرويد أصلية. **لا تعِد رفع ملف `.twa`.**

## الطريقة الأسهل (بدون كمبيوتر وبدون Android Studio)

تم إضافة ملف بناء سحابي جاهز داخل المشروع: `.github/workflows/build-android-apk.yml`.

1. ارفع المشروع إلى **GitHub** (من زر GitHub داخل AI Studio).
2. افتح المستودع على GitHub من هاتفك أو التابلت، ثم ادخل على تبويب **Actions**.
3. اختر **Build Noor Ramadan APK** واضغط **Run workflow** وانتظر نحو 3 دقائق.
4. انزل للأسفل عند **Artifacts** وحمّل ملف الـ **APK** مباشرة على هاتفك!

> **للنشر على متاجر مثل APKPure أو Uptodown:** أضف مفاتيح التوقيع الدائمة في `Settings → Secrets and variables → Actions` على GitHub (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`) ليُخرج لك تلقائياً **`app-release.apk`** موقّعاً وجاهزاً للرفع.

## الطريقة الثانية: استخراج ملف APK من Android Studio على جهازك

1. على جهازك (مع تثبيت Node.js و Android Studio)، افتح مجلد المشروع وشغّل:
   ```bash
   npm install
   npm run android:sync
   npx cap open android
   ```
2. انتظر حتى ينتهي Android Studio من **Gradle Sync**.
3. من القائمة العلوية اختر:
   **Build → Generate Signed Bundle / APK → APK**
4. أنشئ **Release Keystore** جديد (احتفظ بملف `.jks` وكلمة المرور لأنك ستحتاجهما في كل تحديث مستقبلاً) واختر خيار البناء **release**.
5. جرّب ملف `app-release.apk` على هاتفك أولاً وتأكد من فتحه، وظهور الأيقونة الرسمية، وتجربة زر اختبار الأذان من صفحة التنبيهات.
6. في **Uptodown Developers Console**، أنشئ **تطبيقاً جديداً** (لأن اسم الحزمة تغيّر من `studio.ai.noor_ramadan.twa` إلى `studio.ai.noorramadan`) وأكمل البيانات التالية:
   - **ملف التثبيت:** `android/app/release/app-release.apk` (سيكون حجمه أكبر من 3.47 ميجابايت لأن الأصوات مدمجة داخله).
   - **الأيقونة:** ارفع ملف `public/pwa-512x512.png` (مقاس 512×512).
   - **لقطات الشاشة:** أضف 3–5 صور حقيقية من شاشات التطبيق (الرئيسية، مواقيت الصلاة والأذان، القرآن، الأذكار).
   - **رابط سياسة الخصوصية:** `https://noor-ramadan.ai.studio/privacy-policy`
   - **الوصف:** اذكر بوضوح الميزات (مواقيت الصلاة مع أذان بسبعة أصوات مؤذنين، القرآن الكريم، الأذكار والأدعية، الختمة، المسابقات).
   - **لغة التطبيق:** العربية.

## ملاحظة لتحديث الأصوات مستقبلاً

إذا أردت إعادة تحميل أصوات المؤذنين السبعة في أي وقت:
```bash
npm run android:sounds
```
