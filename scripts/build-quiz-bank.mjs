import fs from 'fs';
import path from 'path';
import {pathToFileURL} from 'url';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'scripts', 'quiz-sources');
const OUT_DIR = path.join(ROOT, 'public', 'quiz-bank');
const CAT_OUT_DIR = path.join(OUT_DIR, 'categories');

const CATEGORIES = [
  {
    id: 'quran',
    nameAr: 'القرآن الكريم وعلومه',
    nameEn: 'Quran & Its Sciences',
    descriptionAr: 'السور والآيات وأسباب النزول والتجويد وعلوم القرآن.',
  },
  {
    id: 'prophets',
    nameAr: 'الأنبياء والرسل',
    nameEn: 'Prophets & Messengers',
    descriptionAr: 'سير الأنبياء والرسل الكرام عليهم السلام ودعوتهم.',
  },
  {
    id: 'seerah',
    nameAr: 'السيرة النبوية',
    nameEn: 'Prophetic Biography',
    descriptionAr: 'حياة النبي صلى الله عليه وسلم ومغازيه والهجرة النبوية.',
  },
  {
    id: 'sahaba',
    nameAr: 'الصحابة والصحابيات',
    nameEn: 'Companions of the Prophet',
    descriptionAr: 'مناقب وألقاب ومواقف الصحابة والصحابيات رضي الله عنهم.',
  },
  {
    id: 'hadith',
    nameAr: 'الأحاديث النبوية',
    nameEn: 'Prophetic Hadiths',
    descriptionAr: 'الحديث الشريف ومصادره الصحيحة ومعانيه الثابتة.',
  },
  {
    id: 'fiqh',
    nameAr: 'العبادات والفقه',
    nameEn: 'Worship & Fiqh',
    descriptionAr: 'أحكام الطهارة والصلاة والزكاة والحج المتفق عليها.',
  },
  {
    id: 'ramadan',
    nameAr: 'شهر رمضان والصيام',
    nameEn: 'Ramadan & Fasting',
    descriptionAr: 'فضائل رمضان وأحكام الصيام والقيام وزكاة الفطر.',
  },
  {
    id: 'quran_stories',
    nameAr: 'قصص القرآن',
    nameEn: 'Quranic Stories',
    descriptionAr: 'القصص والعبر الواردة في كتاب الله العزيز.',
  },
  {
    id: 'history',
    nameAr: 'التاريخ الإسلامي',
    nameEn: 'Islamic History',
    descriptionAr: 'الخلافة الراشدة والدول الإسلامية والفتوحات والعلماء.',
  },
  {
    id: 'general',
    nameAr: 'المعلومات الإسلامية العامة',
    nameEn: 'General Islamic Knowledge',
    descriptionAr: 'العقيدة والأخلاق والأماكن المقدسة والمعارف الإسلامية المتنوعة.',
  },
];

