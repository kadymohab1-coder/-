import { H as require_jsx_runtime, R as HeritageSectionBanner, _t as createLucideIcon, gt as ArrowRight, vt as require_react, z as ArchDivider } from "./index-1edwbOJ2.js";
import { t as Database } from "./database-DZiIebg4.js";
import { t as Globe } from "./globe-int0XkNK.js";
import { t as Lock } from "./lock-wHpmB8Aj.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Cookie = createLucideIcon("cookie", [
	["path", {
		d: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5",
		key: "laymnq"
	}],
	["path", {
		d: "M8.5 8.5v.01",
		key: "ue8clq"
	}],
	["path", {
		d: "M16 15.5v.01",
		key: "14dtrp"
	}],
	["path", {
		d: "M12 12v.01",
		key: "u5ubse"
	}],
	["path", {
		d: "M11 17v.01",
		key: "1hyl5a"
	}],
	["path", {
		d: "M7 14v.01",
		key: "uct60s"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Mail = createLucideIcon("mail", [["path", {
	d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
	key: "132q7q"
}], ["rect", {
	x: "2",
	y: "4",
	width: "20",
	height: "16",
	rx: "2",
	key: "izxlao"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var UserCheck = createLucideIcon("user-check", [
	["path", {
		d: "m16 11 2 2 4-4",
		key: "9rsbq5"
	}],
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]);
// src/pages/PrivacyPolicyPage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var SITE_URL = "https://noor-ramadan.ai.studio/";
var UPDATED_AR = "21 ديسمبر 2026";
var UPDATED_EN = "December 21, 2026";
function PrivacyPolicyPage({ onBackHome }) {
	const [langView, setLangView] = import_react.useState("both");
	const showArabic = langView === "both" || langView === "ar";
	const showEnglish = langView === "both" || langView === "en";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5 pb-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(HeritageSectionBanner, {
				variant: "minimal",
				title: "سياسة الخصوصية | Privacy Policy",
				subtitle: `موقع نور رمضان · ${SITE_URL}`,
				themeClass: "section-banner-settings",
				icon: ShieldCheck
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2 flex-wrap",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					role: "group",
					"aria-label": "عرض اللغة",
					className: "inline-flex items-center gap-1.5 heritage-card-soft rounded-xl p-1",
					children: [
						{
							id: "both",
							label: "العربية + English"
						},
						{
							id: "ar",
							label: "العربية"
						},
						{
							id: "en",
							label: "English"
						}
					].map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setLangView(item.id),
						className: `min-h-[38px] px-3 rounded-lg text-xs font-bold border border-transparent transition-colors cursor-pointer ${langView === item.id ? "heritage-tab-active" : "text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300"}`,
						children: item.label
					}, item.id))
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: onBackHome,
					className: "heritage-btn-secondary min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "العودة للرئيسية" })]
				})]
			}),
			showArabic && /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
				dir: "rtl",
				lang: "ar",
				className: "heritage-card rounded-2xl p-5 sm:p-7 space-y-6 text-burgundy-900 dark:text-cream-100",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
						className: "space-y-2 border-b border-gold-600/20 dark:border-gold-400/20 pb-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-gold-200",
								children: "سياسة الخصوصية — نور رمضان (Noor Ramadan Live)"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/80",
								children: [
									"آخر تحديث: ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-semibold",
										children: UPDATED_AR
									}),
									" · الموقع الرسمي:",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: SITE_URL,
										target: "_blank",
										rel: "noopener noreferrer",
										dir: "ltr",
										className: "font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2",
										children: SITE_URL
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90 pt-1",
								children: [
									"نحن نحترم خصوصيتك ونلتزم بالشفافية الكاملة بشأن كيفية عمل موقع وتطبيق ويب",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "نور رمضان" }),
									". هذه الصفحة متاحة لجميع الزوار دون الحاجة لتسجيل الدخول، وتوضح فقط الممارسات المطبّقة فعلياً في الموقع حالياً."
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Database, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "1. البيانات التي نتعامل معها وكيفية استخدامها" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed",
								children: [
									"يمكنك استخدام جميع الأقسام الأساسية في الموقع (القرآن الكريم، الختمة، الأذكار، المسبحة، الأحاديث، الأدعية، مواقيت الصلاة، المهام، والإنجازات) ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "دون إنشاء حساب" }),
									"."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "التخزين المحلي على جهازك (localStorage):" }), " تُحفظ تفضيلاتك وتقدّمك محلياً داخل متصفحك لتوفير تجربة مستمرة، وتشمل: المظهر (ليلي/نهاري)، حجم خط المصحف، البلد والمدينة المختارة وطريقة حساب الصلاة، المهام اليومية، عدّادات ومفضلة الأذكار، مفضلة الأدعية والأحاديث، جلسات المسبحة، خطط الختمة، العلامات المرجعية للسور والآيات، آخر موضع قراءة، ملخص الإنجازات، وسجل النشاط والتنبيهات داخل التطبيق."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "إذن الموقع الجغرافي (اختياري):" }), " لا يُطلب إلا عند ضغطك على زر «تحديد الموقع تلقائياً» في صفحة مواقيت الصلاة. تُقرّب الإحداثيات إلى 4 خانات عشرية وتُستخدم فقط لجلب مواقيت الصلاة والإمساكية من خدمة AlAdhan، وتُحفظ محلياً في جهازك ولا تُرفع إلى السحابة."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "إشعارات المتصفح (اختياري):" }), " لا تُطلب إلا عند تفعيلك للتذكيرات من صفحة الإشعارات، وتعمل محلياً داخل متصفحك دون إرسال بياناتك لخادم إشعارات خارجي."] })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserCheck, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "2. الحسابات وتسجيل الدخول والمزامنة السحابية" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed",
								children: [
									"يتيح الموقع تسجيل الدخول الاختياري باستخدام حساب Google عبر خدمة",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Firebase Authentication" }),
									"."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
										"عند تسجيل الدخول، تُخزَّن بيانات الحساب الأساسية فقط في قاعدة بيانات",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Cloud Firestore" }),
										" ضمن ملف خاص بحسابك: معرّف المستخدم (UID)، الاسم الظاهر، والبريد الإلكتروني، مع وقت الإنشاء والتحديث."
									] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
										"عند استخدام ميزة ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "المزامنة السحابية" }),
										" (رفع/استعادة)، تُحفظ نسخة من تفضيلاتك وتقدّمك فقط ضمن مسار حسابك الخاص: المظهر، حجم الخط، معرّف المدينة وطريقة الحساب، العلامات المرجعية، المفضلات، خطط الختمة، المهام، جلسات المسبحة، آخر موضع قراءة، وملخص الإنجازات."
									] }),
									/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "لا نبيع بياناتك ولا نشاركها مع أي جهة إعلانية أو تسويقية، ولا يمكن لأي مستخدم آخر الاطلاع على بيانات حسابك الخاصة بفضل قواعد الحماية المطبّقة في Firestore." }),
									/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "لا تُرفع إحداثيات الموقع الجغرافي أو سجل الإشعارات أو سجل البحث إلى السحابة." })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cookie, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "3. ملفات تعريف الارتباط (Cookies) والتخزين المؤقت" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "لا يستخدم الموقع" }), " ملفات ارتباط إعلانية أو تسويقية أو أدوات تحليلات وتتبع خارجية (مثل Google Analytics أو Meta Pixel أو إعلانات AdSense)."] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"يستخدم الموقع تقنيات التخزين الأساسية في المتصفح (",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "localStorage" }),
									" و",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Cache Storage" }),
									" عبر عامل الخدمة PWA) لحفظ الإعدادات والمحتوى المقروء مؤقتاً ليعمل الموقع بسرعة وحتى دون اتصال بالإنترنت."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"عند تسجيل الدخول بحساب Google، قد تستخدم خدمة ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Firebase Authentication" }),
									" ",
									"تخزين المتصفح المحلي أو ملفات جلسة تقنية ضرورية لإبقاء جلستك مسجَّلة بشكل آمن."
								] })
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Globe, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "4. الخدمات الخارجية المستخدمة فعلياً" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: "يتصل متصفحك مباشرة بالخدمات الخارجية التالية فقط لتشغيل وظائف الموقع، وقد تتعامل كل خدمة مع البيانات التقنية القياسية للاتصال (مثل عنوان IP وبيانات المتصفح) وفق سياسة الخصوصية الخاصة بها:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Google Firebase (Authentication & Cloud Firestore):" }), " تسجيل الدخول الاختياري بحساب Google والمزامنة السحابية الخاصة بالمستخدم."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "AlAdhan API (api.aladhan.com):" }), " جلب مواقيت الصلاة اليومية والإمساكية الشهرية والتاريخ الهجري حسب المدينة أو الإحداثيات الاختيارية."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "AlQuran Cloud API (api.alquran.cloud):" }), " جلب نصوص القرآن الكريم والأجزاء والسور ونتائج البحث وآية اليوم."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Islamic Network CDN (cdn.islamic.network):" }), " تشغيل التلاوات الصوتية للسور عند اختيارك للاستماع."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Hadith API عبر jsDelivr (cdn.jsdelivr.net):" }), " جلب أحاديث صحيحي البخاري ومسلم."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):" }), " تحميل الخطوط العربية المستخدمة في التصميم (Amiri و Cairo)."] })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "5. حقوقك والتحكم في بياناتك" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "استخدام الموقع بالكامل دون تسجيل الدخول أو مشاركة بريدك الإلكتروني." }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"مسح جميع البيانات المحفوظة على جهازك في أي وقت عبر:",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "الإعدادات ← مسح البيانات المحلية" }),
									"، أو من إعدادات المتصفح."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "سحب إذن الموقع الجغرافي أو إذن الإشعارات في أي وقت من إعدادات متصفحك." }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "تسجيل الخروج من حساب Google في أي وقت من صفحة الإعدادات." }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "طلب الوصول إلى بيانات حسابك السحابية أو تصحيحها أو حذفها نهائياً بالتواصل معنا." })
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "6. التحديثات وطرق التواصل" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: "قد نقوم بتحديث هذه السياسة عند إضافة ميزات جديدة أو تعديل الخدمات المستخدمة، وسيُعرض تاريخ آخر تحديث أعلى الصفحة. لأي استفسار يتعلق بالخصوصية أو طلب حذف بيانات حسابك، يمكنك التواصل مع مطوّر الموقع ومالكه:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "heritage-card-soft rounded-xl p-4 text-sm space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-bold text-burgundy-900 dark:text-cream-50",
									children: "مهاب إبراهيم | MOHAB IBRAHIM"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-brown-700 dark:text-cream-200/85",
									children: [
										"الموقع الرسمي:",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("a", {
											href: SITE_URL,
											target: "_blank",
											rel: "noopener noreferrer",
											dir: "ltr",
											className: "font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2",
											children: SITE_URL
										})
									]
								})]
							})
						]
					})
				]
			}),
			langView === "both" && /* @__PURE__ */ import_jsx_runtime.jsx(ArchDivider, { className: "max-w-xs mx-auto" }),
			showEnglish && /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
				dir: "ltr",
				lang: "en",
				className: "heritage-card rounded-2xl p-5 sm:p-7 space-y-6 text-burgundy-900 dark:text-cream-100 text-left",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
						className: "space-y-2 border-b border-gold-600/20 dark:border-gold-400/20 pb-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-gold-200",
								children: "Privacy Policy — Noor Ramadan Live"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-brown-700 dark:text-cream-200/80",
								children: [
									"Last updated: ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-semibold",
										children: UPDATED_EN
									}),
									" · Official website:",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: SITE_URL,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2",
										children: SITE_URL
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90 pt-1",
								children: [
									"We respect your privacy and are committed to transparency about how",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Noor Ramadan Live" }),
									" operates. This page is publicly accessible without signing in and describes only the data practices that are actually implemented on the site today."
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Database, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "1. Data We Handle & How It Is Used" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed",
								children: [
									"All core features of the site (Quran, Khatma plans, Azkar, Tasbih, Hadith, Duas, Prayer Times, Daily Tasks, and Achievements) work ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "without creating an account" }),
									"."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Local Browser Storage (localStorage):" }), " Your preferences and progress are stored locally on your device, including theme (dark/light), Quran font size, selected country/city and calculation method, daily tasks, azkar counts and favorites, dua and hadith favorites, tasbih sessions, khatma plans, surah/ayah bookmarks, last read position, achievements summary, activity log, and in-app notification settings/history."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Geolocation Permission (Optional):" }), " Requested only when you click the automatic location button on the Prayer Times page. Coordinates are rounded to 4 decimal places, sent directly to the AlAdhan API to calculate prayer times, stored locally in your browser, and never uploaded to Cloud Firestore."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Browser Notifications (Optional):" }), " Requested only if you enable reminders in the Notifications page. Reminders run locally in your browser without sending your data to an external push notification server."] })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserCheck, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "2. Accounts, Sign-In & Cloud Sync" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-sm leading-relaxed",
								children: [
									"The site offers optional sign-in with Google via",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Firebase Authentication" }),
									"."
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
										"When you sign in, only basic account information is stored in",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Cloud Firestore" }),
										" under your private profile document: your Firebase User ID (UID), display name, and email address, along with creation/update timestamps."
									] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
										"When you use ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Cloud Sync" }),
										" (upload/restore), your app state is saved strictly under your own account path: theme, font size, city ID, calculation method ID, bookmarks, favorites, khatma plans, tasks, tasbih sessions, last read position, and achievements summary."
									] }),
									/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "We do not sell your data or share it with advertisers or marketing brokers. Access to cloud-synced data is restricted exclusively to your authenticated account via Firestore Security Rules." }),
									/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Geolocation coordinates, notification history/settings, and search history remain local to your device and are not uploaded to Firestore." })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Cookie, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "3. Cookies & Offline Cache" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "We do not use" }), " advertising cookies, marketing cookies, or third-party analytics/tracking scripts (such as Google Analytics, Meta Pixel, or AdSense)."] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"We use essential browser storage (",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "localStorage" }),
									" and PWA",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Cache Storage" }),
									" via a Service Worker) to save your settings and cache static assets, Quran/Hadith content, and prayer times for faster performance and offline support."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"If you sign in with Google, ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Firebase Authentication" }),
									" may use essential browser storage/session tokens solely to keep your session authenticated securely."
								] })
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Globe, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "4. External Services Actually Used" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: "Your browser communicates directly with the following external services solely to deliver app functionality. Each provider may process standard technical request data (such as IP address and browser headers) under its own privacy policy:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
								className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Google Firebase (Authentication & Cloud Firestore):" }), " Optional Google Sign-In and private user cloud synchronization."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "AlAdhan API (api.aladhan.com):" }), " Daily prayer times, monthly Imsakiyah, and Hijri calendar based on the selected city or optional coordinates."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "AlQuran Cloud API (api.alquran.cloud):" }), " Quran text, Surahs, Juz readings, verse search, and verse of the day."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Islamic Network CDN (cdn.islamic.network):" }), " Quran audio recitations streamed when you play a Surah."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Hadith API via jsDelivr (cdn.jsdelivr.net):" }), " Hadith collections from Sahih al-Bukhari and Sahih Muslim."] }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com):" }), " Arabic web fonts (Amiri and Cairo)."] })
								]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "5. Your Rights & Control" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ul", {
							className: "list-disc list-inside space-y-1.5 text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Use the entire site without signing in or providing an email address." }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"Clear all locally stored data at any time via",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Settings → Clear Local Data" }),
									", or from your browser settings."
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Revoke location or notification permissions anytime in your browser settings." }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Sign out of your Google account at any time from Settings." }),
								/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Request access to, correction of, or permanent deletion of your cloud-synced account data by contacting us." })
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
								className: "font-display text-xl font-bold text-gold-700 dark:text-gold-300 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "w-5 h-5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "6. Policy Updates & Contact" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm leading-relaxed text-brown-700 dark:text-cream-200/90",
								children: "We may update this Privacy Policy when new features or services are introduced; the updated date will always appear at the top of this page. For privacy inquiries or account data deletion requests, please reach out to the site owner and developer:"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "heritage-card-soft rounded-xl p-4 text-sm space-y-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-bold text-burgundy-900 dark:text-cream-50",
									children: "MOHAB IBRAHIM | مهاب إبراهيم"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-brown-700 dark:text-cream-200/85",
									children: [
										"Official website:",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("a", {
											href: SITE_URL,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "font-semibold text-gold-700 dark:text-gold-300 underline underline-offset-2",
											children: SITE_URL
										})
									]
								})]
							})
						]
					})
				]
			})
		]
	});
}
export { PrivacyPolicyPage };
