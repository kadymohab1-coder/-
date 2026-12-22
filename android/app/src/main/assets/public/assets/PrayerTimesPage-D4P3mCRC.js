import { $ as RefreshCw, H as require_jsx_runtime, K as Sun, L as HeritageLoader, R as HeritageSectionBanner, _t as createLucideIcon, a as getCountdownToTime, c as getNextPrayer, ct as Clock, d as CALCULATION_METHODS, f as CITIES, l as HeartReminderStrip, n as PRAYER_ORDER, nt as Moon, r as formatToArabic12h, t as PRAYER_LABELS, vt as require_react } from "./index-1edwbOJ2.js";
import { n as Sunrise, r as CalendarDays, t as Sunset } from "./sunset-D1FAiCsr.js";
import { t as LoaderCircle } from "./loader-circle-CM3W4y3c.js";
import { t as CountryCitySelector } from "./CountryCitySelector-B6CfHOm0.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LocateFixed = createLucideIcon("locate-fixed", [
	["line", {
		x1: "2",
		x2: "5",
		y1: "12",
		y2: "12",
		key: "bvdh0s"
	}],
	["line", {
		x1: "19",
		x2: "22",
		y1: "12",
		y2: "12",
		key: "1tbv5k"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "2",
		y2: "5",
		key: "11lu5j"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "19",
		y2: "22",
		key: "x3vr5v"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "7",
		key: "fim9np"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]
]);
// src/pages/PrayerTimesPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function PrayerTimesPage({ selectedCityId, onSelectCity, methodId, onSelectMethod, geoCoords, onUseGeoLocation, geoStatus, geoLoading, onClearGeoLocation, prayerData, loading, error, onRetry }) {
	const [activeTab, setActiveTab] = import_react.useState("today");
	const [now, setNow] = import_react.useState(() => /* @__PURE__ */ new Date());
	const [calendarRows, setCalendarRows] = import_react.useState([]);
	const [calendarLoading, setCalendarLoading] = import_react.useState(false);
	const [calendarError, setCalendarError] = import_react.useState(null);
	import_react.useEffect(() => {
		const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(timer);
	}, []);
	const fetchCalendar = async () => {
		setCalendarLoading(true);
		setCalendarError(null);
		const today = /* @__PURE__ */ new Date();
		const year = today.getFullYear();
		const month = today.getMonth() + 1;
		const todayDate = today.getDate();
		try {
			let url = "";
			if (geoCoords) url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${geoCoords.latitude}&longitude=${geoCoords.longitude}&method=${methodId}`;
			else {
				const cityObj = CITIES.find((c) => c.id === selectedCityId) ?? CITIES[0];
				url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(cityObj.city)}&country=${encodeURIComponent(cityObj.country)}&method=${methodId}`;
			}
			const res = await fetch(url);
			if (!res.ok) throw new Error("تعذّر جلب التقويم");
			const json = await res.json();
			const rows = (Array.isArray(json?.data) ? json.data : []).map((entry) => ({
				dayNumber: Number(entry.date.gregorian.day),
				hijriDay: entry.date.hijri.day,
				hijriMonthAr: entry.date.hijri.month?.ar ?? "",
				gregorianReadable: entry.date.readable,
				weekdayAr: entry.date.hijri.weekday?.ar ?? "",
				fajr: entry.timings.Fajr,
				sunrise: entry.timings.Sunrise,
				dhuhr: entry.timings.Dhuhr,
				asr: entry.timings.Asr,
				maghrib: entry.timings.Maghrib,
				isha: entry.timings.Isha,
				isToday: Number(entry.date.gregorian.day) === todayDate
			}));
			setCalendarRows(rows);
		} catch {
			setCalendarError("تعذّر تحميل الإمساكية والتقويم الشهري حالياً. أعد المحاولة لاحقاً.");
		} finally {
			setCalendarLoading(false);
		}
	};
	import_react.useEffect(() => {
		if (activeTab === "calendar") fetchCalendar();
	}, [
		activeTab,
		selectedCityId,
		methodId,
		geoCoords
	]);
	const nextPrayer = prayerData ? getNextPrayer(prayerData.timings, now) : null;
	const iftarCountdown = prayerData ? getCountdownToTime(prayerData.timings.Maghrib, now) : null;
	const suhoorCountdown = prayerData ? getCountdownToTime(prayerData.timings.Fajr, now) : null;
	const nextPrayerCountdown = nextPrayer ? getCountdownToTime(nextPrayer.time, now) : null;
	const parseMinutes = (hhmm) => {
		if (!hhmm) return null;
		const m = hhmm.match(/(\d{1,2}):(\d{2})/);
		if (!m) return null;
		return Number(m[1]) * 60 + Number(m[2]);
	};
	const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
	const fajrMin = parseMinutes(prayerData?.timings.Fajr);
	const maghribMin = parseMinutes(prayerData?.timings.Maghrib);
	const isDaytime = fajrMin !== null && maghribMin !== null && nowMinutes >= fajrMin && nowMinutes <= maghribMin;
	const solarProgress = fajrMin !== null && maghribMin !== null && maghribMin > fajrMin ? Math.max(0, Math.min(1, (nowMinutes - fajrMin) / (maghribMin - fajrMin))) : 0;
	const arcAngle = Math.PI - solarProgress * Math.PI;
	const sunX = 160 + Math.cos(arcAngle) * 124;
	const sunY = 128 - Math.sin(arcAngle) * 102;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				title: "مواقيت الصلاة والإمساكية",
				subtitle: prayerData ? `${prayerData.cityLabel} · ${prayerData.hijriDate}` : "اختر مدينتك أو فعّل تحديد الموقع التلقائي",
				themeClass: "section-banner-prayer",
				icon: Clock
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(HeartReminderStrip, {
				reminderKey: "prayer",
				label: "تذكير الصلاة"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setActiveTab("today"),
					className: `min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${activeTab === "today" ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مواقيت اليوم" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setActiveTab("calendar"),
					className: `min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${activeTab === "calendar" ? "heritage-tab-active" : "heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الإمساكية والتقويم" })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "heritage-card rounded-2xl p-4 space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onUseGeoLocation,
							disabled: geoLoading,
							className: `min-h-[42px] px-3.5 rounded-xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer ${geoCoords ? "bg-gold-500/20 text-gold-700 dark:text-gold-300 border-gold-500/60" : "bg-burgundy-800 text-gold-300 border-gold-400/50"}`,
							children: [geoLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(LocateFixed, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: geoCoords ? "تم تحديد موقعك تلقائياً" : "تحديد الموقع تلقائياً" })]
						}), geoCoords && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onClearGeoLocation,
							className: "min-h-[42px] px-3 rounded-xl heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-200 cursor-pointer",
							children: "اختيار مدينة يدوياً"
						})]
					}),
					geoStatus && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-gold-700 dark:text-gold-300",
						children: geoStatus
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CountryCitySelector, {
							idPrefix: "prayer",
							selectedCityId,
							onSelectCity: (cityId) => {
								onClearGeoLocation();
								onSelectCity(cityId);
							}
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "method-select",
							className: "block text-xs font-bold text-gold-700 dark:text-gold-300 mb-1",
							children: "طريقة الحساب"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
							id: "method-select",
							value: methodId,
							onChange: (e) => onSelectMethod(Number(e.target.value)),
							className: "w-full min-h-[44px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
							children: CALCULATION_METHODS.map((m) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: m.id,
								children: m.label
							}, m.id))
						})] })]
					})
				]
			}),
			activeTab === "today" ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [prayerData && nextPrayer && nextPrayerCountdown && iftarCountdown && suhoorCountdown && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#17214d] via-[#2c2246] to-[#632f22] border border-gold-300/40 p-5 sm:p-6 text-center shadow-xl",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "max-w-[320px] mx-auto -mt-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
							viewBox: "0 0 320 144",
							className: "w-full h-auto",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
									id: "dawnArcGrad",
									x1: "0",
									y1: "0",
									x2: "320",
									y2: "0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "0%",
											stopColor: "#60a5fa",
											stopOpacity: "0.65"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "50%",
											stopColor: "#fdba74",
											stopOpacity: "0.95"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
											offset: "100%",
											stopColor: "#fb923c",
											stopOpacity: "0.9"
										})
									]
								}) }),
								/* @__PURE__ */ import_jsx_runtime.jsx("line", {
									x1: "20",
									y1: "128",
									x2: "300",
									y2: "128",
									stroke: "rgba(255,255,255,0.18)",
									strokeWidth: "1.5"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("path", {
									d: "M 36 128 A 124 102 0 0 1 284 128",
									fill: "none",
									stroke: "rgba(255,255,255,0.16)",
									strokeWidth: "3",
									strokeDasharray: "6 6"
								}),
								isDaytime && /* @__PURE__ */ import_jsx_runtime.jsx("path", {
									d: `M 36 128 A 124 102 0 0 1 ${sunX.toFixed(1)} ${sunY.toFixed(1)}`,
									fill: "none",
									stroke: "url(#dawnArcGrad)",
									strokeWidth: "4",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
									cx: isDaytime ? sunX : 160,
									cy: isDaytime ? sunY : 36,
									r: "11",
									fill: isDaytime ? "#fdba74" : "#cbd5e1",
									opacity: "0.28"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
									cx: isDaytime ? sunX : 160,
									cy: isDaytime ? sunY : 36,
									r: "6",
									fill: isDaytime ? "#ffedd5" : "#e2e8f0"
								})
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between text-[11px] font-semibold text-orange-100/85 px-2 -mt-2 tabular-nums",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunrise, { className: "w-3.5 h-3.5 text-sky-300" }), formatToArabic12h(prayerData.timings.Fajr)]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1",
									children: [isDaytime ? /* @__PURE__ */ import_jsx_runtime.jsx(Sun, { className: "w-3.5 h-3.5 text-orange-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Moon, { className: "w-3.5 h-3.5 text-indigo-200" }), isDaytime ? "مسار النهار" : "سكون الليل"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunset, { className: "w-3.5 h-3.5 text-orange-300" }), formatToArabic12h(prayerData.timings.Maghrib)]
								})
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-semibold text-orange-200/90",
								children: "الصلاة القادمة"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-3xl sm:text-4xl font-bold text-white",
								children: nextPrayer.label
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm font-semibold text-orange-100/85 tabular-nums",
								children: ["موعد الأذان ", formatToArabic12h(nextPrayer.time)]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								dir: "ltr",
								className: "text-4xl sm:text-5xl font-bold text-orange-200 pt-2 tabular-nums tracking-wider",
								children: nextPrayerCountdown.formatted
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl p-4 text-center space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunset, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: iftarCountdown.passedToday ? "إفطار الغد" : "متبقي للإفطار" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								dir: "ltr",
								className: "text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: iftarCountdown.formatted
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
								children: ["المغرب ", formatToArabic12h(prayerData.timings.Maghrib)]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl p-4 text-center space-y-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sunrise, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: suhoorCountdown.passedToday ? "فجر الغد" : "متبقي للفجر" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								dir: "ltr",
								className: "text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums",
								children: suhoorCountdown.formatted
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums",
								children: ["الفجر ", formatToArabic12h(prayerData.timings.Fajr)]
							})
						]
					})]
				})]
			}), loading && !prayerData ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-2.5",
				children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-14 rounded-2xl heritage-card animate-pulse opacity-70" }, i))
			}) : error ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "heritage-card rounded-2xl p-6 text-center space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-burgundy-900 dark:text-cream-100",
					children: error
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onRetry,
					className: "min-h-[44px] px-5 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold inline-flex items-center gap-2 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة المحاولة" })]
				})]
			}) : prayerData ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden",
				children: PRAYER_ORDER.map((key) => {
					const isNext = nextPrayer?.key === key;
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `flex items-center justify-between px-4 sm:px-5 min-h-[58px] transition-colors ${isNext ? "bg-gold-500/15 dark:bg-burgundy-800/85 text-gold-700 dark:text-gold-300" : "text-burgundy-900 dark:text-cream-100"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-display text-xl font-bold",
								children: PRAYER_LABELS[key]
							}), isNext && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] font-bold",
								children: "· القادمة"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-base font-bold tabular-nums",
							children: formatToArabic12h(prayerData.timings[key])
						})]
					}, key);
				})
			}) : null] }) : /* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "space-y-3",
				children: calendarLoading ? /* @__PURE__ */ import_jsx_runtime.jsx(HeritageLoader, { label: "جاري تحميل الإمساكية الشهرية..." }) : calendarError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "heritage-card rounded-2xl p-6 text-center space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-burgundy-900 dark:text-cream-100",
						children: calendarError
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: fetchCalendar,
						className: "heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "إعادة المحاولة" })]
					})]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "heritage-card rounded-2xl overflow-x-auto",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
						className: "w-full text-right text-xs min-w-[460px]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", {
							className: "bg-cream-200/70 dark:bg-burgundy-900 text-gold-700 dark:text-gold-300",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-3 font-bold",
									children: "اليوم / الهجري"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-2 font-bold",
									children: "الفجر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-2 font-bold",
									children: "الظهر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-2 font-bold",
									children: "العصر"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-2 font-bold",
									children: "المغرب"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("th", {
									className: "py-3 px-2 font-bold",
									children: "العشاء"
								})
							] })
						}), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
							className: "divide-y divide-gold-600/15 dark:divide-gold-400/15",
							children: calendarRows.map((row) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
								className: row.isToday ? "bg-gold-500/20 dark:bg-burgundy-800 font-bold text-burgundy-900 dark:text-gold-300" : "text-burgundy-900 dark:text-cream-100",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("td", {
										className: "py-2.5 px-3 whitespace-nowrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
											row.hijriDay,
											" ",
											row.hijriMonthAr,
											row.isToday && " · اليوم"
										] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-[10px] opacity-70 tabular-nums",
											children: [
												row.weekdayAr,
												" · ",
												row.dayNumber
											]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 tabular-nums whitespace-nowrap",
										children: formatToArabic12h(row.fajr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 tabular-nums whitespace-nowrap",
										children: formatToArabic12h(row.dhuhr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 tabular-nums whitespace-nowrap",
										children: formatToArabic12h(row.asr)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 tabular-nums whitespace-nowrap font-bold",
										children: formatToArabic12h(row.maghrib)
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("td", {
										className: "py-2.5 px-2 tabular-nums whitespace-nowrap",
										children: formatToArabic12h(row.isha)
									})
								]
							}, row.dayNumber))
						})]
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] text-center text-brown-700 dark:text-cream-200/70 leading-relaxed",
				children: "هذه المواقيت محسوبة فلكياً وفق الموقع وطريقة الحساب المختارة، وقد تختلف بدقيقة أو دقيقتين عن التقويم المحلي."
			})
		]
	});
}
export { PrayerTimesPage };
