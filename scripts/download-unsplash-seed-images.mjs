import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const OUT_DIR = join(ROOT, 'public', 'seed-images');
const MANIFEST_PATH = join(OUT_DIR, 'manifest.json');
const ATTRIBUTION_PATH = join(OUT_DIR, 'ATTRIBUTION.md');

const IMAGE_WIDTH = 720;
const USER_AGENT = 'UI Prompt Foundry local seed image downloader/1.0';

const PACKS = {
  restaurant: [
    ['1517248135467-4c7edcad34c4', 'Dining room interior'],
    ['1546069901-ba9599a7e63c', 'Fresh plated dish'],
    ['1555396273-367ea4eb4db5', 'Restaurant table setting'],
  ],
  'real-estate': [
    ['1600585154340-be6161a56a0c', 'Modern house exterior'],
    ['1600585154526-990dced4db0d', 'Bright home interior'],
    ['1560448204-e02f11c3d0e2', 'Apartment living room'],
  ],
  hotel: [
    ['1566073771259-6a8506099945', 'Resort pool and hotel'],
    ['1582719478250-c89cae4dc85b', 'Hotel bedroom suite'],
    ['1578683010236-d716f9a3f461', 'Hotel lounge interior'],
  ],
  spa: [
    ['1544161515-4ab6ce6db874', 'Spa treatment setup'],
    ['1600334129128-685c5582fd35', 'Wellness massage room'],
    ['1519823551278-64ac92734fb1', 'Serene wellness products'],
  ],
  medical: [
    ['1576091160550-2173dba999ef', 'Healthcare consultation'],
    ['1584515933487-779824d29309', 'Medical care workspace'],
    ['1532938911079-1b06ac7ceec7', 'Clinic corridor'],
  ],
  portfolio: [
    ['1518005020951-eccb494ad742', 'Colorful design wall'],
    ['1497366754035-f200968a6e72', 'Creative studio desk'],
    ['1516321318423-f06f85e504b3', 'Laptop creative workspace'],
  ],
  agency: [
    ['1552664730-d307ca884978', 'Team collaboration'],
    ['1521737604893-d14cc237f11d', 'Creative meeting'],
    ['1556761175-b413da4baf72', 'Office brainstorming'],
  ],
  ecommerce: [
    ['1441986300917-64674bd600d8', 'Fashion retail rack'],
    ['1542291026-7eec264c27ff', 'Sneaker product'],
    ['1523275335684-37898b6baf30', 'Minimal product display'],
  ],
  video: [
    ['1492691527719-9d1e07e534b4', 'Camera production setup'],
    ['1516035069371-29a1b244cc32', 'Filming camera detail'],
    ['1524253482453-3fed8d2fe12b', 'Video creator desk'],
  ],
  music: [
    ['1511379938547-c1f69419868d', 'Recording studio mixer'],
    ['1507874457470-272b3c8d8ee2', 'Concert lights'],
    ['1493225457124-a3eb161ffa5f', 'Musician with guitar'],
  ],
  education: [
    ['1503676260728-1c00da094a0b', 'Classroom learning'],
    ['1523240795612-9a054b0db644', 'Students studying'],
    ['1481627834876-b7833e8f5570', 'Books and learning'],
  ],
  developer: [
    ['1515879218367-8466d910aaa4', 'Code editor screen'],
    ['1498050108023-c5249f4df085', 'Developer laptop workspace'],
    ['1558494949-ef010cbdcc31', 'Server room racks'],
  ],
  fitness: [
    ['1534438327276-14e5300c3a48', 'Gym equipment'],
    ['1518611012118-696072aa579a', 'Training movement'],
    ['1571019613454-1cb2f99b2d8b', 'Fitness workout class'],
  ],
  event: [
    ['1505373877841-8d25f7d46678', 'Conference audience'],
    ['1540575467063-178a50c2df87', 'Conference speaker stage'],
    ['1511578314322-379afb476865', 'Networking event'],
  ],
  nonprofit: [
    ['1593113598332-cd288d649433', 'Community volunteers'],
    ['1469571486292-0ba58a3f068b', 'People working together'],
    ['1488521787991-ed7bbaae773c', 'Community support'],
  ],
  travel: [
    ['1507525428034-b723cf961d3e', 'Beach destination'],
    ['1476514525535-07fb3b4ae5f1', 'Mountain travel landscape'],
    ['1477959858617-67f85cf4f1df', 'City skyline travel'],
  ],
  product: [
    ['1523275335684-37898b6baf30', 'Minimal product setup'],
    ['1511707171634-5f897ff02aa9', 'Mobile product device'],
    ['1546868871-7041f2a55e12', 'Smart device product'],
  ],
  gaming: [
    ['1550745165-9bc0b252726f', 'Gaming setup'],
    ['1511512578047-dfb367046420', 'Game controller'],
    ['1542751371-adc38448a05e', 'Arcade lights'],
  ],
  retro: [
    ['1516321318423-f06f85e504b3', 'Retro desk computer vibe'],
    ['1519389950473-47ba0277781c', 'Colorful tech workspace'],
    ['1526374965328-7f61d4dc18c5', 'Vintage neon arcade feel'],
  ],
  drawing: [
    ['1513475382585-d06e58bcb0e0', 'Artist drawing tools'],
    ['1452860606245-08befc0ff44b', 'Sketchbook process'],
    ['1513364776144-60967b0f800f', 'Digital creative tablet'],
  ],
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

async function loadExistingManifest() {
  try {
    return JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
  } catch {
    return {};
  }
}

async function download(id, filePath) {
  const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${IMAGE_WIDTH}&q=80&fm=jpg`;
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok || !res.body || !res.headers.get('content-type')?.startsWith('image/')) {
    throw new Error(`Unsplash download failed (${res.status}) for ${id}`);
  }
  await pipeline(res.body, createWriteStream(filePath));
}

async function main() {
  const manifest = await loadExistingManifest();
  await mkdir(OUT_DIR, { recursive: true });

  for (const [pack, photos] of Object.entries(PACKS)) {
    await mkdir(join(OUT_DIR, pack), { recursive: true });
    const existing = manifest[pack] ?? [];
    const byPath = new Map(existing.map((img) => [img.path, img]));

    console.log(`\n${pack}`);
    for (const [index, [id, title]] of photos.entries()) {
      const filename = `u-${String(index + 1).padStart(2, '0')}-${slugify(title)}.jpg`;
      const publicPath = `/seed-images/${pack}/${filename}`;
      const filePath = join(OUT_DIR, pack, filename);
      const source = `https://unsplash.com/photos/${id}`;

      if (!byPath.has(publicPath)) {
        try {
          await download(id, filePath);
          console.log(`  + ${filename}`);
        } catch (err) {
          console.warn(`  skip ${title}: ${err.message}`);
          continue;
        }
      } else {
        console.log(`  = ${filename}`);
      }

      byPath.set(publicPath, {
        path: publicPath,
        title,
        source,
        author: 'Unsplash contributor',
        license: 'Unsplash License',
        licenseUrl: 'https://unsplash.com/license',
      });
    }

    manifest[pack] = [...byPath.values()];
  }

  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);

  const attribution = [
    '# Seed Image Attribution',
    '',
    'These images are local preview seed assets used only to make UI Prompt Foundry previews look realistic.',
    'Wikimedia Commons entries include per-file source/license metadata. Unsplash entries are downloaded via fixed public photo IDs and are covered by the Unsplash License.',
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
