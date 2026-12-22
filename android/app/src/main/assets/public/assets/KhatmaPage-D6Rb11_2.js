import { G as Trash2, H as require_jsx_runtime, R as HeritageSectionBanner, ft as BookOpen, pt as BookMarked, vt as require_react } from "./index-1edwbOJ2.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Plus } from "./plus-I3u7tq9m.js";
// src/pages/KhatmaPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var TOTAL_PAGES = 604;
function KhatmaProgressRing({ percent, completed, size = 96 }) {
	const stroke = 8;
	const radius = (size - stroke) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - Math.max(0, Math.min(100, percent)) / 100 * circumference;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative flex items-center justify-center shrink-0",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			width: size,
			height: size,
			viewBox: `0 0 ${size} ${size}`,
			className: "-rotate-90",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "rgba(147, 197, 253, 0.22)",
				strokeWidth: stroke
			}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "#93c5fd",
				strokeWidth: stroke,
				strokeLinecap: "round",
				strokeDasharray: circumference,
				strokeDashoffset: offset,
				className: "transition-all duration-500 ease-out"
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center text-center",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "font-display text-xl font-bold text-white leading-none tabular-nums",
				children: [percent, "%"]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "text-[10px] font-semibold text-blue-200 tabular-nums mt-0.5",
				children: [completed, "/30"]
			})]
		})]
	});
}
function KhatmaPage({ plans, activePlanId, onSelectPlan, onCreatePlan, onDeletePlan, onToggleJuz, onUpdateGoal, onOpenQuranJuz }) {
	const [showNewForm, setShowNewForm] = import_react.useState(false);
	const [newName, setNewName] = import_react.useState("");
	const [newGoal, setNewGoal] = import_react.useState(1);
	const activePlan = plans.find((p) => p.id === activePlanId) ?? plans[0];
	const completedCount = activePlan.completedJuz.length;
	const remainingJuz = 30 - completedCount;
	const percent = Math.round(completedCount / 30 * 100);
	const remainingPages = Math.max(0, Math.round(remainingJuz / 30 * TOTAL_PAGES));
	const estDays = remainingJuz === 0 ? 0 : Math.ceil(remainingJuz / Math.max(.5, activePlan.dailyJuzGoal));
	const nextUnreadJuz = Array.from({ length: 30 }, (_, i) => i + 1).find((j) => !activePlan.completedJuz.includes(j)) ?? 1;
	const handleCreate = (e) => {
		e.preventDefault();
		const trimmed = newName.trim();
		if (!trimmed) return;
		onCreatePlan(trimmed, newGoal);
		setNewName("");
		setNewGoal(1);
		setShowNewForm(false);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "split",
				title: "ختمة القرآن الكريم",
				subtitle: "خريطة مرئية للأجزاء الثلاثين مع إمكانية إنشاء أكثر من خطة ختمة",
				meta: `${completedCount} من 30 جزءاً · ${percent}%`,
				themeClass: "section-banner-khatma",
				icon: BookMarked,
				rightSlot: /* @__PURE__ */ import_jsx_runtime.jsx(KhatmaProgressRing, {
					percent,
					completed: completedCount,
					size: 84
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar",
				children: [plans.map((plan) => {
					const isActive = plan.id === activePlan.id;
					return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onSelectPlan(plan.id),
						className: `min-h-[42px] px-4 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${isActive ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent hover:border-gold-400/40"}`,
						children: plan.name
					}, plan.id);
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setShowNewForm((s) => !s),
					className: "min-h-[42px] px-3.5 rounded-xl heritage-card text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "خطة جديدة" })]
				})]
			}),
			showNewForm && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleCreate,
				className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						value: newName,
						onChange: (e) => setNewName(e.target.value),
						placeholder: "اسم الخطة (مثال: ختمة التهجد)...",
						className: "w-full min-h-[46px] px-4 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs font-semibold text-gold-700 dark:text-gold-300",
							children: "الهدف اليومي:"
						}), [
							1,
							2,
							3
						].map((g) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setNewGoal(g),
							className: `min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${newGoal === g ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
							children: g === 1 ? "جزء يومياً" : g === 2 ? "جزءان يومياً" : "3 أجزاء يومياً"
						}, g))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							className: "heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold cursor-pointer",
							children: "إنشاء الخطة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setShowNewForm(false),
							className: "heritage-btn-secondary min-h-[44px] px-4 rounded-xl text-xs font-bold cursor-pointer",
							children: "إلغاء"
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card-elevated rounded-2xl p-4 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-semibold text-gold-700 dark:text-gold-300",
									children: activePlan.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
									children: remainingJuz === 0 ? "تمّت الختمة بحمد الله" : `الجزء التالي: الجزء ${nextUnreadJuz}`
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-brown-700 dark:text-cream-200/80 tabular-nums",
									children: remainingJuz === 0 ? "تقبّل الله منك، يمكنك البدء بمراجعة جديدة متى شئت" : `متبقي ${remainingJuz} جزءاً · نحو ${remainingPages} صفحة · قرابة ${estDays} ${estDays === 1 ? "يوم" : "أيام"}`
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 flex-wrap shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onOpenQuranJuz(nextUnreadJuz),
								className: "heritage-btn-primary min-h-[46px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: remainingJuz === 0 ? "مراجعة من الجزء 1" : `متابعة القراءة (الجزء ${nextUnreadJuz})` })]
							}), plans.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => onDeletePlan(activePlan.id),
								"aria-label": "حذف الخطة",
								className: "heritage-btn-secondary min-h-[46px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حذف" })]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-3 divide-x divide-x-reverse divide-[var(--border-gold)] pt-3 border-t border-[var(--border-gold)] text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "px-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/75",
									children: "المكتملة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-xl sm:text-2xl font-bold text-gold-700 dark:text-gold-300 tabular-nums mt-0.5",
									children: completedCount
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "px-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/75",
									children: "المتبقية"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums mt-0.5",
									children: remainingJuz
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "px-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/75",
									children: "أيام متوقعة"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums mt-0.5",
									children: estDays
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2 pt-2 border-t border-[var(--border-gold)]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-bold text-gold-700 dark:text-gold-300",
							children: "الهدف اليومي لهذه الخطة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-3 gap-2",
							children: [
								{
									val: 1,
									label: "جزء يومياً",
									sub: "30 يوماً"
								},
								{
									val: 2,
									label: "جزءان يومياً",
									sub: "15 يوماً"
								},
								{
									val: 3,
									label: "3 أجزاء",
									sub: "10 أيام"
								}
							].map((opt) => {
								const selected = activePlan.dailyJuzGoal === opt.val;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => onUpdateGoal(activePlan.id, opt.val),
									className: `min-h-[50px] px-2 rounded-xl border transition-colors cursor-pointer flex flex-col items-center justify-center ${selected ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent hover:border-gold-400/40"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-bold leading-tight",
										children: opt.label
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `text-[10px] tabular-nums mt-0.5 ${selected ? "opacity-85" : "opacity-65"}`,
										children: opt.sub
									})]
								}, opt.val);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2 flex-wrap",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: "خريطة الأجزاء الثلاثين"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-brown-700 dark:text-cream-200/75 mt-0.5",
						children: "اضغط على أي جزء لتحديده كمكتمل أو إلغاء تحديده"
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 text-[11px] font-semibold text-brown-700 dark:text-cream-200/80",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "w-2.5 h-2.5 rounded-sm bg-gold-500 inline-block",
								"aria-hidden": "true"
							}), "مكتمل"]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "w-2.5 h-2.5 rounded-sm border-2 border-gold-500 inline-block",
								"aria-hidden": "true"
							}), "التالي"]
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-5 sm:grid-cols-6 gap-2.5",
					children: Array.from({ length: 30 }, (_, i) => i + 1).map((juz) => {
						const done = activePlan.completedJuz.includes(juz);
						const isNext = !done && juz === nextUnreadJuz && remainingJuz > 0;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onToggleJuz(activePlan.id, juz),
							"aria-pressed": done,
							"aria-label": `الجزء ${juz} ${done ? "مكتمل" : "غير مكتمل"}`,
							className: `relative min-h-[62px] rounded-xl border flex flex-col items-center justify-center transition-all duration-150 cursor-pointer active:scale-[0.97] ${done ? "heritage-tab-active border-gold-400/80 shadow-sm" : isNext ? "heritage-card-soft border-2 border-gold-500 dark:border-gold-400 text-gold-700 dark:text-gold-300 shadow-sm" : "heritage-card-soft text-burgundy-900 dark:text-cream-100 border-transparent hover:border-gold-400/50"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-base font-bold tabular-nums leading-none",
								children: juz
							}), done ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 mt-1 stroke-[2.6]" }) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] mt-1 font-semibold opacity-75",
								children: isNext ? "التالي" : "جزء"
							})]
						}, juz);
					})
				})]
			})
		]
	});
}
export { KhatmaPage };
