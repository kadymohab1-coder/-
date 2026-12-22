import { F as PWAInstallButton, G as Trash2, H as require_jsx_runtime, K as Sun, R as HeritageSectionBanner, U as X, Z as Settings, _t as createLucideIcon, d as CALCULATION_METHODS, mt as Bell, nt as Moon, ut as ChevronLeft, vt as require_react } from "./index-1edwbOJ2.js";
import { n as CloudDownload, t as CloudUpload } from "./cloud-upload-DtkXlWxE.js";
import { t as LoaderCircle } from "./loader-circle-CM3W4y3c.js";
import { t as CountryCitySelector } from "./CountryCitySelector-B6CfHOm0.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Copy } from "./copy-jFNPciqf.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ExternalLink = createLucideIcon("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Image = createLucideIcon("image", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		ry: "2",
		key: "1m3agn"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Link2 = createLucideIcon("link-2", [
	["path", {
		d: "M9 17H7A5 5 0 0 1 7 7h2",
		key: "8i5ue5"
	}],
	["path", {
		d: "M15 7h2a5 5 0 1 1 0 10h-2",
		key: "1b9ql8"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "12",
		y2: "12",
		key: "1jonct"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogIn = createLucideIcon("log-in", [
	["path", {
		d: "m10 17 5-5-5-5",
		key: "1bsop3"
	}],
	["path", {
		d: "M15 12H3",
		key: "6jk70r"
	}],
	["path", {
		d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",
		key: "u53s6r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LogOut = createLucideIcon("log-out", [
	["path", {
		d: "m16 17 5-5-5-5",
		key: "1bji2h"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserRound = createLucideIcon("user-round", [["circle", {
	cx: "12",
	cy: "8",
	r: "5",
	key: "1hypcn"
}], ["path", {
	d: "M20 21a8 8 0 0 0-16 0",
	key: "rfgkzh"
}]]);
// src/components/AccountSyncCard.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function AccountSyncCard({ user, authReady, lastSyncedAt, syncing, syncMessage, onSignIn, onSignOut, onPushSync, onPullSync }) {
	const [busyAuth, setBusyAuth] = import_react.useState(false);
	const handleSignIn = async () => {
		setBusyAuth(true);
		try {
			await onSignIn();
		} finally {
			setBusyAuth(false);
		}
	};
	const handleSignOut = async () => {
		setBusyAuth(true);
		try {
			await onSignOut();
		} finally {
			setBusyAuth(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "heritage-card rounded-2xl p-4 sm:p-5 space-y-3.5 islamic-lattice-bg",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
					children: "الحساب والمزامنة السحابية"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-brown-700 dark:text-cream-200/80",
					children: user ? "بياناتك محفوظة ويمكنك مزامنتها بين أجهزتك" : "سجّل الدخول لحفظ علامات القرآن والختمة والمفضلة عبر أجهزتك"
				})] }), user?.photoURL ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: user.photoURL,
					alt: user.displayName || "صورة الحساب",
					referrerPolicy: "no-referrer",
					className: "w-11 h-11 rounded-full border border-gold-400/50 object-cover shrink-0"
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "w-11 h-11 rounded-full bg-cream-200 dark:bg-burgundy-800 border border-gold-400/35 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(UserRound, { className: "w-5 h-5" })
				})]
			}),
			!authReady ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 text-xs text-brown-700 dark:text-cream-200/75 py-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin text-gold-500" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "جاري التحقق من حالة الحساب..." })]
			}) : user ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl p-3 heritage-card-soft text-xs space-y-0.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "font-bold text-burgundy-900 dark:text-cream-50",
								children: user.displayName || "مستخدم نور رمضان"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-brown-700 dark:text-cream-200/75",
								dir: "ltr",
								children: user.email
							}),
							lastSyncedAt && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-gold-700 dark:text-gold-300 pt-1 tabular-nums",
								children: ["آخر مزامنة: ", new Date(lastSyncedAt).toLocaleString("ar", {
									dateStyle: "medium",
									timeStyle: "short"
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onPushSync,
							disabled: syncing,
							className: "heritage-btn-primary min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
							children: [syncing ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(CloudUpload, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "رفع البيانات" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onPullSync,
							disabled: syncing,
							className: "heritage-btn-secondary min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CloudDownload, { className: "w-4 h-4 text-gold-600 dark:text-gold-400" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "استرجاع البيانات" })]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: handleSignOut,
						disabled: busyAuth,
						className: "heritage-btn-secondary w-full min-h-[44px] px-4 rounded-xl text-xs font-bold text-burgundy-800 dark:text-gold-300 inline-flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تسجيل الخروج" })]
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				onClick: handleSignIn,
				disabled: busyAuth,
				className: "heritage-btn-primary w-full min-h-[46px] px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer",
				children: [busyAuth ? /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(LogIn, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تسجيل الدخول بحساب Google" })]
			}),
			syncMessage && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] font-semibold text-gold-700 dark:text-gold-300",
				children: syncMessage
			})
		]
	});
}
// src/components/OwnerPromoGallery.tsx
var READY_POSTERS = [
	{
		id: "showcase",
		title: "بوست مجمع (3 شاشات حقيقية من الموقع)",
		usage: "أفضل صورة للترويج على فيسبوك — تجمع الرئيسية والقرآن والعشر الأواخر مع اسم الموقع",
		src: "/promo/fb-showcase-3screens.jpg",
		isWide: true,
		caption: "نور رمضان | رفيقك إلى الطاعة والخير\n\nموقع عربي متكامل يجمع كل ما تحتاجه في رمضان في مكان واحد:\nالقرآن الكريم كامل مع التلاوة والبحث\nخطط الختمة والأجزاء الثلاثون\nالأذكار الصحيحة والمسبحة الإلكترونية\nالأحاديث والأدعية المأثورة\nمواقيت الصلاة والإمساكية حسب مدينتك\nقسم العشر الأواخر وليلة القدر\n\nشاركه ليستفيد الجميع — الدال على الخير كفاعله\nتصميم وتطوير: مهاب إبراهيم | MOHAB IBRAHIM"
	},
	{
		id: "cover",
		title: "غلاف صفحة فيسبوك (16:9)",
		usage: "جاهز باسم نور رمضان وتوقيعك",
		src: "/promo/fb-cover-branded.jpg",
		isWide: true
	},
	{
		id: "post",
		title: "منشور رئيسي (1:1)",
		usage: "مربع جاهز للفيد على فيسبوك وإنستجرام",
		src: "/promo/fb-post-branded.jpg",
		caption: "خلي يومك في رمضان منظم وأقرب إلى الله مع موقع «نور رمضان»\n\nحافظ على صلاتك، وأكثر من الاستغفار والصلاة على النبي ﷺ، وحافظ على طيب كلامك.\n\nتصميم وتطوير: مهاب إبراهيم | MOHAB IBRAHIM"
	},
	{
		id: "features",
		title: "منشور المميزات (4:3)",
		usage: "عرض فاخر لكل أقسام الموقع",
		src: "/promo/fb-features-branded.jpg"
	},
	{
		id: "story",
		title: "ستوري / ريلز (9:16)",
		usage: "مناسب لستوري فيسبوك وإنستجرام وواتساب",
		src: "/promo/fb-story-branded.jpg"
	}
];
var REAL_SHOTS = [
	{
		id: "home-desktop",
		title: "الرئيسية — كمبيوتر",
		usage: "لقطة حقيقية لشكل الموقع على الشاشات الكبيرة",
		src: "/promo/home-desktop.jpg",
		isWide: true
	},
	{
		id: "home-mobile",
		title: "الرئيسية — موبايل",
		usage: "واجهة الموقع الرئيسية ومواقيت الصلاة",
		src: "/promo/home-mobile.jpg"
	},
	{
		id: "quran-mobile",
		title: "القرآن الكريم",
		usage: "السور والبحث والأجزاء والمحفوظات",
		src: "/promo/quran-mobile.jpg"
	},
	{
		id: "azkar-mobile",
		title: "الأذكار اليومية",
		usage: "عدّاد تفاعلي وتذكير الاستغفار والصلاة على النبي ﷺ",
		src: "/promo/azkar-mobile.jpg"
	},
	{
		id: "prayer-mobile",
		title: "مواقيت الصلاة",
		usage: "العدّ التنازلي وتذكير المحافظة على الصلاة",
		src: "/promo/prayer-mobile.jpg"
	},
	{
		id: "last-ten-mobile",
		title: "العشر الأواخر",
		usage: "المخطط الليلي الكحلي المرصّع بالنجوم",
		src: "/promo/last-ten-mobile.jpg"
	}
];
function OwnerPromoGallery() {
	const [open, setOpen] = import_react.useState(false);
	const [tab, setTab] = import_react.useState("ready");
	const [copiedId, setCopiedId] = import_react.useState(null);
	const items = tab === "ready" ? READY_POSTERS : REAL_SHOTS;
	const copyText = async (id, text) => {
		try {
			await navigator.clipboard.writeText(text);
			setCopiedId(id);
			window.setTimeout(() => setCopiedId(null), 1800);
		} catch {}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		onClick: () => setOpen(true),
		className: "w-full min-h-[44px] px-4 rounded-xl heritage-btn-gold text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فتح الصور الجاهزة ولقطات الموقع الحقيقية" })]
	}), open && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "صور الترويج لفيسبوك",
		onClick: () => setOpen(false),
		className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			onClick: (e) => e.stopPropagation(),
			className: "heritage-card-elevated rounded-3xl border border-gold-400/50 w-full max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 shadow-2xl",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50",
							children: "الصور الجاهزة للنشر على فيسبوك"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed",
							children: "لحفظ أي صورة مباشرة: اضغط **«فتح الصورة بالحجم الكامل»** ثم اضغط مطوّلاً على الصورة (أو كليك يمين ← حفظ الصورة)."
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						"aria-label": "إغلاق المعرض",
						onClick: () => setOpen(false),
						className: "min-h-[40px] min-w-[40px] rounded-xl heritage-card-soft flex items-center justify-center text-burgundy-900 dark:text-cream-100 shrink-0 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setTab("ready"),
						className: `min-h-[42px] px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${tab === "ready" ? "heritage-tab-active" : "heritage-btn-secondary"}`,
						children: "تصميمات جاهزة بالنص (5)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setTab("real"),
						className: `min-h-[42px] px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${tab === "real" ? "heritage-tab-active" : "heritage-btn-secondary"}`,
						children: "لقطات حقيقية من الموقع (6)"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: items.map((item) => {
						const fullUrl = typeof window !== "undefined" ? `${window.location.origin}${item.src}` : item.src;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
							className: `heritage-card-soft rounded-2xl p-3 space-y-2.5 flex flex-col ${item.isWide ? "sm:col-span-2" : ""}`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
										children: item.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] text-brown-700 dark:text-cream-200/75",
										children: item.usage
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "rounded-xl overflow-hidden bg-burgundy-950 border border-gold-600/25 dark:border-gold-400/25",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: item.src,
										alt: item.title,
										referrerPolicy: "no-referrer",
										className: "w-full h-auto max-h-[420px] object-contain mx-auto"
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 flex-wrap mt-auto",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: item.src,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "flex-1 min-w-[140px] min-h-[38px] px-3 rounded-xl heritage-btn-gold text-[11px] font-bold inline-flex items-center justify-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "فتح الصورة بالحجم الكامل" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => void copyText(`url-${item.id}`, fullUrl),
											className: "min-h-[38px] px-3 rounded-xl heritage-btn-secondary text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer",
											children: [copiedId === `url-${item.id}` ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Link2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === `url-${item.id}` ? "تم نسخ الرابط" : "نسخ الرابط" })]
										}),
										item.caption && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => void copyText(`cap-${item.id}`, item.caption ?? ""),
											className: "min-h-[38px] px-3 rounded-xl heritage-btn-secondary text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer",
											children: [copiedId === `cap-${item.id}` ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-gold-600 dark:text-gold-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copiedId === `cap-${item.id}` ? "تم النسخ" : "نسخ البوست" })]
										})
									]
								})
							]
						}, item.id);
					})
				})
			]
		})
	})] });
}
// src/pages/SettingsPage.tsx
var APP_MEDALLION_URL = "/assets/aistudio/1797734998683_4378cd5c.jpg";
function SettingsPage({ theme, onToggleTheme, fontSize, onChangeFontSize, selectedCityId, onSelectCity, methodId, onSelectMethod, onClearLocalData, user, authReady, lastSyncedAt, syncing, syncMessage, onSignIn, onSignOut, onPushSync, onPullSync, onOpenNotifications, isOwner = false }) {
	const [confirmClear, setConfirmClear] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 pb-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "minimal",
				title: "الإعدادات والحساب",
				subtitle: "إدارة حسابك ومظهر التطبيق وإعدادات المواقيت",
				themeClass: "section-banner-settings",
				icon: Settings
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5",
					children: "الحساب والتطبيق"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(AccountSyncCard, {
						user,
						authReady,
						lastSyncedAt,
						syncing,
						syncMessage,
						onSignIn,
						onSignOut,
						onPushSync,
						onPullSync
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
						children: [onOpenNotifications && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onOpenNotifications,
							className: "w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right hover:bg-cream-200/40 dark:hover:bg-white/[0.03] transition-colors cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "w-9 h-9 rounded-xl heritage-card-soft flex items-center justify-center text-gold-600 dark:text-gold-300 shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "w-4 h-4" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
										children: "الإشعارات والتذكيرات"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-[11px] text-brown-700 dark:text-cream-200/70 truncate",
										children: "تنبيهات الصلاة والأذكار والقرآن والسحور والإفطار"
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "w-4 h-4 text-brown-700/60 dark:text-cream-200/50 shrink-0" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "px-4 py-3.5 space-y-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
								children: "تثبيت التطبيق على الهاتف"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[11px] text-brown-700 dark:text-cream-200/70 mt-0.5",
								children: "للوصول السريع والمحتوى المحفوظ دون إنترنت"
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx(PWAInstallButton, { compact: true })]
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5",
					children: "المظهر والقراءة"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 space-y-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
								children: "وضع الألوان"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-1.5 p-1 rounded-xl heritage-card-soft",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										if (theme !== "dark") onToggleTheme();
									},
									className: `min-h-[42px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${theme === "dark" ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Moon, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الوضع الليلي" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => {
										if (theme !== "light") onToggleTheme();
									},
									className: `min-h-[42px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${theme === "light" ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sun, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "الوضع النهاري" })]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-4 space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
										children: "حجم خط المصحف"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums",
										children: [fontSize, " px"]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "range",
									min: 20,
									max: 38,
									step: 2,
									value: fontSize,
									onChange: (e) => onChangeFontSize(Number(e.target.value)),
									className: "w-full accent-[#2563eb] cursor-pointer",
									"aria-label": "حجم خط القراءة"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-display text-burgundy-900 dark:text-cream-100 leading-relaxed pt-1 text-center heritage-card-soft rounded-xl py-2.5 px-3",
									style: { fontSize: `${fontSize}px` },
									children: "رَمَضَانُ شَهْرُ الْخَيْرِ وَالْبَرَكَةِ"
								})
							]
						}),
						isOwner && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "p-4",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(OwnerPromoGallery, {})
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5",
					children: "المواقيت والموقع"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "heritage-card rounded-2xl p-4 space-y-3.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CountryCitySelector, {
						idPrefix: "settings",
						selectedCityId,
						onSelectCity,
						minHeightClass: "min-h-[46px]"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-3 border-t border-[var(--border-gold)]",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "settings-method",
							className: "block text-xs font-bold text-gold-700 dark:text-gold-300 mb-1.5",
							children: "طريقة حساب المواقيت"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
							id: "settings-method",
							value: methodId,
							onChange: (e) => onSelectMethod(Number(e.target.value)),
							className: "w-full min-h-[46px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer",
							children: CALCULATION_METHODS.map((m) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: m.id,
								children: m.label
							}, m.id))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5",
					children: "البيانات"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "heritage-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold text-burgundy-900 dark:text-cream-50",
							children: "مسح البيانات المحلية"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-brown-700 dark:text-cream-200/75 leading-relaxed mt-0.5",
							children: "يمسح النسخة المحفوظة على هذا الجهاز فقط دون حذف بياناتك السحابية."
						})]
					}), !confirmClear ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setConfirmClear(true),
						className: "min-h-[42px] px-4 rounded-xl heritage-card-soft border border-red-500/30 text-xs font-bold text-red-700 dark:text-red-300 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مسح محلي" })]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								onClearLocalData();
								setConfirmClear(false);
							},
							className: "min-h-[42px] px-4 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap",
							children: "تأكيد"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setConfirmClear(false),
							className: "min-h-[42px] px-3.5 rounded-xl heritage-card-soft text-burgundy-900 dark:text-cream-100 text-xs font-bold cursor-pointer whitespace-nowrap",
							children: "إلغاء"
						})]
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "flex items-center gap-3.5 px-2 pt-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: APP_MEDALLION_URL,
					alt: "شعار نور رمضان الرسمي",
					className: "w-12 h-12 rounded-xl object-cover border border-[var(--border-gold-strong)] shrink-0"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "font-display text-base font-bold text-burgundy-900 dark:text-cream-50 leading-tight",
						children: "نور رمضان"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-brown-700 dark:text-cream-200/75 leading-snug mt-0.5",
						children: "القرآن الكريم · الختمة · الأذكار · المسبحة · الأحاديث · الأدعية · المواقيت"
					})]
				})]
			})
		]
	});
}
export { SettingsPage };
