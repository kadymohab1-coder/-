import fs from 'fs';
import path from 'path';

const surahs = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'scripts', 'surahs-meta.json'), 'utf8')
);

const byNum = new Map(surahs.map((s) => [s.n, s]));
const stripTashkeel = (s) => s.replace(/[\u064B-\u065F\u0670\u0640]/g, '').trim();

const questions = [];

// 1. Order in the Mushaf (exact, non-overlapping choices, varied phrasing)
// Skip Al-Fatihah / Al-Baqarah / An-Nas already covered in hand-crafted batch
for (const s of surahs) {
  if (s.n <= 2 || s.n === 114) continue;
  const name = stripTashkeel(s.name);
  const offsetSets = [
    [s.n - 2, s.n, s.n + 3, s.n + 7],
    [s.n - 5, s.n - 1, s.n, s.n + 2],
    [s.n - 3, s.n + 1, s.n + 4, s.n],
  ];
  const rawNums = offsetSets[s.n % offsetSets.length].map((x) =>
    Math.min(114, Math.max(1, x))
  );
  const uniq = Array.from(new Set(rawNums));
  let pad = 1;
  while (uniq.length < 4 && pad < 114) {
    const candidate = ((s.n + pad * 3 - 1) % 114) + 1;
    if (!uniq.includes(candidate)) uniq.push(candidate);
    pad += 1;
  }
  // deterministic rotation
  const correctPos = s.n % 4;
  const others = uniq.filter((x) => x !== s.n).slice(0, 3);
  const ordered = [...others];
  ordered.splice(correctPos, 0, s.n);
  const choices = ordered.map((n) => `السورة رقم ${n}`);
  const diff = s.n <= 20 || s.n >= 95 ? 'e' : s.n <= 60 ? 'm' : 'h';
  questions.push([
    diff,
    `ما ترتيب سورة «${name}» في المصحف الشريف؟`,
    choices,
    correctPos,
    `تأتي سورة «${name}» في الترتيب رقم ${s.n} من بين سور القرآن الكريم الـ114، وعدد آياتها ${s.ayahs} آية.`,
    `المصحف الشريف - سورة ${name}`,
  ]);
}

// 2. Exact Ayah count for distinct Surahs (skip Fatiha, Baqarah, Ikhlas already covered)
const ayahSelection = surahs.filter(
  (s) => ![1, 2, 112].includes(s.n) && (s.n <= 36 || s.n >= 78 || [55, 56, 67, 73, 76].includes(s.n))
);
for (const s of ayahSelection) {
  const name = stripTashkeel(s.name);
  const step = s.ayahs <= 10 ? 2 : s.ayahs <= 35 ? 4 : s.ayahs <= 90 ? 7 : 12;
  const cSet = new Set([s.ayahs]);
  for (const d of [-step, step, step * 2, -step * 2, step * 3, step * 4]) {
    const val = s.ayahs + d;
    if (val >= 3 && val !== s.ayahs) cSet.add(val);
    if (cSet.size === 4) break;
  }
  const vals = Array.from(cSet);
  const correctPos = (s.n * 3) % 4;
  const others = vals.filter((v) => v !== s.ayahs).slice(0, 3);
  const ordered = [...others];
  ordered.splice(correctPos, 0, s.ayahs);
  const choices = ordered.map((v) => `${v} آية`);
  const diff = s.n >= 95 || [103, 108, 110, 113, 114].includes(s.n) ? 'e' : s.ayahs <= 60 ? 'm' : 'h';
  questions.push([
    diff,
    `كم عدد آيات سورة «${name}» في المصحف الشريف؟`,
    choices,
    correctPos,
    `تضم سورة «${name}» (ترتيبها ${s.n}) ${s.ayahs} آية، وهي سورة ${s.rev === 'Meccan' ? 'مكية' : 'مدنية'}.`,
    `المصحف الشريف - سورة ${name}`,
  ]);
}

// 3. Which Surah immediately follows Surah X? (selected key Surahs for genuine study value)
const nextPairs = [3, 4, 8, 9, 12, 16, 18, 19, 20, 23, 24, 28, 30, 31, 35, 36, 39, 44, 48, 54, 55, 56, 61, 66, 67, 72, 77, 83, 89, 93, 96, 103, 105, 107, 109, 111, 112];
for (const n of nextPairs) {
  const cur = byNum.get(n);
  const next = byNum.get(n + 1);
  if (!cur || !next) continue;
  const curName = stripTashkeel(cur.name);
  const nextName = stripTashkeel(next.name);
  const distractorNums = [n + 2, n + 4, n - 1].map((x) =>
    x === n || x === n + 1 || x < 1 || x > 114 ? ((n + 9) % 113) + 1 : x
  );
  const uniq = Array.from(new Set([next.n, ...distractorNums]));
  let k = 5;
  while (uniq.length < 4 && k < 114) {
    const c = ((n + k) % 114) + 1;
    if (c !== n && !uniq.includes(c)) uniq.push(c);
    k += 1;
  }
  const correctPos = n % 4;
  const others = uniq.filter((x) => x !== next.n).slice(0, 3);
  const ordered = [...others];
  ordered.splice(correctPos, 0, next.n);
  const choices = ordered.map((idx) => `سورة ${stripTashkeel(byNum.get(idx).name)}`);
  const diff = n >= 90 || n <= 10 ? 'e' : n <= 50 ? 'm' : 'h';
  questions.push([
    diff,
    `ما السورة التي تلي سورة «${curName}» مباشرةً في ترتيب المصحف الشريف؟`,
    choices,
    correctPos,
    `تلي سورة «${nextName}» (رقم ${next.n}) سورة «${curName}» (رقم ${cur.n}) مباشرةً في ترتيب المصحف.`,
    `المصحف الشريف - ترتيب السور`,
  ]);
}

// 4. Identify the Medinan Surah among 4 specific candidates (high-value Quranic sciences classification)
const medinan = surahs.filter((s) => s.rev === 'Medinan');
const meccan = surahs.filter((s) => s.rev === 'Meccan');
for (let i = 0; i < medinan.length; i += 1) {
  const target = medinan[i];
  const d1 = meccan[(i * 3) % meccan.length];
  const d2 = meccan[(i * 3 + 7) % meccan.length];
  const d3 = meccan[(i * 3 + 19) % meccan.length];
  const correctPos = i % 4;
  const ordered = [d1, d2, d3];
  ordered.splice(correctPos, 0, target);
  const labels = ordered.map((s) => stripTashkeel(s.name));
  questions.push([
    i < 8 ? 'e' : i < 20 ? 'm' : 'h',
    `أيٌّ من السور التالية تُعد سورة مدنية: ${labels.join('، ')}؟`,
    labels.map((lbl) => `سورة ${lbl}`),
    correctPos,
    `سورة «${stripTashkeel(target.name)}» سورة مدنية (نزلت بعد الهجرة)، بينما باقي الخيارات سور مكية.`,
    `المصحف الشريف - علوم القرآن (المكي والمدني)`,
  ]);
}

export default {
  quran: questions,
};
