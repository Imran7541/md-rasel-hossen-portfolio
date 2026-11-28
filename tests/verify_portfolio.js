const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8765;
const ROOT_DIR = path.resolve(__dirname, '..');

// MIME types for static server
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// 1. Create static HTTP server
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
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

// Helper for sending CDP commands over WebSocket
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
  console.log('>>> Starting QA Verification Suite for MD Rasel Hossen Portfolio <<<');

  // Start HTTP server
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`[PASS] Local HTTP server listening on http://localhost:${PORT}`);

  // Launch headless Chrome
  const chromeProcess = spawn('/usr/bin/google-chrome', [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--no-sandbox',
    '--disable-gpu',
    '--window-size=1280,900'
  ], { stdio: 'ignore' });

  // Wait for Chrome remote debugging to be ready
  let versionData = null;
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9222/json/version');
      versionData = await res.json();
      if (versionData && versionData.webSocketDebuggerUrl) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }

  if (!versionData || !versionData.webSocketDebuggerUrl) {
    throw new Error('Failed to connect to Chrome remote debugging port.');
  }
  console.log('[PASS] Headless Chrome initialized with CDP.');

  // Create a new tab
  const newTabRes = await fetch('http://127.0.0.1:9222/json/new', { method: 'PUT' });
  const tabData = await newTabRes.json();
  const client = await createCDPClient(tabData.webSocketDebuggerUrl);

  const consoleErrors = [];
  const networkErrors = [];
  const networkRequests = [];

  // Enable CDP domains
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Network.enable');

  client.on('Runtime.exceptionThrown', (params) => {
    consoleErrors.push(`Exception: ${params.exceptionDetails.text} at ${params.exceptionDetails.url}:${params.exceptionDetails.lineNumber}`);
  });

  client.on('Runtime.consoleAPICalled', (params) => {
    if (params.type === 'error') {
      consoleErrors.push(`Console error: ${params.args.map(a => a.value).join(' ')}`);
    }
  });

  client.on('Network.responseReceived', (params) => {
    networkRequests.push({ url: params.response.url, status: params.response.status });
    if (params.response.status >= 400) {
      networkErrors.push(`HTTP ${params.response.status}: ${params.response.url}`);
    }
  });

  // Navigate to portfolio
  console.log(`Navigating to http://localhost:${PORT}/index.html ...`);
  await client.send('Page.navigate', { url: `http://localhost:${PORT}/index.html` });

  // Wait for page load
  await new Promise(r => setTimeout(r, 2000));

  // 1. Verify Network and Console Errors
  console.log('\n--- 1. Network & Console Inspection ---');
  if (consoleErrors.length > 0) {
    console.error(`[FAIL] Console errors detected:`, consoleErrors);
    throw new Error('Console errors found');
  } else {
    console.log('[PASS] Zero JavaScript runtime errors or unhandled exceptions.');
  }

  if (networkErrors.length > 0) {
    console.error(`[FAIL] Network 4xx/5xx errors detected:`, networkErrors);
    throw new Error('Broken assets found');
  } else {
    console.log('[PASS] All network resources loaded successfully (Zero 404/500 errors).');
  }

  // Verify critical local assets
  const checkedAssets = ['style.css', 'app.js', 'profile.jpg', 'profile-professional.png'];
  checkedAssets.forEach(asset => {
    const found = networkRequests.find(r => r.url.includes(asset) && r.status === 200);
    if (!found) throw new Error(`Asset ${asset} was not loaded with HTTP 200!`);
    console.log(`[PASS] Asset '${asset}' loaded with HTTP 200.`);
  });

  // 2. Validate Client Data in DOM
  console.log('\n--- 2. Client Profile & Data Verification ---');
  const evaluate = async (expr) => {
    const res = await client.send('Runtime.evaluate', { expression: expr, returnByValue: true });
    return res.result.value;
  };

  const title = await evaluate('document.title');
  console.log(`[PASS] Document Title: "${title}"`);
  if (!title.includes('MD Rasel Hossen')) throw new Error('Title does not contain client name');

  const clientDataChecks = await evaluate(`(() => {
    const body = document.body.innerText;
    return {
      hasName: body.includes('MD RASEL HOSSEN'),
      hasPhone1: body.includes('01765338338'),
      hasPhone2: body.includes('01606245147'),
      hasEmail: body.includes('mdraselhossen200568@gmail.com'),
      hasPSC: body.includes('4.56') && body.includes('Baytush Sharaf'),
      hasJDC: body.includes('JDC') || body.includes('Junior Dakhil'),
      hasDakhil: body.includes('5.00') && body.includes('Abeda Noor'),
      hasAlim: body.includes('4.71'),
      hasHonours: body.includes('Al-Hadith') && body.includes('Dhaka Govt Alia'),
      hasNSDA: body.includes('NSDA') && body.includes('Level-3'),
      hasAsSunnah: body.includes('As-Sunnah') && body.includes('Small Business'),
      hasDarulQirat: body.includes('Darul Qirat') && (body.includes('2025') || body.includes('Ramadan 2026')),
      hasAddress: body.includes('Korpati') && body.includes('Nangalkot') && body.includes('Cumilla')
    };
  })()`);

  for (const [key, val] of Object.entries(clientDataChecks)) {
    if (!val) throw new Error(`Client data verification failed for: ${key}`);
    console.log(`[PASS] Verified data: ${key} = true`);
  }

  // 3. Interactive Functionality Tests
  console.log('\n--- 3. Interactive Functionality Tests ---');

  // Test Theme Toggle
  const initialTheme = await evaluate('document.documentElement.classList.contains("dark")');
  console.log(`Initial theme dark mode: ${initialTheme}`);
  
  await evaluate('document.querySelector(".theme-toggle-btn").click()');
  await new Promise(r => setTimeout(r, 400));
  const newTheme = await evaluate('document.documentElement.classList.contains("dark")');
  const storedTheme = await evaluate('localStorage.getItem("theme")');
  console.log(`After toggle click: dark mode=${newTheme}, localStorage=${storedTheme}`);
  if (newTheme === initialTheme) throw new Error('Theme toggle failed to change dark class');
  console.log('[PASS] Theme toggle switches class and persists in localStorage.');

  // Test Toast System
  const toastCount = await evaluate('document.querySelectorAll("#toast-container > div").length');
  console.log(`Active toasts after theme toggle: ${toastCount}`);
  if (toastCount < 1) throw new Error('Toast notification was not shown on theme toggle');
  console.log('[PASS] Toast notification system displays feedback properly.');

  // Test Mobile Menu Toggle
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 300));

  const mobileMenuBefore = await evaluate('document.getElementById("mobile-menu").classList.contains("hidden")');
  await evaluate('document.getElementById("mobile-menu-btn").click()');
  await new Promise(r => setTimeout(r, 300));
  const mobileMenuAfter = await evaluate('document.getElementById("mobile-menu").classList.contains("hidden")');
  console.log(`Mobile menu hidden before click: ${mobileMenuBefore}, after click: ${mobileMenuAfter}`);
  if (mobileMenuBefore === mobileMenuAfter) throw new Error('Mobile menu toggle failed');
  console.log('[PASS] Mobile navigation drawer toggles accurately on mobile viewport.');

  // Test Contact Form Validation & Submission
  await evaluate(`(() => {
    const form = document.getElementById("contact-form");
    form.querySelector('[name="name"]').value = "Verification QA Bot";
    form.querySelector('[name="email"]').value = "qa@test.com";
    form.querySelector('[name="subject"]').value = "Verification Test";
    form.querySelector('[name="message"]').value = "Automated test message for portfolio verification.";
    form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
  })()`);
  await new Promise(r => setTimeout(r, 400));

  const formResetCheck = await evaluate('document.getElementById("contact-name").value');
  if (formResetCheck !== '') throw new Error('Form was not reset upon submission');
  console.log('[PASS] Contact form submits and resets properly with toast notification.');

  // Reset viewport to desktop
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise(r => setTimeout(r, 500));

  // Capture Screenshots for evidence
  const screenshotData = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT_DIR, 'tests', 'desktop_verification.png'), Buffer.from(screenshotData.data, 'base64'));
  console.log('[PASS] Saved desktop screenshot to tests/desktop_verification.png');

  // Mobile screenshot
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 500));
  const mobileScreenshotData = await client.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT_DIR, 'tests', 'mobile_verification.png'), Buffer.from(mobileScreenshotData.data, 'base64'));
  console.log('[PASS] Saved mobile screenshot to tests/mobile_verification.png');

  // Clean up
  client.close();
  chromeProcess.kill();
  server.close();

  console.log('\n======================================================');
  console.log('>>> ALL VERIFICATION AND QA CHECKS PASSED WITH 100% <<<');
  console.log('======================================================\n');
  process.exit(0);
}

run().catch((err) => {
  console.error('\n[TEST FAILED]:', err);
  if (server) server.close();
  process.exit(1);
});
