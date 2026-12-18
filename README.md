# Prathamesh Deve — Cinematography & Photography Portfolio

An editorial GSAP + React + Lenis portfolio for Mumbai-based Cinematographer, Photographer, Drone Pilot, and Video Editor **Prathamesh Deve** (`@prathmeshdev_`).

## Tech Stack
- **React 18 + Vite 6**
- **GSAP 3 (`ScrollTrigger`)** + **Lenis** smooth inertial scrolling
- **Sharp** media optimization pipeline (`scripts/optimize-media.mjs`) producing responsive WebP thumbnails and full-res stills in `public/media/`

## Local Development

```bash
npm install
npm run dev
```

### Raw Media (`Assets/`)
- All curated photography stills are already committed as optimized WebP assets in `public/media/` alongside `public/PRATHAMESH DEVE_cv.pdf`.
- Raw `.mp4` brand films and reels (`Assets/Video_/`) exceed GitHub's 100 MB single-file limit and are excluded via `.gitignore`. When running locally with the `Assets/` folder present, Vite's `serveRawAssetsPlugin` streams them directly with byte-range (`206`) support. For cloud deployment, host the `.mp4` files on a CDN (e.g., Cloudflare R2 / Cloudinary / S3) and update `videoSrc` paths in `src/data/portfolioData.js`.
