import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'Assets');
const OUT_THUMB = path.join(ROOT, 'public', 'media', 'thumb');
const OUT_FULL = path.join(ROOT, 'public', 'media', 'full');

fs.mkdirSync(OUT_THUMB, { recursive: true });
fs.mkdirSync(OUT_FULL, { recursive: true });

// Copy CV PDF to public/ so production builds also serve it cleanly
const cvSrc = path.join(ROOT, 'PRATHAMESH DEVE_cv.pdf');
const cvDest = path.join(ROOT, 'public', 'PRATHAMESH DEVE_cv.pdf');
if (fs.existsSync(cvSrc)) {
  fs.copyFileSync(cvSrc, cvDest);
}

const CURATED_IMAGES = [
  { file: 'DJI_0469_1.jpg', slug: 'dusk-pavilion-sky-dining' },
  { file: 'DJI_0007_1.jpg', slug: 'twilight-sky-dining-villas' },
  { file: 'DJI_0147.jpg', slug: 'monsoon-glamping-ridge' },
  { file: 'DJI_0708_1.jpg', slug: 'night-pool-deck-aerial' },
  { file: 'DJI_0770_1.jpg', slug: 'reflection-pool-axis' },
  { file: 'DJI_0429_1.jpg', slug: 'bougainvillea-cliff-suites' },
  { file: 'DJI_0899_1.jpg', slug: 'night-courtyard-aerial' },
  { file: 'DJI_0177_1.jpg', slug: 'adventure-park-villas' },
  { file: 'DJI_0542.jpg', slug: 'golden-hour-villa-facade' },
  { file: 'DJI_0875_1.jpg', slug: 'grand-fountain-villa-bistro' },
  { file: 'DSC00004.jpg', slug: 'bougainvillea-courtyard' },
  { file: 'DSC00817.jpg', slug: 'palm-promenade-dusk' },
  { file: 'DSC01415.jpg', slug: 'villa-bistro-fountain' },
  { file: 'DSC02581.jpg', slug: 'chandelier-dining-salon' },
  { file: 'DSC02809.jpg', slug: 'sandstone-pergola-suite' },
  { file: 'DSC04137.jpg', slug: 'creme-della-garden' },
  { file: 'DSC08762.jpg', slug: 'noir-velvet-dining' },
  { file: 'DSC00755-Edit.jpg', slug: 'cafe-24-signature-feast' },
  { file: '1.png', slug: 'steaming-dim-sum-basket' },
  { file: '2.png', slug: 'cafe-24-cabernet-salad' },
  { file: '0e98b9d5-6e2b-42d1-ad2e-026f1a024293.png', slug: 'bartender-craft-pour' },
  { file: '74551d46-3f9c-4212-bc07-53d4cddd6880.png', slug: 'high-speed-olive-splash' },
  { file: 'smoky cocktail.png', slug: 'cloche-smoked-cocktail' },
  { file: 'Four Cocktails in a Luxe Lounge.png', slug: 'luxe-lounge-quartet' },
  { file: 'Gourmet Noodles Beneath Leopard Art.png', slug: 'artisanal-chili-noodles' },
  { file: 'Luxe Cocktails Beneath a Golden Horse.png', slug: 'golden-horse-mixology' },
  { file: 'Elegant Orange Cocktail with Floral Garnish.png', slug: 'botanical-citrus-flute' },
  { file: 'Refined Café 24 Dining Table Scene.png', slug: 'cafe-24-table-service' },
  { file: 'Ruby Red Chocolate Garnish Cocktail.png', slug: 'ruby-negroni-pistachio' },
  { file: 'DSC09253-Edit.jpg', slug: 'della-plated-italian' },
  { file: 'DSC09318_1.jpg.jpeg', slug: 'truffle-risotto-spread' },
];

async function run() {
  const results = [];
  for (const item of CURATED_IMAGES) {
    const srcPath = path.join(ASSETS_DIR, item.file);
    if (!fs.existsSync(srcPath)) {
      console.warn(`Missing asset: ${item.file}`);
      continue;
    }

    const thumbPath = path.join(OUT_THUMB, `${item.slug}.webp`);
    const fullPath = path.join(OUT_FULL, `${item.slug}.webp`);

    const base = sharp(srcPath).rotate();
    const meta = await base.metadata();

    if (!fs.existsSync(thumbPath)) {
      await sharp(srcPath)
        .rotate()
        .resize({ width: 920, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(thumbPath);
    }

    if (!fs.existsSync(fullPath)) {
      await sharp(srcPath)
        .rotate()
        .resize({ width: 1920, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toFile(fullPath);
    }

    const fullMeta = await sharp(fullPath).metadata();
    results.push({
      slug: item.slug,
      width: fullMeta.width || meta.width,
      height: fullMeta.height || meta.height,
    });
  }
  console.log(`Optimized ${results.length} images.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
