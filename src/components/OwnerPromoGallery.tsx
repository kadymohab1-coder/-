import {useState} from 'react';
import {Check, Copy, ExternalLink, Image as ImageIcon, Link2, X} from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  usage: string;
  src: string;
  isWide?: boolean;
  caption?: string;
}

const READY_POSTERS: GalleryItem[] = [
  {
    id: 'showcase',
    title: 'بوست مجمع (3 شاشات حقيقية من الموقع)',
    usage: 'أفضل صورة للترويج على فيسبوك — تجمع الرئيسية والقرآن والعشر الأواخر مع اسم الموقع',
    src: '/promo/fb-showcase-3screens.jpg',
    isWide: true,
    caption:
      'نور رمضان | رفيقك إلى الطاعة والخير\n\nموقع عربي متكامل يجمع كل ما تحتاجه في رمضان في مكان واحد:\nالقرآن الكريم كامل مع التلاوة والبحث\nخطط الختمة والأجزاء الثلاثون\nالأذكار الصحيحة والمسبحة الإلكترونية\nالأحاديث والأدعية المأثورة\nمواقيت الصلاة والإمساكية حسب مدينتك\nقسم العشر الأواخر وليلة القدر\n\nشاركه ليستفيد الجميع — الدال على الخير كفاعله\nتصميم وتطوير: مهاب إبراهيم | MOHAB IBRAHIM',
  },
  {
    id: 'cover',
    title: 'غلاف صفحة فيسبوك (16:9)',
    usage: 'جاهز باسم نور رمضان وتوقيعك',
    src: '/promo/fb-cover-branded.jpg',
    isWide: true,
  },
  {
    id: 'post',
    title: 'منشور رئيسي (1:1)',
    usage: 'مربع جاهز للفيد على فيسبوك وإنستجرام',
    src: '/promo/fb-post-branded.jpg',
    caption:
      'خلي يومك في رمضان منظم وأقرب إلى الله مع موقع «نور رمضان»\n\nحافظ على صلاتك، وأكثر من الاستغفار والصلاة على النبي ﷺ، وحافظ على طيب كلامك.\n\nتصميم وتطوير: مهاب إبراهيم | MOHAB IBRAHIM',
  },
  {
    id: 'features',
    title: 'منشور المميزات (4:3)',
    usage: 'عرض فاخر لكل أقسام الموقع',
    src: '/promo/fb-features-branded.jpg',
  },
  {
    id: 'story',
    title: 'ستوري / ريلز (9:16)',
    usage: 'مناسب لستوري فيسبوك وإنستجرام وواتساب',
    src: '/promo/fb-story-branded.jpg',
  },
];

const REAL_SHOTS: GalleryItem[] = [
  {
    id: 'home-desktop',
    title: 'الرئيسية — كمبيوتر',
    usage: 'لقطة حقيقية لشكل الموقع على الشاشات الكبيرة',
    src: '/promo/home-desktop.jpg',
    isWide: true,
  },
  {
    id: 'home-mobile',
    title: 'الرئيسية — موبايل',
    usage: 'واجهة الموقع الرئيسية ومواقيت الصلاة',
    src: '/promo/home-mobile.jpg',
  },
  {
    id: 'quran-mobile',
    title: 'القرآن الكريم',
    usage: 'السور والبحث والأجزاء والمحفوظات',
    src: '/promo/quran-mobile.jpg',
  },
  {
    id: 'azkar-mobile',
    title: 'الأذكار اليومية',
    usage: 'عدّاد تفاعلي وتذكير الاستغفار والصلاة على النبي ﷺ',
    src: '/promo/azkar-mobile.jpg',
  },
  {
    id: 'prayer-mobile',
    title: 'مواقيت الصلاة',
    usage: 'العدّ التنازلي وتذكير المحافظة على الصلاة',
    src: '/promo/prayer-mobile.jpg',
  },
  {
    id: 'last-ten-mobile',
    title: 'العشر الأواخر',
    usage: 'المخطط الليلي الكحلي المرصّع بالنجوم',
    src: '/promo/last-ten-mobile.jpg',
  },
];

export function OwnerPromoGallery() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'ready' | 'real'>('ready');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items = tab === 'ready' ? READY_POSTERS : REAL_SHOTS;

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full min-h-[44px] px-4 rounded-xl heritage-btn-gold text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <ImageIcon className="w-4 h-4" />
        <span>فتح الصور الجاهزة ولقطات الموقع الحقيقية</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="صور الترويج لفيسبوك"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="heritage-card-elevated rounded-3xl border border-gold-400/50 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50">
                  الصور الجاهزة للنشر على فيسبوك
                </h2>
                <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
                  لحفظ أي صورة مباشرة: اضغط **«فتح الصورة بالحجم الكامل»** ثم اضغط مطوّلاً على الصورة (أو كليك يمين ← حفظ الصورة).
                </p>
              </div>
              <button
                type="button"
                aria-label="إغلاق المعرض"
                onClick={() => setOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl heritage-card-soft flex items-center justify-center text-burgundy-900 dark:text-cream-100 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTab('ready')}
                className={`min-h-[42px] px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  tab === 'ready' ? 'heritage-tab-active' : 'heritage-btn-secondary'
                }`}
              >
                تصميمات جاهزة بالنص (5)
              </button>
              <button
                type="button"
                onClick={() => setTab('real')}
                className={`min-h-[42px] px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                  tab === 'real' ? 'heritage-tab-active' : 'heritage-btn-secondary'
                }`}
              >
                لقطات حقيقية من الموقع (6)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item) => {
                const fullUrl =
                  typeof window !== 'undefined'
                    ? `${window.location.origin}${item.src}`
                    : item.src;
                return (
                  <article
                    key={item.id}
                    className={`heritage-card-soft rounded-2xl p-3 space-y-2.5 flex flex-col ${
                      item.isWide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="space-y-0.5">
                      <h3 className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-brown-700 dark:text-cream-200/75">
                        {item.usage}
                      </p>
                    </div>

                    <div className="rounded-xl overflow-hidden bg-burgundy-950 border border-gold-600/25 dark:border-gold-400/25">
                      <img
                        src={item.src}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto max-h-[420px] object-contain mx-auto"
                      />
                    </div>

                    <div className="flex items-center gap-2 flex-wrap mt-auto">
                      <a
                        href={item.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[140px] min-h-[38px] px-3 rounded-xl heritage-btn-gold text-[11px] font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>فتح الصورة بالحجم الكامل</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => void copyText(`url-${item.id}`, fullUrl)}
                        className="min-h-[38px] px-3 rounded-xl heritage-btn-secondary text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        {copiedId === `url-${item.id}` ? (
                          <Check className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
                        ) : (
                          <Link2 className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedId === `url-${item.id}` ? 'تم نسخ الرابط' : 'نسخ الرابط'}</span>
                      </button>
                      {item.caption && (
                        <button
                          type="button"
                          onClick={() => void copyText(`cap-${item.id}`, item.caption ?? '')}
                          className="min-h-[38px] px-3 rounded-xl heritage-btn-secondary text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          {copiedId === `cap-${item.id}` ? (
                            <Check className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedId === `cap-${item.id}` ? 'تم النسخ' : 'نسخ البوست'}</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