function normalizeText(text) {
  return String(text || '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const DIFF_MAP = {
  e: 'easy',
  m: 'medium',
  h: 'hard',
  easy: 'easy',
  medium: 'medium',
  hard: 'hard',
};

async function main() {
  fs.mkdirSync(CAT_OUT_DIR, {recursive: true});

  const globalSeenQuestions = new Set();
  const manifestCategories = [];
  let totalQuestions = 0;
  let errors = 0;
  let duplicatesSkipped = 0;

  const sourceFiles = fs.existsSync(SOURCE_DIR)
    ? fs.readdirSync(SOURCE_DIR).filter((f) => f.endsWith('.mjs'))
    : [];

  const buckets = new Map();
  for (const cat of CATEGORIES) buckets.set(cat.id, []);

  for (const file of sourceFiles.sort()) {
    const mod = await import(pathToFileURL(path.join(SOURCE_DIR, file)).href);
    const data = mod.default || mod.questions || {};
    for (const [catId, list] of Object.entries(data)) {
      if (!buckets.has(catId)) {
        console.error(`[ERROR] Unknown category "${catId}" in ${file}`);
        errors += 1;
        continue;
      }
      if (!Array.isArray(list)) continue;
      for (let idx = 0; idx < list.length; idx += 1) {
        const tuple = list[idx];
        if (!Array.isArray(tuple) || tuple.length !== 6) {
          console.error(`[ERROR] Invalid tuple in ${file} [${catId}][${idx}]`);
          errors += 1;
          continue;
        }
        const [rawDiff, rawQ, rawChoices, correctIndex, rawExp, rawRef] = tuple;
        const difficulty = DIFF_MAP[rawDiff];
        if (!difficulty) {
          console.error(`[ERROR] Invalid difficulty "${rawDiff}" in ${file} [${catId}][${idx}]`);
          errors += 1;
          continue;
        }
        const question = String(rawQ || '').trim();
        const normQ = normalizeText(question);
        if (question.length < 8) {
          console.error(`[ERROR] Short question in ${file} [${catId}][${idx}]: ${question}`);
          errors += 1;
          continue;
        }
        if (globalSeenQuestions.has(normQ)) {
          duplicatesSkipped += 1;
          continue;
        }
        if (!Array.isArray(rawChoices) || rawChoices.length !== 4) {
          console.error(`[ERROR] Choices length != 4 in ${file} [${catId}][${idx}]: ${question}`);
          errors += 1;
          continue;
        }
        const choices = rawChoices.map((c) => String(c || '').trim());
        if (choices.some((c) => c.length === 0) || new Set(choices.map(normalizeText)).size !== 4) {
          console.error(`[ERROR] Duplicate/empty choices in ${file} [${catId}][${idx}]: ${question}`);
          errors += 1;
          continue;
        }
        if (![0, 1, 2, 3].includes(correctIndex)) {
          console.error(`[ERROR] Invalid correctIndex in ${file} [${catId}][${idx}]: ${correctIndex}`);
          errors += 1;
          continue;
        }
        const explanation = String(rawExp || '').trim();
        const reference = String(rawRef || '').trim();
        if (explanation.length < 5 || reference.length < 3) {
          console.error(`[ERROR] Missing explanation/reference in ${file} [${catId}][${idx}]: ${question}`);
          errors += 1;
          continue;
        }

        globalSeenQuestions.add(normQ);
        buckets.get(catId).push({
          difficulty,
          question,
          choices,
          correctIndex,
          explanation,
          reference,
        });
      }
    }
  }

  for (const cat of CATEGORIES) {
    const rawItems = buckets.get(cat.id);
    const difficultyCounts = {easy: 0, medium: 0, hard: 0};
    const finalItems = rawItems.map((item, i) => {
      difficultyCounts[item.difficulty] += 1;
      return {
        id: `${cat.id}_${String(i + 1).padStart(4, '0')}`,
        category: cat.id,
        difficulty: item.difficulty,
        question: item.question,
        choices: item.choices,
        correctIndex: item.correctIndex,
        explanation: item.explanation,
        reference: item.reference,
      };
    });

    const relFile = `categories/${cat.id}.json`;
    fs.writeFileSync(path.join(OUT_DIR, relFile), JSON.stringify(finalItems, null, 2), 'utf8');
    manifestCategories.push({
      ...cat,
      file: relFile,
      count: finalItems.length,
      difficultyCounts,
    });
    totalQuestions += finalItems.length;
    console.log(
      `✓ ${cat.id.padEnd(14)} ${String(finalItems.length).padStart(4)} questions (E:${difficultyCounts.easy} M:${difficultyCounts.medium} H:${difficultyCounts.hard})`
    );
  }

  const manifest = {
    schemaVersion: 1,
    bankVersion: '1.0.0',
    updatedAt: new Date().toISOString().slice(0, 10),
    totalQuestions,
    categories: manifestCategories,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  console.log(`\nTOTAL UNIQUE VERIFIED QUESTIONS: ${totalQuestions}`);
  console.log(`Duplicates skipped: ${duplicatesSkipped}`);
  console.log(`Validation errors: ${errors}`);
  if (errors > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
