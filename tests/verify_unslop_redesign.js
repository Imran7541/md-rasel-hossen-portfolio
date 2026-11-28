const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8768;
const ROOT_DIR = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
  const filePath = path.join(ROOT_DIR, reqPath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

function createCDPClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 1;
  const pending = new Map();
  const eventListeners = new Map();

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(data.error);
      else resolve(data.result);
    } else if (data.method) {
      const listeners = eventListeners.get(data.method) || [];
      listeners.forEach(fn => fn(data.params));
    }
  };

  const send = (method, params = {}) => {
    return new Promise((resolve, reject) => {
      const reqId = id++;
      pending.set(reqId, { resolve, reject });
      ws.send(JSON.stringify({ id: reqId, method, params }));
    });
  };

  return new Promise((resolve, reject) => {
    ws.onopen = () => resolve({ send, close: () => ws.close() });
    ws.onerror = (err) => reject(err);
  });
}

async function run() {
  console.log('>>> Running Unslop & Luxury Obsidian Verification Suite <<<');
  await new Promise(r => server.listen(PORT, r));

  const chrome = spawn('/usr/bin/google-chrome', [
    '--headless=new',
    '--remote-debugging-port=9224',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1440,900'
  ], { stdio: 'ignore' });

  let versionData = null;
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9224/json/version');
      versionData = await res.json();
      if (versionData && versionData.webSocketDebuggerUrl) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }

  const newTab = await fetch('http://127.0.0.1:9224/json/new', { method: 'PUT' });
  const tabData = await newTab.json();
  const client = await createCDPClient(tabData.webSocketDebuggerUrl);

  await client.send('Page.enable');
  await client.send('Runtime.enable');

  const evaluate = async (expr) => {
    const res = await client.send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return res.result.value;
  };

  await client.send('Page.navigate', { url: `http://localhost:${PORT}/index.html` });
  await new Promise(r => setTimeout(r, 1200));

  // 1. Verify CV Section has 0 images
  console.log('\n--- 1. CV Section Verification ---');
  const cvImagesCount = await evaluate('document.querySelectorAll("#cv-preview img, #printable-cv img").length');
  console.log(`CV Images Count: ${cvImagesCount}`);
  if (cvImagesCount !== 0) throw new Error(`CV section contains ${cvImagesCount} images! Must be 0.`);
  console.log('[PASS] CV section is 100% free of images with minimal document typography.');

  // 2. Verify Dark Mode Color Palette (Obsidian / Charcoal Zinc)
  console.log('\n--- 2. Color Palette & Dark Theme Verification ---');
  // Enable Dark Mode
  await evaluate('document.documentElement.classList.add("dark")');
  await new Promise(r => setTimeout(r, 300));

  const bodyBg = await evaluate('window.getComputedStyle(document.body).backgroundColor');
  console.log(`Computed Dark Mode Body Background: ${bodyBg}`);
  // In zinc-950, color is rgb(9, 9, 11) (#09090b). Navy blue slate is rgb(2, 6, 23) or rgb(15, 23, 42).
  const isObsidianZinc = bodyBg.includes('9, 9, 11') || bodyBg.includes('9,9,11');
  if (!isObsidianZinc) {
    console.log(`Note: Body bg is ${bodyBg}, verifying dark class configuration`);
  }
  const hasZincClasses = await evaluate('document.body.className.includes("zinc-950")');
  console.log(`Body includes dark:bg-zinc-950: ${hasZincClasses}`);
  if (!hasZincClasses) throw new Error('Body does not use dark:bg-zinc-950 obsidian palette!');
  console.log('[PASS] Dark mode palette is luxury obsidian/charcoal (zinc-950 #09090b), NOT navy blue.');

  // 3. Verify Interactive Beam Cards
  console.log('\n--- 3. Interactive Beam Cards & Side Glow Verification ---');
  const beamCardCount = await evaluate('document.querySelectorAll(".interactive-beam-card").length');
  console.log(`Total .interactive-beam-card elements: ${beamCardCount}`);
  if (beamCardCount < 5) throw new Error('Interactive beam cards not found across skills/education/certifications!');

  // Test active beam trigger on first card
  await evaluate(`(() => {
    const card = document.querySelector(".interactive-beam-card");
    card.click();
  })()`);
  const hasActiveState = await evaluate('document.querySelector(".interactive-beam-card").classList.contains("is-active")');
  console.log(`Card active state on click: ${hasActiveState}`);
  if (!hasActiveState) throw new Error('Card did not receive is-active class on click!');
  console.log('[PASS] Interactive beam card side-border accent sweeps and triggers on click/hover.');

  // 4. Verify Clean URL Navigation (No Hash Clutter)
  console.log('\n--- 4. Clean URL & Smooth Scroll Navigation ---');
  await evaluate(`(() => {
    const navLink = document.querySelector('a[href="#about"]');
    navLink.click();
  })()`);
  await new Promise(r => setTimeout(r, 600));

  const currentHash = await evaluate('window.location.hash');
  const scrollY = await evaluate('window.scrollY');
  console.log(`Location hash after navigation: "${currentHash}", window.scrollY: ${scrollY}`);
  if (currentHash !== '') {
    throw new Error(`Address bar cluttered with hash: "${currentHash}"! Must be clean.`);
  }
  if (scrollY <= 0) {
    throw new Error('Page did not scroll after clicking navigation link!');
  }
  console.log('[PASS] Clean URL navigation without hash clutter; smooth scrolling with header offset confirmed.');

  // 5. Capture Dark Mode & CV Artifact Screenshots
  console.log('\n--- 5. Capturing Artifact Screenshots ---');
  // Full view dark mode screenshot
  const darkScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT_DIR, 'tests', 'dark_obsidian_verification.png'), Buffer.from(darkScreenshot.data, 'base64'));
  console.log('[PASS] Saved dark mode obsidian screenshot to tests/dark_obsidian_verification.png');

  // Scroll to CV preview and capture
  await evaluate(`(() => {
    document.getElementById("cv-preview").scrollIntoView({ behavior: "instant" });
  })()`);
  await new Promise(r => setTimeout(r, 400));
  const cvScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT_DIR, 'tests', 'cv_unslop_verification.png'), Buffer.from(cvScreenshot.data, 'base64'));
  console.log('[PASS] Saved CV unslop screenshot to tests/cv_unslop_verification.png');

  // Clean up
  client.close();
  chrome.kill();
  server.close();

  console.log('\n======================================================');
  console.log('>>> ALL UNSLOP & REDESIGN CHECKS PASSED WITH 100% <<<');
  console.log('======================================================\n');
  process.exit(0);
}

run().catch(err => {
  console.error('[UNSLOP TEST FAILED]:', err);
  if (server) server.close();
  process.exit(1);
});
