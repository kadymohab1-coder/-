import { G as Trash2, H as require_jsx_runtime, I as HeritageEmptyState, R as HeritageSectionBanner, W as Volume2, _t as createLucideIcon, l as HeartReminderStrip, lt as CircleDot, vt as require_react } from "./index-1edwbOJ2.js";
import { t as RotateCcw } from "./rotate-ccw-D1vsZV-e.js";
import { t as VolumeX } from "./volume-x-C3nkKVpJ.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Vibrate = createLucideIcon("vibrate", [
	["path", {
		d: "m2 8 2 2-2 2 2 2-2 2",
		key: "sv1b1"
	}],
	["path", {
		d: "m22 8-2 2 2 2-2 2 2 2",
		key: "101i4y"
	}],
	["rect", {
		width: "8",
		height: "14",
		x: "8",
		y: "5",
		rx: "1",
		key: "1oyrl4"
	}]
]);
// src/pages/TasbihPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var DHIKR_OPTIONS = [
	"سُبْحَانَ اللَّهِ",
	"الْحَمْدُ لِلَّهِ",
	"اللَّهُ أَكْبَرُ",
	"لَا إِلَهَ إِلَّا اللَّهُ",
	"أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
	"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
	"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"
];
var TARGET_PRESETS = [
	33,
	99,
	100,
	1e3
];
function TasbihPage({ sessions, onSaveSession, onClearSessions }) {
	const [selectedDhikr, setSelectedDhikr] = import_react.useState(DHIKR_OPTIONS[0]);
	const [target, setTarget] = import_react.useState(33);
	const [count, setCount] = import_react.useState(0);
	const [justSaved, setJustSaved] = import_react.useState(false);
	const [pulseKey, setPulseKey] = import_react.useState(0);
	const [soundEnabled, setSoundEnabled] = import_react.useState(false);
	const [vibrateEnabled, setVibrateEnabled] = import_react.useState(true);
	const audioCtxRef = import_react.useRef(null);
	const percent = Math.min(100, target > 0 ? Math.round(count / target * 100) : 0);
	const isCompleted = count >= target;
	const radius = 104;
	const circumference = 2 * Math.PI * radius;
	const dashOffset = circumference - percent / 100 * circumference;
	const playSoftTick = (completed) => {
		try {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			if (!Ctx) return;
			if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
			const ctx = audioCtxRef.current;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(completed ? 660 : 420, ctx.currentTime);
			gain.gain.setValueAtTime(.06, ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + (completed ? .25 : .06));
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start();
			osc.stop(ctx.currentTime + (completed ? .26 : .07));
		} catch {}
	};
	const handleTap = () => {
		const next = count + 1;
		setCount(next);
		setPulseKey((k) => k + 1);
		setJustSaved(false);
		if (soundEnabled) playSoftTick(next === target);
		if (vibrateEnabled && typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(next === target ? [
			25,
			40,
			25
		] : 14);
	};
	const handleReset = () => {
		setCount(0);
		setJustSaved(false);
	};
	const handleSave = () => {
		if (count <= 0) return;
		onSaveSession(selectedDhikr, count, target);
		setCount(0);
		setJustSaved(true);
		window.setTimeout(() => setJustSaved(false), 2200);
	};
	const totalSavedCount = sessions.reduce((acc, s) => acc + s.count, 0);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				title: "المسبحة الإلكترونية",
				subtitle: "واجهة تسبيح لمسية هادئة مع حلقة تقدم تفاعلية",
				meta: `إجمالي الجلسات المحفوظة: ${totalSavedCount}`,
				themeClass: "section-banner-tasbih",
				icon: CircleDot
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(HeartReminderStrip, {
				reminderKey: "dhikr",
				label: "تذكير الذكر"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "relative overflow-hidden heritage-card-elevated rounded-3xl p-5 sm:p-8 flex flex-col items-center gap-6 islamic-lattice-bg",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						"aria-hidden": "true",
						className: "absolute w-72 h-72 rounded-full bg-amber-500/16 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative w-full flex items-center justify-between gap-2 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center gap-1.5",
							children: TARGET_PRESETS.map((preset) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setTarget(preset),
								className: `min-h-[38px] px-3 rounded-xl text-xs font-bold tabular-nums border transition-colors cursor-pointer ${target === preset ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
								children: preset
							}, preset))
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSoundEnabled((v) => !v),
								"aria-label": soundEnabled ? "كتم صوت النقر" : "تفعيل صوت النقر",
								className: `min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${soundEnabled ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200"}`,
								children: soundEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setVibrateEnabled((v) => !v),
								"aria-label": vibrateEnabled ? "إيقاف الاهتزاز" : "تفعيل الاهتزاز",
								className: `min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${vibrateEnabled ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Vibrate, { className: "w-4 h-4" })
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "relative font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-cream-50 text-center leading-relaxed max-w-md",
						children: selectedDhikr
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleTap,
						"aria-label": "تسبيح",
						className: "relative w-[248px] h-[248px] sm:w-[264px] sm:h-[264px] rounded-full flex items-center justify-center active:scale-[0.95] transition-transform duration-100 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-amber-400",
						children: [
							pulseKey > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								"aria-hidden": "true",
								className: "absolute inset-3 rounded-full border-2 border-amber-400/55 animate-ping pointer-events-none",
								style: {
									animationDuration: "520ms",
									animationIterationCount: 1
								}
							}, pulseKey),
							/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
								viewBox: "0 0 240 240",
								className: "absolute inset-0 w-full h-full -rotate-90",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
									cx: "120",
									cy: "120",
									r: radius,
									stroke: "currentColor",
									strokeWidth: "10",
									fill: "none",
									className: "text-cream-200 dark:text-burgundy-950/85"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
									cx: "120",
									cy: "120",
									r: radius,
									stroke: "currentColor",
									strokeWidth: "10",
									fill: "none",
									strokeLinecap: "round",
									strokeDasharray: circumference,
									strokeDashoffset: dashOffset,
									className: "text-gold-600 dark:text-gold-400 transition-all duration-150"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative w-[192px] h-[192px] sm:w-[206px] sm:h-[206px] rounded-full bg-gradient-to-b from-burgundy-800 to-burgundy-950 border border-gold-400/55 shadow-2xl flex flex-col items-center justify-center gap-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-6xl font-bold text-cream-50 tabular-nums leading-none",
										children: count
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-semibold text-gold-300 tabular-nums",
										children: [
											percent,
											"% · الهدف ",
											target
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] text-cream-200/75 mt-1",
										children: justSaved ? "تم حفظ الجلسة" : isCompleted ? "أتممت الهدف" : "اضغط للعد"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative flex items-center gap-2.5 flex-wrap justify-center w-full max-w-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleSave,
							disabled: count === 0,
							className: "heritage-btn-gold flex-1 min-h-[46px] px-5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "حفظ الجلسة" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleReset,
							className: "heritage-btn-secondary min-h-[46px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصفير" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
				children: DHIKR_OPTIONS.map((d) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => {
						setSelectedDhikr(d);
						setCount(0);
					},
					className: `min-h-[48px] px-4 py-2 rounded-2xl font-display text-base border text-right transition-colors cursor-pointer ${selectedDhikr === d ? "heritage-tab-active" : "heritage-card text-burgundy-900 dark:text-cream-200 hover:border-gold-400/60"}`,
					children: d
				}, d))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: [
							"سجل الجلسات (",
							sessions.length,
							")"
						]
					}), sessions.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onClearSessions,
						className: "min-h-[40px] px-2.5 text-xs font-semibold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مسح السجل" })]
					})]
				}), sessions.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
					icon: CircleDot,
					title: "لا توجد جلسات محفوظة بعد",
					description: "بعد إتمام التسبيح اضغط على «حفظ الجلسة» للاحتفاظ بسجلك اليومي."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
					children: sessions.slice(0, 20).map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "px-4 py-3 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate",
								children: s.dhikr
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/70 tabular-nums",
								children: new Date(s.savedAt).toLocaleString("ar", {
									dateStyle: "medium",
									timeStyle: "short"
								})
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-sm font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0",
							children: [
								s.count,
								" / ",
								s.target
							]
						})]
					}, s.id))
				})]
			})
		]
	});
}
export { TasbihPage };
