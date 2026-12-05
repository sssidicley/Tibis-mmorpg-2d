#!/usr/bin/env node
import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

// Lê os arquivos do build
const distPath = path.join(__dirname, 'dist');
const indexPath = path.join(distPath, 'index.html');

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Route requests
  let filePath = path.join(distPath, req.url === '/' ? 'index.html' : req.url);

  // Security check
  if (!filePath.startsWith(distPath)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Serve files
  fs.stat(filePath, (err, stats) => {
    if (err) {
      // 404 -> serve index.html for SPA routing
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(indexPath).pipe(res);
      return;
    }

    if (stats.isDirectory()) {
      res.writeHead(301, { Location: req.url + '/' });
      res.end();
      return;
    }

    // Set content type
    const ext = path.extname(filePath);
    const contentTypes = {
      '.html': 'text/html; charset=utf-8',
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.json': 'application/json',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.woff': 'font/woff',
      '.woff2': 'font/woff2'
    };

    const contentType = contentTypes[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('\n╔════════════════════════════════════════╗');
  console.log('║   ⚔️ TIBIS MMORPG 2D - SERVIDOR ⚔️  ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log(`🎮 http://localhost:${PORT}`);
  console.log(`📡 Listening on port ${PORT}`);
  console.log(`📁 Serving: ${distPath}\n`);
});

process.on('SIGTERM', () => {
  console.log('\n📍 Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
