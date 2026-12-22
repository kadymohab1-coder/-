import { $ as RefreshCw, B as CornerFiligree, G as Trash2, H as require_jsx_runtime, I as HeritageEmptyState, L as HeritageLoader, V as RosetteNumber, W as Volume2, X as Share2, _t as createLucideIcon, gt as ArrowRight, k as cachedFetchJson, ot as Download, tt as Play, ut as ChevronLeft, vt as require_react, z as ArchDivider } from "./index-1edwbOJ2.js";
import { t as CircleCheck } from "./circle-check-EgbMWsvJ.js";
import { t as ChevronRight } from "./chevron-right-CZfQ7fMv.js";
import { t as Plus } from "./plus-I3u7tq9m.js";
import { t as Search } from "./search-y2do6fEl.js";
import { t as LoaderCircle } from "./loader-circle-CM3W4y3c.js";
import { t as VolumeX } from "./volume-x-C3nkKVpJ.js";
import { t as ShareCardModal } from "./ShareCardModal-Da0Eo3lq.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookmarkCheck = createLucideIcon("bookmark-check", [["path", {
	d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",
	key: "169p4p"
}], ["path", {
	d: "m9 10 2 2 4-4",
	key: "1gnqz4"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Bookmark = createLucideIcon("bookmark", [["path", {
	d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",
	key: "1fy3hk"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Minus = createLucideIcon("minus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Pause = createLucideIcon("pause", [["rect", {
	x: "14",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "kaeet6"
}], ["rect", {
	x: "5",
	y: "3",
	width: "5",
	height: "18",
	rx: "1",
	key: "1wsw3u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Repeat = createLucideIcon("repeat", [
	["path", {
		d: "m17 2 4 4-4 4",
		key: "nntrym"
	}],
	["path", {
		d: "M3 11v-1a4 4 0 0 1 4-4h14",
		key: "84bu3i"
	}],
	["path", {
		d: "m7 22-4-4 4-4",
		key: "1wqhfi"
	}],
	["path", {
		d: "M21 13v1a4 4 0 0 1-4 4H3",
		key: "1rx37r"
	}]
]);
// src/utils/quranCache.ts
var import_react = require_react();
var RECITERS = [
	{
		id: "ar.alafasy",
		name: "مشاري راشد العفاسي",
		style: "مرتل"
	},
	{
		id: "ar.husary",
		name: "محمود خليل الحصري",
		style: "مرتل"
	},
	{
		id: "ar.abdulbasitmurattal",
		name: "عبد الباسط عبد الصمد",
		style: "مرتل"
	},
	{
		id: "ar.minshawi",
		name: "محمد صديق المنشاوي",
		style: "مرتل"
	},
	{
		id: "ar.mahermuaiqly",
		name: "ماهر المعيقلي",
		style: "مرتل"
	}
];
function getSurahAudioUrl(reciterId, surahNumber) {
	return `https://cdn.islamic.network/quran/audio-surah/128/${reciterId}/${surahNumber}.mp3`;
}
var DB_NAME = "noor_ramadan_quran_db";
var DB_VERSION = 1;
var STORE_NAME = "surahs";
function openDb() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB not supported"));
			return;
		}
		const request = indexedDB.open(DB_NAME, DB_VERSION);
		request.onupgradeneeded = () => {
			const db = request.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME, { keyPath: "number" });
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}
async function saveSurahOffline(surah) {
	try {
		const db = await openDb();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(surah);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
	} catch {}
}
async function getSurahOffline(surahNumber) {
	try {
		const db = await openDb();
		return await new Promise((resolve, reject) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(surahNumber);
			req.onsuccess = () => resolve(req.result || null);
			req.onerror = () => reject(req.error);
		});
	} catch {
		return null;
	}
}
async function listOfflineSurahNumbers() {
	try {
		const db = await openDb();
		return await new Promise((resolve, reject) => {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAllKeys();
			req.onsuccess = () => resolve(req.result.filter((n) => typeof n === "number"));
			req.onerror = () => reject(req.error);
		});
	} catch {
		return [];
	}
}
async function removeSurahOffline(surahNumber) {
	try {
		const db = await openDb();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(surahNumber);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
	} catch {}
}
// src/components/QuranAudioPlayer.tsx
var import_jsx_runtime = require_jsx_runtime();
function formatSeconds(sec) {
	if (!Number.isFinite(sec) || sec < 0) return "00:00";
	const mins = Math.floor(sec / 60);
	const rem = Math.floor(sec % 60);
	return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}
function QuranAudioPlayer({ surahNumber, surahName, onPrevSurah, onNextSurah, onPlayStarted }) {
	const audioRef = import_react.useRef(null);
	const [reciterId, setReciterId] = import_react.useState(RECITERS[0].id);
	const [isPlaying, setIsPlaying] = import_react.useState(false);
	const [isLoading, setIsLoading] = import_react.useState(false);
	const [error, setError] = import_react.useState(null);
	const [duration, setDuration] = import_react.useState(0);
	const [currentTime, setCurrentTime] = import_react.useState(0);
	const [repeat, setRepeat] = import_react.useState(false);
	const [muted, setMuted] = import_react.useState(false);
	const audioUrl = getSurahAudioUrl(reciterId, surahNumber);
	import_react.useEffect(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.pause();
		audio.load();
		setIsPlaying(false);
		setIsLoading(false);
		setError(null);
		setCurrentTime(0);
		setDuration(0);
	}, [audioUrl]);
	import_react.useEffect(() => {
		if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
		const reciterName = RECITERS.find((r) => r.id === reciterId)?.name || "قارئ";
		try {
			navigator.mediaSession.metadata = new MediaMetadata({
				title: surahName,
				artist: reciterName,
				album: "نور رمضان — القرآن الكريم"
			});
			navigator.mediaSession.setActionHandler("play", () => {
				audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
			});
			navigator.mediaSession.setActionHandler("pause", () => {
				audioRef.current?.pause();
				setIsPlaying(false);
			});
			navigator.mediaSession.setActionHandler("previoustrack", onPrevSurah || null);
			navigator.mediaSession.setActionHandler("nexttrack", onNextSurah || null);
		} catch {}
	}, [
		surahName,
		reciterId,
		onPrevSurah,
		onNextSurah
	]);
	const togglePlay = async () => {
		const audio = audioRef.current;
		if (!audio) return;
		if (isPlaying) {
			audio.pause();
			setIsPlaying(false);
			return;
		}
		setError(null);
		setIsLoading(true);
		try {
			await audio.play();
			setIsPlaying(true);
			const reciterName = RECITERS.find((r) => r.id === reciterId)?.name || "قارئ";
			onPlayStarted?.({
				surahNumber,
				surahName,
				reciterId,
				reciterName
			});
		} catch {
			setError("تعذّر تشغيل التلاوة الصوتية حالياً. تحقق من الاتصال أو جرّب قارئاً آخر.");
			setIsPlaying(false);
		} finally {
			setIsLoading(false);
		}
	};
	const handleSeek = (value) => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.currentTime = value;
		setCurrentTime(value);
	};
	const toggleMute = () => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.muted = !muted;
		setMuted(!muted);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "heritage-card rounded-2xl p-3.5 sm:p-4 space-y-3",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("audio", {
				ref: audioRef,
				src: audioUrl,
				preload: "none",
				loop: repeat,
				onLoadedMetadata: (e) => setDuration(e.currentTarget.duration || 0),
				onTimeUpdate: (e) => setCurrentTime(e.currentTarget.currentTime),
				onWaiting: () => setIsLoading(true),
				onCanPlay: () => setIsLoading(false),
				onEnded: () => {
					if (!repeat) setIsPlaying(false);
				},
				onError: () => {
					setIsLoading(false);
					setIsPlaying(false);
					setError("تعذّر تحميل الصوت لهذه السورة من القارئ المختار.");
				}
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "min-w-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300",
						children: ["التلاوة الصوتية · ", surahName]
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
					"aria-label": "اختيار القارئ",
					value: reciterId,
					onChange: (e) => setReciterId(e.target.value),
					className: "min-h-[38px] px-2.5 rounded-lg heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
					children: RECITERS.map((r) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
						value: r.id,
						children: r.name
					}, r.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums w-10 text-left",
						children: formatSeconds(currentTime)
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "range",
						min: 0,
						max: duration || 1,
						step: 1,
						value: currentTime,
						onChange: (e) => handleSeek(Number(e.target.value)),
						"aria-label": "شريط تقدم التلاوة",
						className: "flex-1 accent-[#b88f39] cursor-pointer"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums w-10",
						children: formatSeconds(duration)
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-center gap-2",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setRepeat((r) => !r),
						"aria-label": "تكرار السورة",
						className: `min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${repeat ? "bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-400/50" : "text-brown-700 dark:text-cream-200/75 hover:bg-gold-500/10"}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-4 h-4" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onPrevSurah,
						disabled: !onPrevSurah,
						"aria-label": "السورة السابقة",
						className: "min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-burgundy-900 dark:text-cream-100 hover:bg-gold-500/10 disabled:opacity-35 transition-colors cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: togglePlay,
						"aria-label": isPlaying ? "إيقاف مؤقت" : "تشغيل التلاوة",
						className: "min-h-[48px] min-w-[48px] rounded-full bg-burgundy-800 text-gold-300 border border-gold-400/60 flex items-center justify-center hover:bg-burgundy-700 active:scale-95 transition-all cursor-pointer",
						children: isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-5 h-5 animate-spin" }) : isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsx(Pause, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-5 h-5 mr-0.5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onNextSurah,
						disabled: !onNextSurah,
						"aria-label": "السورة التالية",
						className: "min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-burgundy-900 dark:text-cream-100 hover:bg-gold-500/10 disabled:opacity-35 transition-colors cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: toggleMute,
						"aria-label": muted ? "إلغاء كتم الصوت" : "كتم الصوت",
						className: "min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-brown-700 dark:text-cream-200/75 hover:bg-gold-500/10 transition-colors cursor-pointer",
						children: muted ? /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4" })
					})
				]
			}),
			error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] text-center text-burgundy-700 dark:text-gold-300",
				children: error
			})
		]
	});
}
// src/utils/arabicText.ts
/**
* Arabic text normalization utilities for accurate Quran surah & ayah search.
*/
var ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g;
function normalizeArabic(input) {
	return input.toLowerCase().replace(ARABIC_DIACRITICS_REGEX, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/\s+/g, " ").trim();
}
function stripArabicDiacritics(input) {
	return input.replace(ARABIC_DIACRITICS_REGEX, "").replace(/\s+/g, " ").trim();
}
/**
* Generates ordered API search candidates for AlQuran Cloud `quran-simple-clean`.
* Handles diacritics and common Arabic typing variations like trailing ه ↔ ة
* (e.g., "الصلاه" → "الصلاة", "ليله القدر" → "ليلة القدر").
*/
function buildQuranSearchCandidates(rawQuery) {
	const trimmed = rawQuery.trim().replace(/\s+/g, " ");
	if (!trimmed) return [];
	const seen = /* @__PURE__ */ new Set();
	const add = (value) => {
		const clean = value.trim().replace(/\s+/g, " ");
		if (clean.length >= 2 && !seen.has(clean)) seen.add(clean);
	};
	const stripped = stripArabicDiacritics(trimmed);
	add(trimmed);
	add(stripped);
	const haaToTaa = stripped.split(" ").map((word) => word.length >= 3 && word.endsWith("ه") ? `${word.slice(0, -1)}ة` : word).join(" ");
	add(haaToTaa);
	add(stripped.split(" ").map((word) => word.length >= 3 && word.endsWith("ة") ? `${word.slice(0, -1)}ه` : word).join(" "));
	add(stripped.replace(/[أإآٱ]/g, "ا"));
	add(haaToTaa.replace(/[أإآٱ]/g, "ا"));
	return Array.from(seen);
}
// src/pages/QuranPage.tsx
var QURAN_IMAGE = "/src/assets/images/quran_rahl_lantern_1797732803058.jpg";
var READING_THEME_STYLES = {
	parchment: {
		label: "ورق كريمي",
		container: "bg-cream-100 text-brown-950 border-gold-500/40",
		ayahText: "text-brown-950",
		meta: "text-brown-700",
		divider: "border-gold-600/20",
		highlight: "bg-gold-400/20"
	},
	burgundy: {
		label: "عنابي ليلي",
		container: "bg-burgundy-900 text-cream-50 border-gold-400/35",
		ayahText: "text-cream-50",
		meta: "text-gold-300",
		divider: "border-gold-400/20",
		highlight: "bg-gold-400/15"
	},
	sepia: {
		label: "بني دافئ",
		container: "bg-[#e8d9be] text-[#2c1a10] border-[#9e7b2f]/40",
		ayahText: "text-[#2c1a10]",
		meta: "text-[#5b3b24]",
		divider: "border-[#8f6b24]/25",
		highlight: "bg-[#b88f39]/20"
	}
};
function QuranPage({ lastRead, onSaveLastRead, bookmarks, onToggleBookmark, ayahBookmarks, onToggleAyahBookmark, initialFontScale = 26, initialJuzToOpen = null, onClearInitialJuz, initialSurahToOpen = null, onClearInitialSurah, initialVerseQuery = "", initialSurahQuery = "", onClearInitialSearch, onSurahOpened, onRecitationPlayed, onRecordSearch, restoredSubView = null, onSubViewChange, onRequestBack }) {
	const [activeTab, setActiveTab] = import_react.useState(initialVerseQuery ? "search" : "surahs");
	const [surahs, setSurahs] = import_react.useState([]);
	const [loadingList, setLoadingList] = import_react.useState(true);
	const [listError, setListError] = import_react.useState(null);
	const [searchQuery, setSearchQuery] = import_react.useState(initialSurahQuery);
	const [revelationFilter, setRevelationFilter] = import_react.useState("all");
	const [selectedSurah, setSelectedSurah] = import_react.useState(null);
	const [selectedJuz, setSelectedJuz] = import_react.useState(null);
	const [loadingReader, setLoadingReader] = import_react.useState(false);
	const [readerError, setReaderError] = import_react.useState(null);
	const [displayMode, setDisplayMode] = import_react.useState("continuous");
	const [fontSize, setFontSize] = import_react.useState(initialFontScale);
	const [readingTheme, setReadingTheme] = import_react.useState("parchment");
	const [targetAyah, setTargetAyah] = import_react.useState(null);
	const [offlineSurahs, setOfflineSurahs] = import_react.useState([]);
	const [savingOffline, setSavingOffline] = import_react.useState(false);
	const [verseQuery, setVerseQuery] = import_react.useState(initialVerseQuery);
	const [verseResults, setVerseResults] = import_react.useState([]);
	const [verseSurahFilter, setVerseSurahFilter] = import_react.useState("all");
	const [searchingVerses, setSearchingVerses] = import_react.useState(false);
	const [verseError, setVerseError] = import_react.useState(null);
	const [hasSearchedVerses, setHasSearchedVerses] = import_react.useState(false);
	const [lastSearchedLabel, setLastSearchedLabel] = import_react.useState("");
	const [inSurahQuery, setInSurahQuery] = import_react.useState("");
	const [sharePayload, setSharePayload] = import_react.useState(null);
	const ayahRefs = import_react.useRef({});
	const fetchSurahList = async () => {
		setLoadingList(true);
		setListError(null);
		try {
			const json = await cachedFetchJson("https://api.alquran.cloud/v1/surah", { ttlMs: 36e5 });
			if (!Array.isArray(json.data) || json.data.length !== 114) throw new Error("بيانات السور غير مكتملة");
			setSurahs(json.data);
		} catch {
			setListError("تعذّر تحميل قائمة السور من الخادم. يرجى التحقق من الاتصال والمحاولة مجدداً.");
		} finally {
			setLoadingList(false);
		}
	};
	import_react.useEffect(() => {
		fetchSurahList();
		listOfflineSurahNumbers().then(setOfflineSurahs);
	}, []);
	import_react.useEffect(() => {
		if (initialJuzToOpen && initialJuzToOpen >= 1 && initialJuzToOpen <= 30) {
			setActiveTab("juz");
			openJuz(initialJuzToOpen, "skip");
			onClearInitialJuz?.();
		}
	}, [initialJuzToOpen]);
	import_react.useEffect(() => {
		if (initialSurahToOpen && initialSurahToOpen.surahNumber >= 1 && initialSurahToOpen.surahNumber <= 114) {
			openSurah(initialSurahToOpen.surahNumber, initialSurahToOpen.ayahNumber ?? null, "skip");
			onClearInitialSurah?.();
		}
	}, [initialSurahToOpen]);
	import_react.useEffect(() => {
		if (!restoredSubView) return;
		if (restoredSubView.type === "list") {
			setSelectedSurah(null);
			setSelectedJuz(null);
			setTargetAyah(null);
		} else if (restoredSubView.type === "surah") {
			if (selectedSurah?.number === restoredSubView.surahNumber && !selectedJuz) return;
			openSurah(restoredSubView.surahNumber, restoredSubView.ayahNumber ?? null, "skip");
		} else if (restoredSubView.type === "juz") {
			if (selectedJuz?.number === restoredSubView.juzNumber && !selectedSurah) return;
			setActiveTab("juz");
			openJuz(restoredSubView.juzNumber, "skip");
		}
	}, [restoredSubView?.nonce]);
	import_react.useEffect(() => {
		if (initialSurahQuery) {
			setActiveTab("surahs");
			setSearchQuery(initialSurahQuery);
			onClearInitialSearch?.();
		} else if (initialVerseQuery) {
			setActiveTab("search");
			setVerseQuery(initialVerseQuery);
			runVerseSearch(initialVerseQuery);
			onClearInitialSearch?.();
		}
	}, [initialVerseQuery, initialSurahQuery]);
	import_react.useEffect(() => {
		if (!selectedSurah || !targetAyah) return;
		const timer = window.setTimeout(() => {
			const el = ayahRefs.current[targetAyah];
			if (el) el.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}, 150);
		return () => window.clearTimeout(timer);
	}, [
		selectedSurah,
		targetAyah,
		displayMode
	]);
	const openSurah = async (surahNumber, jumpToAyah = null, historyMode = "push") => {
		setLoadingReader(true);
		setReaderError(null);
		setSelectedJuz(null);
		setTargetAyah(jumpToAyah);
		setInSurahQuery("");
		try {
			let detail = await getSurahOffline(surahNumber);
			if (!detail || detail.ayahs.length !== detail.numberOfAyahs) {
				const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
				if (!res.ok) throw new Error("فشل تحميل السورة");
				const json = await res.json();
				detail = {
					number: json.data.number,
					name: json.data.name,
					englishName: json.data.englishName,
					revelationType: json.data.revelationType,
					numberOfAyahs: json.data.numberOfAyahs,
					ayahs: json.data.ayahs
				};
				if (detail.ayahs.length !== detail.numberOfAyahs) throw new Error("لم تكتمل جميع آيات السورة");
				await saveSurahOffline(detail);
				setOfflineSurahs((prev) => prev.includes(detail.number) ? prev : [...prev, detail.number]);
			}
			setSelectedSurah(detail);
			if (historyMode !== "skip") onSubViewChange?.({
				type: "surah",
				surahNumber: detail.number,
				ayahNumber: jumpToAyah
			}, historyMode === "replace");
			const pos = {
				surahNumber: detail.number,
				surahName: detail.name,
				ayahNumber: jumpToAyah || 1,
				totalAyahs: detail.numberOfAyahs
			};
			onSaveLastRead({
				...pos,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			onSurahOpened?.(pos);
			if (!jumpToAyah) window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		} catch {
			setReaderError("تعذّر تحميل آيات السورة في الوقت الحالي. تأكد من الاتصال وأعد المحاولة.");
		} finally {
			setLoadingReader(false);
		}
	};
	const openJuz = async (juzNumber, historyMode = "push") => {
		setLoadingReader(true);
		setReaderError(null);
		setSelectedSurah(null);
		setTargetAyah(null);
		try {
			const json = await cachedFetchJson(`https://api.alquran.cloud/v1/juz/${juzNumber}/quran-uthmani`, { ttlMs: 36e5 });
			if (!Array.isArray(json.data?.ayahs) || json.data.ayahs.length === 0) throw new Error("بيانات الجزء غير مكتملة");
			setSelectedJuz({
				number: juzNumber,
				ayahs: json.data.ayahs
			});
			if (historyMode !== "skip") onSubViewChange?.({
				type: "juz",
				juzNumber
			}, historyMode === "replace");
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		} catch {
			setReaderError("تعذّر تحميل آيات هذا الجزء حالياً. تحقق من الاتصال وأعد المحاولة.");
		} finally {
			setLoadingReader(false);
		}
	};
	const handleToggleOfflineSave = async (surah) => {
		setSavingOffline(true);
		const isCached = offlineSurahs.includes(surah.number);
		try {
			if (isCached) {
				await removeSurahOffline(surah.number);
				setOfflineSurahs((prev) => prev.filter((n) => n !== surah.number));
			} else {
				await saveSurahOffline(surah);
				setOfflineSurahs((prev) => prev.includes(surah.number) ? prev : [...prev, surah.number]);
			}
		} finally {
			setSavingOffline(false);
		}
	};
	const runVerseSearch = async (rawQuery) => {
		const trimmed = rawQuery.trim();
		if (trimmed.length < 2) {
			setVerseError("اكتب حرفين أو كلمة واحدة على الأقل للبحث في الآيات.");
			return;
		}
		setSearchingVerses(true);
		setVerseError(null);
		setHasSearchedVerses(true);
		setVerseSurahFilter("all");
		setLastSearchedLabel(trimmed);
		onRecordSearch?.("quran_verse", trimmed);
		const candidates = buildQuranSearchCandidates(trimmed);
		let foundMatches = [];
		let networkFailed = false;
		try {
			for (const candidate of candidates) {
				const url = `https://api.alquran.cloud/v1/search/${encodeURIComponent(candidate)}/all/quran-simple-clean`;
				const res = await fetch(url);
				if (res.status === 404) continue;
				if (!res.ok) {
					networkFailed = true;
					break;
				}
				const json = await res.json();
				const matches = Array.isArray(json.data?.matches) ? json.data.matches : [];
				if (matches.length > 0) {
					foundMatches = matches.slice(0, 80);
					break;
				}
			}
			if (networkFailed && foundMatches.length === 0) {
				setVerseError("تعذّر إجراء البحث في الوقت الحالي. تحقق من الاتصال وأعد المحاولة.");
				setVerseResults([]);
			} else setVerseResults(foundMatches);
		} catch {
			setVerseError("تعذّر إجراء البحث في الوقت الحالي. يرجى التحقق من الاتصال والمحاولة مجدداً.");
			setVerseResults([]);
		} finally {
			setSearchingVerses(false);
		}
	};
	const handleVerseSearch = async (e) => {
		e.preventDefault();
		await runVerseSearch(verseQuery);
	};
	const isAyahBookmarked = (surahNumber, ayahNumber) => ayahBookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);
	const filteredSurahs = import_react.useMemo(() => {
		const q = searchQuery.trim().toLowerCase();
		const qNorm = normalizeArabic(searchQuery);
		return surahs.filter((s) => {
			if (revelationFilter !== "all" && s.revelationType !== revelationFilter) return false;
			if (!q) return true;
			const nameNorm = normalizeArabic(s.name);
			const nameWithoutPrefix = nameNorm.replace(/^سوره\s+/, "");
			return nameNorm.includes(qNorm) || nameWithoutPrefix.includes(qNorm) || s.name.includes(q) || s.englishName.toLowerCase().includes(q) || String(s.number) === q;
		});
	}, [
		surahs,
		searchQuery,
		revelationFilter
	]);
	const verseResultSurahs = import_react.useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		verseResults.forEach((hit) => {
			const existing = map.get(hit.surah.number);
			if (existing) existing.count += 1;
			else map.set(hit.surah.number, {
				number: hit.surah.number,
				name: hit.surah.name,
				count: 1
			});
		});
		return Array.from(map.values()).sort((a, b) => a.number - b.number);
	}, [verseResults]);
	const visibleVerseResults = import_react.useMemo(() => {
		if (verseSurahFilter === "all") return verseResults;
		const targetNum = Number(verseSurahFilter);
		return verseResults.filter((hit) => hit.surah.number === targetNum);
	}, [verseResults, verseSurahFilter]);
	const inSurahMatches = import_react.useMemo(() => {
		if (!selectedSurah) return [];
		const norm = normalizeArabic(inSurahQuery);
		if (norm.length < 2) return [];
		return selectedSurah.ayahs.filter((a) => normalizeArabic(a.text).includes(norm) || String(a.numberInSurah) === norm);
	}, [selectedSurah, inSurahQuery]);
	const savedSurahItems = import_react.useMemo(() => surahs.filter((s) => bookmarks.includes(s.number)), [surahs, bookmarks]);
	const renderReaderControls = (style) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-2.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center justify-between gap-2 flex-wrap",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center gap-1.5",
				children: [
					"parchment",
					"sepia",
					"burgundy"
				].map((themeKey) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setReadingTheme(themeKey),
					className: `min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${readingTheme === themeKey ? "bg-burgundy-800 text-gold-300 border-gold-400/70" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: READING_THEME_STYLES[themeKey].label
				}, themeKey))
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setDisplayMode("continuous"),
					className: `min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${displayMode === "continuous" ? "bg-burgundy-800 text-gold-300 border-gold-400/60" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: "متصل"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setDisplayMode("verse"),
					className: `min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${displayMode === "verse" ? "bg-burgundy-800 text-gold-300 border-gold-400/60" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: "آية بآية"
				})]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: `text-[11px] ${style.meta} px-1`,
			children: "في وضع «آية بآية» يمكنك الضغط على أي آية لحفظ موضع القراءة أو إضافتها للمفضلة."
		})]
	});
	if (selectedSurah) {
		const style = READING_THEME_STYLES[readingTheme];
		const isBookmarked = bookmarks.includes(selectedSurah.number);
		const isOffline = offlineSurahs.includes(selectedSurah.number);
		const isAtTawbah = selectedSurah.number === 9;
		const isAlFatihah = selectedSurah.number === 1;
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-4 pb-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => {
							if (onRequestBack) onRequestBack();
							else {
								setSelectedSurah(null);
								setTargetAyah(null);
							}
						},
						className: "min-h-[44px] px-3 rounded-xl heritage-card flex items-center gap-2 text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-gold-600 dark:text-gold-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "العودة" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setFontSize((v) => Math.max(18, v - 2)),
								"aria-label": "تصغير الخط",
								className: "min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setFontSize((v) => Math.min(42, v + 2)),
								"aria-label": "تكبير الخط",
								className: "min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => handleToggleOfflineSave(selectedSurah),
								disabled: savingOffline,
								"aria-label": isOffline ? "إزالة من القراءة دون إنترنت" : "حفظ السورة بدون إنترنت",
								className: `min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center cursor-pointer ${isOffline ? "text-gold-600 dark:text-gold-300" : "text-brown-700 dark:text-cream-200"}`,
								children: isOffline ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onToggleBookmark(selectedSurah.number),
								"aria-label": isBookmarked ? "إزالة من المفضلة" : "حفظ السورة في المفضلة",
								className: "min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-gold-600 dark:text-gold-400 cursor-pointer",
								children: isBookmarked ? /* @__PURE__ */ import_jsx_runtime.jsx(BookmarkCheck, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-5 h-5" })
							})
						]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(QuranAudioPlayer, {
					surahNumber: selectedSurah.number,
					surahName: selectedSurah.name,
					onPrevSurah: selectedSurah.number > 1 ? () => openSurah(selectedSurah.number - 1) : void 0,
					onNextSurah: selectedSurah.number < 114 ? () => openSurah(selectedSurah.number + 1) : void 0,
					onPlayStarted: onRecitationPlayed
				}),
				renderReaderControls(style),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: inSurahQuery,
							onChange: (e) => setInSurahQuery(e.target.value),
							placeholder: `ابحث داخل ${selectedSurah.name} أو اكتب رقم الآية...`,
							className: "w-full min-w-0 min-h-[44px] pr-10 pl-4 rounded-xl heritage-card text-xs sm:text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						})]
					}), inSurahQuery.trim().length >= 2 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-xl p-2.5 space-y-1.5 max-h-56 overflow-y-auto",
						children: inSurahMatches.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-center text-brown-700 dark:text-cream-200/75 py-2",
							children: "لا توجد آيات مطابقة داخل هذه السورة."
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] font-bold text-gold-700 dark:text-gold-300 px-1 tabular-nums",
							children: [inSurahMatches.length, " نتيجة داخل السورة"]
						}), inSurahMatches.slice(0, 20).map((ayah) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setTargetAyah(ayah.numberInSurah);
								const el = ayahRefs.current[ayah.numberInSurah];
								if (el) el.scrollIntoView({
									behavior: "smooth",
									block: "center"
								});
							},
							className: "w-full text-right rounded-lg px-2.5 py-2 hover:bg-cream-200/60 dark:hover:bg-burgundy-800/60 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[11px] font-bold text-gold-700 dark:text-gold-300 tabular-nums",
								children: ["آية ", ayah.numberInSurah]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-base text-burgundy-900 dark:text-cream-50 line-clamp-2 leading-relaxed",
								children: ayah.text
							})]
						}, ayah.number))] })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					className: `rounded-3xl border p-5 sm:p-8 shadow-lg transition-colors ${style.container}`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
							className: `text-center pb-5 border-b ${style.divider}`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: `text-xs font-semibold mb-1 tabular-nums ${style.meta}`,
									children: [
										"السورة ",
										selectedSurah.number,
										" ·",
										" ",
										selectedSurah.revelationType === "Meccan" ? "مكية" : "مدنية",
										" ·",
										" ",
										selectedSurah.numberOfAyahs,
										" آية",
										isOffline && " · محفوظة أوفلاين"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
									className: "font-display text-3xl sm:text-4xl font-bold leading-relaxed",
									children: selectedSurah.name
								}),
								!isAtTawbah && !isAlFatihah && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-xl sm:text-2xl mt-3 opacity-90",
									children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
								})
							]
						}),
						displayMode === "continuous" ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `pt-6 text-right font-quran ${style.ayahText}`,
							style: { fontSize: `${fontSize}px` },
							children: selectedSurah.ayahs.map((ayah) => {
								const isTargeted = targetAyah === ayah.numberInSurah;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									ref: (el) => {
										ayahRefs.current[ayah.numberInSurah] = el;
									},
									className: `inline rounded-md px-0.5 ${isTargeted ? style.highlight : ""}`,
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: ayah.text }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `inline-flex items-center justify-center mx-1.5 text-[0.52em] font-sans font-bold tabular-nums px-1.5 py-0.5 rounded-full border align-middle ${style.meta} ${style.divider}`,
											children: ayah.numberInSurah
										}),
										" "
									]
								}, ayah.number);
							})
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `divide-y ${style.divider} pt-2`,
							children: selectedSurah.ayahs.map((ayah) => {
								const savedAyah = isAyahBookmarked(selectedSurah.number, ayah.numberInSurah);
								const isCurrentLastRead = lastRead?.surahNumber === selectedSurah.number && lastRead?.ayahNumber === ayah.numberInSurah;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									ref: (el) => {
										ayahRefs.current[ayah.numberInSurah] = el;
									},
									className: `py-4 px-2 rounded-xl space-y-2.5 ${targetAyah === ayah.numberInSurah ? style.highlight : ""}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: `text-right font-quran ${style.ayahText}`,
										style: { fontSize: `${fontSize}px` },
										children: ayah.text
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: `tabular-nums font-semibold ${style.meta}`,
											children: [
												"آية ",
												ayah.numberInSurah,
												ayah.juz ? ` · جزء ${ayah.juz}` : "",
												ayah.page ? ` · ص ${ayah.page}` : ""
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => onSaveLastRead({
														surahNumber: selectedSurah.number,
														surahName: selectedSurah.name,
														ayahNumber: ayah.numberInSurah,
														totalAyahs: selectedSurah.numberOfAyahs,
														updatedAt: (/* @__PURE__ */ new Date()).toISOString()
													}),
													className: `min-h-[36px] px-2.5 rounded-lg border text-[11px] font-bold cursor-pointer ${isCurrentLastRead ? "bg-burgundy-800 text-gold-300 border-gold-400/60" : `${style.meta} ${style.divider}`}`,
													children: isCurrentLastRead ? "موضعك الحالي" : "حفظ الموضع"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => setSharePayload({
														theme: "quran",
														kicker: `${selectedSurah.name} · آية ${ayah.numberInSurah}`,
														body: ayah.text,
														source: "القرآن الكريم · الرسم العثماني"
													}),
													"aria-label": "مشاركة الآية كصورة",
													className: `min-h-[36px] min-w-[36px] rounded-lg border flex items-center justify-center cursor-pointer ${style.meta} ${style.divider}`,
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-4 h-4" })
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: () => onToggleAyahBookmark({
														surahNumber: selectedSurah.number,
														surahName: selectedSurah.name,
														ayahNumber: ayah.numberInSurah,
														textPreview: ayah.text.slice(0, 90)
													}),
													"aria-label": savedAyah ? "إزالة العلامة المرجعية للآية" : "حفظ الآية",
													className: `min-h-[36px] min-w-[36px] rounded-lg border flex items-center justify-center cursor-pointer ${style.meta} ${style.divider}`,
													children: savedAyah ? /* @__PURE__ */ import_jsx_runtime.jsx(BookmarkCheck, { className: "w-4 h-4 text-gold-600 dark:text-gold-400" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-4 h-4" })
												})
											]
										})]
									})]
								}, ayah.number);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
							className: `mt-8 pt-4 border-t ${style.divider} flex items-center justify-between gap-2`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: selectedSurah.number <= 1,
									onClick: () => void openSurah(selectedSurah.number - 1, null, "replace"),
									className: "min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السورة السابقة" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: `text-[11px] tabular-nums ${style.meta}`,
									children: [selectedSurah.number, " / 114"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: selectedSurah.number >= 114,
									onClick: () => void openSurah(selectedSurah.number + 1, null, "replace"),
									className: "min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السورة التالية" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(ShareCardModal, {
					payload: sharePayload,
					onClose: () => setSharePayload(null)
				})
			]
		});
	}
	if (selectedJuz) {
		const style = READING_THEME_STYLES[readingTheme];
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-4 pb-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => {
							if (onRequestBack) onRequestBack();
							else setSelectedJuz(null);
						},
						className: "min-h-[44px] px-3 rounded-xl heritage-card flex items-center gap-2 text-xs font-bold text-burgundy-900 dark:text-cream-100 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-gold-600 dark:text-gold-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قائمة الأجزاء" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setFontSize((v) => Math.max(18, v - 2)),
							"aria-label": "تصغير الخط",
							className: "min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Minus, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setFontSize((v) => Math.min(42, v + 2)),
							"aria-label": "تكبير الخط",
							className: "min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" })
						})]
					})]
				}),
				renderReaderControls(style),
				/* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					className: `rounded-3xl border p-5 sm:p-8 shadow-lg ${style.container}`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
							className: `text-center pb-5 border-b ${style.divider}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: `text-xs font-semibold mb-1 tabular-nums ${style.meta}`,
								children: [selectedJuz.ayahs.length, " آية"]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
								className: "font-display text-3xl font-bold",
								children: ["الجزء ", selectedJuz.number]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "pt-4 space-y-5",
							children: selectedJuz.ayahs.map((ayah, idx) => {
								const prevSurahNum = idx > 0 ? selectedJuz.ayahs[idx - 1].surah?.number : null;
								const isNewSurah = ayah.surah && ayah.surah.number !== prevSurahNum;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-2",
									children: [isNewSurah && ayah.surah && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: `text-center py-3 my-2 border-y ${style.divider}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
											className: "font-display text-2xl font-bold",
											children: ayah.surah.name
										}), ayah.numberInSurah === 1 && ayah.surah.number !== 9 && ayah.surah.number !== 1 && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "font-display text-lg mt-1 opacity-90",
											children: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: `text-right font-quran ${style.ayahText}`,
										style: { fontSize: `${fontSize}px` },
										children: [
											ayah.text,
											" ",
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `inline-flex items-center justify-center mx-1 text-[0.52em] font-sans font-bold tabular-nums px-1.5 py-0.5 rounded-full border align-middle ${style.meta} ${style.divider}`,
												children: ayah.numberInSurah
											})
										]
									})]
								}, ayah.number);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
							className: `mt-8 pt-4 border-t ${style.divider} flex items-center justify-between gap-2`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: selectedJuz.number <= 1,
									onClick: () => void openJuz(selectedJuz.number - 1, "replace"),
									className: "min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الجزء السابق" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: `text-[11px] tabular-nums ${style.meta}`,
									children: [selectedJuz.number, " / 30"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: selectedJuz.number >= 30,
									onClick: () => void openJuz(selectedJuz.number + 1, "replace"),
									className: "min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الجزء التالي" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
								})
							]
						})
					]
				})
			]
		});
	}
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "relative overflow-hidden rounded-3xl arch-card-top border border-gold-400/45 bg-burgundy-950 h-[175px] sm:h-[205px] shadow-xl",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: QURAN_IMAGE,
						alt: "مصحف تراثي مذهب موضوع على حامل خشبي بجانب فانوس نحاسي",
						referrerPolicy: "no-referrer",
						decoding: "async",
						className: "w-full h-full object-cover object-center"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						"aria-hidden": "true",
						className: "absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/65 to-burgundy-950/20"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(CornerFiligree, { className: "w-6 h-6 text-gold-300/60 absolute bottom-3 right-3 pointer-events-none" }),
					/* @__PURE__ */ import_jsx_runtime.jsx(CornerFiligree, {
						flip: true,
						className: "w-6 h-6 text-gold-300/60 absolute bottom-3 left-3 pointer-events-none"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute inset-0 flex flex-col justify-end p-5 sm:p-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-2xl sm:text-3xl font-bold text-cream-50",
							children: "القرآن الكريم"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs sm:text-sm text-cream-200/90 mt-0.5 tabular-nums",
							children: [
								"114 سورة · 30 جزءاً · 6,236 آية · ",
								offlineSurahs.length,
								" سورة محفوظة أوفلاين"
							]
						})]
					})
				]
			}),
			lastRead && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: () => openSurah(lastRead.surahNumber, lastRead.ayahNumber),
				className: "w-full heritage-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-gold-400/60 transition-colors text-right cursor-pointer",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-gold-700 dark:text-gold-300 font-semibold",
						children: "متابعة القراءة"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: lastRead.surahName
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
						children: [
							"الآية ",
							lastRead.ayahNumber,
							" من ",
							lastRead.totalAyahs
						]
					})
				] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "min-h-[40px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center whitespace-nowrap",
					children: "استكمال"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-4 gap-1.5",
				children: [
					{
						id: "surahs",
						label: "السور"
					},
					{
						id: "juz",
						label: "الأجزاء"
					},
					{
						id: "search",
						label: "بحث الآيات"
					},
					{
						id: "saved",
						label: "المحفوظات"
					}
				].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setActiveTab(tab.id),
					className: `min-h-[42px] px-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${activeTab === tab.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: tab.label
				}, tab.id))
			}),
			readerError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl p-4 bg-burgundy-800/90 border border-gold-400/40 text-cream-50 text-xs flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: readerError }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setReaderError(null),
					className: "text-gold-300 font-bold min-h-[36px] px-2 cursor-pointer",
					children: "إغلاق"
				})]
			}),
			loadingReader && /* @__PURE__ */ import_jsx_runtime.jsx(HeritageLoader, { label: "جاري تحميل النص العثماني الكامل..." }),
			activeTab === "surahs" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							onBlur: () => {
								if (searchQuery.trim().length >= 2) onRecordSearch?.("quran_surah", searchQuery.trim());
							},
							placeholder: "ابحث باسم السورة أو رقمها (مثال: البقرة، الكهف، 18)...",
							className: "w-full min-w-0 min-h-[46px] pr-10 pl-4 rounded-xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex items-center gap-1.5",
						children: [
							{
								id: "all",
								label: "الكل (114)"
							},
							{
								id: "Meccan",
								label: "مكية"
							},
							{
								id: "Medinan",
								label: "مدنية"
							}
						].map((f) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setRevelationFilter(f.id),
							className: `min-h-[38px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${revelationFilter === f.id ? "bg-burgundy-800 text-gold-300 border-gold-400/60" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
							children: f.label
						}, f.id))
					}),
					loadingList ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "space-y-2.5",
						children: Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-16 rounded-2xl heritage-card animate-pulse opacity-70" }, i))
					}) : listError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl p-6 text-center space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-burgundy-900 dark:text-cream-100",
							children: listError
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: fetchSurahList,
							className: "min-h-[44px] px-5 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold inline-flex items-center gap-2 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة المحاولة" })]
						})]
					}) : filteredSurahs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
						icon: Search,
						title: "لم يتم العثور على سورة مطابقة",
						description: "جرّب كتابة اسم السورة دون تشكيل أو اكتب رقمها من 1 إلى 114."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: filteredSurahs.map((surah) => {
							const isSaved = bookmarks.includes(surah.number);
							const isOffline = offlineSurahs.includes(surah.number);
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 px-3.5 py-2 hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => openSurah(surah.number),
									className: "flex-1 flex items-center gap-3.5 min-h-[56px] text-right cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(RosetteNumber, {
										number: surah.number,
										className: "w-10 h-10"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: "font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 leading-tight",
											children: surah.name
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "text-xs text-brown-700 dark:text-cream-200/75 tabular-nums",
											children: [
												surah.revelationType === "Meccan" ? "مكية" : "مدنية",
												" ·",
												" ",
												surah.numberOfAyahs,
												" آية",
												isOffline && " · محفوظة أوفلاين"
											]
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => onToggleBookmark(surah.number),
									"aria-label": isSaved ? "إزالة من المحفوظات" : "حفظ السورة",
									className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-gold-600 dark:text-gold-400 hover:bg-gold-500/15 cursor-pointer shrink-0",
									children: isSaved ? /* @__PURE__ */ import_jsx_runtime.jsx(BookmarkCheck, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: "w-4 h-4 opacity-70" })
								})]
							}, surah.number);
						})
					})
				]
			}),
			activeTab === "juz" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-3 sm:grid-cols-5 gap-2.5",
				children: Array.from({ length: 30 }, (_, i) => i + 1).map((juzNum) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => openJuz(juzNum),
					className: "heritage-card rounded-2xl p-3.5 min-h-[78px] flex flex-col items-center justify-center gap-1 hover:border-gold-400/65 transition-colors cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] text-gold-700 dark:text-gold-300 font-semibold",
						children: "الجزء"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums leading-none",
						children: juzNum
					})]
				}, juzNum))
			}),
			activeTab === "search" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleVerseSearch,
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "search",
							value: verseQuery,
							onChange: (e) => {
								setVerseQuery(e.target.value);
								if (verseError) setVerseError(null);
							},
							placeholder: "ابحث بكلمة من الآية (مثال: الصبر، رمضان، ليلة القدر)...",
							className: "flex-1 min-w-0 min-h-[46px] px-4 rounded-xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							disabled: searchingVerses,
							className: "heritage-btn-primary min-h-[46px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60",
							children: searchingVerses ? "جاري البحث..." : "بحث"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1",
						children: [
							"رمضان",
							"ليلة القدر",
							"الصبر",
							"الرحمة",
							"المغفرة",
							"الصلاة",
							"التوبة"
						].map((keyword) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setVerseQuery(keyword);
								runVerseSearch(keyword);
							},
							className: "min-h-[36px] px-3 rounded-lg heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 whitespace-nowrap shrink-0 cursor-pointer",
							children: keyword
						}, keyword))
					}),
					verseError && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-center text-xs text-burgundy-800 dark:text-gold-300",
						children: verseError
					}),
					searchingVerses ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageLoader, { label: "جاري البحث في آيات القرآن الكريم..." }) : hasSearchedVerses && verseResults.length === 0 && !verseError ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
						icon: Search,
						title: `لم يتم العثور على آيات مطابقة لـ «${lastSearchedLabel}»`,
						description: "جرّب كلمة قرآنية أقصر مثل الصبر أو الرحمة أو رمضان أو ليلة القدر."
					}) : verseResults.length > 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums",
								children: [
									visibleVerseResults.length,
									" آية مطابقة لـ «",
									lastSearchedLabel,
									"»"
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [verseResultSurahs.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
									"aria-label": "تصفية النتائج حسب السورة",
									value: verseSurahFilter,
									onChange: (e) => setVerseSurahFilter(e.target.value),
									className: "min-h-[38px] px-2.5 rounded-lg heritage-card text-xs font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: "all",
										children: [
											"كل السور (",
											verseResults.length,
											")"
										]
									}), verseResultSurahs.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: String(s.number),
										children: [
											s.name,
											" (",
											s.count,
											")"
										]
									}, s.number))]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => {
										setVerseQuery("");
										setVerseResults([]);
										setHasSearchedVerses(false);
										setVerseSurahFilter("all");
										setVerseError(null);
									},
									className: "min-h-[38px] px-2.5 rounded-lg heritage-card-soft text-xs font-semibold text-brown-700 dark:text-cream-200 cursor-pointer",
									children: "مسح"
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2.5",
							children: visibleVerseResults.map((hit) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => openSurah(hit.surah.number, hit.numberInSurah),
								className: "w-full heritage-card rounded-2xl p-4 text-right space-y-1.5 hover:border-gold-400/60 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums",
									children: [
										hit.surah.name,
										" · آية ",
										hit.numberInSurah
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-xl text-burgundy-900 dark:text-cream-50 leading-loose",
									children: hit.text
								})]
							}, hit.number))
						})]
					}) : null
				]
			}),
			activeTab === "saved" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: [
							"السور المحفوظة (",
							savedSurahItems.length,
							")"
						]
					}), savedSurahItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75 text-center",
						children: "لم تحفظ أي سورة بعد. اضغط على أيقونة العلامة بجانب أي سورة لحفظها."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15",
						children: savedSurahItems.map((surah) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between px-3.5 py-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => openSurah(surah.number),
								className: "flex-1 flex items-center gap-3 min-h-[50px] text-right cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RosetteNumber, {
									number: surah.number,
									className: "w-9 h-9"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-display text-lg font-bold text-burgundy-900 dark:text-cream-50",
									children: surah.name
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onToggleBookmark(surah.number),
								"aria-label": "إزالة",
								className: "min-h-[44px] min-w-[44px] flex items-center justify-center text-brown-700 dark:text-cream-200/70 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
							})]
						}, surah.number))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: [
							"الآيات المحفوظة (",
							ayahBookmarks.length,
							")"
						]
					}), ayahBookmarks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75 text-center",
						children: "افتح أي سورة واختر وضع «آية بآية» لحفظ آياتك المفضلة."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "space-y-2.5",
						children: ayahBookmarks.map((b) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "heritage-card rounded-2xl p-4 flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => openSurah(b.surahNumber, b.ayahNumber),
								className: "flex-1 text-right space-y-1 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums",
									children: [
										b.surahName,
										" · آية ",
										b.ayahNumber
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "font-display text-lg text-burgundy-900 dark:text-cream-50 leading-relaxed",
									children: [b.textPreview, "..."]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onToggleAyahBookmark(b),
								"aria-label": "حذف العلامة",
								className: "min-h-[44px] min-w-[44px] flex items-center justify-center text-brown-700 dark:text-cream-200/70 cursor-pointer shrink-0",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
							})]
						}, `${b.surahNumber}-${b.ayahNumber}`))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ArchDivider, { className: "pt-2" })
		]
	});
}
export { QuranPage };
