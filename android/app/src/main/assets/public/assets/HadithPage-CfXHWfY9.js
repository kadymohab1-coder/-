import { $ as RefreshCw, H as require_jsx_runtime, I as HeritageEmptyState, L as HeritageLoader, Q as ScrollText, R as HeritageSectionBanner, X as Share2, it as Heart, k as cachedFetchJson, vt as require_react } from "./index-1edwbOJ2.js";
import { t as Search } from "./search-y2do6fEl.js";
import { t as ShareCardModal } from "./ShareCardModal-Da0Eo3lq.js";
// src/pages/HadithPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var SECTION_PRESETS = {
	bukhari: [
		{
			id: 30,
			label: "كتاب الصوم"
		},
		{
			id: 2,
			label: "كتاب الإيمان"
		},
		{
			id: 80,
			label: "كتاب الدعوات"
		},
		{
			id: 81,
			label: "كتاب الرقاق"
		},
		{
			id: 78,
			label: "كتاب الأدب"
		}
	],
	muslim: [
		{
			id: 13,
			label: "كتاب الصيام"
		},
		{
			id: 1,
			label: "كتاب الإيمان"
		},
		{
			id: 48,
			label: "كتاب الذكر والدعاء"
		},
		{
			id: 45,
			label: "كتاب البر والصلة"
		}
	]
};
function HadithPage({ favorites, onToggleFavorite, onRecordSearch, initialQuery = "" }) {
	const [collection, setCollection] = import_react.useState("bukhari");
	const [sectionId, setSectionId] = import_react.useState(30);
	const [viewMode, setViewMode] = import_react.useState("browse");
	const [hadiths, setHadiths] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(false);
	const [error, setError] = import_react.useState(null);
	const [query, setQuery] = import_react.useState(initialQuery);
	const [sharePayload, setSharePayload] = import_react.useState(null);
	const sectionLabel = SECTION_PRESETS[collection].find((s) => s.id === sectionId)?.label ?? "";
	const loadSection = async (col, sec) => {
		setLoading(true);
		setError(null);
		try {
			const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${col === "bukhari" ? "ara-bukhari" : "ara-muslim"}/sections/${sec}.min.json`;
			const json = await cachedFetchJson(url, { ttlMs: 18e5 });
			const parsed = (Array.isArray(json.hadiths) ? json.hadiths : []).filter((h) => typeof h.text === "string" && h.text.trim().length > 0).slice(0, 60).map((h) => ({
				hadithnumber: Number(h.hadithnumber) || 0,
				text: h.text.trim(),
				collection: col,
				sectionName: SECTION_PRESETS[col].find((s) => s.id === sec)?.label
			}));
			setHadiths(parsed);
		} catch {
			setError("تعذّر تحميل الأحاديث حالياً. تحقق من الاتصال وأعد المحاولة.");
			setHadiths([]);
		} finally {
			setLoading(false);
		}
	};
	import_react.useEffect(() => {
		if (viewMode === "browse") loadSection(collection, sectionId);
	}, [
		collection,
		sectionId,
		viewMode
	]);
	const handleCollectionSwitch = (col) => {
		setCollection(col);
		setSectionId(SECTION_PRESETS[col][0].id);
		setViewMode("browse");
		setQuery("");
	};
	const isFavorite = (item) => favorites.some((f) => f.collection === item.collection && f.hadithnumber === item.hadithnumber);
	const visibleItems = import_react.useMemo(() => {
		const base = viewMode === "saved" ? favorites : hadiths;
		const q = query.trim();
		if (!q) return base;
		return base.filter((h) => h.text.includes(q) || String(h.hadithnumber) === q);
	}, [
		viewMode,
		favorites,
		hadiths,
		query
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "editorial",
				title: "مكتبة الأحاديث الصحيحة",
				subtitle: "أحاديث موثّقة من صحيح البخاري وصحيح مسلم مع أرقامها وأبوابها",
				meta: `المفضلة: ${favorites.length}`,
				themeClass: "section-banner-hadith",
				icon: ScrollText
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "border-b border-[var(--border-gold)] flex items-center justify-around sm:justify-start sm:gap-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => handleCollectionSwitch("bukhari"),
						className: `min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${viewMode === "browse" && collection === "bukhari" ? "border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300" : "border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100"}`,
						children: "صحيح البخاري"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => handleCollectionSwitch("muslim"),
						className: `min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${viewMode === "browse" && collection === "muslim" ? "border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300" : "border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100"}`,
						children: "صحيح مسلم"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setViewMode("saved"),
						className: `min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap tabular-nums ${viewMode === "saved" ? "border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300" : "border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100"}`,
						children: [
							"المفضلة (",
							favorites.length,
							")"
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [viewMode === "browse" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
					children: SECTION_PRESETS[collection].map((sec) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setSectionId(sec.id),
						className: `min-h-[38px] px-3.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${sectionId === sec.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
						children: sec.label
					}, sec.id))
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						onBlur: () => {
							if (query.trim().length >= 2) onRecordSearch?.(query.trim());
						},
						placeholder: "ابحث داخل الأحاديث أو برقم الحديث...",
						className: "w-full min-h-[46px] pr-10 pl-4 rounded-lg heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
					})]
				})]
			}),
			loading ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageLoader, { label: `جاري تحميل ${sectionLabel}...` }) : error && viewMode === "browse" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "heritage-card rounded-xl p-6 text-center space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-burgundy-900 dark:text-cream-100",
					children: error
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => loadSection(collection, sectionId),
					className: "heritage-btn-primary min-h-[44px] px-5 rounded-lg text-xs font-bold inline-flex items-center gap-2 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة المحاولة" })]
				})]
			}) : visibleItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: ScrollText,
				title: viewMode === "saved" ? "لا توجد أحاديث في المفضلة" : "لا توجد أحاديث مطابقة",
				description: viewMode === "saved" ? "اضغط على أيقونة القلب لحفظ الأحاديث التي ترغب في الرجوع إليها." : "جرّب البحث بكلمة أخرى أو برقم حديث مختلف."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-4",
				children: visibleItems.map((item) => {
					const fav = isFavorite(item);
					const colLabel = item.collection === "bukhari" ? "صحيح البخاري" : "صحيح مسلم";
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "heritage-card rounded-xl overflow-hidden",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "px-4 sm:px-5 py-2.5 border-b border-[var(--border-gold)] bg-cream-100/55 dark:bg-white/[0.02] flex items-center justify-between gap-2",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 min-w-0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "font-display text-base font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0",
											children: ["#", item.hadithnumber]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											"aria-hidden": "true",
											className: "text-brown-700/40 dark:text-cream-200/30",
											children: "·"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs font-semibold text-brown-700 dark:text-cream-200/80 truncate",
											children: [colLabel, item.sectionName ? ` · ${item.sectionName}` : ""]
										})
									]
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "px-4 sm:px-6 py-5 islamic-lattice-bg",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-lg sm:text-[1.3rem] leading-[2.15] text-burgundy-900 dark:text-cream-50",
									children: item.text
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "px-3 sm:px-5 py-1.5 border-t border-[var(--border-gold)] flex items-center justify-end gap-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => setSharePayload({
										theme: "hadith",
										kicker: item.sectionName || colLabel,
										body: item.text,
										source: `${colLabel} · حديث رقم ${item.hadithnumber}`
									}),
									className: "min-h-[40px] px-3 rounded-lg text-xs font-semibold text-brown-700 dark:text-cream-200/80 hover:text-gold-700 dark:hover:text-gold-300 inline-flex items-center gap-1.5 cursor-pointer",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onToggleFavorite(item),
									className: `min-h-[40px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${fav ? "text-gold-700 dark:text-gold-300" : "text-brown-700/75 dark:text-cream-200/70 hover:text-gold-700 dark:hover:text-gold-300"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-3.5 h-3.5 ${fav ? "fill-current" : ""}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: fav ? "محفوظ" : "حفظ" })]
								})]
							})
						]
					}, `${item.collection}-${item.hadithnumber}`);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ShareCardModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null)
			})
		]
	});
}
export { HadithPage };
