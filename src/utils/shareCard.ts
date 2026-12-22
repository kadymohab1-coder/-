export type ShareCardTheme = 'quran' | 'azkar' | 'dua' | 'hadith' | 'quiz';

export interface ShareCardPayload {
  theme: ShareCardTheme;
  kicker: string;
  body: string;
  subtitle?: string;
  source?: string;
  highlightMetric?: string;
}

interface PaletteConfig {
  bgStart: string;
  bgEnd: string;
  glow1: string;
  glow2: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  fontBody: string;
}

const PALETTES: Record<ShareCardTheme, PaletteConfig> = {
  quran: {
    bgStart: '#06261c',
    bgEnd: '#03120d',
    glow1: 'rgba(16, 185, 129, 0.28)',
    glow2: 'rgba(212, 175, 90, 0.22)',
    accent: '#e2c574',
    accentSoft: 'rgba(226, 197, 116, 0.34)',
    text: '#f5fbf5',
    muted: '#b5d8c6',
    fontBody: '"Amiri", Georgia, serif',
  },
  azkar: {
    bgStart: '#083238',
    bgEnd: '#03181b',
    glow1: 'rgba(45, 212, 191, 0.28)',
    glow2: 'rgba(20, 184, 166, 0.2)',
    accent: '#5eead4',
    accentSoft: 'rgba(94, 234, 212, 0.34)',
    text: '#f0fbfa',
    muted: '#a6dcd6',
    fontBody: '"Amiri", Georgia, serif',
  },
  dua: {
    bgStart: '#37123b',
    bgEnd: '#140617',
    glow1: 'rgba(232, 121, 249, 0.26)',
    glow2: 'rgba(244, 114, 182, 0.2)',
    accent: '#f0abfc',
    accentSoft: 'rgba(240, 171, 252, 0.35)',
    text: '#fdf2fc',
    muted: '#e4b9e1',
    fontBody: '"Amiri", Georgia, serif',
  },
  hadith: {
    bgStart: '#1f2833',
    bgEnd: '#0c1015',
    glow1: 'rgba(223, 195, 132, 0.2)',
    glow2: 'rgba(100, 116, 139, 0.25)',
    accent: '#dfc384',
    accentSoft: 'rgba(223, 195, 132, 0.34)',
    text: '#f4f6f9',
    muted: '#b9c4d1',
    fontBody: '"Amiri", Georgia, serif',
  },
  quiz: {
    bgStart: '#111b42',
    bgEnd: '#050816',
    glow1: 'rgba(56, 189, 248, 0.3)',
    glow2: 'rgba(147, 51, 234, 0.34)',
    accent: '#7dd3fc',
    accentSoft: 'rgba(129, 140, 248, 0.38)',
    text: '#ffffff',
    muted: '#c7d2fe',
    fontBody: '"Readex Pro", "Cairo", sans-serif',
  },
};

function wrapArabicLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const paragraphs = text.replace(/\r/g, '').split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
        if (lines.length >= maxLines) break;
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }
    if (lines.length >= maxLines) break;
  }

  if (lines.length === maxLines && text.length > lines.join(' ').length + 8) {
    lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderShareCardBlob(payload: ShareCardPayload): Promise<Blob> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness check fails
    }
  }

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('تعذّر إنشاء بطاقة الصورة');

  const p = PALETTES[payload.theme] ?? PALETTES.quran;

  // Base gradient
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, p.bgStart);
  bg.addColorStop(1, p.bgEnd);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Ambient glows
  const g1 = ctx.createRadialGradient(200, 160, 20, 200, 160, 560);
  g1.addColorStop(0, p.glow1);
  g1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, size, size);

  const g2 = ctx.createRadialGradient(880, 920, 20, 880, 920, 540);
  g2.addColorStop(0, p.glow2);
  g2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, size, size);

  // Outer ornamental frame
  drawRoundedRect(ctx, 56, 56, size - 112, size - 112, 42);
  ctx.strokeStyle = p.accentSoft;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  drawRoundedRect(ctx, 76, 76, size - 152, size - 152, 30);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Subtle geometric star ornament at top center
  ctx.save();
  ctx.translate(size / 2, 152);
  ctx.strokeStyle = p.accent;
  ctx.globalAlpha = 0.72;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const angle = (i * Math.PI) / 4;
    const r = i % 2 === 0 ? 22 : 10;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  ctx.direction = 'rtl';
  ctx.textAlign = 'center';

  // Kicker
  ctx.fillStyle = p.accent;
  ctx.font = '600 30px "Readex Pro", "Cairo", sans-serif';
  ctx.fillText(payload.kicker, size / 2, 232);

  // Optional divider
  ctx.strokeStyle = p.accentSoft;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(size / 2 - 110, 266);
  ctx.lineTo(size / 2 + 110, 266);
  ctx.stroke();

  // Optional big highlight metric (for Quiz Score cards)
  if (payload.highlightMetric) {
    ctx.fillStyle = p.accent;
    ctx.font = '700 132px "Readex Pro", "Cairo", sans-serif';
    ctx.fillText(payload.highlightMetric, size / 2, 460);

    ctx.fillStyle = p.text;
    ctx.font = `700 48px ${p.fontBody}`;
    const bodyLines = wrapArabicLines(ctx, payload.body, size - 220, 3);
    let y = 550;
    for (const line of bodyLines) {
      ctx.fillText(line, size / 2, y);
      y += 72;
    }

    if (payload.subtitle) {
      ctx.fillStyle = p.muted;
      ctx.font = '500 32px "Readex Pro", "Cairo", sans-serif';
      ctx.fillText(payload.subtitle, size / 2, y + 34);
    }
  } else {
    // Dynamic font sizing based on content length
    const len = payload.body.length;
    const fontSize = len < 90 ? 58 : len < 180 ? 48 : len < 300 ? 40 : 34;
    const lineHeight = Math.round(fontSize * 1.72);
    const maxLines = len < 180 ? 6 : 8;

    ctx.fillStyle = p.text;
    ctx.font = `700 ${fontSize}px ${p.fontBody}`;
    const lines = wrapArabicLines(ctx, payload.body, size - 220, maxLines);

    const blockHeight = lines.length * lineHeight;
    let y = Math.max(350, Math.round((size - blockHeight) / 2) + 20);

    for (const line of lines) {
      ctx.fillText(line, size / 2, y);
      y += lineHeight;
    }

    if (payload.source) {
      ctx.fillStyle = p.accent;
      ctx.font = '600 28px "Readex Pro", "Cairo", sans-serif';
      ctx.fillText(payload.source, size / 2, Math.min(845, y + 40));
    }
  }

  // Footer attribution
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(160, 896);
  ctx.lineTo(size - 160, 896);
  ctx.stroke();

  ctx.fillStyle = p.text;
  ctx.font = '700 30px "Cairo", "Readex Pro", sans-serif';
  ctx.fillText('نور رمضان', size / 2, 952);

  ctx.fillStyle = p.muted;
  ctx.direction = 'ltr';
  ctx.font = '500 22px "Readex Pro", sans-serif';
  ctx.fillText('noor-ramadan.ai.studio', size / 2, 992);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('فشل تصدير الصورة'));
      },
      'image/png',
      1
    );
  });
}
