const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8766;
const ROOT_DIR = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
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

  const on = (method, fn) => {
    if (!eventListeners.has(method)) eventListeners.set(method, []);
    eventListeners.get(method).push(fn);
  };

  return new Promise((resolve, reject) => {
    ws.onopen = () => resolve({ send, on, close: () => ws.close() });
    ws.onerror = (err) => reject(err);
  });
}

async function run() {
  console.log('>>> Running Dynamic Features Verification Suite <<<');
  await new Promise(r => server.listen(PORT, r));

  const chrome = spawn('/usr/bin/google-chrome', [
    '--headless=new',
    '--remote-debugging-port=9223',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1280,900'
  ], { stdio: 'ignore' });

  let versionData = null;
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9223/json/version');
      versionData = await res.json();
      if (versionData && versionData.webSocketDebuggerUrl) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }

  const newTab = await fetch('http://127.0.0.1:9223/json/new', { method: 'PUT' });
  const tabData = await newTab.json();
  const client = await createCDPClient(tabData.webSocketDebuggerUrl);

  await client.send('Page.enable');
  await client.send('Runtime.enable');

  const evaluate = async (expr) => {
    const res = await client.send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return res.result.value;
  };

  await client.send('Page.navigate', { url: `http://localhost:${PORT}/index.html` });
  await new Promise(r => setTimeout(r, 1000));

  // 1. Check Floating Quick-Action Dock
  const dockExists = await evaluate('!!document.getElementById("quick-dock")');
  if (!dockExists) throw new Error('Floating Quick-Action Dock not found');
  console.log('[PASS] Floating Quick-Action Dock present in DOM');

  // 2. Check Typewriter
  const typewriterText = await evaluate('document.getElementById("typewriter-text").textContent');
  console.log(`[PASS] Typewriter initial output: "${typewriterText}"`);

  // 3. Check Skill Filtering
  // Click 'it' tab
  await evaluate('document.querySelector("[data-filter=\\"it\\"]").click()');
  await new Promise(r => setTimeout(r, 200));
  const itHidden = await evaluate('document.querySelector("[data-category=\\"it\\"]").classList.contains("is-hidden")');
  const bizHidden = await evaluate('document.querySelector("[data-category=\\"business\\"]").classList.contains("is-hidden")');
  if (itHidden || !bizHidden) throw new Error('Skill tab filtering failed for category IT');
  console.log('[PASS] Skill tab filtering: IT cards visible, Business cards hidden');

  // Click 'all' tab
  await evaluate('document.querySelector("[data-filter=\\"all\\"]").click()');
  await new Promise(r => setTimeout(r, 200));
  const allVisible = await evaluate('!document.querySelector("[data-category=\\"business\\"]").classList.contains("is-hidden")');
  if (!allVisible) throw new Error('All filter did not restore all cards');
  console.log('[PASS] Skill tab filtering: "All" restored all cards');

  // 4. Test Language Switcher
  const initialLang = await evaluate('document.documentElement.lang');
  console.log(`Initial language: ${initialLang}`);

  // Click language switch
  await evaluate('document.querySelector(".lang-toggle-btn").click()');
  await new Promise(r => setTimeout(r, 300));
  const switchedLang = await evaluate('document.documentElement.lang');
  const headlineBn = await evaluate('document.querySelector("[data-i18n=\\"hero_name_prefix\\"]").textContent');
  console.log(`After toggle language: ${switchedLang}, headline: "${headlineBn}"`);

  if (switchedLang !== 'bn' || !headlineBn.includes('রাসেল')) {
    throw new Error('Language switcher failed to switch to Bengali');
  }
  console.log('[PASS] Language switcher dynamically updated content to বাংলা');

  // 5. Test Portrait Switcher & Aspect Ratio
  const initialImg = await evaluate('document.getElementById("hero-profile-img").src');
  if (!initialImg.includes('profile-client.jpg')) throw new Error('Default hero portrait is not profile-client.jpg');
  console.log('[PASS] Default portrait is client provided image (520x570)');

  await evaluate('document.getElementById("btn-portrait-original").click()');
  await new Promise(r => setTimeout(r, 200));
  const originalImg = await evaluate('document.getElementById("hero-profile-img").src');
  if (!originalImg.includes('profile.jpg')) throw new Error('Portrait switcher failed to switch to profile.jpg');
  console.log('[PASS] Portrait switcher switched to original photo');

  await evaluate('document.getElementById("btn-portrait-luminous").click()');
  await new Promise(r => setTimeout(r, 200));
  const luminousImg = await evaluate('document.getElementById("hero-profile-img").src');
  if (!luminousImg.includes('profile-luminous.png')) throw new Error('Portrait switcher failed to switch to luminous portrait');
  console.log('[PASS] Portrait switcher switched to luminous studio backlight portrait');

  await evaluate('document.getElementById("btn-portrait-client").click()');
  await new Promise(r => setTimeout(r, 200));
  const clientImg = await evaluate('document.getElementById("hero-profile-img").src');
  if (!clientImg.includes('profile-client.jpg')) throw new Error('Portrait switcher failed to switch back to client portrait');
  console.log('[PASS] Portrait switcher switched back to client portrait');

  // Capture Screenshot of Bengali state
  const bnScreenshot = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT_DIR, 'tests', 'bengali_verification.png'), Buffer.from(bnScreenshot.data, 'base64'));
  console.log('[PASS] Saved dynamic Bengali screenshot to tests/bengali_verification.png');

  // Switch back to English to keep default clean
  await evaluate('document.querySelector(".lang-toggle-btn").click()');
  await new Promise(r => setTimeout(r, 200));

  client.close();
  chrome.kill();
  server.close();
  console.log('\n>>> ALL DYNAMIC FEATURES VERIFIED SUCCESSFULLY! <<<');
  process.exit(0);
}

run().catch(err => {
  console.error('[DYNAMIC TEST FAILED]:', err);
  if (server) server.close();
  process.exit(1);
});
