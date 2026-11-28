#!/usr/bin/env node
/**
 * Zero-dependency Local Development Server for MD Rasel Hossen Portfolio
 * Run with: node server.js OR npm start
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const net = require('net');

const ROOT_DIR = __dirname;
const CANDIDATE_PORTS = [8080, 3000, 5000, 8081, 8888, 8008];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf'
};

function serveFile(req, res) {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(ROOT_DIR, safePath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head><title>404 Not Found</title></head>
        <body style="font-family: sans-serif; text-align: center; padding: 50px;">
          <h2>404 - File Not Found</h2>
          <p><a href="/">Return to Home Page</a></p>
        </body>
        </html>
      `);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache, no-store, must-revalidate'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
}

function checkPortFree(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => {
      server.close(() => resolve(true));
    });
    server.listen(port, '0.0.0.0');
  });
}

async function findAvailablePort() {
  if (process.env.PORT) {
    const envPort = parseInt(process.env.PORT, 10);
    if (await checkPortFree(envPort)) return envPort;
  }

  for (const p of CANDIDATE_PORTS) {
    if (await checkPortFree(p)) return p;
  }

  for (let p = 8080; p < 8200; p++) {
    if (await checkPortFree(p)) return p;
  }
  return 8080;
}

async function start() {
  const port = await findAvailablePort();
  const server = http.createServer(serveFile);

  server.listen(port, '0.0.0.0', () => {
    const url = `http://localhost:${port}`;
    console.log('\n\x1b[32m===============================================================\x1b[0m');
    console.log('\x1b[1m\x1b[32m  🚀 MD RASEL HOSSEN - PORTFOLIO LOCALHOST SERVER READY\x1b[0m');
    console.log('\x1b[32m===============================================================\x1b[0m');
    console.log(`\n  \x1b[1m\x1b[36m👉 Local URL:\x1b[0m   \x1b[4m\x1b[36m${url}\x1b[0m`);
    console.log(`  \x1b[90m📁 Serving:\x1b[0m     ${ROOT_DIR}`);
    console.log(`  \x1b[90m⚡ Engine:\x1b[0m      Node.js HTTP Server`);
    console.log('\n  \x1b[33mPress Ctrl+C to terminate the server.\x1b[0m\n');
  });

  const shutdown = () => {
    console.log('\n\x1b[33mShutting down localhost server gracefully...\x1b[0m');
    server.close(() => {
      console.log('\x1b[32mServer stopped.\x1b[0m\n');
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start();
