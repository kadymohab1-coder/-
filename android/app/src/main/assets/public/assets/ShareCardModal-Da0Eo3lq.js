import { H as require_jsx_runtime, U as X, X as Share2, ot as Download, vt as require_react } from "./index-1edwbOJ2.js";
import { t as Check } from "./check-o4ekxDt_.js";
import { t as Copy } from "./copy-jFNPciqf.js";
// src/utils/shareCard.ts
var import_react = require_react();
var PALETTES = {
	quran: {
		bgStart: "#06261c",
		bgEnd: "#03120d",
		glow1: "rgba(16, 185, 129, 0.28)",
		glow2: "rgba(212, 175, 90, 0.22)",
		accent: "#e2c574",
		accentSoft: "rgba(226, 197, 116, 0.34)",
		text: "#f5fbf5",
		muted: "#b5d8c6",
		fontBody: "\"Amiri\", Georgia, serif"
	},
	azkar: {
		bgStart: "#083238",
		bgEnd: "#03181b",
		glow1: "rgba(45, 212, 191, 0.28)",
		glow2: "rgba(20, 184, 166, 0.2)",
		accent: "#5eead4",
		accentSoft: "rgba(94, 234, 212, 0.34)",
		text: "#f0fbfa",
		muted: "#a6dcd6",
		fontBody: "\"Amiri\", Georgia, serif"
	},
	dua: {
		bgStart: "#37123b",
		bgEnd: "#140617",
		glow1: "rgba(232, 121, 249, 0.26)",
		glow2: "rgba(244, 114, 182, 0.2)",
		accent: "#f0abfc",
		accentSoft: "rgba(240, 171, 252, 0.35)",
		text: "#fdf2fc",
		muted: "#e4b9e1",
		fontBody: "\"Amiri\", Georgia, serif"
	},
	hadith: {
		bgStart: "#1f2833",
		bgEnd: "#0c1015",
		glow1: "rgba(223, 195, 132, 0.2)",
		glow2: "rgba(100, 116, 139, 0.25)",
		accent: "#dfc384",
		accentSoft: "rgba(223, 195, 132, 0.34)",
		text: "#f4f6f9",
		muted: "#b9c4d1",
		fontBody: "\"Amiri\", Georgia, serif"
	},
	quiz: {
		bgStart: "#111b42",
		bgEnd: "#050816",
		glow1: "rgba(56, 189, 248, 0.3)",
		glow2: "rgba(147, 51, 234, 0.34)",
		accent: "#7dd3fc",
		accentSoft: "rgba(129, 140, 248, 0.38)",
		text: "#ffffff",
		muted: "#c7d2fe",
		fontBody: "\"Readex Pro\", \"Cairo\", sans-serif"
	}
};
function wrapArabicLines(ctx, text, maxWidth, maxLines) {
	const paragraphs = text.replace(/\r/g, "").split("\n");
	const lines = [];
	for (const para of paragraphs) {
		const words = para.trim().split(/\s+/).filter(Boolean);
		if (words.length === 0) continue;
		let current = "";
		for (const word of words) {
			const candidate = current ? `${current} ${word}` : word;
			if (ctx.measureText(candidate).width <= maxWidth) current = candidate;
			else {
				if (current) lines.push(current);
				current = word;
				if (lines.length >= maxLines) break;
			}
		}
		if (current && lines.length < maxLines) lines.push(current);
		if (lines.length >= maxLines) break;
	}
	if (lines.length === maxLines && text.length > lines.join(" ").length + 8) lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
	return lines;
}
function drawRoundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
async function renderShareCardBlob(payload) {
	if (typeof document !== "undefined" && "fonts" in document) try {
		await document.fonts.ready;
	} catch {}
	const size = 1080;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("تعذّر إنشاء بطاقة الصورة");
	const p = PALETTES[payload.theme] ?? PALETTES.quran;
	const bg = ctx.createLinearGradient(0, 0, size, size);
	bg.addColorStop(0, p.bgStart);
	bg.addColorStop(1, p.bgEnd);
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, size, size);
	const g1 = ctx.createRadialGradient(200, 160, 20, 200, 160, 560);
	g1.addColorStop(0, p.glow1);
	g1.addColorStop(1, "rgba(0,0,0,0)");
	ctx.fillStyle = g1;
	ctx.fillRect(0, 0, size, size);
	const g2 = ctx.createRadialGradient(880, 920, 20, 880, 920, 540);
	g2.addColorStop(0, p.glow2);
	g2.addColorStop(1, "rgba(0,0,0,0)");
	ctx.fillStyle = g2;
	ctx.fillRect(0, 0, size, size);
	drawRoundedRect(ctx, 56, 56, 968, 968, 42);
	ctx.strokeStyle = p.accentSoft;
	ctx.lineWidth = 2.5;
	ctx.stroke();
	drawRoundedRect(ctx, 76, 76, 928, 928, 30);
	ctx.strokeStyle = "rgba(255,255,255,0.08)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.save();
	ctx.translate(size / 2, 152);
	ctx.strokeStyle = p.accent;
	ctx.globalAlpha = .72;
	ctx.lineWidth = 2;
	ctx.beginPath();
	for (let i = 0; i < 8; i += 1) {
		const angle = i * Math.PI / 4;
		const r = i % 2 === 0 ? 22 : 10;
		const px = Math.cos(angle) * r;
		const py = Math.sin(angle) * r;
		if (i === 0) ctx.moveTo(px, py);
		else ctx.lineTo(px, py);
	}
	ctx.closePath();
	ctx.stroke();
	ctx.restore();
	ctx.direction = "rtl";
	ctx.textAlign = "center";
	ctx.fillStyle = p.accent;
	ctx.font = "600 30px \"Readex Pro\", \"Cairo\", sans-serif";
	ctx.fillText(payload.kicker, size / 2, 232);
	ctx.strokeStyle = p.accentSoft;
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(size / 2 - 110, 266);
	ctx.lineTo(650, 266);
	ctx.stroke();
	if (payload.highlightMetric) {
		ctx.fillStyle = p.accent;
		ctx.font = "700 132px \"Readex Pro\", \"Cairo\", sans-serif";
		ctx.fillText(payload.highlightMetric, size / 2, 460);
		ctx.fillStyle = p.text;
		ctx.font = `700 48px ${p.fontBody}`;
		const bodyLines = wrapArabicLines(ctx, payload.body, 860, 3);
		let y = 550;
		for (const line of bodyLines) {
			ctx.fillText(line, size / 2, y);
			y += 72;
		}
		if (payload.subtitle) {
			ctx.fillStyle = p.muted;
			ctx.font = "500 32px \"Readex Pro\", \"Cairo\", sans-serif";
			ctx.fillText(payload.subtitle, size / 2, y + 34);
		}
	} else {
		const len = payload.body.length;
		const fontSize = len < 90 ? 58 : len < 180 ? 48 : len < 300 ? 40 : 34;
		const lineHeight = Math.round(fontSize * 1.72);
		const maxLines = len < 180 ? 6 : 8;
		ctx.fillStyle = p.text;
		ctx.font = `700 ${fontSize}px ${p.fontBody}`;
		const lines = wrapArabicLines(ctx, payload.body, 860, maxLines);
		const blockHeight = lines.length * lineHeight;
		let y = Math.max(350, Math.round((size - blockHeight) / 2) + 20);
		for (const line of lines) {
			ctx.fillText(line, size / 2, y);
			y += lineHeight;
		}
		if (payload.source) {
			ctx.fillStyle = p.accent;
			ctx.font = "600 28px \"Readex Pro\", \"Cairo\", sans-serif";
			ctx.fillText(payload.source, size / 2, Math.min(845, y + 40));
		}
	}
	ctx.strokeStyle = "rgba(255,255,255,0.12)";
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.moveTo(160, 896);
	ctx.lineTo(920, 896);
	ctx.stroke();
	ctx.fillStyle = p.text;
	ctx.font = "700 30px \"Cairo\", \"Readex Pro\", sans-serif";
	ctx.fillText("نور رمضان", size / 2, 952);
	ctx.fillStyle = p.muted;
	ctx.direction = "ltr";
	ctx.font = "500 22px \"Readex Pro\", sans-serif";
	ctx.fillText("noor-ramadan.ai.studio", size / 2, 992);
	return new Promise((resolve, reject) => {
		canvas.toBlob((blob) => {
			if (blob) resolve(blob);
			else reject(/* @__PURE__ */ new Error("فشل تصدير الصورة"));
		}, "image/png", 1);
	});
}
// src/components/ShareCardModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function ShareCardModal({ payload, onClose, variant = "default" }) {
	const [previewUrl, setPreviewUrl] = import_react.useState(null);
	const [blob, setBlob] = import_react.useState(null);
	const [loading, setLoading] = import_react.useState(false);
	const [copied, setCopied] = import_react.useState(false);
	const [status, setStatus] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!payload) {
			setPreviewUrl(null);
			setBlob(null);
			setStatus(null);
			return;
		}
		let cancelled = false;
		let objectUrl = null;
		setLoading(true);
		setStatus(null);
		renderShareCardBlob(payload).then((rendered) => {
			if (cancelled) return;
			objectUrl = URL.createObjectURL(rendered);
			setBlob(rendered);
			setPreviewUrl(objectUrl);
		}).catch(() => {
			if (!cancelled) setStatus("تعذّر تجهيز البطاقة حالياً.");
		}).finally(() => {
			if (!cancelled) setLoading(false);
		});
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			cancelled = true;
			window.removeEventListener("keydown", onKeyDown);
			if (objectUrl) URL.revokeObjectURL(objectUrl);
		};
	}, [payload, onClose]);
	if (!payload) return null;
	const isQuiz = variant === "quiz";
	const handleDownload = () => {
		if (!previewUrl) return;
		const a = document.createElement("a");
		a.href = previewUrl;
		a.download = `noor-ramadan-${payload.theme}-${Date.now()}.png`;
		a.click();
		setStatus("تم تحميل البطاقة جاهزة للنشر.");
	};
	const handleShare = async () => {
		if (!blob) return;
		const file = new File([blob], `noor-ramadan-${payload.theme}.png`, { type: "image/png" });
		const text = `${payload.kicker}\n${payload.body}${payload.source ? `\n— ${payload.source}` : ""}\nنور رمضان`;
		if (navigator.share) try {
			if (navigator.canShare && navigator.canShare({ files: [file] })) {
				await navigator.share({
					files: [file],
					title: "نور رمضان",
					text
				});
				return;
			}
			await navigator.share({
				title: "نور رمضان",
				text
			});
			return;
		} catch {}
		handleDownload();
	};
	const handleCopyText = async () => {
		const text = `${payload.body}${payload.source ? `\n— ${payload.source}` : ""}\nنور رمضان | noor-ramadan.ai.studio`;
		try {
			await navigator.clipboard.writeText(text);
			setCopied(true);
			setStatus("تم نسخ النص إلى الحافظة.");
			window.setTimeout(() => setCopied(false), 2e3);
		} catch {
			setStatus("تعذّر نسخ النص تلقائياً.");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "مشاركة بطاقة مصممة",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			"aria-label": "إغلاق",
			onClick: onClose,
			className: `fixed inset-0 backdrop-blur-sm cursor-pointer ${isQuiz ? "bg-[#02040e]/82" : "bg-black/75"}`
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: `relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl p-4 sm:p-5 space-y-4 shadow-2xl ${isQuiz ? "quiz-universe bg-[#0b1128] border border-indigo-300/25 shadow-blue-950/70 animate-quiz-in" : "heritage-card-elevated animate-page-enter"}`,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: isQuiz ? "quiz-display text-xl font-bold text-white" : "font-display text-xl font-bold text-burgundy-900 dark:text-cream-50",
						children: "مشاركة البطاقة كصورة"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "إغلاق",
						className: `min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center cursor-pointer ${isQuiz ? "quiz-glass-soft text-indigo-100 hover:text-white" : "heritage-card-soft text-burgundy-900 dark:text-cream-100"}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-5 h-5" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: `relative aspect-square w-full rounded-2xl overflow-hidden flex items-center justify-center border ${isQuiz ? "bg-[#050816] border-indigo-300/25" : "bg-black/30 border-gold-400/25"}`,
					children: loading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: `w-9 h-9 rounded-full border-2 animate-spin ${isQuiz ? "border-indigo-400/30 border-t-sky-400" : "border-gold-400/30 border-t-gold-300"}` }) : previewUrl ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: previewUrl,
						alt: "معاينة بطاقة المشاركة المصممة",
						className: "w-full h-full object-contain"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-cream-200/80",
						children: "تعذّر عرض المعاينة"
					})
				}),
				status && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: `text-xs font-semibold text-center ${isQuiz ? "text-sky-300" : "text-gold-700 dark:text-gold-300"}`,
					children: status
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-3 gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							disabled: !blob,
							onClick: () => void handleShare(),
							className: `min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 ${isQuiz ? "quiz-btn-primary" : "heritage-btn-gold"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							disabled: !previewUrl,
							onClick: handleDownload,
							className: `min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 ${isQuiz ? "quiz-btn-ghost" : "heritage-btn-primary"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحميل" })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => void handleCopyText(),
							className: `min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${isQuiz ? "quiz-btn-ghost" : "heritage-btn-secondary"}`,
							children: [copied ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: copied ? "نُسخ" : "نسخ" })]
						})
					]
				})
			]
		})]
	});
}
export { ShareCardModal as t };
