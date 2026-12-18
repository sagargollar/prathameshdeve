import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Serves the root-level ./Assets directory and CV PDF at /Assets and /PRATHAMESH DEVE_cv.pdf
 * during both `vite dev` and `vite preview` without duplicating 1GB+ of raw MP4 video files.
 */
function serveRawAssetsPlugin() {
  const rootDir = process.cwd();
  const assetsDir = path.join(rootDir, 'Assets');
  const cvPath = path.join(rootDir, 'PRATHAMESH DEVE_cv.pdf');

  const mimeMap = {
    '.mp4': 'video/mp4',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.pdf': 'application/pdf',
  };

  function handleRequest(req, res, next) {
    if (!req.url) return next();
    const urlPath = decodeURIComponent(req.url.split('?')[0]);

    if (urlPath === '/PRATHAMESH DEVE_cv.pdf' && fs.existsSync(cvPath)) {
      res.setHeader('Content-Type', 'application/pdf');
      fs.createReadStream(cvPath).pipe(res);
      return;
    }

    if (!urlPath.startsWith('/Assets/')) return next();

    const relPath = urlPath.replace(/^\/Assets\//, '');
    const filePath = path.resolve(assetsDir, relPath);
    if (!filePath.startsWith(assetsDir) || !fs.existsSync(filePath)) {
      return next();
    }

    const stat = fs.statSync(filePath);
    if (!stat.isFile()) return next();

    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeMap[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
      const chunksize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': contentType,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Length': stat.size,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
      });
      fs.createReadStream(filePath).pipe(res);
    }
  }

  return {
    name: 'serve-raw-assets',
    configureServer(server) {
      server.middlewares.use(handleRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleRequest);
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRawAssetsPlugin()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
