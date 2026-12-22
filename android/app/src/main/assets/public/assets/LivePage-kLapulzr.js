import { $ as RefreshCw, H as require_jsx_runtime, L as HeritageLoader, Q as ScrollText, R as HeritageSectionBanner, X as Share2, Y as Sparkles, a as getCountdownToTime, at as HandHeart, c as getNextPrayer, ct as Clock, et as Radio, f as CITIES, ft as BookOpen, i as getArabicGregorianDate, mt as Bell, o as getDaysUntilEid, r as formatToArabic12h, rt as MoonStar, s as getFallbackHijriDate, u as HeartRemindersCard, vt as require_react } from "./index-1edwbOJ2.js";
import { n as Sunrise, r as CalendarDays, t as Sunset } from "./sunset-D1FAiCsr.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Copy } from "./copy-jFNPciqf.js";
import { t as ShareCardModal } from "./ShareCardModal-Da0Eo3lq.js";
import { n as DUA_ITEMS } from "./duas-lWRjMz6Z.js";
// src/utils/liveContent.ts
var import_react = require_react();
var LIVE_DAILY_CACHE_KEY = "noor_live_daily_cache_v1";
var LIVE_CALENDAR_CACHE_KEY = "noor_live_calendar_cache_v1";
var DAILY_AYAH_GLOBAL_NUMBERS = [
	190,
	192,
	193,
	208,
	262,
	293,
	1735,
	1790,
	2053,
	2462,
	3574,
	4111,
	5220,
	5221,
	6095,
	6096,
	6126,
	6128,
	6130,
	160
];
function getTodayKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function getDayOfYear(date = /* @__PURE__ */ new Date()) {
	const start = new Date(date.getFullYear(), 0, 0);
	const diff = date.getTime() - start.getTime();
	return Math.floor(diff / 864e5);
}
function getDailyDua(date = /* @__PURE__ */ new Date()) {
	const idx = getDayOfYear(date) % DUA_ITEMS.length;
	return DUA_ITEMS[idx];
}
function readDailyCache() {
	try {
		const raw = localStorage.getItem(LIVE_DAILY_CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return parsed?.dateKey === getTodayKey() ? parsed : null;
	} catch {
		return null;
	}
}
function writeDailyCache(partial) {
	try {
		const next = {
			...readDailyCache() ?? { dateKey: getTodayKey() },
			...partial,
			dateKey: getTodayKey()
		};
		localStorage.setItem(LIVE_DAILY_CACHE_KEY, JSON.stringify(next));
	} catch {}
}
async function fetchLiveDailyVerse(forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readDailyCache();
		if (cached?.verse?.text) return cached.verse;
	}
	const globalNumber = DAILY_AYAH_GLOBAL_NUMBERS[getDayOfYear() % DAILY_AYAH_GLOBAL_NUMBERS.length];
	const res = await fetch(`https://api.alquran.cloud/v1/ayah/${globalNumber}/quran-uthmani`);
	if (!res.ok) throw new Error("تعذّر تحميل آية اليوم");
	const data = (await res.json())?.data;
	if (!data?.text || !data?.surah?.number) throw new Error("بيانات الآية غير مكتملة");
	const verse = {
		globalNumber,
		text: String(data.text).trim(),
		surahNumber: Number(data.surah.number),
		surahName: String(data.surah.name),
		numberInSurah: Number(data.numberInSurah)
	};
	writeDailyCache({ verse });
	return verse;
}
async function fetchLiveDailyHadith(forceRefresh = false) {
	if (!forceRefresh) {
		const cached = readDailyCache();
		if (cached?.hadith?.text) return cached.hadith;
	}
	const res = await fetch("https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari/sections/30.min.json");
	if (!res.ok) throw new Error("تعذّر تحميل حديث اليوم");
	const json = await res.json();
	const rawList = Array.isArray(json?.hadiths) ? json.hadiths.filter((h) => h.text && h.text.trim().length > 15 && h.text.trim().length < 480) : [];
	if (rawList.length === 0) throw new Error("لا توجد أحاديث متاحة");
	const chosen = rawList[getDayOfYear() % rawList.length];
	const hadith = {
		hadithnumber: Number(chosen.hadithnumber) || 0,
		text: String(chosen.text).trim(),
		sourceLabel: "صحيح البخاري · كتاب الصوم"
	};
	writeDailyCache({ hadith });
	return hadith;
}
async function fetchLiveMonthlyCalendar(params) {
	const today = /* @__PURE__ */ new Date();
	const year = today.getFullYear();
	const month = today.getMonth() + 1;
	const todayDate = today.getDate();
	const locKey = params.geoCoords ? `geo-${params.geoCoords.latitude}-${params.geoCoords.longitude}` : params.selectedCityId;
	const cacheKey = `${getTodayKey()}-${locKey}-${params.methodId}`;
	try {
		const raw = localStorage.getItem(LIVE_CALENDAR_CACHE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (parsed?.cacheKey === cacheKey && Array.isArray(parsed.rows) && parsed.rows.length > 0) return parsed.rows;
		}
	} catch {}
	let url = "";
	if (params.geoCoords) url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${params.geoCoords.latitude}&longitude=${params.geoCoords.longitude}&method=${params.methodId}`;
	else {
		const cityObj = CITIES.find((c) => c.id === params.selectedCityId) ?? CITIES[0];
		url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(cityObj.city)}&country=${encodeURIComponent(cityObj.country)}&method=${params.methodId}`;
	}
	const res = await fetch(url);
	if (!res.ok) throw new Error("تعذّر تحميل التقويم");
	const json = await res.json();
	const rows = (Array.isArray(json?.data) ? json.data : []).map((entry) => ({
		dayNumber: Number(entry.date.gregorian.day),
		hijriDay: entry.date.hijri.day,
		hijriMonthAr: entry.date.hijri.month?.ar ?? "",
		gregorianReadable: entry.date.readable,
		weekdayAr: entry.date.hijri.weekday?.ar ?? "",
		fajr: entry.timings.Fajr,
		sunrise: entry.timings.Sunrise,
		dhuhr: entry.timings.Dhuhr,
		asr: entry.timings.Asr,
		maghrib: entry.timings.Maghrib,
		isha: entry.timings.Isha,
		isToday: Number(entry.date.gregorian.day) === todayDate
	}));
	try {
		const payload = {
			cacheKey,
			rows
		};
		localStorage.setItem(LIVE_CALENDAR_CACHE_KEY, JSON.stringify(payload));
	} catch {}
	return rows;
}
// src/pages/LivePage.tsx
var import_jsx_runtime = require_jsx_runtime();
function LivePage({ prayerData, prayerLoading, selectedCityId, methodId, geoCoords, tasks, completedAzkarCount, totalAzkarCount, activeKhatma, onNavigate, onOpenSurah }) {
	const [activeTab, setActiveTab] = import_react.useState("live");
	const [now, setNow] = import_react.useState(() => /* @__PURE__ */ new Date());
	const [verse, setVerse] = import_react.useState(null);
	const [verseLoading, setVerseLoading] = import_react.useState(true);
	const [verseError, setVerseError] = import_react.useState(null);
	const [hadith, setHadith] = import_react.useState(null);
	const [hadithLoading, setHadithLoading] = import_react.useState(true);
	const [hadithError, setHadithError] = import_react.useState(null);
	const [calendarRows, setCalendarRows] = import_react.useState([]);
	const [calendarLoading, setCalendarLoading] = import_react.useState(false);
	const [calendarError, setCalendarError] = import_react.useState(null);
	const [copiedDua, setCopiedDua] = import_react.useState(false);
	const [sharePayload, setSharePayload] = import_react.useState(null);
	import_react.useEffect(() => {
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const loadVerse = async (force = false) => {
		setVerseLoading(true);
		setVerseError(null);
		try {
			const result = await fetchLiveDailyVerse(force);
			setVerse(result);
		} catch {
			setVerseError("تعذّر جلب آية اليوم من الخادم حالياً.");
		} finally {
			setVerseLoading(false);
		}
	};
	const loadHadith = async (force = false) => {
		setHadithLoading(true);
		setHadithError(null);
		try {
			const result = await fetchLiveDailyHadith(force);
			setHadith(result);
		} catch {
			setHadithError("تعذّر جلب حديث اليوم من الخادم حالياً.");
		} finally {
			setHadithLoading(false);
		}
	};
	const loadCalendar = async () => {
		setCalendarLoading(true);
		setCalendarError(null);
		try {
			const rows = await fetchLiveMonthlyCalendar({
				selectedCityId,
				methodId,
				geoCoords
			});
			setCalendarRows(rows);
		} catch {
			setCalendarError("تعذّر تحميل التقويم الشهري حالياً.");
		} finally {
			setCalendarLoading(false);
		}
	};
	import_react.useEffect(() => {
		loadVerse();
		loadHadith();
	}, []);
	import_react.useEffect(() => {
		if (activeTab === "calendar") loadCalendar();
	}, [
		activeTab,
		selectedCityId,
		methodId,
		geoCoords
	]);
	const eidInfo = getDaysUntilEid();
	const hijriDate = prayerData?.hijriDate || getFallbackHijriDate();
	const gregorianDate = prayerData?.gregorianDate || getArabicGregorianDate();
	const nextPrayer = prayerData ? getNextPrayer(prayerData.timings, now) : null;
	const nextPrayerCountdown = nextPrayer ? getCountdownToTime(nextPrayer.time, now) : null;
	const iftarCountdown = prayerData ? getCountdownToTime(prayerData.timings.Maghrib, now) : null;
	const suhoorCountdown = prayerData ? getCountdownToTime(prayerData.timings.Fajr, now) : null;
	const dailyDua = import_react.useMemo(() => getDailyDua(now), [now.getDate(), now.getMonth()]);
	const clockHours = now.getHours();
	const clockPeriod = clockHours >= 12 ? "م" : "ص";
	const clockH12 = String(clockHours % 12 === 0 ? 12 : clockHours % 12).padStart(2, "0");
	const clockMin = String(now.getMinutes()).padStart(2, "0");
	const clockSec = String(now.getSeconds()).padStart(2, "0");
	const pendingTasks = tasks.filter((t) => !t.completed).length;
	const remainingAzkar = Math.max(0, totalAzkarCount - completedAzkarCount);
	const completedJuz = activeKhatma.completedJuz.length;
	const dayProgressPct = import_react.useMemo(() => {
		const mins = now.getHours() * 60 + now.getMinutes();
		if (!prayerData?.timings?.Fajr || !prayerData?.timings?.Maghrib) return Math.min(100, Math.max(2, Math.round(mins / 1440 * 100)));
		const parseMin = (t) => {
			const m = t.match(/(\d{1,2}):(\d{2})/);
			return m ? Number(m[1]) * 60 + Number(m[2]) : null;
		};
		const fajr = parseMin(prayerData.timings.Fajr);
		const maghrib = parseMin(prayerData.timings.Maghrib);
		if (fajr === null || maghrib === null || maghrib <= fajr) return Math.min(100, Math.max(2, Math.round(mins / 1440 * 100)));
		if (mins < fajr) return 0;
		if (mins > maghrib) return 100;
		return Math.round((mins - fajr) / (maghrib - fajr) * 100);
	}, [now, prayerData]);
	const handleCopyDua = async () => {
		try {
			await navigator.clipboard.writeText(dailyDua.text);
			setCopiedDua(true);
			window.setTimeout(() => setCopiedDua(false), 1800);
		} catch {}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				title: "نور رمضان لايف",
				subtitle: "الساعة الحية والعدّادات التلقائية والمحتوى اليومي من مصادر موثوقة",
				meta: eidInfo.isRamadan ? `اليوم ${eidInfo.hijriDay} من رمضان المبارك` : `${hijriDate}`,
				themeClass: "section-banner-live",
				icon: Radio
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setActiveTab("live"),
					className: `min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeTab === "live" ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Radio, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اللوحة الحية" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setActiveTab("calendar"),
					className: `min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${activeTab === "calendar" ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تقويم الشهر" })]
				})]
			}),
			activeTab === "live" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "relative overflow-hidden rounded-3xl border border-gold-400/35 bg-gradient-to-br from-[#0e1422] via-[#131a2c] to-[#1f121b] p-5 sm:p-7 text-center shadow-2xl space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								"aria-hidden": "true",
								className: "absolute inset-0 opacity-[0.07] pointer-events-none",
								style: { backgroundImage: "radial-gradient(circle at 18% 20%, rgba(244,63,94,0.8) 0%, transparent 45%), radial-gradient(circle at 82% 80%, rgba(226,197,116,0.65) 0%, transparent 45%)" }
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative flex items-center justify-between gap-2 text-[11px] font-bold",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 text-rose-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-2 h-2 rounded-full bg-rose-500 animate-pulse" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "بث حي مباشر" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-cream-100/85 truncate max-w-[60%]",
									children: prayerData?.cityLabel || "التوقيت المحلي للجهاز"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								dir: "ltr",
								className: "relative font-mono text-[clamp(2.6rem,11vw,4.6rem)] font-bold tracking-wider text-cream-50 tabular-nums leading-none py-1",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: clockH12 }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-rose-400 mx-0.5",
										children: ":"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: clockMin }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-gold-300 text-[0.58em] align-top ml-1.5",
										children: clockSec
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-sans text-base sm:text-xl font-bold text-rose-200/90 ml-2 align-middle",
										children: clockPeriod
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative flex items-center justify-center gap-2 flex-wrap text-xs sm:text-sm text-cream-200/85",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-bold text-cream-50",
										children: hijriDate
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										"aria-hidden": "true",
										className: "text-rose-300/70",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: gregorianDate })
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative pt-2 space-y-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between text-[11px] text-cream-200/75 tabular-nums",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: prayerData ? "تقدّم النهار (الفجر ← المغرب)" : "تقدّم اليوم" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-bold text-gold-300",
										children: [dayProgressPct, "%"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-full h-1.5 rounded-full bg-white/10 overflow-hidden",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-full rounded-full bg-gradient-to-l from-rose-500 via-amber-300 to-gold-300 transition-transform duration-500 origin-right",
										style: { transform: `scaleX(${Math.max(.02, dayProgressPct / 100)})` }
									})
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "relative text-xs font-bold text-gold-300 pt-0.5",
								children: eidInfo.isRamadan ? `اليوم ${eidInfo.hijriDay} من شهر رمضان المبارك · ${eidInfo.label}` : eidInfo.label
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "heritage-card rounded-2xl p-4 space-y-1.5 text-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: nextPrayer ? `الصلاة القادمة: ${nextPrayer.label}` : "الصلاة القادمة" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										dir: "ltr",
										className: "font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
										children: prayerLoading && !prayerData ? "--:--:--" : nextPrayerCountdown?.formatted ?? "—"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
										children: nextPrayer ? formatToArabic12h(nextPrayer.time) : "تحقق من إعدادات المدينة"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "heritage-card rounded-2xl p-4 space-y-1.5 text-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunset, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "العد التنازلي للإفطار (المغرب)" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										dir: "ltr",
										className: "font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
										children: prayerLoading && !prayerData ? "--:--:--" : iftarCountdown?.formatted ?? "—"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
										children: prayerData ? formatToArabic12h(prayerData.timings.Maghrib) : "—"
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "heritage-card rounded-2xl p-4 space-y-1.5 text-center",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunrise, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "العد التنازلي للسحور (الفجر)" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										dir: "ltr",
										className: "font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
										children: prayerLoading && !prayerData ? "--:--:--" : suhoorCountdown?.formatted ?? "—"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
										children: prayerData ? formatToArabic12h(prayerData.timings.Fajr) : "—"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "آية اليوم" })]
							}), verse && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSharePayload({
										theme: "quran",
										kicker: `${verse.surahName} · آية ${verse.numberInSurah}`,
										body: verse.text,
										source: "آية اليوم · القرآن الكريم"
									}),
									"aria-label": "مشاركة آية اليوم كصورة",
									className: "min-h-[34px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => onOpenSurah(verse.surahNumber, verse.numberInSurah),
									className: "text-xs font-bold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer",
									children: "فتح في المصحف"
								})]
							})]
						}), verseLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-16 rounded-xl bg-cream-200/60 dark:bg-burgundy-800/60 animate-pulse" }) : verseError || !verse ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs text-brown-700 dark:text-cream-200/80",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: verseError || "تعذّر تحميل الآية حالياً." }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void loadVerse(true),
								className: "min-h-[36px] px-3 rounded-lg heritage-card-soft font-bold inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة" })]
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-quran text-xl sm:text-2xl text-burgundy-900 dark:text-cream-50 leading-loose text-right",
							children: verse.text
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums",
							children: [
								verse.surahName,
								" · آية ",
								verse.numberInSurah,
								" · مصدر: النص العثماني (AlQuran Cloud)"
							]
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ScrollText, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حديث اليوم" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [hadith && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSharePayload({
										theme: "hadith",
										kicker: "حديث اليوم",
										body: hadith.text,
										source: `${hadith.sourceLabel} · رقم ${hadith.hadithnumber}`
									}),
									"aria-label": "مشاركة حديث اليوم كصورة",
									className: "min-h-[34px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => onNavigate("hadith"),
									className: "text-xs font-bold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer",
									children: "مكتبة الأحاديث"
								})]
							})]
						}), hadithLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-20 rounded-xl bg-cream-200/60 dark:bg-burgundy-800/60 animate-pulse" }) : hadithError || !hadith ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 text-xs text-brown-700 dark:text-cream-200/80",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: hadithError || "تعذّر تحميل الحديث حالياً." }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => void loadHadith(true),
								className: "min-h-[36px] px-3 rounded-lg heritage-card-soft font-bold inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة" })]
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-display text-lg sm:text-xl text-burgundy-900 dark:text-cream-50 leading-loose",
							children: hadith.text
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums",
							children: [
								hadith.sourceLabel,
								" · حديث رقم ",
								hadith.hadithnumber
							]
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(HandHeart, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["دعاء اليوم · ", dailyDua.title] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setSharePayload({
											theme: "dua",
											kicker: `دعاء اليوم · ${dailyDua.title}`,
											body: dailyDua.text,
											source: dailyDua.source || "أدعية مأثورة"
										}),
										"aria-label": "مشاركة دعاء اليوم كصورة",
										className: "min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: handleCopyDua,
										className: "min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
										children: [copiedDua ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedDua ? "تم النسخ" : "نسخ" })]
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl text-burgundy-900 dark:text-cream-50 leading-loose",
								children: dailyDua.text
							}),
							dailyDua.source && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-semibold text-brown-700 dark:text-cream-200/75",
								children: ["المصدر: ", dailyDua.source]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
								className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 inline-flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4 text-gold-600 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تذكيرات عبادة اليوم" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onNavigate("notifications"),
								className: "min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "التنبيهات" })]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onNavigate("azkar"),
									className: "heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MoonStar, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الأذكار" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-burgundy-900 dark:text-cream-100 tabular-nums",
										children: remainingAzkar > 0 ? `متبقي ${remainingAzkar} ذكراً لورد اليوم` : "أتممت أذكار اليوم كاملة، تقبّل الله"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onNavigate("khatma"),
									className: "heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الختمة" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-burgundy-900 dark:text-cream-100 tabular-nums",
										children: [completedJuz, " من 30 جزءاً مكتملة"]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onNavigate("tasks"),
									className: "heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs font-bold text-gold-700 dark:text-gold-300",
										children: "المهام اليومية"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-burgundy-900 dark:text-cream-100 tabular-nums",
										children: pendingTasks > 0 ? `لديك ${pendingTasks} مهام متبقية` : "أتممت جميع مهامك لليوم!"
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(HeartRemindersCard, { title: "تذكير إيماني وأخلاقي" })
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: "إمساكية وتقويم الشهر"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-brown-700 dark:text-cream-200/75",
						children: prayerData?.cityLabel || "حسب مدينتك المختارة"
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => void loadCalendar(),
						className: "min-h-[38px] px-3 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحديث" })]
					})]
				}), calendarLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageLoader, { label: "جاري تحميل تقويم ومواقيت الشهر..." }) : calendarError ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-center text-brown-700 dark:text-cream-200/80 py-6",
					children: calendarError
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "overflow-x-auto -mx-2 px-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full min-w-[520px] text-xs text-right border-collapse",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: "border-b border-gold-600/25 dark:border-gold-400/25 text-gold-700 dark:text-gold-300",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "اليوم"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "الهجري"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "الفجر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "الظهر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "العصر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "المغرب"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-2.5 px-2 font-bold",
									children: "العشاء"
								})
							]
						}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
							className: "divide-y divide-gold-600/12 dark:divide-gold-400/12 tabular-nums",
							children: calendarRows.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: row.isToday ? "bg-gold-500/18 dark:bg-gold-400/15 font-bold text-burgundy-950 dark:text-cream-50" : "text-burgundy-900 dark:text-cream-100",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: [
											row.weekdayAr,
											" ",
											row.dayNumber
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: [
											row.hijriDay,
											" ",
											row.hijriMonthAr
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: formatToArabic12h(row.fajr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: formatToArabic12h(row.dhuhr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: formatToArabic12h(row.asr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: formatToArabic12h(row.maghrib)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 whitespace-nowrap",
										children: formatToArabic12h(row.isha)
									})
								]
							}, row.dayNumber))
						})]
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ShareCardModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null)
			})
		]
	});
}
export { LivePage };
