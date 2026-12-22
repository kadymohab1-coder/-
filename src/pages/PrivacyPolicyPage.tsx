import {useState} from 'react';
import {
  ArrowRight,
  Cookie,
  Database,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {HeritageSectionBanner} from '../components/HeritageFeedback';
import {ArchDivider} from '../components/HeritageOrnaments';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

type LangView = 'both' | 'ar' | 'en';

const SITE_URL = 'https://noor-ramadan.ai.studio/';
const UPDATED_AR = '21 ديسمبر 2026';
const UPDATED_EN = 'December 21, 2026';

export function PrivacyPolicyPage({onBackHome}: PrivacyPolicyPageProps) {
  const [langView, setLangView] = useState<LangView>('both');

  const showArabic = langView === 'both' || langView === 'ar';
  const showEnglish = langView === 'both' || langView === 'en';

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="minimal"
        title="سياسة الخصوصية | Privacy Policy"
        subtitle={`موقع نور رمضان · ${SITE_URL}`}
        themeClass="section-banner-settings"
        icon={ShieldCheck}
      />

      {/* Top Controls: Language View Switch + Back Home */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div
          role="group"
          aria-label="عرض اللغة"
          className="inline-flex items-center gap-1.5 heritage-card-soft rounded-xl p-1"
        >
          {(
            [
              {id: 'both', label: 'العربية + English'},
              {id: 'ar', label: 'العربية'},
              {id: 'en', label: 'English'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLangView(item.id)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-bold border border-transparent transition-colors cursor-pointer ${
                langView === item.id
                  ? 'heritage-tab-active'
                  : 'text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="heritage-btn-secondary min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </button>
      </div>

      {/* ARABIC SECTION */}
      {showArabic && (
        <article
          dir="rtl"
          lang="ar"
          className="heritage-card rounded-2xl p-5 sm:p-7 space-y-6 text-burgundy-900 dark:text-cream-100"
        >
          <header className="space-y-2 border-b border-gold-600/20 dark:border-gold-400/20 pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-gold-200">
              سياسة الخصوصية — نور رمضان (Noor Ramadan Live)
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80">
              آخر تحديث: <span className="font-semibold">{UPDATED_AR}</span> · الموقع الرسمي:{' '}
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2"
              >
                {SITE_URL}
              </a>
            </p>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90 pt-1">
              نحن نحترم خصوصيتك ونلتزم بالشفافية الكاملة بشأن كيفية عمل موقع وتطبيق ويب{' '}
              <strong>نور رمضان</strong>. هذه الصفحة متاحة لجميع الزوار دون الحاجة لتسجيل الدخول،
              وتوضح فقط الممارسات المطبّقة فعلياً في الموقع حالياً.
            </p>
          </header>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Database className="w-5 h-5 shrink-0" />
              <span>1. البيانات التي نتعامل معها وكيفية استخدامها</span>
            </h3>
            <p className="text-sm leading-relaxed">
              يمكنك استخدام جميع الأقسام الأساسية في الموقع (القرآن الكريم، الختمة، الأذكار، المسبحة،
              الأحاديث، الأدعية، مواقيت الصلاة، المهام، والإنجازات) <strong>دون إنشاء حساب</strong>.
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>التخزين المحلي على جهازك (localStorage):</strong> تُحفظ تفضيلاتك وتقدّمك
                محلياً داخل متصفحك لتوفير تجربة مستمرة، وتشمل: المظهر (ليلي/نهاري)، حجم خط المصحف،
                البلد والمدينة المختارة وطريقة حساب الصلاة، المهام اليومية، عدّادات ومفضلة الأذكار،
                مفضلة الأدعية والأحاديث، جلسات المسبحة، خطط الختمة، العلامات المرجعية للسور والآيات،
                آخر موضع قراءة، ملخص الإنجازات، وسجل النشاط والتنبيهات داخل التطبيق.
              </li>
              <li>
                <strong>إذن الموقع الجغرافي (اختياري):</strong> لا يُطلب إلا عند ضغطك على زر
                «تحديد الموقع تلقائياً» في صفحة مواقيت الصلاة. تُقرّب الإحداثيات إلى 4 خانات عشرية
                وتُستخدم فقط لجلب مواقيت الصلاة والإمساكية من خدمة AlAdhan، وتُحفظ محلياً في جهازك
                ولا تُرفع إلى السحابة.
              </li>
              <li>
                <strong>إشعارات المتصفح (اختياري):</strong> لا تُطلب إلا عند تفعيلك للتذكيرات من
                صفحة الإشعارات، وتعمل محلياً داخل متصفحك دون إرسال بياناتك لخادم إشعارات خارجي.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <UserCheck className="w-5 h-5 shrink-0" />
              <span>2. الحسابات وتسجيل الدخول والمزامنة السحابية</span>
            </h3>
            <p className="text-sm leading-relaxed">
              يتيح الموقع تسجيل الدخول الاختياري باستخدام حساب Google عبر خدمة{' '}
              <strong>Firebase Authentication</strong>.
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                عند تسجيل الدخول، تُخزَّن بيانات الحساب الأساسية فقط في قاعدة بيانات{' '}
                <strong>Cloud Firestore</strong> ضمن ملف خاص بحسابك: معرّف المستخدم (UID)، الاسم
                الظاهر، والبريد الإلكتروني، مع وقت الإنشاء والتحديث.
              </li>
              <li>
                عند استخدام ميزة <strong>المزامنة السحابية</strong> (رفع/استعادة)، تُحفظ نسخة من
                تفضيلاتك وتقدّمك فقط ضمن مسار حسابك الخاص: المظهر، حجم الخط، معرّف المدينة وطريقة
                الحساب، العلامات المرجعية، المفضلات، خطط الختمة، المهام، جلسات المسبحة، آخر موضع
                قراءة، وملخص الإنجازات.
              </li>
              <li>
                لا نبيع بياناتك ولا نشاركها مع أي جهة إعلانية أو تسويقية، ولا يمكن لأي مستخدم آخر
                الاطلاع على بيانات حسابك الخاصة بفضل قواعد الحماية المطبّقة في Firestore.
              </li>
              <li>
                لا تُرفع إحداثيات الموقع الجغرافي أو سجل الإشعارات أو سجل البحث إلى السحابة.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Cookie className="w-5 h-5 shrink-0" />
              <span>3. ملفات تعريف الارتباط (Cookies) والتخزين المؤقت</span>
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>لا يستخدم الموقع</strong> ملفات ارتباط إعلانية أو تسويقية أو أدوات تحليلات
                وتتبع خارجية (مثل Google Analytics أو Meta Pixel أو إعلانات AdSense).
              </li>
              <li>
                يستخدم الموقع تقنيات التخزين الأساسية في المتصفح (<strong>localStorage</strong> و
                <strong>Cache Storage</strong> عبر عامل الخدمة PWA) لحفظ الإعدادات والمحتوى المقروء
                مؤقتاً ليعمل الموقع بسرعة وحتى دون اتصال بالإنترنت.
              </li>
              <li>
                عند تسجيل الدخول بحساب Google، قد تستخدم خدمة <strong>Firebase Authentication</strong>{' '}
                تخزين المتصفح المحلي أو ملفات جلسة تقنية ضرورية لإبقاء جلستك مسجَّلة بشكل آمن.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Globe className="w-5 h-5 shrink-0" />
              <span>4. الخدمات الخارجية المستخدمة فعلياً</span>
            </h3>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              يتصل متصفحك مباشرة بالخدمات الخارجية التالية فقط لتشغيل وظائف الموقع، وقد تتعامل كل
              خدمة مع البيانات التقنية القياسية للاتصال (مثل عنوان IP وبيانات المتصفح) وفق سياسة
              الخصوصية الخاصة بها:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>Google Firebase (Authentication & Cloud Firestore):</strong> تسجيل الدخول
                الاختياري بحساب Google والمزامنة السحابية الخاصة بالمستخدم.
              </li>
              <li>
                <strong>AlAdhan API (api.aladhan.com):</strong> جلب مواقيت الصلاة اليومية
                والإمساكية الشهرية والتاريخ الهجري حسب المدينة أو الإحداثيات الاختيارية.
              </li>
              <li>
                <strong>AlQuran Cloud API (api.alquran.cloud):</strong> جلب نصوص القرآن الكريم
                والأجزاء والسور ونتائج البحث وآية اليوم.
              </li>
              <li>
                <strong>Islamic Network CDN (cdn.islamic.network):</strong> تشغيل التلاوات الصوتية
                للسور عند اختيارك للاستماع.
              </li>
              <li>
                <strong>Hadith API عبر jsDelivr (cdn.jsdelivr.net):</strong> جلب أحاديث صحيحي
                البخاري ومسلم.
              </li>
              <li>
                <strong>Google Fonts (fonts.googleapis.com / fonts.gstatic.com):</strong> تحميل
                الخطوط العربية المستخدمة في التصميم (Amiri و Cairo).
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Lock className="w-5 h-5 shrink-0" />
              <span>5. حقوقك والتحكم في بياناتك</span>
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>استخدام الموقع بالكامل دون تسجيل الدخول أو مشاركة بريدك الإلكتروني.</li>
              <li>
                مسح جميع البيانات المحفوظة على جهازك في أي وقت عبر:{' '}
                <strong>الإعدادات ← مسح البيانات المحلية</strong>، أو من إعدادات المتصفح.
              </li>
              <li>سحب إذن الموقع الجغرافي أو إذن الإشعارات في أي وقت من إعدادات متصفحك.</li>
              <li>تسجيل الخروج من حساب Google في أي وقت من صفحة الإعدادات.</li>
              <li>طلب الوصول إلى بيانات حسابك السحابية أو تصحيحها أو حذفها نهائياً بالتواصل معنا.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Mail className="w-5 h-5 shrink-0" />
              <span>6. التحديثات وطرق التواصل</span>
            </h3>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              قد نقوم بتحديث هذه السياسة عند إضافة ميزات جديدة أو تعديل الخدمات المستخدمة، وسيُعرض
              تاريخ آخر تحديث أعلى الصفحة. لأي استفسار يتعلق بالخصوصية أو طلب حذف بيانات حسابك،
              يمكنك التواصل مع مطوّر الموقع ومالكه:
            </p>
            <div className="heritage-card-soft rounded-xl p-4 text-sm space-y-1">
              <p className="font-bold text-burgundy-900 dark:text-cream-50">
                مهاب إبراهيم | MOHAB IBRAHIM
              </p>
              <p className="text-xs text-brown-700 dark:text-cream-200/85">
                الموقع الرسمي:{' '}
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2"
                >
                  {SITE_URL}
                </a>
              </p>
            </div>
          </section>
        </article>
      )}

      {langView === 'both' && <ArchDivider className="max-w-xs mx-auto" />}

      {/* ENGLISH SECTION */}
      {showEnglish && (
        <article
          dir="ltr"
          lang="en"
          className="heritage-card rounded-2xl p-5 sm:p-7 space-y-6 text-burgundy-900 dark:text-cream-100 text-left"
        >
          <header className="space-y-2 border-b border-gold-600/20 dark:border-gold-400/20 pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-gold-200">
              Privacy Policy — Noor Ramadan Live
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80">
              Last updated: <span className="font-semibold">{UPDATED_EN}</span> · Official website:{' '}
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2"
              >
                {SITE_URL}
              </a>
            </p>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90 pt-1">
              We respect your privacy and are committed to transparency about how{' '}
              <strong>Noor Ramadan Live</strong> operates. This page is publicly accessible without
              signing in and describes only the data practices that are actually implemented on the
              site today.
            </p>
          </header>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Database className="w-5 h-5 shrink-0" />
              <span>1. Data We Handle &amp; How It Is Used</span>
            </h3>
            <p className="text-sm leading-relaxed">
              All core features of the site (Quran, Khatma plans, Azkar, Tasbih, Hadith, Duas,
              Prayer Times, Daily Tasks, and Achievements) work <strong>without creating an account</strong>.
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>Local Browser Storage (localStorage):</strong> Your preferences and progress
                are stored locally on your device, including theme (dark/light), Quran font size,
                selected country/city and calculation method, daily tasks, azkar counts and
                favorites, dua and hadith favorites, tasbih sessions, khatma plans, surah/ayah
                bookmarks, last read position, achievements summary, activity log, and in-app
                notification settings/history.
              </li>
              <li>
                <strong>Geolocation Permission (Optional):</strong> Requested only when you click
                the automatic location button on the Prayer Times page. Coordinates are rounded to 4
                decimal places, sent directly to the AlAdhan API to calculate prayer times, stored
                locally in your browser, and never uploaded to Cloud Firestore.
              </li>
              <li>
                <strong>Browser Notifications (Optional):</strong> Requested only if you enable
                reminders in the Notifications page. Reminders run locally in your browser without
                sending your data to an external push notification server.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <UserCheck className="w-5 h-5 shrink-0" />
              <span>2. Accounts, Sign-In &amp; Cloud Sync</span>
            </h3>
            <p className="text-sm leading-relaxed">
              The site offers optional sign-in with Google via{' '}
              <strong>Firebase Authentication</strong>.
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                When you sign in, only basic account information is stored in{' '}
                <strong>Cloud Firestore</strong> under your private profile document: your Firebase
                User ID (UID), display name, and email address, along with creation/update
                timestamps.
              </li>
              <li>
                When you use <strong>Cloud Sync</strong> (upload/restore), your app state is saved
                strictly under your own account path: theme, font size, city ID, calculation method
                ID, bookmarks, favorites, khatma plans, tasks, tasbih sessions, last read position,
                and achievements summary.
              </li>
              <li>
                We do not sell your data or share it with advertisers or marketing brokers. Access
                to cloud-synced data is restricted exclusively to your authenticated account via
                Firestore Security Rules.
              </li>
              <li>
                Geolocation coordinates, notification history/settings, and search history remain
                local to your device and are not uploaded to Firestore.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Cookie className="w-5 h-5 shrink-0" />
              <span>3. Cookies &amp; Offline Cache</span>
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>We do not use</strong> advertising cookies, marketing cookies, or third-party
                analytics/tracking scripts (such as Google Analytics, Meta Pixel, or AdSense).
              </li>
              <li>
                We use essential browser storage (<strong>localStorage</strong> and PWA{' '}
                <strong>Cache Storage</strong> via a Service Worker) to save your settings and cache
                static assets, Quran/Hadith content, and prayer times for faster performance and
                offline support.
              </li>
              <li>
                If you sign in with Google, <strong>Firebase Authentication</strong> may use
                essential browser storage/session tokens solely to keep your session authenticated
                securely.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Globe className="w-5 h-5 shrink-0" />
              <span>4. External Services Actually Used</span>
            </h3>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              Your browser communicates directly with the following external services solely to
              deliver app functionality. Each provider may process standard technical request data
              (such as IP address and browser headers) under its own privacy policy:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>
                <strong>Google Firebase (Authentication &amp; Cloud Firestore):</strong> Optional
                Google Sign-In and private user cloud synchronization.
              </li>
              <li>
                <strong>AlAdhan API (api.aladhan.com):</strong> Daily prayer times, monthly
                Imsakiyah, and Hijri calendar based on the selected city or optional coordinates.
              </li>
              <li>
                <strong>AlQuran Cloud API (api.alquran.cloud):</strong> Quran text, Surahs, Juz
                readings, verse search, and verse of the day.
              </li>
              <li>
                <strong>Islamic Network CDN (cdn.islamic.network):</strong> Quran audio recitations
                streamed when you play a Surah.
              </li>
              <li>
                <strong>Hadith API via jsDelivr (cdn.jsdelivr.net):</strong> Hadith collections from
                Sahih al-Bukhari and Sahih Muslim.
              </li>
              <li>
                <strong>Google Fonts (fonts.googleapis.com / fonts.gstatic.com):</strong> Arabic
                web fonts (Amiri and Cairo).
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Lock className="w-5 h-5 shrink-0" />
              <span>5. Your Rights &amp; Control</span>
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              <li>Use the entire site without signing in or providing an email address.</li>
              <li>
                Clear all locally stored data at any time via{' '}
                <strong>Settings &rarr; Clear Local Data</strong>, or from your browser settings.
              </li>
              <li>Revoke location or notification permissions anytime in your browser settings.</li>
              <li>Sign out of your Google account at any time from Settings.</li>
              <li>
                Request access to, correction of, or permanent deletion of your cloud-synced account
                data by contacting us.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2">
              <Mail className="w-5 h-5 shrink-0" />
              <span>6. Policy Updates &amp; Contact</span>
            </h3>
            <p className="text-sm leading-relaxed text-brown-700 dark:text-cream-200/90">
              We may update this Privacy Policy when new features or services are introduced; the
              updated date will always appear at the top of this page. For privacy inquiries or
              account data deletion requests, please reach out to the site owner and developer:
            </p>
            <div className="heritage-card-soft rounded-xl p-4 text-sm space-y-1">
              <p className="font-bold text-burgundy-900 dark:text-cream-50">
                MOHAB IBRAHIM | مهاب إبراهيم
              </p>
              <p className="text-xs text-brown-700 dark:text-cream-200/85">
                Official website:{' '}
                <a
                  href={SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2"
                >
                  {SITE_URL}
                </a>
              </p>
            </div>
          </section>
        </article>
      )}
    </div>
  );
}
