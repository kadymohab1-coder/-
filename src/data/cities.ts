import type {CityOption, DailyTask} from '../types';

export interface CountryGroup {
  country: string;
  label: string;
  defaultMethod: number;
  cities: Array<{id: string; label: string; city: string; method?: number}>;
}

export const COUNTRIES: CountryGroup[] = [
  {
    country: 'Egypt',
    label: 'مصر',
    defaultMethod: 5,
    cities: [
      {id: 'cairo', label: 'القاهرة', city: 'Cairo'},
      {id: 'giza', label: 'الجيزة', city: 'Giza'},
      {id: 'alexandria', label: 'الإسكندرية', city: 'Alexandria'},
      {id: 'qalyubia', label: 'بنها (القليوبية)', city: 'Banha'},
      {id: 'mansoura', label: 'المنصورة (الدقهلية)', city: 'Mansoura'},
      {id: 'tanta', label: 'طنطا (الغربية)', city: 'Tanta'},
      {id: 'zagazig', label: 'الزقازيق (الشرقية)', city: 'Zagazig'},
      {id: 'menoufia', label: 'شبين الكوم (المنوفية)', city: 'Shibin El Kom'},
      {id: 'damanhur', label: 'دمنهور (البحيرة)', city: 'Damanhur'},
      {id: 'kafrelsheikh', label: 'كفر الشيخ', city: 'Kafr El Sheikh'},
      {id: 'damietta', label: 'دمياط', city: 'Damietta'},
      {id: 'portsaid', label: 'بورسعيد', city: 'Port Said'},
      {id: 'ismailia', label: 'الإسماعيلية', city: 'Ismailia'},
      {id: 'suez', label: 'السويس', city: 'Suez'},
      {id: 'faiyum', label: 'الفيوم', city: 'Faiyum'},
      {id: 'benisuef', label: 'بني سويف', city: 'Beni Suef'},
      {id: 'minya', label: 'المنيا', city: 'Minya'},
      {id: 'asyut', label: 'أسيوط', city: 'Asyut'},
      {id: 'sohag', label: 'سوهاج', city: 'Sohag'},
      {id: 'qena', label: 'قنا', city: 'Qena'},
      {id: 'luxor', label: 'الأقصر', city: 'Luxor'},
      {id: 'aswan', label: 'أسوان', city: 'Aswan'},
      {id: 'hurghada', label: 'الغردقة (البحر الأحمر)', city: 'Hurghada'},
      {id: 'sharm', label: 'شرم الشيخ (جنوب سيناء)', city: 'Sharm El Sheikh'},
      {id: 'arish', label: 'العريش (شمال سيناء)', city: 'Arish'},
      {id: 'matrouh', label: 'مرسى مطروح', city: 'Marsa Matruh'},
      {id: 'kharga', label: 'الخارجة (الوادي الجديد)', city: 'Kharga'},
    ],
  },
  {
    country: 'Saudi Arabia',
    label: 'السعودية',
    defaultMethod: 4,
    cities: [
      {id: 'makkah', label: 'مكة المكرمة', city: 'Makkah'},
      {id: 'madinah', label: 'المدينة المنورة', city: 'Medina'},
      {id: 'riyadh', label: 'الرياض', city: 'Riyadh'},
      {id: 'jeddah', label: 'جدة', city: 'Jeddah'},
      {id: 'dammam', label: 'الدمام', city: 'Dammam'},
      {id: 'khobar', label: 'الخبر', city: 'Khobar'},
      {id: 'taif', label: 'الطائف', city: 'Taif'},
      {id: 'tabuk', label: 'تبوك', city: 'Tabuk'},
      {id: 'abha', label: 'أبها', city: 'Abha'},
      {id: 'buraidah', label: 'بريدة', city: 'Buraydah'},
      {id: 'hail', label: 'حائل', city: 'Hail'},
      {id: 'jazan', label: 'جازان', city: 'Jazan'},
    ],
  },
  {
    country: 'United Arab Emirates',
    label: 'الإمارات',
    defaultMethod: 16,
    cities: [
      {id: 'dubai', label: 'دبي', city: 'Dubai'},
      {id: 'abudhabi', label: 'أبوظبي', city: 'Abu Dhabi'},
      {id: 'sharjah', label: 'الشارقة', city: 'Sharjah'},
      {id: 'ajman', label: 'عجمان', city: 'Ajman'},
      {id: 'alain', label: 'العين', city: 'Al Ain'},
      {id: 'rak', label: 'رأس الخيمة', city: 'Ras Al Khaimah'},
      {id: 'fujairah', label: 'الفجيرة', city: 'Fujairah'},
    ],
  },
  {
    country: 'Palestine',
    label: 'فلسطين',
    defaultMethod: 3,
    cities: [
      {id: 'jerusalem', label: 'القدس', city: 'Jerusalem'},
      {id: 'gaza', label: 'غزة', city: 'Gaza'},
      {id: 'ramallah', label: 'رام الله', city: 'Ramallah'},
      {id: 'nablus', label: 'نابلس', city: 'Nablus'},
      {id: 'hebron', label: 'الخليل', city: 'Hebron'},
      {id: 'jenin', label: 'جنين', city: 'Jenin'},
    ],
  },
  {
    country: 'Jordan',
    label: 'الأردن',
    defaultMethod: 23,
    cities: [
      {id: 'amman', label: 'عمّان', city: 'Amman'},
      {id: 'irbid', label: 'إربد', city: 'Irbid'},
      {id: 'zarqa', label: 'الزرقاء', city: 'Zarqa'},
      {id: 'aqaba', label: 'العقبة', city: 'Aqaba'},
    ],
  },
  {
    country: 'Kuwait',
    label: 'الكويت',
    defaultMethod: 9,
    cities: [
      {id: 'kuwait', label: 'مدينة الكويت', city: 'Kuwait City'},
      {id: 'hawalli', label: 'حولي', city: 'Hawalli'},
      {id: 'jahra', label: 'الجهراء', city: 'Al Jahra'},
      {id: 'ahmadi', label: 'الأحمدي', city: 'Al Ahmadi'},
    ],
  },
  {
    country: 'Qatar',
    label: 'قطر',
    defaultMethod: 10,
    cities: [
      {id: 'doha', label: 'الدوحة', city: 'Doha'},
      {id: 'alwakrah', label: 'الوكرة', city: 'Al Wakrah'},
      {id: 'alkhor', label: 'الخور', city: 'Al Khor'},
    ],
  },
  {
    country: 'Bahrain',
    label: 'البحرين',
    defaultMethod: 4,
    cities: [
      {id: 'manama', label: 'المنامة', city: 'Manama'},
      {id: 'muharraq', label: 'المحرق', city: 'Muharraq'},
      {id: 'riffa', label: 'الرفاع', city: 'Riffa'},
    ],
  },
  {
    country: 'Oman',
    label: 'عُمان',
    defaultMethod: 4,
    cities: [
      {id: 'muscat', label: 'مسقط', city: 'Muscat'},
      {id: 'salalah', label: 'صلالة', city: 'Salalah'},
      {id: 'sohar', label: 'صحار', city: 'Sohar'},
    ],
  },
  {
    country: 'Yemen',
    label: 'اليمن',
    defaultMethod: 4,
    cities: [
      {id: 'sanaa', label: 'صنعاء', city: 'Sanaa'},
      {id: 'aden', label: 'عدن', city: 'Aden'},
      {id: 'taiz', label: 'تعز', city: 'Taiz'},
      {id: 'mukalla', label: 'المكلا', city: 'Mukalla'},
    ],
  },
  {
    country: 'Iraq',
    label: 'العراق',
    defaultMethod: 3,
    cities: [
      {id: 'baghdad', label: 'بغداد', city: 'Baghdad'},
      {id: 'basra', label: 'البصرة', city: 'Basra'},
      {id: 'mosul', label: 'الموصل', city: 'Mosul'},
      {id: 'erbil', label: 'أربيل', city: 'Erbil'},
      {id: 'najaf', label: 'النجف', city: 'Najaf'},
      {id: 'karbala', label: 'كربلاء', city: 'Karbala'},
    ],
  },
  {
    country: 'Syria',
    label: 'سوريا',
    defaultMethod: 3,
    cities: [
      {id: 'damascus', label: 'دمشق', city: 'Damascus'},
      {id: 'aleppo', label: 'حلب', city: 'Aleppo'},
      {id: 'homs', label: 'حمص', city: 'Homs'},
      {id: 'latakia', label: 'اللاذقية', city: 'Latakia'},
    ],
  },
  {
    country: 'Lebanon',
    label: 'لبنان',
    defaultMethod: 3,
    cities: [
      {id: 'beirut', label: 'بيروت', city: 'Beirut'},
      {id: 'tripoli_lb', label: 'طرابلس', city: 'Tripoli'},
      {id: 'sidon', label: 'صيدا', city: 'Sidon'},
    ],
  },
  {
    country: 'Sudan',
    label: 'السودان',
    defaultMethod: 5,
    cities: [
      {id: 'khartoum', label: 'الخرطوم', city: 'Khartoum'},
      {id: 'omdurman', label: 'أم درمان', city: 'Omdurman'},
      {id: 'portsudan', label: 'بورتسودان', city: 'Port Sudan'},
    ],
  },
  {
    country: 'Libya',
    label: 'ليبيا',
    defaultMethod: 5,
    cities: [
      {id: 'tripoli_ly', label: 'طرابلس', city: 'Tripoli'},
      {id: 'benghazi', label: 'بنغازي', city: 'Benghazi'},
      {id: 'misrata', label: 'مصراتة', city: 'Misrata'},
    ],
  },
  {
    country: 'Tunisia',
    label: 'تونس',
    defaultMethod: 3,
    cities: [
      {id: 'tunis', label: 'تونس العاصمة', city: 'Tunis'},
      {id: 'sfax', label: 'صفاقس', city: 'Sfax'},
      {id: 'sousse', label: 'سوسة', city: 'Sousse'},
    ],
  },
  {
    country: 'Algeria',
    label: 'الجزائر',
    defaultMethod: 3,
    cities: [
      {id: 'algiers', label: 'الجزائر العاصمة', city: 'Algiers'},
      {id: 'oran', label: 'وهران', city: 'Oran'},
      {id: 'constantine', label: 'قسنطينة', city: 'Constantine'},
      {id: 'annaba', label: 'عنابة', city: 'Annaba'},
    ],
  },
  {
    country: 'Morocco',
    label: 'المغرب',
    defaultMethod: 3,
    cities: [
      {id: 'rabat', label: 'الرباط', city: 'Rabat'},
      {id: 'casablanca', label: 'الدار البيضاء', city: 'Casablanca'},
      {id: 'marrakesh', label: 'مراكش', city: 'Marrakech'},
      {id: 'fes', label: 'فاس', city: 'Fes'},
      {id: 'tangier', label: 'طنجة', city: 'Tangier'},
    ],
  },
  {
    country: 'Turkey',
    label: 'تركيا',
    defaultMethod: 13,
    cities: [
      {id: 'istanbul', label: 'إسطنبول', city: 'Istanbul'},
      {id: 'ankara', label: 'أنقرة', city: 'Ankara'},
      {id: 'izmir', label: 'إزمير', city: 'Izmir'},
      {id: 'bursa', label: 'بورصة', city: 'Bursa'},
      {id: 'gaziantep', label: 'غازي عنتاب', city: 'Gaziantep'},
    ],
  },
  {
    country: 'United Kingdom',
    label: 'بريطانيا',
    defaultMethod: 3,
    cities: [
      {id: 'london', label: 'لندن', city: 'London'},
      {id: 'birmingham', label: 'برمنغهام', city: 'Birmingham'},
      {id: 'manchester', label: 'مانشستر', city: 'Manchester'},
    ],
  },
  {
    country: 'Germany',
    label: 'ألمانيا',
    defaultMethod: 3,
    cities: [
      {id: 'berlin', label: 'برلين', city: 'Berlin'},
      {id: 'munich', label: 'ميونخ', city: 'Munich'},
      {id: 'frankfurt', label: 'فرانكفورت', city: 'Frankfurt'},
    ],
  },
  {
    country: 'France',
    label: 'فرنسا',
    defaultMethod: 12,
    cities: [
      {id: 'paris', label: 'باريس', city: 'Paris'},
      {id: 'lyon', label: 'ليون', city: 'Lyon'},
      {id: 'marseille', label: 'مارسيليا', city: 'Marseille'},
    ],
  },
  {
    country: 'United States',
    label: 'أمريكا',
    defaultMethod: 2,
    cities: [
      {id: 'newyork', label: 'نيويورك', city: 'New York'},
      {id: 'chicago', label: 'شيكاغو', city: 'Chicago'},
      {id: 'houston', label: 'هيوستن', city: 'Houston'},
      {id: 'losangeles', label: 'لوس أنجلوس', city: 'Los Angeles'},
      {id: 'dearborn', label: 'ديربورن', city: 'Dearborn'},
    ],
  },
  {
    country: 'Canada',
    label: 'كندا',
    defaultMethod: 2,
    cities: [
      {id: 'toronto', label: 'تورونتو', city: 'Toronto'},
      {id: 'montreal', label: 'مونتريال', city: 'Montreal'},
      {id: 'ottawa', label: 'أوتاوا', city: 'Ottawa'},
    ],
  },
  {
    country: 'Malaysia',
    label: 'ماليزيا',
    defaultMethod: 3,
    cities: [
      {id: 'kualalumpur', label: 'كوالالمبور', city: 'Kuala Lumpur'},
      {id: 'penang', label: 'بينانغ', city: 'George Town'},
    ],
  },
  {
    country: 'Indonesia',
    label: 'إندونيسيا',
    defaultMethod: 3,
    cities: [
      {id: 'jakarta', label: 'جاكرتا', city: 'Jakarta'},
      {id: 'surabaya', label: 'سورابايا', city: 'Surabaya'},
    ],
  },
];

