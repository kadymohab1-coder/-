import { G as Trash2, H as require_jsx_runtime, I as HeritageEmptyState, J as SquareCheckBig, N as formatRelativeArabicTime, P as isSameLocalDay, R as HeritageSectionBanner, Y as Sparkles, _t as createLucideIcon, at as HandHeart, ct as Clock, ft as BookOpen, ht as Award, lt as CircleDot, pt as BookMarked, rt as MoonStar, st as Compass, ut as ChevronLeft, z as ArchDivider } from "./index-1edwbOJ2.js";
import { t as CircleCheck } from "./circle-check-EgbMWsvJ.js";
import { t as History } from "./history-DBqXU_jb.js";
import { t as Search } from "./search-y2do6fEl.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Headphones = createLucideIcon("headphones", [["path", {
	d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
	key: "1xhozi"
}]]);
// src/pages/MyRamadanPage.tsx
var import_jsx_runtime = require_jsx_runtime();
var SEARCH_SCOPE_LABELS = {
	quran_surah: "سورة",
	quran_verse: "آية قرآنية",
	duas: "دعاء",
	hadith: "حديث"
};
function MiniRing({ percent, label, valueText }) {
	const clamped = Math.max(0, Math.min(100, percent));
	const r = 24;
	const c = 2 * Math.PI * r;
	const offset = c - clamped / 100 * c;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "heritage-card rounded-2xl p-3.5 flex flex-col items-center text-center gap-2",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative w-14 h-14 flex items-center justify-center",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
				viewBox: "0 0 60 60",
				className: "w-14 h-14 -rotate-90",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "30",
					cy: "30",
					r,
					stroke: "currentColor",
					strokeWidth: "4.5",
					fill: "none",
					className: "text-cream-200 dark:text-burgundy-800"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "30",
					cy: "30",
					r,
					stroke: "currentColor",
					strokeWidth: "4.5",
					fill: "none",
					strokeLinecap: "round",
					strokeDasharray: c,
					strokeDashoffset: offset,
					className: "text-gold-600 dark:text-gold-400 transition-all duration-300"
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "absolute text-xs font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
				children: [clamped, "%"]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-xs font-bold text-burgundy-900 dark:text-cream-50",
			children: label
		}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums mt-0.5",
			children: valueText
		})] })]
	});
}
function MyRamadanPage({ activity, lastRead, activeKhatma, tasks, completedAzkarCount, totalAzkarCount, surahBookmarksCount, ayahBookmarksCount, azkarFavoritesCount, duaFavoritesCount, hadithFavorites, tasbihSessions, onNavigate, onOpenSurah, onOpenAzkarCategory, onRunSearch, onClearSearchHistory }) {
	const khatmaCompleted = activeKhatma.completedJuz.length;
	const khatmaPercent = Math.round(khatmaCompleted / 30 * 100);
	const doneTasks = tasks.filter((t) => t.completed).length;
	const totalTasks = tasks.length;
	const taskPercent = totalTasks > 0 ? Math.round(doneTasks / totalTasks * 100) : 0;
	const azkarPercent = totalAzkarCount > 0 ? Math.round(completedAzkarCount / totalAzkarCount * 100) : 0;
	const quranSurahProgress = lastRead ? Math.round(lastRead.ayahNumber / Math.max(1, lastRead.totalAyahs) * 100) : 0;
	const todayLogs = activity.activityLog.filter((item) => isSameLocalDay(item.timestamp));
	const totalTasbihCount = tasbihSessions.reduce((acc, s) => acc + s.count, 0);
	const achievements = [
		{
			id: "first-juz",
			title: "أول جزء في الختمة",
			detail: khatmaCompleted >= 1 ? `أتممت ${khatmaCompleted} من 30 جزءاً` : "أكمل جزءاً واحداً في خطة الختمة",
			unlocked: khatmaCompleted >= 1
		},
		{
			id: "first-khatma",
			title: "ختمة كاملة",
			detail: khatmaCompleted >= 30 ? "تمت الختمة بحمد الله" : `متبقي ${30 - khatmaCompleted} جزءاً`,
			unlocked: khatmaCompleted >= 30
		},
		{
			id: "quran-reader",
			title: "موضع قراءة محفوظ",
			detail: lastRead ? `آخر قراءة: ${lastRead.surahName}` : "افتح سورة من القرآن للبدء",
			unlocked: !!lastRead
		},
		{
			id: "azkar-start",
			title: "مواظبة على الذكر",
			detail: completedAzkarCount > 0 ? `أتممت ${completedAzkarCount} ذكراً اليوم` : "أكمل أول ذكر اليوم",
			unlocked: completedAzkarCount > 0
		},
		{
			id: "daily-tasks",
			title: "إنجاز مهام اليوم",
			detail: totalTasks > 0 && doneTasks === totalTasks ? "اكتملت جميع مهامك اليوم" : `${doneTasks} من ${totalTasks} مهام`,
			unlocked: totalTasks > 0 && doneTasks === totalTasks
		},
		{
			id: "tasbih-saver",
			title: "جلسات التسبيح",
			detail: totalTasbihCount > 0 ? `إجمالي ${totalTasbihCount} تسبيحة محفوظة` : "احفظ أول جلسة تسبيح",
			unlocked: totalTasbihCount > 0
		}
	];
	const unlockedCount = achievements.filter((a) => a.unlocked).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "split",
				title: "رمضاني",
				subtitle: "لوحتك الشخصية المبنية على نشاطك الحقيقي وتقدّمك المحفوظ فقط",
				meta: `نشاط اليوم: ${todayLogs.length} · الإنجازات المحققة: ${unlockedCount} من ${achievements.length}`,
				themeClass: "section-banner-khatma",
				icon: Compass
			}),
			lastRead ? /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card-elevated rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 islamic-lattice-bg",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0 space-y-0.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-bold text-gold-700 dark:text-gold-300",
							children: "تابع من حيث توقفت"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 truncate",
							children: lastRead.surahName
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-brown-700 dark:text-cream-200/80 tabular-nums",
							children: [
								"الآية ",
								lastRead.ayahNumber,
								" من ",
								lastRead.totalAyahs,
								" · ",
								formatRelativeArabicTime(lastRead.updatedAt)
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => onOpenSurah(lastRead.surahNumber, lastRead.ayahNumber),
					className: "heritage-btn-gold min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "استكمال" })]
				})]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
				icon: BookOpen,
				title: "ابدأ رحلتك اليوم",
				description: "عند فتح أي سورة أو ذكر أو مهمة سيظهر هنا اختصار ذكي لتتابع من حيث توقفت.",
				action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => onNavigate("quran"),
					className: "heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold cursor-pointer",
					children: "تصفح القرآن الكريم"
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
				children: [
					{
						id: "live",
						label: "نور رمضان لايف",
						sub: "الساعة والعدّادات"
					},
					{
						id: "achievements",
						label: "الإنجازات",
						sub: "الأوسمة والإحصائيات"
					},
					{
						id: "notifications",
						label: "التذكيرات",
						sub: "الجدول والسجل"
					}
				].map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => onNavigate(item.id),
					className: "heritage-card rounded-2xl p-3 text-right hover:border-gold-400/65 transition-colors cursor-pointer space-y-0.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-bold text-burgundy-900 dark:text-cream-50 truncate",
						children: item.label
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-gold-700 dark:text-gold-300 truncate",
						children: item.sub
					})]
				}, item.id))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50",
						children: "تقدّمك الفعلي"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(MiniRing, {
								percent: khatmaPercent,
								label: "الختمة",
								valueText: `${khatmaCompleted} / 30 جزء`
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(MiniRing, {
								percent: azkarPercent,
								label: "الأذكار",
								valueText: `${completedAzkarCount} / ${totalAzkarCount}`
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(MiniRing, {
								percent: taskPercent,
								label: "المهام اليومية",
								valueText: `${doneTasks} / ${totalTasks}`
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(MiniRing, {
								percent: quranSurahProgress,
								label: lastRead ? lastRead.surahName : "القراءة",
								valueText: lastRead ? `آية ${lastRead.ayahNumber}` : "لم تبدأ بعد"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: surahBookmarksCount + ayahBookmarksCount
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75",
								children: "علامات القرآن"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: azkarFavoritesCount + duaFavoritesCount
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75",
								children: "أذكار وأدعية محفوظة"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: hadithFavorites.length
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75",
								children: "أحاديث محفوظة"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: totalTasbihCount
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75",
								children: "تسبيحة مسجلة"
							})] })
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50",
					children: "اختصارات سريعة"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-4 gap-2.5",
					children: [
						{
							id: "quran",
							label: "القرآن الكريم",
							icon: BookOpen
						},
						{
							id: "khatma",
							label: "الختمة",
							icon: BookMarked
						},
						{
							id: "azkar",
							label: "الأذكار",
							icon: MoonStar
						},
						{
							id: "tasks",
							label: "أهداف اليوم",
							icon: SquareCheckBig
						}
					].map((item) => {
						const Icon = item.icon;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate(item.id),
							className: "heritage-card rounded-2xl p-3 min-h-[56px] flex items-center gap-2.5 text-right hover:border-gold-500/60 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4 text-gold-700 dark:text-gold-300 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs font-bold text-burgundy-900 dark:text-cream-50 truncate",
								children: item.label
							})]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50",
						children: "إنجازاتك الشخصية"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums",
						children: [
							unlockedCount,
							" / ",
							achievements.length
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
					children: achievements.map((a) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `heritage-card rounded-2xl p-3.5 flex items-center gap-3 ${a.unlocked ? "border-gold-500/60 dark:border-gold-400/55" : "opacity-75"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${a.unlocked ? "bg-gold-500/20 border-gold-400/60 text-gold-700 dark:text-gold-300" : "bg-cream-200/70 dark:bg-burgundy-800/70 border-gold-600/20 text-brown-700/60 dark:text-cream-200/50"}`,
							children: a.unlocked ? /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-4 h-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
								children: a.title
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums truncate",
								children: a.detail
							})]
						})]
					}, a.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ArchDivider, {}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "سور فتحتها مؤخراً"
						})]
					}), activity.recentSurahs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لم تفتح أي سورة بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: activity.recentSurahs.slice(0, 5).map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onOpenSurah(s.surahNumber, s.ayahNumber),
							className: "w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: s.surahName
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70 tabular-nums",
									children: [
										"آية ",
										s.ayahNumber,
										" · ",
										formatRelativeArabicTime(s.openedAt)
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" })]
						}, s.surahNumber))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Headphones, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "تلاوات استمعت إليها مؤخراً"
						})]
					}), activity.recentRecitations.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لم تشغّل أي تلاوة صوتية بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: activity.recentRecitations.slice(0, 5).map((r) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onOpenSurah(r.surahNumber),
							className: "w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: r.surahName
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70 truncate",
									children: [
										r.reciterName,
										" · ",
										formatRelativeArabicTime(r.playedAt)
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" })]
						}, `${r.surahNumber}-${r.reciterId}`))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MoonStar, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "أذكار تصفّحتها مؤخراً"
						})]
					}), activity.recentAzkar.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لا توجد أذكار مسجلة بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: activity.recentAzkar.slice(0, 5).map((a) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onOpenAzkarCategory(a.category),
							className: "w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: a.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70",
									children: [
										a.categoryLabel,
										" · ",
										formatRelativeArabicTime(a.viewedAt)
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" })]
						}, a.id))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(HandHeart, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "أدعية تصفّحتها مؤخراً"
						})]
					}), activity.recentDuas.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لا توجد أدعية مسجلة بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: activity.recentDuas.slice(0, 5).map((d) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate("duas"),
							className: "w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: d.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70",
									children: [
										d.categoryLabel,
										" · ",
										formatRelativeArabicTime(d.viewedAt)
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" })]
						}, d.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "مهام أنجزتها مؤخراً"
						})]
					}), activity.completedTasks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "علّم أي مهمة كمكتملة ليظهر سجلك هنا."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: activity.completedTasks.slice(0, 6).map((t) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-4 py-3 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-sm font-semibold text-burgundy-900 dark:text-cream-50 truncate",
								children: t.title
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0",
								children: formatRelativeArabicTime(t.completedAt)
							})]
						}, `${t.id}-${t.completedAt}`))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "سجل نشاط اليوم"
						})]
					}), todayLogs.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لا يوجد نشاط مسجّل اليوم بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
						children: todayLogs.slice(0, 6).map((log) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate(log.targetPage),
							className: "w-full px-4 py-3 flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
									children: log.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-brown-700 dark:text-cream-200/70 truncate",
									children: log.detail
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0",
								children: formatRelativeArabicTime(log.timestamp)
							})]
						}, log.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "أقسام استخدمتها مؤخراً"
						})]
					}), activity.recentFeatures.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "تصفّح أقسام الموقع لتظهر هنا لسرعة الوصول."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: activity.recentFeatures.map((f) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate(f.pageId),
							className: "heritage-btn-secondary min-h-[40px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleDot, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: f.label })]
						}, f.pageId))
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "w-4 h-4 text-gold-700 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
								children: "سجل البحث"
							})]
						}), activity.searchHistory.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onClearSearchHistory,
							className: "min-h-[36px] px-2 text-xs font-semibold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مسح" })]
						})]
					}), activity.searchHistory.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75",
						children: "لم تقم بأي عمليات بحث بعد."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: activity.searchHistory.slice(0, 10).map((entry) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onRunSearch(entry),
							className: "heritage-card rounded-xl px-3 min-h-[38px] text-xs font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: entry.query }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-[10px] text-gold-700 dark:text-gold-300 mr-1.5",
								children: ["· ", SEARCH_SCOPE_LABELS[entry.scope]]
							})]
						}, entry.id))
					})]
				})]
			})
		]
	});
}
export { MyRamadanPage };
