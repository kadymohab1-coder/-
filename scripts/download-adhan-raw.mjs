import fs from 'node:fs';
import path from 'node:path';

const CDN_BASE = 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds';

const FILES = [
  {remote: 'Athan%20Makkah.mp3', local: 'adhan_makkah.mp3'},
  {remote: 'Athan%20Mishary%20Alafasi.mp3', local: 'adhan_alafasy.mp3'},
  {remote: 'Athan%20Nasser%20Alqatami.mp3', local: 'adhan_nasser.mp3'},
  {remote: 'Athan%20Abed%20Albase6.mp3', local: 'adhan_abdulbasit.mp3'},
  {remote: 'Athan%20Mohammad%20Almenshawy.mp3', local: 'adhan_minshawi.mp3'},
  {remote: 'Athan%20Mohammad%20Ref3at.mp3', local: 'adhan_refat.mp3'},
  {remote: 'Athan%20Al-fajer%20-%20Malek%20chebae.mp3', local: 'adhan_fajr_malek.mp3'},
];

const rawDir = path.resolve(process.cwd(), 'android', 'app', 'src', 'main', 'res', 'raw');

async function main() {
  fs.mkdirSync(rawDir, {recursive: true});

  for (const item of FILES) {
    const dest = path.join(rawDir, item.local);
    const url = `${CDN_BASE}/${item.remote}`;
    process.stdout.write(`Downloading ${item.local}... `);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to download ${url}: HTTP ${res.status}`);
    }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(dest, buf);
    console.log(`OK (${Math.round(buf.length / 1024)} KB)`);
  }

  console.log(`\nAll ${FILES.length} Adhan MP3 files saved to ${rawDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
