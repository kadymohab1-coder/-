import { H as require_jsx_runtime, I as HeritageEmptyState, N as formatRelativeArabicTime, P as isSameLocalDay, R as HeritageSectionBanner, Y as Sparkles, _ as computeCurrentStreak, _t as createLucideIcon, ft as BookOpen, g as buildWeeklyBars, ht as Award, rt as MoonStar, v as computeLongestStreak, vt as require_react } from "./index-1edwbOJ2.js";
import { n as ChartColumn, t as Flame } from "./flame-4CLnR6ch.js";
import { t as CircleCheck } from "./circle-check-EgbMWsvJ.js";
import { n as CloudDownload, t as CloudUpload } from "./cloud-upload-DtkXlWxE.js";
import { t as History } from "./history-DBqXU_jb.js";
import { t as Lock } from "./lock-wHpmB8Aj.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cloud = createLucideIcon("cloud", [["path", {
	d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
	key: "p7xjir"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trophy = createLucideIcon("trophy", [
	["path", {
		d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",
		key: "1n3hpd"
	}],
	["path", {
		d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",
		key: "rfe1zi"
	}],
	["path", {
		d: "M18 9h1.5a1 1 0 0 0 0-5H18",
		key: "7xy6bh"
	}],
	["path", {
		d: "M4 22h16",
		key: "57wxv0"
	}],
	["path", {
		d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
		key: "1mhfuq"
	}],
	["path", {
		d: "M6 9H4.5a1 1 0 0 1 0-5H6",
		key: "tex48p"
	}]
]);
// src/pages/AchievementsPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var CATEGORY_LABELS = {
	quran: "القرآن",
	azkar: "الأذكار",
	worship: "العبادات",
	consistency: "الاستمرارية"
};
function getBadgeIcon(category) {
	if (category === "quran") return BookOpen;
	if (category === "azkar") return MoonStar;
	if (category === "consistency") return Flame;
	return Trophy;
}
function AchievementsPage({ achievements, storedState, activity, khatmaPlans, tasks, completedAzkarCount, totalAzkarCount, tasbihSessions, user, syncing, syncMessage, lastSyncedAt, onSignIn, onPushSync, onPullSync }) {
	const [activeTab, setActiveTab] = import_react.useState("gallery");
	const [filter, setFilter] = import_react.useState("all");
	const unlockedBadges = import_react.useMemo(() => achievements.filter((a) => a.unlocked), [achievements]);
	const unlockedCount = unlockedBadges.length;
	const totalCount = achievements.length;
	const overallPercent = totalCount > 0 ? Math.round(unlockedCount / totalCount * 100) : 0;
	const latestUnlocked = import_react.useMemo(() => {
		if (unlockedBadges.length === 0) return null;
		return [...unlockedBadges].sort((a, b) => {
			const ta = a.unlockedAt ? new Date(a.unlockedAt).getTime() : 0;
			return (b.unlockedAt ? new Date(b.unlockedAt).getTime() : 0) - ta;
		})[0];
	}, [unlockedBadges]);
	const closestLocked = import_react.useMemo(() => {
		const locked = achievements.filter((a) => !a.unlocked);
		if (locked.length === 0) return null;
		return [...locked].sort((a, b) => b.percent - a.percent)[0];
	}, [achievements]);
	const featuredBadge = latestUnlocked ?? closestLocked;
	const FeaturedIcon = featuredBadge ? getBadgeIcon(featuredBadge.category) : Trophy;
	const quranStreak = computeCurrentStreak(storedState.quranReadDates);
	const bestQuranStreak = computeLongestStreak(storedState.quranReadDates);
	const activeStreak = computeCurrentStreak(storedState.activeDates);
	const weeklyBars = import_react.useMemo(() => buildWeeklyBars(activity, storedState), [activity, storedState]);
	const maxWeeklyCount = Math.max(1, ...weeklyBars.map((b) => b.count));
	const todayActions = activity.activityLog.filter((item) => isSameLocalDay(item.timestamp)).length;
	const totalTasbih = tasbihSessions.reduce((sum, s) => sum + (Number(s.count) || 0), 0);
	const totalCompletedJuz = khatmaPlans.reduce((sum, p) => sum + p.completedJuz.length, 0);
	const completedTasksCount = tasks.filter((t) => t.completed).length;
	const filteredAchievements = achievements.filter((item) => {
		if (filter === "unlocked") return item.unlocked;
		if (filter === "progress") return !item.unlocked;
		return true;
	});
	const timelineItems = import_react.useMemo(() => {
		const badgeEvents = achievements.filter((a) => a.unlocked && a.unlockedAt).map((a) => ({
			id: `badge-${a.id}`,
			title: `وسام: ${a.title}`,
			detail: a.encouragement,
			timestamp: a.unlockedAt,
			isBadge: true
		}));
		const logEvents = activity.activityLog.map((item) => ({
			id: item.id,
			title: item.title,
			detail: item.detail,
			timestamp: item.timestamp,
			isBadge: false
		}));
		return [...badgeEvents, ...logEvents].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 28);
	}, [achievements, activity.activityLog]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "trophy",
				title: "منصة الأوسمة والإنجازات",
				subtitle: "كل خطوة صادقة في طاعة الله لها أثرها — تقدّم بهدوء وطمأنينة",
				meta: `${unlockedCount} من ${totalCount} وسام · ${overallPercent}%`,
				themeClass: "section-banner-achievements",
				icon: Trophy
			}),
			featuredBadge && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-3xl bg-gradient-to-br from-[#1b1b22] via-[#121216] to-[#0a0a0d] border border-gold-400/50 p-5 sm:p-6 shadow-xl text-cream-50",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center gap-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4 flex-1 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `w-20 h-20 rounded-full flex items-center justify-center shrink-0 border-2 shadow-lg ${featuredBadge.unlocked ? "bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 border-gold-200 text-burgundy-950" : "bg-white/5 border-gold-400/35 text-gold-300"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsx(FeaturedIcon, { className: "w-9 h-9" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] font-bold text-gold-300",
									children: [
										latestUnlocked ? "آخر وسام مكتسب" : "أقرب وسام قادم",
										" · ",
										CATEGORY_LABELS[featuredBadge.category]
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "font-display text-2xl font-bold text-white leading-snug",
									children: featuredBadge.title
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-cream-200/80 leading-relaxed",
									children: featuredBadge.unlocked ? featuredBadge.encouragement : featuredBadge.description
								}),
								!featuredBadge.unlocked && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] font-semibold text-gold-300 tabular-nums pt-0.5",
									children: [
										"التقدّم: ",
										featuredBadge.current,
										" / ",
										featuredBadge.target,
										" (",
										featuredBadge.percent,
										"%)"
									]
								})
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-3 gap-3 sm:gap-4 sm:border-r sm:border-white/10 sm:pr-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10 text-center shrink-0",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-cream-200/70",
								children: "سلسلة القرآن"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl font-bold text-gold-300 tabular-nums mt-0.5",
								children: quranStreak
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-cream-200/70",
								children: "أفضل سلسلة"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl font-bold text-white tabular-nums mt-0.5",
								children: bestQuranStreak
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-cream-200/70",
								children: "نشاط اليوم"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-display text-xl font-bold text-white tabular-nums mt-0.5",
								children: todayActions
							})] })
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-4 pt-3 border-t border-white/10 space-y-1.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between text-[11px] font-semibold text-cream-200/80 tabular-nums",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تقدّمك الكلي في الأوسمة" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-gold-300",
							children: [overallPercent, "%"]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-2 w-full rounded-full bg-white/10 overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-full rounded-full bg-gradient-to-l from-gold-200 via-gold-400 to-gold-500 transition-all duration-500",
							style: { width: `${overallPercent}%` }
						})
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-4 gap-1 p-1 rounded-2xl heritage-card-soft",
				children: [
					{
						id: "gallery",
						label: "الأوسمة",
						icon: Award
					},
					{
						id: "stats",
						label: "الإحصائيات",
						icon: ChartColumn
					},
					{
						id: "timeline",
						label: "الخط الزمني",
						icon: History
					},
					{
						id: "sync",
						label: "المزامنة",
						icon: Cloud
					}
				].map((tab) => {
					const Icon = tab.icon;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setActiveTab(tab.id),
						className: `min-h-[42px] px-1 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${activeTab === tab.id ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: tab.label })]
					}, tab.id);
				})
			}),
			activeTab === "gallery" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-1.5 flex-wrap",
					children: [
						{
							id: "all",
							label: `الكل (${totalCount})`
						},
						{
							id: "unlocked",
							label: `المفتوحة (${unlockedCount})`
						},
						{
							id: "progress",
							label: `قيد التقدّم (${totalCount - unlockedCount})`
						}
					].map((f) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setFilter(f.id),
						className: `min-h-[38px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${filter === f.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
						children: f.label
					}, f.id))
				}), filteredAchievements.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
					icon: Award,
					title: "لا توجد أوسمة في هذا التصنيف حالياً",
					description: "واصل عباداتك اليومية بهدوء وستُضاف أوسمتك تلقائياً دون أي ضغط."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3.5",
					children: filteredAchievements.map((badge) => {
						const Icon = getBadgeIcon(badge.category);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: `rounded-2xl p-4 sm:p-5 flex flex-col gap-3 transition-all ${badge.unlocked ? "heritage-card-elevated border-2 border-gold-400/70" : "heritage-card-soft opacity-80"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start gap-3.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative shrink-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `w-14 h-14 rounded-full flex items-center justify-center border-2 ${badge.unlocked ? "bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 border-gold-200 text-burgundy-950 shadow-md" : "bg-cream-200/60 dark:bg-white/5 border-gold-600/20 dark:border-white/15 text-brown-700/55 dark:text-cream-200/45"}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-6 h-6" })
									}), !badge.unlocked && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "w-5 h-5 rounded-full bg-cream-50 dark:bg-burgundy-900 border border-gold-600/25 dark:border-white/20 flex items-center justify-center text-brown-700/70 dark:text-cream-200/60 absolute -bottom-0.5 -left-0.5",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-2.5 h-2.5" })
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1 min-w-0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between gap-2 text-[11px] font-bold",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: badge.unlocked ? "text-gold-700 dark:text-gold-300" : "text-brown-700/75 dark:text-cream-200/60",
												children: CATEGORY_LABELS[badge.category]
											}), badge.unlocked ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "inline-flex items-center gap-1 text-gold-700 dark:text-gold-300",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مفتوح" })]
											}) : /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "text-brown-700/65 dark:text-cream-200/50 tabular-nums",
												children: [badge.percent, "%"]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
											className: `font-display text-lg font-bold leading-snug mt-0.5 ${badge.unlocked ? "text-burgundy-900 dark:text-cream-50" : "text-burgundy-900/80 dark:text-cream-100/75"}`,
											children: badge.title
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-brown-700 dark:text-cream-200/75 mt-0.5 leading-relaxed",
											children: badge.description
										})
									]
								})]
							}), !badge.unlocked ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5 mt-auto pt-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between text-[11px] font-semibold tabular-nums text-brown-700/80 dark:text-cream-200/65",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["متبقي ", Math.max(0, badge.target - badge.current)] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										badge.current,
										" / ",
										badge.target
									] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-1.5 w-full rounded-full bg-cream-200 dark:bg-white/10 overflow-hidden",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-full rounded-full bg-gold-500/75 dark:bg-gold-400/75 transition-all duration-300",
										style: { width: `${badge.percent}%` }
									})
								})]
							}) : /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-brown-700/90 dark:text-cream-200/80 leading-relaxed pt-2 mt-auto border-t border-[var(--border-gold)]",
								children: [badge.encouragement, badge.unlockedAt && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "block text-[10px] font-semibold text-gold-700 dark:text-gold-300 mt-0.5 tabular-nums",
									children: [
										"أُنجز في",
										" ",
										new Date(badge.unlockedAt).toLocaleDateString("ar", {
											month: "short",
											day: "numeric"
										})
									]
								})]
							})]
						}, badge.id);
					})
				})]
			}),
			activeTab === "stats" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "نشاطك خلال آخر 7 أيام"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-brown-700 dark:text-cream-200/75",
							children: "مبني فقط على عباداتك المسجّلة فعلياً على هذا الجهاز"
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0",
							children: [
								"سلسلة: ",
								activeStreak,
								" يوم"
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-7 gap-2 items-end h-36 pt-3",
						children: weeklyBars.map((bar) => {
							const heightPct = bar.count > 0 ? Math.max(18, Math.round(bar.count / maxWeeklyCount * 100)) : 8;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col items-center gap-1.5 h-full justify-end",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[10px] font-bold text-gold-700 dark:text-gold-300 tabular-nums",
										children: bar.count > 0 ? bar.count : "—"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "w-full max-w-[34px] h-20 rounded-xl bg-cream-200/70 dark:bg-burgundy-800/70 flex items-end overflow-hidden p-0.5",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: `w-full rounded-lg transition-all duration-300 ${bar.count > 0 ? bar.isToday ? "bg-gradient-to-t from-gold-500 to-gold-300" : "bg-gold-500/70 dark:bg-gold-400/70" : "bg-brown-700/15 dark:bg-white/10"}`,
											style: { height: `${heightPct}%` }
										})
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `text-[10px] font-semibold truncate max-w-full ${bar.isToday ? "text-gold-700 dark:text-gold-300" : "text-brown-700/80 dark:text-cream-200/70"}`,
										children: bar.dayLabel
									})
								]
							}, bar.dateKey);
						})
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("section", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
					children: [
						{
							label: "أجزاء الختمة",
							value: totalCompletedJuz
						},
						{
							label: "الأذكار المكتملة",
							value: `${completedAzkarCount}/${totalAzkarCount}`
						},
						{
							label: "مهام اليوم",
							value: `${completedTasksCount}/${tasks.length}`
						},
						{
							label: "إجمالي التسبيحات",
							value: totalTasbih
						}
					].map((stat) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl p-4 text-center space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] font-semibold text-brown-700 dark:text-cream-200/75",
							children: stat.label
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
							children: stat.value
						})]
					}, stat.label))
				})]
			}),
			activeTab === "timeline" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
					children: "الخط الزمني لإنجازاتك"
				}), timelineItems.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
					icon: History,
					title: "سجلك لا يزال فارغاً",
					description: "ابدأ بتلاوة القرآن أو الأذكار أو إكمال مهمة لتظهر خطواتك هنا تلقائياً."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "divide-y divide-[var(--border-gold)]",
					children: timelineItems.map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "py-3 flex items-start gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: `w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${entry.isBadge ? "bg-gold-500/20 border-gold-400 text-gold-700 dark:text-gold-300" : "bg-cream-200/70 dark:bg-burgundy-800/70 border-gold-600/20 dark:border-gold-400/20 text-brown-700 dark:text-cream-200"}`,
							children: entry.isBadge ? /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-4 h-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex-1 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: entry.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0",
									children: formatRelativeArabicTime(entry.timestamp)
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/75 leading-relaxed",
								children: entry.detail
							})]
						})]
					}, entry.id))
				})]
			}),
			activeTab === "sync" && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "حفظ الإنجازات ومزامنتها"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed",
							children: "تُحفظ أوسمتك وسلسلة أيامك تلقائياً على هذا الجهاز، وعند تسجيل الدخول يمكنك مزامنتها بأمان مع حسابك السحابي."
						})]
					}),
					!user ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onSignIn,
						className: "heritage-btn-gold w-full min-h-[46px] rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cloud, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تسجيل الدخول بحساب Google للمزامنة" })]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "heritage-card-soft rounded-xl p-3 text-xs text-burgundy-900 dark:text-cream-100",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "font-bold",
								children: ["الحساب المتصل: ", user.displayName || user.email]
							}), lastSyncedAt && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-brown-700 dark:text-cream-200/75 mt-0.5 tabular-nums",
								children: [
									"آخر مزامنة:",
									" ",
									new Date(lastSyncedAt).toLocaleString("ar", {
										month: "short",
										day: "numeric",
										hour: "numeric",
										minute: "2-digit"
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: syncing,
								onClick: onPushSync,
								className: "heritage-btn-primary min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CloudUpload, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: syncing ? "جاري الرفع..." : "رفع الإنجازات" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								disabled: syncing,
								onClick: onPullSync,
								className: "heritage-btn-secondary min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CloudDownload, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: syncing ? "جاري السحب..." : "استرجاع ودمج" })]
							})]
						})]
					}),
					syncMessage && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold text-gold-700 dark:text-gold-300 text-center",
						children: syncMessage
					})
				]
			})
		]
	});
}
export { AchievementsPage };