export const CITIES: CityOption[] = COUNTRIES.flatMap((group) =>
  group.cities.map((c) => ({
    id: c.id,
    label: c.label,
    city: c.city,
    country: group.country,
    countryLabel: group.label,
    method: c.method ?? group.defaultMethod,
  }))
);

export function getCitiesByCountry(country: string): CityOption[] {
  return CITIES.filter((c) => c.country === country);
}

export function getCityById(id: string): CityOption {
  return CITIES.find((c) => c.id === id) ?? CITIES[0];
}

export const DEFAULT_TASKS: DailyTask[] = [
  {id: 't-1', title: 'صلاة الفجر في وقتها', note: 'مع أذكار بعد الصلاة', completed: false},
  {id: 't-2', title: 'قراءة ورد القرآن الكريم', note: 'جزء أو صفحتان بعد الفجر', completed: false},
  {id: 't-3', title: 'أذكار الصباح والمساء', note: 'المحافظة على الأذكار اليومية', completed: false},
  {id: 't-4', title: 'إخراج صدقة اليوم', note: 'ولو بكلمة طيبة أو إطعام', completed: false},
  {id: 't-5', title: 'الدعاء قبل الإفطار', note: 'ساعة استجابة بإذن الله', completed: false},
  {id: 't-6', title: 'صلاة التراويح وقيام الليل', note: 'الخشوع والطمأنينة في الصلاة', completed: false},
  {id: 't-7', title: 'صلة الرحم والسؤال عن الأهل', note: 'تواصل أو دعاء صادق لهم', completed: false},
];

export const CALCULATION_METHODS: Array<{id: number; label: string}> = [
  {id: 5, label: 'الهيئة المصرية العامة للمساحة'},
  {id: 4, label: 'أم القرى — مكة المكرمة'},
  {id: 3, label: 'رابطة العالم الإسلامي'},
  {id: 23, label: 'وزارة الأوقاف الأردنية'},
  {id: 16, label: 'دبي — دائرة الشؤون الإسلامية'},
  {id: 9, label: 'الكويت — وزارة الأوقاف'},
  {id: 10, label: 'قطر — التقويم القطري'},
  {id: 13, label: 'رئاسة الشؤون الدينية التركية'},
  {id: 12, label: 'اتحاد المنظمات الإسلامية بفرنسا'},
  {id: 2, label: 'الجمعية الإسلامية لأمريكا الشمالية'},
  {id: 1, label: 'جامعة العلوم الإسلامية بكراتشي'},
];
