import { H as require_jsx_runtime, R as HeritageSectionBanner, X as Share2, _t as createLucideIcon, b as AZKAR_ITEMS, it as Heart, l as HeartReminderStrip, rt as MoonStar, ut as ChevronLeft, vt as require_react, y as AZKAR_CATEGORIES } from "./index-1edwbOJ2.js";
import { t as ChevronRight } from "./chevron-right-CZfQ7fMv.js";
import { t as RotateCcw } from "./rotate-ccw-D1vsZV-e.js";
import { t as ShareCardModal } from "./ShareCardModal-Da0Eo3lq.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Focus = createLucideIcon("focus", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}],
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutList = createLucideIcon("layout-list", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}],
	["path", {
		d: "M14 4h7",
		key: "3xa0d5"
	}],
	["path", {
		d: "M14 9h7",
		key: "1icrd9"
	}],
	["path", {
		d: "M14 15h7",
		key: "1mj8o2"
	}],
	["path", {
		d: "M14 20h7",
		key: "11slyb"
	}]
]);
// src/pages/AzkarPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function AzkarPage({ category, onCategoryChange, counts, onIncrement, onResetItem, onResetCategory, favorites, onToggleFavorite, onViewZikr }) {
	const [viewMode, setViewMode] = import_react.useState("list");
	const [focusIndex, setFocusIndex] = import_react.useState(0);
	const [sharePayload, setSharePayload] = import_react.useState(null);
	const items = AZKAR_ITEMS.filter((item) => item.category === category);
	const completedInCat = items.filter((item) => (counts[item.id] ?? 0) >= item.repeat).length;
	const totalCompleted = AZKAR_ITEMS.filter((item) => (counts[item.id] ?? 0) >= item.repeat).length;
	const activeCatLabel = AZKAR_CATEGORIES.find((c) => c.id === category)?.label ?? "أذكار";
	import_react.useEffect(() => {
		setFocusIndex(0);
	}, [category]);
	const safeFocusIndex = items.length > 0 ? Math.min(focusIndex, items.length - 1) : 0;
	const focusedItem = items[safeFocusIndex];
	const openShare = (title, text, source) => {
		setSharePayload({
			theme: "azkar",
			kicker: `${activeCatLabel} · ${title}`,
			body: text,
			source
		});
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				title: "الأذكار اليومية",
				subtitle: "سبعة أقسام من الأذكار الصحيحة مع وضع تركيز هادئ وعدّاد تفاعلي",
				meta: `القسم: ${completedInCat} من ${items.length} · اليوم: ${totalCompleted} من ${AZKAR_ITEMS.length}`,
				themeClass: "section-banner-azkar",
				icon: MoonStar
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(HeartReminderStrip, {
				reminderKey: "dhikr",
				label: "تذكير الأذكار"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
				children: AZKAR_CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => onCategoryChange(cat.id),
					className: `min-h-[42px] px-3.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${category === cat.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: cat.label
				}, cat.id))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "inline-flex items-center gap-1 p-1 rounded-xl heritage-card-soft",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setViewMode("list"),
						className: `min-h-[36px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${viewMode === "list" ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LayoutList, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "قائمة" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setViewMode("focus"),
						className: `min-h-[36px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${viewMode === "focus" ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Focus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "وضع التركيز" })]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs font-semibold text-gold-700 dark:text-gold-300 tabular-nums",
						children: ["المفضلة: ", favorites.length]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => onResetCategory(category),
						className: "min-h-[38px] px-3 rounded-xl text-xs font-semibold text-gold-700 dark:text-gold-300 hover:bg-gold-500/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة ضبط" })]
					})]
				})]
			}),
			viewMode === "focus" && focusedItem ? (() => {
				const count = counts[focusedItem.id] ?? 0;
				const isDone = count >= focusedItem.repeat;
				const isFav = favorites.includes(focusedItem.id);
				const pct = Math.min(100, Math.round(count / focusedItem.repeat * 100));
				const radius = 38;
				const circumference = 2 * Math.PI * radius;
				const offset = circumference - pct / 100 * circumference;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "heritage-card-elevated rounded-3xl p-5 sm:p-7 space-y-5 animate-page-enter",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2 text-xs font-bold text-gold-700 dark:text-gold-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "tabular-nums",
									children: [
										"ذكر ",
										safeFocusIndex + 1,
										" من ",
										items.length
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => openShare(focusedItem.title, focusedItem.text, focusedItem.source),
											"aria-label": "مشاركة الذكر كصورة",
											className: "min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-4 h-4" })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => onToggleFavorite(focusedItem.id),
											"aria-label": isFav ? "إزالة من المفضلة" : "إضافة للمفضلة",
											className: "min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-4 h-4 ${isFav ? "fill-current text-gold-500" : ""}` })
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => onResetItem(focusedItem.id),
											"aria-label": `إعادة عد ${focusedItem.title}`,
											className: "min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
										})
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-full h-1.5 rounded-full bg-cream-200/70 dark:bg-burgundy-800/70 overflow-hidden",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full rounded-full bg-gold-500 transition-transform duration-300 origin-right",
									style: { transform: `scaleX(${(safeFocusIndex + 1) / Math.max(1, items.length)})` }
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								onIncrement(focusedItem.id, focusedItem.repeat);
								onViewZikr?.({
									id: focusedItem.id,
									title: focusedItem.title,
									category: focusedItem.category,
									categoryLabel: activeCatLabel
								});
							},
							className: "w-full text-center space-y-6 py-3 active:scale-[0.99] transition-transform cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "font-display text-2xl font-bold text-gold-700 dark:text-gold-300",
										children: focusedItem.title
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-brown-700 dark:text-cream-200/70 tabular-nums",
										children: [
											focusedItem.source,
											" · التكرار: ",
											focusedItem.repeat
										]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-2xl sm:text-3xl leading-[2.2] text-burgundy-900 dark:text-cream-50",
									children: focusedItem.text
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col items-center gap-2 pt-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "relative w-24 h-24 flex items-center justify-center",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
											viewBox: "0 0 92 92",
											className: "w-24 h-24 -rotate-90",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "46",
												cy: "46",
												r: radius,
												stroke: "currentColor",
												strokeWidth: "6",
												fill: "none",
												className: "text-cream-200 dark:text-burgundy-800"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
												cx: "46",
												cy: "46",
												r: radius,
												stroke: "currentColor",
												strokeWidth: "6",
												fill: "none",
												strokeLinecap: "round",
												strokeDasharray: circumference,
												strokeDashoffset: offset,
												className: "text-gold-600 dark:text-gold-400 transition-all duration-200"
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "absolute text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
											children: count
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-bold text-gold-700 dark:text-gold-300",
										children: isDone ? "اكتمل الذكر، انتقل للتالي" : "اضغط في أي مكان داخل البطاقة للعد"
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 pt-3 border-t border-gold-600/15 dark:border-gold-400/15",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: safeFocusIndex <= 0,
									onClick: () => setFocusIndex((i) => Math.max(0, i - 1)),
									className: "heritage-btn-secondary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-35",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السابق" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums",
									children: [pct, "% من هذا الذكر"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									disabled: safeFocusIndex >= items.length - 1,
									onClick: () => setFocusIndex((i) => Math.min(items.length - 1, i + 1)),
									className: "heritage-btn-primary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-35",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "التالي" }), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4" })]
								})
							]
						})
					]
				});
			})() : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-3.5",
				children: items.map((item) => {
					const count = counts[item.id] ?? 0;
					const isDone = count >= item.repeat;
					const isFav = favorites.includes(item.id);
					const pct = Math.min(100, Math.round(count / item.repeat * 100));
					const radius = 20;
					const circumference = 2 * Math.PI * radius;
					const offset = circumference - pct / 100 * circumference;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: `heritage-card rounded-2xl p-4 sm:p-5 transition-colors ${isDone ? "border-gold-500/70 dark:border-gold-400/65" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-2 mb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-display text-lg font-bold text-gold-700 dark:text-gold-300 leading-tight",
									children: item.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70 mt-0.5 tabular-nums",
									children: [
										item.source,
										" · التكرار: ",
										item.repeat
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-0.5 shrink-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => openShare(item.title, item.text, item.source),
										"aria-label": `مشاركة ${item.title} كصورة`,
										className: "min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700 dark:text-cream-200/70 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-gold-500/10 transition-colors cursor-pointer",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onToggleFavorite(item.id),
										"aria-label": isFav ? "إزالة من المفضلة" : "إضافة للمفضلة",
										className: `min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-gold-500/10 transition-colors cursor-pointer ${isFav ? "text-gold-600 dark:text-gold-300" : "text-brown-700/60 dark:text-cream-200/50"}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `w-4 h-4 ${isFav ? "fill-current" : ""}` })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => onResetItem(item.id),
										"aria-label": `إعادة عد ${item.title}`,
										className: "min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700 dark:text-cream-200/70 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-gold-500/10 transition-colors cursor-pointer",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" })
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								onIncrement(item.id, item.repeat);
								onViewZikr?.({
									id: item.id,
									title: item.title,
									category: item.category,
									categoryLabel: activeCatLabel
								});
							},
							className: "w-full text-right active:scale-[0.99] transition-transform cursor-pointer space-y-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl sm:text-2xl leading-[2.1] text-burgundy-900 dark:text-cream-50",
								children: item.text
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between pt-3 border-t border-gold-600/15 dark:border-gold-400/15",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-bold text-gold-700 dark:text-gold-300",
									children: isDone ? "اكتمل الذكر، بارك الله فيك" : "اضغط هنا للعد"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative w-12 h-12 flex items-center justify-center shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
										viewBox: "0 0 48 48",
										className: "w-12 h-12 -rotate-90",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
											cx: "24",
											cy: "24",
											r: radius,
											stroke: "currentColor",
											strokeWidth: "3",
											fill: "none",
											className: "text-cream-200 dark:text-burgundy-800"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
											cx: "24",
											cy: "24",
											r: radius,
											stroke: "currentColor",
											strokeWidth: "3",
											fill: "none",
											strokeLinecap: "round",
											strokeDasharray: circumference,
											strokeDashoffset: offset,
											className: "text-gold-600 dark:text-gold-400 transition-all duration-200"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "absolute text-xs font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
										children: count
									})]
								})]
							})]
						})]
					}, item.id);
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ShareCardModal, {
				payload: sharePayload,
				onClose: () => setSharePayload(null)
			})
		]
	});
}
export { AzkarPage };
