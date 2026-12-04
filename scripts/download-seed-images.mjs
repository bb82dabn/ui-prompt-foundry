import { access, mkdir, writeFile } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { dirname, join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const OUT_DIR = join(ROOT, 'public', 'seed-images');
const MANIFEST_PATH = join(OUT_DIR, 'manifest.json');
const ATTRIBUTION_PATH = join(OUT_DIR, 'ATTRIBUTION.md');

const USER_AGENT = 'UI Prompt Foundry local seed image downloader/1.0 (Wikimedia Commons API)';
const API = 'https://commons.wikimedia.org/w/api.php';

const PACKS = [
  { id: 'restaurant', count: 3, queries: ['restaurant food plated dish', 'coffee shop interior', 'fresh pasta dish'] },
  { id: 'real-estate', count: 3, queries: ['modern apartment interior', 'house exterior real estate', 'living room interior'] },
  { id: 'hotel', count: 2, queries: ['hotel room interior', 'hotel lobby'] },
  { id: 'spa', count: 2, queries: ['spa treatment room', 'wellness spa stones'] },
  { id: 'medical', count: 2, queries: ['medical clinic interior', 'doctor office healthcare'] },
  { id: 'portfolio', count: 3, queries: ['graphic design workspace', 'photography portfolio camera', 'creative studio desk'] },
  { id: 'agency', count: 3, queries: ['creative agency team meeting', 'startup office team', 'business team brainstorming'] },
  { id: 'ecommerce', count: 3, queries: ['fashion product photography', 'sneakers product photography', 'headphones product photography'] },
  { id: 'video', count: 3, queries: ['video camera studio', 'film production set', 'video editing workspace'] },
  { id: 'music', count: 3, queries: ['recording studio mixer', 'concert stage lights', 'vinyl record turntable'] },
  { id: 'education', count: 3, queries: ['classroom students learning', 'online course laptop', 'library study desk'] },
  { id: 'developer', count: 3, queries: ['computer code screen', 'software developer workspace', 'server rack data center'] },
  { id: 'fitness', count: 2, queries: ['gym workout equipment', 'fitness class training'] },
  { id: 'event', count: 2, queries: ['conference audience speaker', 'business event stage'] },
  { id: 'nonprofit', count: 2, queries: ['community volunteers', 'charity food distribution'] },
  { id: 'travel', count: 2, queries: ['travel destination beach', 'city travel skyline'] },
  { id: 'product', count: 3, queries: ['premium product photography', 'modern product design', 'technology device product'] },
  { id: 'gaming', count: 2, queries: ['arcade game cabinet', 'gaming controller'] },
  { id: 'retro', count: 2, queries: ['vintage computer', 'retro arcade neon'] },
  { id: 'drawing', count: 2, queries: ['drawing tablet pen', 'artist sketching'] },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function fetchWithRetry(url, options = {}, attempts = 4) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const res = await fetch(url, options);
    if (res.status !== 429 && res.status < 500) return res;
    if (attempt === attempts) return res;
    const wait = Number(res.headers.get('retry-after') ?? 0) * 1000 || attempt * 6000;
    console.warn(`  rate limited; waiting ${Math.round(wait / 1000)}s before retry`);
    await sleep(wait);
  }
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function licenseAllowsUse(page) {
  const meta = page.imageinfo?.[0]?.extmetadata ?? {};
  const license = `${meta.LicenseShortName?.value ?? ''} ${meta.License?.value ?? ''}`.toLowerCase();
  return !license.includes('noncommercial') && !license.includes('fair use');
}

function cleanHtml(value = '') {
  return String(value)
    .replace(/<[^>]+>/g, '')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#039;/g, "'")
    .trim();
}

async function commonsSearch(query, limit) {
  const url = new URL(API);
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('origin', '*');
  url.searchParams.set('generator', 'search');
  url.searchParams.set('gsrnamespace', '6');
  url.searchParams.set('gsrsearch', query);
  url.searchParams.set('gsrlimit', String(limit));
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|mime|extmetadata');
  url.searchParams.set('iiurlwidth', '560');

  await sleep(900);
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) throw new Error(`Commons search failed (${res.status}) for ${query}`);
  const json = await res.json();
  return Object.values(json.query?.pages ?? {})
    .filter((page) => page.imageinfo?.[0]?.thumburl)
    .filter((page) => page.imageinfo?.[0]?.mime?.startsWith('image/'))
    .filter(licenseAllowsUse);
}

async function downloadFile(url, filePath) {
  if (await fileExists(filePath)) return;

  await sleep(1600);
  const res = await fetchWithRetry(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok || !res.body) throw new Error(`Image download failed (${res.status}): ${url}`);
  await mkdir(dirname(filePath), { recursive: true });
  await pipeline(res.body, createWriteStream(filePath));
}

function extensionFromMime(mime = 'image/jpeg') {
  if (mime.includes('png')) return 'png';
  if (mime.includes('webp')) return 'webp';
  return 'jpg';
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const manifest = {};
  const seenPageIds = new Set();

  for (const pack of PACKS) {
    const images = [];
    await mkdir(join(OUT_DIR, pack.id), { recursive: true });
    console.log(`\n${pack.id}`);

    for (const query of pack.queries) {
      if (images.length >= pack.count) break;

      const candidates = await commonsSearch(query, 12);
      for (const page of candidates) {
        if (images.length >= pack.count) break;
        if (seenPageIds.has(page.pageid)) continue;

        const info = page.imageinfo[0];
        const meta = info.extmetadata ?? {};
        const title = page.title.replace(/^File:/, '');
        const ext = extensionFromMime(info.mime);
        const filename = `${String(images.length + 1).padStart(2, '0')}-${slugify(title)}.${ext}`;
        const filePath = join(OUT_DIR, pack.id, filename);
        const publicPath = `/seed-images/${pack.id}/${filename}`;

        try {
          await downloadFile(info.thumburl, filePath);
        } catch (err) {
          console.warn(`  skip ${title}: ${err.message}`);
          continue;
        }

        seenPageIds.add(page.pageid);
        images.push({
          path: publicPath,
          title,
          source: info.descriptionurl,
          author: cleanHtml(meta.Artist?.value || meta.Credit?.value || 'Wikimedia Commons contributor'),
          license: cleanHtml(meta.LicenseShortName?.value || meta.License?.value || 'See source'),
          licenseUrl: meta.LicenseUrl?.value || info.descriptionurl,
          query,
        });
        console.log(`  + ${filename}`);
      }
    }

    manifest[pack.id] = images;
  }

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);

  const attribution = [
    '# Seed Image Attribution',
    '',
    'These images are local preview seed assets downloaded from Wikimedia Commons using `scripts/download-seed-images.mjs`.',
    'They are used only to make UI Prompt Foundry previews look realistic. See each source URL for authoritative license terms.',
    '',
  ];

  for (const [pack, images] of Object.entries(manifest)) {
    attribution.push(`## ${pack}`, '');
    for (const img of images) {
      attribution.push(`- ${img.title} — ${img.author} — ${img.license} — ${img.source}`);
    }
    attribution.push('');
  }

  await writeFile(ATTRIBUTION_PATH, `${attribution.join('\n')}\n`);
  console.log(`\nWrote ${MANIFEST_PATH}`);
  console.log(`Wrote ${ATTRIBUTION_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
