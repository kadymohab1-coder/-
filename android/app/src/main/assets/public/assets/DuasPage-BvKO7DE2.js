import { H as require_jsx_runtime, I as HeritageEmptyState, R as HeritageSectionBanner, X as Share2, at as HandHeart, it as Heart, vt as require_react } from "./index-1edwbOJ2.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Copy } from "./copy-jFNPciqf.js";
import { t as Search } from "./search-y2do6fEl.js";
import { t as ShareCardModal } from "./ShareCardModal-Da0Eo3lq.js";
import { n as DUA_ITEMS, t as DUA_CATEGORIES } from "./duas-lWRjMz6Z.js";
// src/pages/DuasPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function DuasPage({ favorites, onToggleFavorite, onViewDua, onRecordSearch, initialQuery = "", recentSearches = [] }) {
	const [category, setCategory] = import_react.useState("all");
	const [query, setQuery] = import_react.useState(initialQuery);
	const [copiedId, setCopiedId] = import_react.useState(null);
	const [sharePayload, setSharePayload] = import_react.useState(null);
	const filtered = import_react.useMemo(() => {
		const q = query.trim();
		return DUA_ITEMS.filter((item) => {
			if (category === "saved" && !favorites.includes(item.id)) return false;
			if (category !== "all" && category !== "saved" && item.category !== category) return false;
			if (!q) return true;
			return item.title.includes(q) || item.text.includes(q);
		});
	}, [
		category,
		query,
		favorites
	]);
	const handleCopy = async (id, text) => {
		try {
			await navigator.clipboard.writeText(text);
			setCopiedId(id);
			window.setTimeout(() => setCopiedId(null), 1600);
		} catch {}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "centered",
				title: "مكتبة الأدعية",
				subtitle: "أدعية مأثورة ومصنّفة بسكينة وهدوء — احفظها وانسخها وشاركها بضغطة واحدة",
				meta: `${DUA_ITEMS.length} دعاء · المفضلة: ${favorites.length}`,
				themeClass: "section-banner-duas",
				icon: HandHeart
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "search",
						value: query,
						onChange: (e) => setQuery(e.target.value),
						onBlur: () => {
							if (query.trim().length >= 2) onRecordSearch?.(query.trim());
						},
						placeholder: "ابحث في الأدعية...",
						className: "w-full min-h-[48px] pr-11 pl-4 rounded-2xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
					})]
				}), recentSearches.length > 0 && !query && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300 shrink-0",
						children: "بحث سابق:"
					}), recentSearches.slice(0, 4).map((q) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setQuery(q),
						className: "min-h-[30px] px-2.5 rounded-xl heritage-card-soft text-[11px] font-semibold text-burgundy-900 dark:text-cream-200 whitespace-nowrap shrink-0 cursor-pointer",
						children: q
					}, q))]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
				children: [
					{
						id: "all",
						label: "الكل"
					},
					{
						id: "saved",
						label: `المفضلة (${favorites.length})`
					},
					...DUA_CATEGORIES
				].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setCategory(tab.id),
					className: `min-h-[40px] px-4 rounded-2xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${category === tab.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: tab.label
				}, tab.id))
			}),
			filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: HandHeart,
				title: "لا توجد أدعية مطابقة",
				description: "جرّب البحث بكلمة أخرى أو اختر تصنيفاً مختلفاً."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-4",
				children: filtered.map((dua) => {
					const isFav = favorites.includes(dua.id);
					const isCopied = copiedId === dua.id;
					const catLabel = DUA_CATEGORIES.find((c) => c.id === dua.category)?.label ?? "أدعية";
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: "heritage-card rounded-3xl p-5 sm:p-7 text-center space-y-4 islamic-lattice-bg",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[11px] font-semibold text-brown-700/75 dark:text-cream-200/65",
										children: [catLabel, dua.source ? ` · ${dua.source}` : ""]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "font-display text-xl sm:text-2xl font-bold text-gold-700 dark:text-gold-300 leading-snug",
										children: dua.title
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-center gap-2 pt-1",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-8 h-px bg-[var(--border-gold-strong)]" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-1.5 h-1.5 rotate-45 bg-gold-400/80" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "w-8 h-px bg-[var(--border-gold-strong)]" })
										]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl sm:text-2xl leading-[2.25] text-burgundy-900 dark:text-cream-50 max-w-2xl mx-auto",
								children: dua.text
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "pt-3 border-t border-[var(--border-gold)] flex items-center justify-center gap-2 flex-wrap",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => setSharePayload({
											theme: "dua",
											kicker: dua.title,
											body: dua.text,
											source: dua.source || "أدعية مأثورة"
										}),
										className: "min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 inline-flex items-center gap-1.5 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											handleCopy(dua.id, dua.text);
											onViewDua?.({
												id: dua.id,
												title: dua.title,
												category: dua.category,
												categoryLabel: catLabel
											});
										},
										className: "min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 inline-flex items-center gap-1.5 cursor-pointer",
										children: [isCopied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isCopied ? "تم النسخ" : "نسخ" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: () => {
											onToggleFavorite(dua.id);
											onViewDua?.({
												id: dua.id,
												title: dua.title,
												category: dua.category,
												categoryLabel: catLabel
											});
										},
										className: `min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${isFav ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-100 border-transparent hover:border-gold-400/60"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-3.5 h-3.5 ${isFav ? "fill-current" : ""}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isFav ? "في المفضلة" : "حفظ" })]
									})
								]
							})
						]
					}, dua.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ShareCardModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null)
			})
		]
	});
}
export { DuasPage };
