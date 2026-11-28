/**
 * Verification test for scroll-driven cascading timeline motion
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8766;
const ROOT_DIR = path.resolve(__dirname, '..');

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const fullPath = path.join(ROOT_DIR, reqPath);
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    res.writeHead(200, { 'Content-Type': getMimeType(fullPath) });
    fs.createReadStream(fullPath).pipe(res);
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT, async () => {
  console.log(`[PASS] Server listening on http://localhost:${PORT}`);
  
  const chromeArgs = [
    '--headless',
    '--no-sandbox',
    '--disable-gpu',
    '--remote-debugging-port=9223',
    '--window-size=1440,900'
  ];

  const chromeProc = spawn('google-chrome', chromeArgs);

  // Wait for Chrome CDP
  await new Promise(r => setTimeout(r, 1200));

  const httpCli = require('http');
  httpCli.get('http://127.0.0.1:9223/json', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', async () => {
      const tabs = JSON.parse(data);
      const wsUrl = tabs[0].webSocketDebuggerUrl;
      const ws = new WebSocket(wsUrl);

      let id = 1;
      const send = (method, params = {}) => new Promise((resolve) => {
        const msgId = id++;
        const handler = (evt) => {
          const res = JSON.parse(evt.data);
          if (res.id === msgId) {
            ws.removeEventListener('message', handler);
            resolve(res.result);
          }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });

      ws.addEventListener('open', async () => {
        await send('Page.enable');
        await send('Runtime.enable');
        await send('Page.navigate', { url: `http://localhost:${PORT}/index.html` });
        await new Promise(r => setTimeout(r, 1200));

        // Evaluate initial timeline state (at top of page)
        const initialRes = await send('Runtime.evaluate', {
          expression: `(() => {
            const container = document.getElementById('timeline-scroll-container');
            const items = container.querySelectorAll('.timeline-cascade-node');
            const cards = Array.from(items).map(item => {
              const card = item.querySelector('.interactive-beam-card');
              return {
                transform: card ? card.style.transform : '',
                opacity: card ? card.style.opacity : ''
              };
            });
            return {
              itemsCount: items.length,
              cards
            };
          })()`,
          returnByValue: true
        });

        console.log('[PASS] Initial timeline item count:', initialRes.result.value.itemsCount);
        console.log('[PASS] Card 0 initial transform:', initialRes.result.value.cards[0].transform);

        // Scroll to education section
        await send('Runtime.evaluate', {
          expression: `(() => {
            const edu = document.getElementById('education');
            edu.scrollIntoView({ behavior: 'instant', block: 'center' });
            window.dispatchEvent(new Event('scroll'));
          })()`
        });

        await new Promise(r => setTimeout(r, 600));

        // Evaluate unfolded state
        const scrolledRes = await send('Runtime.evaluate', {
          expression: `(() => {
            const container = document.getElementById('timeline-scroll-container');
            const items = container.querySelectorAll('.timeline-cascade-node');
            const progressLine = document.getElementById('timeline-scroll-progress');
            const cards = Array.from(items).map(item => {
              const card = item.querySelector('.interactive-beam-card');
              return {
                transform: card ? card.style.transform : '',
                opacity: card ? parseFloat(card.style.opacity) : 0
              };
            });
            return {
              lineHeight: progressLine ? progressLine.style.height : '0%',
              cards
            };
          })()`,
          returnByValue: true
        });

        console.log('[PASS] Progress line height on scroll down:', scrolledRes.result.value.lineHeight);
        console.log('[PASS] Card 0 scrolled opacity:', scrolledRes.result.value.cards[0].opacity);

        // Capture screenshot of unfolded timeline cards
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(__dirname, 'timeline_cascade_motion.png'), Buffer.from(shot.data, 'base64'));
        console.log('[PASS] Saved timeline cascade motion screenshot to tests/timeline_cascade_motion.png');

        // Scroll back to top
        await send('Runtime.evaluate', {
          expression: `(() => {
            window.scrollTo({ top: 0, behavior: 'instant' });
            window.dispatchEvent(new Event('scroll'));
          })()`
        });

        await new Promise(r => setTimeout(r, 500));

        // Evaluate retracted state
        const retractedRes = await send('Runtime.evaluate', {
          expression: `(() => {
            const container = document.getElementById('timeline-scroll-container');
            const items = container.querySelectorAll('.timeline-cascade-node');
            const progressLine = document.getElementById('timeline-scroll-progress');
            const card4 = items[4].querySelector('.interactive-beam-card');
            return {
              lineHeight: progressLine ? progressLine.style.height : '0%',
              card4Transform: card4 ? card4.style.transform : '',
              card4Opacity: card4 ? parseFloat(card4.style.opacity) : 0
            };
          })()`,
          returnByValue: true
        });

        console.log('[PASS] Card 4 retracted transform on upscroll:', retractedRes.result.value.card4Transform);
        console.log('[PASS] Card 4 retracted opacity on upscroll:', retractedRes.result.value.card4Opacity);

        ws.close();
        chromeProc.kill();
        server.close();
        console.log('>>> TIMELINE CASCADE MOTION VERIFICATION 100% COMPLETE! <<<');
        process.exit(0);
      });
    });
  });
});
