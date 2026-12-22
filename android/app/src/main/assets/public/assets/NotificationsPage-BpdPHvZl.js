import { A as MUEZZIN_OPTIONS, C as requestNotificationPermission, D as scheduleNativeAdhanTest, E as isNativeApp, G as Trash2, H as require_jsx_runtime, I as HeritageEmptyState, M as resolveMuezzin, N as formatRelativeArabicTime, R as HeritageSectionBanner, S as getNotificationPermission, T as ensureNativeAdhanPermissions, W as Volume2, _t as createLucideIcon, ct as Clock, dt as CheckCheck, j as downloadPrayerCalendarIcs, mt as Bell, ot as Download, q as Square, tt as Play, vt as require_react, w as showLocalNotification, x as BUILTIN_REMINDERS } from "./index-1edwbOJ2.js";
import { t as Plus } from "./plus-I3u7tq9m.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as LoaderCircle } from "./loader-circle-CM3W4y3c.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellOff = createLucideIcon("bell-off", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
		key: "178tsu"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",
		key: "1hqiys"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BellRing = createLucideIcon("bell-ring", [
	["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}],
	["path", {
		d: "M22 8c0-2.3-.8-4.3-2-6",
		key: "5bb3ad"
	}],
	["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}],
	["path", {
		d: "M4 2C2.8 3.7 2 5.7 2 8",
		key: "tap9e0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarPlus = createLucideIcon("calendar-plus", [
	["path", {
		d: "M16 19h6",
		key: "xwg31i"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["path", {
		d: "M19 16v6",
		key: "tddt3s"
	}],
	["path", {
		d: "M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5",
		key: "1glfrc"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Send = createLucideIcon("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldAlert = createLucideIcon("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]);
// src/components/AdhanSettingsCard.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function AdhanSettingsCard({ settings, prayerData, prayerReminderEnabled, prayerOffsetMinutes, isPlaying, isLoading, isCurrentCached, isCaching, onUpdateSettings, onEnsureExactPrayerReminder, onPreview, onStop, onCacheOffline }) {
	const [cacheNote, setCacheNote] = import_react.useState(null);
	const [icsNote, setIcsNote] = import_react.useState(null);
	const [nativeNote, setNativeNote] = import_react.useState(null);
	const selectedMuezzin = resolveMuezzin(settings);
	const nativeMode = isNativeApp();
	const handleCacheClick = async () => {
		setCacheNote(null);
		const ok = await onCacheOffline();
		setCacheNote(ok ? "تم حفظ صوت المؤذن على جهازك للعمل دون إنترنت." : "تعذّر الحفظ حالياً. تأكد من اتصالك بالإنترنت.");
	};
	const handleNativeTest = async () => {
		setNativeNote(null);
		const ok = await scheduleNativeAdhanTest(settings);
		setNativeNote(ok ? "أقفل الشاشة الآن — سيصلك إشعار الأذان بعد 3 ثوانٍ." : "يرجى السماح بإذن الإشعارات والمنبّهات الدقيقة من إعدادات الهاتف.");
	};
	const handleEnableExactAlarms = async () => {
		const res = await ensureNativeAdhanPermissions(true);
		setNativeNote(res.exactAlarmsGranted ? "تم تفعيل المنبّهات الدقيقة للأذان بنجاح." : "يمكنك تفعيل «المنبّهات والتذكيرات» من إعدادات التطبيق في الهاتف.");
	};
	const handleExportIcs = () => {
		if (!prayerData) return;
		downloadPrayerCalendarIcs(prayerData, 7);
		setIcsNote("تم تحميل ملف مواقيت 7 أيام — افتحه لإضافته لتقويم الهاتف كمنبّه موثوق حتى لو التطبيق مغلق.");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: `heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-4 ${settings.enabled ? "border-gold-500/60 dark:border-gold-400/60" : ""}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-3 min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "w-10 h-10 rounded-xl bg-gold-500/15 dark:bg-gold-400/15 border border-gold-500/40 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-5 h-5" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight",
							children: "صوت المؤذن عند الأذان"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-brown-700 dark:text-cream-200/80 mt-0.5 leading-relaxed",
							children: "تشغيل أذان حقيقي تلقائياً عند دخول وقت الصلاة مع إشعار واهتزاز الهاتف"
						})]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					role: "switch",
					"aria-checked": settings.enabled,
					"aria-label": "تفعيل صوت المؤذن",
					onClick: () => {
						const nextEnabled = !settings.enabled;
						onUpdateSettings({ enabled: nextEnabled });
						if (nextEnabled && (!prayerReminderEnabled || prayerOffsetMinutes !== 0)) onEnsureExactPrayerReminder();
					},
					className: `min-h-[44px] min-w-[64px] px-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer ${settings.enabled ? "heritage-tab-active" : "heritage-card-soft text-brown-700 dark:text-cream-200/75"}`,
					children: settings.enabled ? "مفعّل" : "متوقف"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-1.5 pt-3 border-t border-[var(--border-gold)]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
					htmlFor: "adhan-muezzin-select",
					className: "block text-xs font-bold text-gold-700 dark:text-gold-300",
					children: "اختر صوت المؤذن"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
					id: "adhan-muezzin-select",
					value: settings.muezzinId,
					onChange: (e) => {
						setCacheNote(null);
						onUpdateSettings({ muezzinId: e.target.value });
					},
					className: "w-full min-h-[46px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
					children: MUEZZIN_OPTIONS.map((m) => /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
						value: m.id,
						children: [
							m.name,
							" — ",
							m.subtitle
						]
					}, m.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-bold text-burgundy-900 dark:text-cream-50",
						children: "أذان الفجر المميّز"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-brown-700 dark:text-cream-200/70",
						children: "يتضمّن «الصلاة خير من النوم» عند أذان الفجر فقط"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					role: "switch",
					"aria-checked": settings.useFajrSpecial,
					"aria-label": "أذان الفجر المميز",
					onClick: () => onUpdateSettings({ useFajrSpecial: !settings.useFajrSpecial }),
					className: `min-h-[38px] min-w-[58px] px-2 rounded-xl text-[11px] font-bold border transition-colors shrink-0 cursor-pointer ${settings.useFajrSpecial ? "heritage-tab-active" : "heritage-card-soft text-brown-700 dark:text-cream-200/75"}`,
					children: settings.useFajrSpecial ? "نعم" : "لا"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-1.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between text-xs",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-bold text-gold-700 dark:text-gold-300",
						children: "مستوى صوت الأذان"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "font-bold text-burgundy-900 dark:text-cream-100 tabular-nums",
						children: [Math.round(settings.volume * 100), "%"]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
					type: "range",
					min: 20,
					max: 100,
					step: 5,
					value: Math.round(settings.volume * 100),
					onChange: (e) => onUpdateSettings({ volume: Number(e.target.value) / 100 }),
					"aria-label": "مستوى صوت الأذان",
					className: "w-full accent-[#d4af5a] cursor-pointer"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 flex-wrap",
				children: [isPlaying ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onStop,
					className: "heritage-btn-gold min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Square, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إيقاف التجربة" })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onPreview,
					disabled: isLoading,
					className: "heritage-btn-primary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60",
					children: [isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["تجربة صوت ", selectedMuezzin.name.replace("أذان ", "")] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: handleCacheClick,
					disabled: isCaching || isCurrentCached,
					className: "heritage-btn-secondary min-h-[44px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-80",
					children: [isCaching ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : isCurrentCached ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isCurrentCached ? "محفوظ دون إنترنت" : "حفظ دون إنترنت" })]
				})]
			}),
			cacheNote && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed",
				children: cacheNote
			}),
			nativeMode ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pt-3 border-t border-[var(--border-gold)] space-y-2.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-bold text-gold-700 dark:text-gold-300",
						children: "وضع تطبيق الهاتف الأصلي مفعّل"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-brown-700 dark:text-cream-200/80 leading-relaxed mt-0.5",
						children: "تُجدوَل منبّهات الصلاة تلقائياً في نظام أندرويد لسبعة أيام قادمة وتعمل بصوت المؤذن حتى لو كان التطبيق مغلقاً تماماً."
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: handleNativeTest,
							className: "heritage-btn-primary min-h-[42px] px-3.5 rounded-xl text-xs font-bold cursor-pointer",
							children: "تجربة أذان الخلفية (3 ثوانٍ)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: handleEnableExactAlarms,
							className: "heritage-btn-secondary min-h-[42px] px-3.5 rounded-xl text-xs font-bold cursor-pointer",
							children: "إذن المنبّهات الدقيقة"
						})]
					}),
					nativeNote && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed",
						children: nativeNote
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pt-3 border-t border-[var(--border-gold)] space-y-2",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-between gap-2 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-bold text-burgundy-900 dark:text-cream-50",
								children: "منبّه موثوق حتى لو التطبيق مغلق تماماً"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75 leading-relaxed mt-0.5",
								children: "لضمان التنبيه في الموعد حتى بعد إغلاق التطبيق أو إعادة تشغيل الهاتف، أضف مواقيت 7 أيام إلى تقويم هاتفك بضغطة واحدة."
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleExportIcs,
							disabled: !prayerData,
							className: "heritage-btn-secondary min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarPlus, { className: "w-4 h-4 text-gold-600 dark:text-gold-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تصدير للتقويم" })]
						})]
					}),
					icsNote && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed",
						children: icsNote
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-brown-700/80 dark:text-cream-200/65 leading-relaxed",
						children: "يدعم المشروع جدولة الأذان الأصلي تلقائياً عند بناء نسخة Android APK عبر Capacitor (التعليمات في ملف ANDROID_APK_GUIDE.md)."
					})
				]
			})
		]
	});
}
// src/pages/NotificationsPage.tsx
var OFFSET_OPTIONS = {
	prayer: [
		0,
		5,
		10,
		15
	],
	suhoor: [
		30,
		45,
		60,
		90
	],
	iftar: [
		0,
		5,
		10,
		15,
		30
	]
};
function NotificationsPage({ settings, notifications, prayerData, adhanSettings, adhanIsPlaying, adhanIsLoading, adhanIsCached, adhanIsCaching, onUpdateAdhanSettings, onPreviewAdhan, onStopAdhan, onCacheAdhan, onChangeSettings, onRecordTestNotification, onMarkAllRead, onDismissNotification, onClearHistory, onNavigate }) {
	const [activeTab, setActiveTab] = import_react.useState("reminders");
	const [permission, setPermission] = import_react.useState(() => getNotificationPermission());
	const [statusMessage, setStatusMessage] = import_react.useState(null);
	const [customTitle, setCustomTitle] = import_react.useState("");
	const [customNote, setCustomNote] = import_react.useState("");
	const [customTime, setCustomTime] = import_react.useState("21:00");
	const enabledCount = Object.values(settings.reminders).filter((r) => r.enabled).length + settings.customReminders.filter((c) => c.enabled).length;
	const handleRequestPermission = async () => {
		const res = await requestNotificationPermission();
		setPermission(res);
		if (res === "granted") setStatusMessage("تم تفعيل إذن الإشعارات بنجاح. يمكنك الآن تشغيل التذكيرات التي تناسبك.");
		else if (res === "denied") setStatusMessage("تم رفض إذن الإشعارات في المتصفح. ستظل التذكيرات تُحفظ داخل مركز الإشعارات في التطبيق.");
		else if (res === "unsupported") setStatusMessage("هذا المتصفح لا يدعم إشعارات النظام، لكن التذكيرات ستظهر داخل مركز الإشعارات في التطبيق.");
	};
	const handleTestNotification = async () => {
		const title = "تجربة إشعار — نور رمضان";
		const body = "تم تفعيل الإشعارات بنجاح، وستصلك تذكيراتك المختارة في أوقاتها.";
		const sent = await showLocalNotification({
			title,
			body,
			tag: `noor-test-${Date.now()}`
		});
		onRecordTestNotification(title, body);
		setStatusMessage(sent ? "تم إرسال إشعار تجريبي إلى جهازك وإضافته للسجل." : "تم تسجيل الإشعار التجريبي داخل مركز الإشعارات في التطبيق.");
	};
	const updateReminder = (id, patch) => {
		onChangeSettings({
			...settings,
			reminders: {
				...settings.reminders,
				[id]: {
					...settings.reminders[id],
					...patch
				}
			}
		});
	};
	const handleAddCustom = (e) => {
		e.preventDefault();
		const title = customTitle.trim();
		if (!title) return;
		onChangeSettings({
			...settings,
			customReminders: [{
				id: `cust-${Date.now()}`,
				title,
				note: customNote.trim(),
				time: customTime,
				enabled: true
			}, ...settings.customReminders]
		});
		setCustomTitle("");
		setCustomNote("");
		setCustomTime("21:00");
	};
	const toggleCustom = (id) => {
		onChangeSettings({
			...settings,
			customReminders: settings.customReminders.map((c) => c.id === id ? {
				...c,
				enabled: !c.enabled
			} : c)
		});
	};
	const deleteCustom = (id) => {
		onChangeSettings({
			...settings,
			customReminders: settings.customReminders.filter((c) => c.id !== id)
		});
	};
	const unreadCount = notifications.filter((n) => !n.read).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "minimal",
				title: "مركز الإشعارات والتذكيرات",
				subtitle: "إدارة تذكيرات الصلاة والقرآن والأذكار والسحور والإفطار والمواعيد المخصصة",
				meta: `مفعّلة الآن: ${enabledCount} · السجل: ${notifications.length}`,
				themeClass: "section-banner-prayer",
				icon: BellRing
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-3 islamic-lattice-bg",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "w-10 h-10 rounded-xl bg-gold-500/15 dark:bg-gold-400/15 border border-gold-500/45 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0",
							children: permission === "granted" ? /* @__PURE__ */ import_jsx_runtime.jsx(BellRing, { className: "w-5 h-5" }) : permission === "denied" ? /* @__PURE__ */ import_jsx_runtime.jsx(BellOff, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "w-5 h-5" })
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 space-y-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
								children: permission === "granted" ? "إشعارات المتصفح مفعّلة" : permission === "denied" ? "إذن الإشعارات مرفوض" : permission === "unsupported" ? "إشعارات المتصفح غير مدعومة" : "تفعيل إذن الإشعارات"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed",
								children: permission === "granted" ? "يعمل على متصفحك ويدعم إشعارات Android Chrome أثناء فتح التطبيق أو تثبيته كتطبيق." : permission === "denied" ? "يمكنك السماح بالإشعارات من إعدادات المتصفح في أي وقت. ستستمر التذكيرات في الظهور داخل السجل هنا." : permission === "unsupported" ? "متصفحك الحالي لا يدعم إشعارات النظام؛ ستظل التذكيرات متاحة داخل مركز الإشعارات." : "نستأذنك قبل إرسال أي إشعار. يمكنك تفعيل أو إيقاف كل تذكير على حدة دون تكرار مزعج."
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [permission === "default" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleRequestPermission,
							className: "heritage-btn-gold min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "السماح بالإشعارات" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: handleTestNotification,
							className: "heritage-btn-secondary min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "w-4 h-4 text-gold-600 dark:text-gold-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "اختبار إشعار" })]
						})]
					}),
					statusMessage && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-semibold text-gold-700 dark:text-gold-300 leading-relaxed",
						children: statusMessage
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-3 gap-1.5",
				children: [
					{
						id: "reminders",
						label: "التذكيرات"
					},
					{
						id: "custom",
						label: `مخصصة (${settings.customReminders.length})`
					},
					{
						id: "history",
						label: `السجل (${notifications.length})`
					}
				].map((tab) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setActiveTab(tab.id),
					className: `min-h-[42px] px-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer tabular-nums ${activeTab === tab.id ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: tab.label
				}, tab.id))
			}),
			activeTab === "reminders" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(AdhanSettingsCard, {
					settings: adhanSettings,
					prayerData,
					prayerReminderEnabled: settings.reminders.prayer.enabled,
					prayerOffsetMinutes: settings.reminders.prayer.offsetMinutes,
					isPlaying: adhanIsPlaying,
					isLoading: adhanIsLoading,
					isCurrentCached: adhanIsCached,
					isCaching: adhanIsCaching,
					onUpdateSettings: onUpdateAdhanSettings,
					onEnsureExactPrayerReminder: () => updateReminder("prayer", {
						enabled: true,
						offsetMinutes: 0
					}),
					onPreview: onPreviewAdhan,
					onStop: onStopAdhan,
					onCacheOffline: onCacheAdhan
				}), BUILTIN_REMINDERS.map((meta) => {
					const cfg = settings.reminders[meta.id];
					const isPrayerOffset = meta.mode === "prayer_offset";
					const offsets = meta.id === "prayer" || meta.id === "suhoor" || meta.id === "iftar" ? OFFSET_OPTIONS[meta.id] : [];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: `heritage-card rounded-2xl p-4 space-y-3 transition-colors ${cfg.enabled ? "border-gold-500/55 dark:border-gold-400/50" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight",
									children: meta.label
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-brown-700 dark:text-cream-200/75 mt-0.5 leading-relaxed",
									children: meta.description
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								role: "switch",
								"aria-checked": cfg.enabled,
								"aria-label": meta.label,
								onClick: () => updateReminder(meta.id, { enabled: !cfg.enabled }),
								className: `min-h-[44px] min-w-[64px] px-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer ${cfg.enabled ? "heritage-tab-active" : "heritage-card-soft text-brown-700 dark:text-cream-200/75"}`,
								children: cfg.enabled ? "مفعّل" : "متوقف"
							})]
						}), isPrayerOffset ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-gold-600/15 dark:border-gold-400/15",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs font-semibold text-gold-700 dark:text-gold-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: meta.offsetLabel })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
								"aria-label": meta.offsetLabel,
								value: cfg.offsetMinutes,
								onChange: (e) => updateReminder(meta.id, { offsetMinutes: Number(e.target.value) }),
								className: "min-h-[40px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
								children: offsets.map((min) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: min,
									children: min === 0 ? "عند الأذان مباشرة" : `قبل ${min} دقيقة`
								}, min))
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 pt-2 border-t border-gold-600/15 dark:border-gold-400/15",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs font-semibold text-gold-700 dark:text-gold-300 flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "وقت التذكير اليومي" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "time",
								value: cfg.time,
								onChange: (e) => updateReminder(meta.id, { time: e.target.value }),
								"aria-label": `وقت ${meta.label}`,
								className: "min-h-[40px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 tabular-nums"
							})]
						})]
					}, meta.id);
				})]
			}),
			activeTab === "custom" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleAddCustom,
					className: "heritage-card rounded-2xl p-4 space-y-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "إضافة جدول تذكير مخصّص"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: customTitle,
							onChange: (e) => setCustomTitle(e.target.value),
							placeholder: "عنوان التذكير (مثال: صلاة الضحى، صدقة اليوم)...",
							className: "w-full min-h-[46px] px-3.5 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: customNote,
							onChange: (e) => setCustomNote(e.target.value),
							placeholder: "ملاحظة قصيرة اختيارية...",
							className: "w-full min-h-[44px] px-3.5 rounded-xl heritage-card-soft text-xs text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-4 h-4" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الوقت:" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "time",
										value: customTime,
										onChange: (e) => setCustomTime(e.target.value),
										className: "min-h-[42px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 tabular-nums"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "submit",
								className: "heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إضافة التذكير" })]
							})]
						})
					]
				}), settings.customReminders.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
					icon: Clock,
					title: "لا توجد تذكيرات مخصصة بعد",
					description: "أضف تذكيراتك الخاصة بالأوقات التي تناسب يومك."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-2.5",
					children: settings.customReminders.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `heritage-card rounded-2xl p-4 flex items-center justify-between gap-3 ${item.enabled ? "border-gold-500/50 dark:border-gold-400/50" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate",
								children: item.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/75 tabular-nums truncate",
								children: [item.time, item.note ? ` · ${item.note}` : ""]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => toggleCustom(item.id),
								className: `min-h-[40px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${item.enabled ? "heritage-tab-active" : "heritage-card-soft text-brown-700 dark:text-cream-200"}`,
								children: item.enabled ? "مفعّل" : "متوقف"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => deleteCustom(item.id),
								"aria-label": `حذف ${item.title}`,
								className: "min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700/70 dark:text-cream-200/60 hover:text-burgundy-700 dark:hover:text-gold-300 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" })
							})]
						})]
					}, item.id))
				})]
			}),
			activeTab === "history" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [notifications.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onMarkAllRead,
						disabled: unreadCount === 0,
						className: "min-h-[40px] px-3 rounded-xl text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CheckCheck, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحديد الكل كمقروء" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onClearHistory,
						className: "min-h-[40px] px-3 rounded-xl text-xs font-semibold text-brown-700 dark:text-cream-200/75 inline-flex items-center gap-1 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مسح السجل" })]
					})]
				}), notifications.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageEmptyState, {
					icon: Bell,
					title: "سجل الإشعارات فارغ",
					description: "عند وصول أي تذكير أو تحقيق إنجاز حقيقي سيظهر هنا تلقائياً."
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-2.5",
					children: notifications.map((n) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
						className: `heritage-card rounded-2xl p-4 space-y-1.5 ${n.read ? "opacity-80" : "border-gold-500/55 dark:border-gold-400/55"}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-[11px] font-bold text-gold-700 dark:text-gold-300 tabular-nums",
										children: [formatRelativeArabicTime(n.createdAt), !n.read && " · جديد"]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
										children: n.title
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => onDismissNotification(n.id),
									"aria-label": "حذف الإشعار",
									className: "min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-brown-700/65 dark:text-cream-200/55 cursor-pointer shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" })
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed",
								children: n.body
							}),
							n.targetPage && n.targetPage !== "notifications" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate(n.targetPage),
								className: "pt-1 text-xs font-bold text-gold-700 dark:text-gold-300 cursor-pointer",
								children: "الانتقال إلى القسم"
							})
						]
					}, n.id))
				})]
			})
		]
	});
}
export { NotificationsPage };
