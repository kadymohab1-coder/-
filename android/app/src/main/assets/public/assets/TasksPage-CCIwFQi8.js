import { G as Trash2, H as require_jsx_runtime, I as HeritageEmptyState, J as SquareCheckBig, R as HeritageSectionBanner, l as HeartReminderStrip, vt as require_react } from "./index-1edwbOJ2.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Plus } from "./plus-I3u7tq9m.js";
import { t as RotateCcw } from "./rotate-ccw-D1vsZV-e.js";
// src/pages/TasksPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var SUGGESTED_TASKS = [
	"قراءة ورد القرآن اليومي",
	"أذكار الصباح والمساء",
	"الإكثار من الاستغفار والصلاة على النبي ﷺ",
	"حفظ اللسان وقول الكلام الطيب",
	"صدقة يومية",
	"صلاة التراويح أو القيام",
	"الدعاء للوالدين والمسلمين"
];
function PlannerRing({ percent }) {
	const size = 68;
	const stroke = 6;
	const r = 31;
	const c = 2 * Math.PI * r;
	const offset = c - Math.max(0, Math.min(100, percent)) / 100 * c;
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
				r,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: stroke,
				className: "text-cream-200 dark:text-burgundy-800"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: stroke,
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: offset,
				className: "text-gold-600 dark:text-gold-400 transition-all duration-300"
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
			className: "absolute text-sm font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
			children: [percent, "%"]
		})]
	});
}
function TaskRow({ task, onToggleTask, onDeleteTask }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `flex items-center gap-2 px-3.5 py-2 transition-colors ${task.completed ? "opacity-75 hover:opacity-100" : "hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			type: "button",
			onClick: () => onToggleTask(task.id),
			className: "flex-1 flex items-center gap-3 min-h-[54px] text-right cursor-pointer",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: `w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${task.completed ? "bg-gold-500 border-gold-500 text-burgundy-950" : "border-gold-600/55 dark:border-gold-400/55 bg-transparent"}`,
				children: task.completed && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 stroke-[2.8]" })
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `block text-sm font-bold leading-snug ${task.completed ? "line-through text-brown-700/70 dark:text-cream-200/55" : "text-burgundy-900 dark:text-cream-50"}`,
					children: task.title
				}), task.note && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "block text-xs text-brown-700/75 dark:text-cream-200/65 mt-0.5",
					children: task.note
				})]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			onClick: () => onDeleteTask(task.id),
			"aria-label": `حذف ${task.title}`,
			className: "min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-brown-700/65 dark:text-cream-200/55 hover:text-gold-700 dark:hover:text-gold-300 transition-colors cursor-pointer shrink-0",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
		})]
	});
}
function TasksPage({ tasks, onToggleTask, onAddTask, onDeleteTask, onResetTasks }) {
	const [newTitle, setNewTitle] = import_react.useState("");
	const [newNote, setNewNote] = import_react.useState("");
	const [showNote, setShowNote] = import_react.useState(false);
	const [formFeedback, setFormFeedback] = import_react.useState(null);
	const [filter, setFilter] = import_react.useState("all");
	const pendingTasks = tasks.filter((t) => !t.completed);
	const doneTasks = tasks.filter((t) => t.completed);
	const doneCount = doneTasks.length;
	const totalCount = tasks.length;
	const progress = totalCount > 0 ? Math.round(doneCount / totalCount * 100) : 0;
	const submitTask = (titleRaw, noteRaw = "") => {
		const trimmed = titleRaw.trim();
		if (!trimmed) {
			setFormFeedback({
				type: "err",
				text: "يرجى كتابة اسم المهمة أولاً."
			});
			return;
		}
		onAddTask(trimmed, noteRaw.trim() || void 0);
		setNewTitle("");
		setNewNote("");
		setShowNote(false);
		if (filter === "done") setFilter("all");
		setFormFeedback({
			type: "ok",
			text: `تمت إضافة «${trimmed}» بنجاح.`
		});
		window.setTimeout(() => {
			setFormFeedback((curr) => curr?.text.includes(trimmed) ? null : curr);
		}, 2600);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		submitTask(newTitle, newNote);
	};
	const visibleSuggestions = SUGGESTED_TASKS.filter((s) => !tasks.some((t) => t.title.trim() === s));
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "planner",
				title: "المخطط اليومي",
				subtitle: "تُحفظ مهامك تلقائياً على هذا الجهاز لمتابعة يومك بهدوء",
				meta: `${doneCount}/${totalCount}`,
				themeClass: "section-banner-tasks",
				icon: SquareCheckBig
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 sm:p-5 flex items-center gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(PlannerRing, { percent: progress }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 min-w-0 space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { children: /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight",
						children: totalCount === 0 ? "ابدأ يومك بإضافة أول مهمة" : doneCount === totalCount ? "أتممت مهام اليوم كلها، ما شاء الله" : `متبقي ${pendingTasks.length} ${pendingTasks.length === 1 ? "مهمة" : "مهام"} لليوم`
					}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 text-xs font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums flex-wrap",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["مكتملة: ", doneCount] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["متبقية: ", pendingTasks.length] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["الإجمالي: ", totalCount] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(HeartReminderStrip, {
				reminderKey: "kindSpeech",
				label: "طيب الكلام وحسن الخلق"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-3.5 sm:p-4 space-y-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleSubmit,
					className: "space-y-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: newTitle,
								onChange: (e) => {
									setNewTitle(e.target.value);
									if (formFeedback?.type === "err") setFormFeedback(null);
								},
								placeholder: "أضف مهمة رمضانية جديدة...",
								enterKeyHint: "done",
								className: "flex-1 min-w-0 min-h-[46px] px-4 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "submit",
								"aria-label": "إضافة مهمة",
								className: "heritage-btn-primary min-h-[46px] px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إضافة" })]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 px-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setShowNote((v) => !v),
								className: "text-xs font-semibold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer",
								children: showNote ? "إخفاء الملاحظة" : "+ إضافة ملاحظة اختيارية"
							}), formFeedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								role: "status",
								className: `text-xs font-semibold ${formFeedback.type === "ok" ? "text-gold-700 dark:text-gold-300" : "text-burgundy-700 dark:text-cream-100"}`,
								children: formFeedback.text
							})]
						}),
						showNote && /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: newNote,
							onChange: (e) => setNewNote(e.target.value),
							placeholder: "ملاحظة أو تفاصيل إضافية (اختياري)...",
							className: "w-full min-w-0 min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						})
					]
				}), visibleSuggestions.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-[var(--border-gold)]",
					children: visibleSuggestions.map((suggestion) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => submitTask(suggestion),
						className: "min-h-[36px] px-3 rounded-lg heritage-card-soft text-[11px] font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-3 h-3 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: suggestion })]
					}, suggestion))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-1 p-1 rounded-xl heritage-card-soft",
					children: [
						{
							id: "all",
							label: "الكل"
						},
						{
							id: "pending",
							label: "المتبقية"
						},
						{
							id: "done",
							label: "المكتملة"
						}
					].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setFilter(tab.id),
						className: `min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${filter === tab.id ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300"}`,
						children: tab.label
					}, tab.id))
				}), doneCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onResetTasks,
					className: "min-h-[40px] px-3 rounded-xl text-xs font-semibold text-gold-700 dark:text-gold-300 hover:bg-gold-500/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إلغاء التحديد" })]
				})]
			}),
			filter === "all" ? tasks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: SquareCheckBig,
				title: "لا توجد مهام حالياً",
				description: "أضف مهمة جديدة بالأعلى أو اختر من الاقتراحات السريعة."
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [pendingTasks.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xs font-bold text-burgundy-900 dark:text-cream-100",
							children: "المهام المتبقية"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-brown-700 dark:text-cream-200/70 tabular-nums",
							children: pendingTasks.length
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
						children: pendingTasks.map((task) => /* @__PURE__ */ import_jsx_runtime.jsx(TaskRow, {
							task,
							onToggleTask,
							onDeleteTask
						}, task.id))
					})]
				}), doneTasks.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between px-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xs font-bold text-gold-700 dark:text-gold-300",
							children: "المهام المكتملة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-gold-700 dark:text-gold-300 tabular-nums",
							children: doneTasks.length
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card-soft rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
						children: doneTasks.map((task) => /* @__PURE__ */ import_jsx_runtime.jsx(TaskRow, {
							task,
							onToggleTask,
							onDeleteTask
						}, task.id))
					})]
				})]
			}) : filter === "pending" ? pendingTasks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: SquareCheckBig,
				title: "لا توجد مهام متبقية",
				description: "أحسنت! أكملت جميع مهامك المدرجة حالياً."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
				children: pendingTasks.map((task) => /* @__PURE__ */ import_jsx_runtime.jsx(TaskRow, {
					task,
					onToggleTask,
					onDeleteTask
				}, task.id))
			}) : doneTasks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: SquareCheckBig,
				title: "لا توجد مهام مكتملة بعد",
				description: "اضغط على أي مهمة لإنجازها وستظهر هنا."
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
				children: doneTasks.map((task) => /* @__PURE__ */ import_jsx_runtime.jsx(TaskRow, {
					task,
					onToggleTask,
					onDeleteTask
				}, task.id))
			})
		]
	});
}
export { TasksPage };
