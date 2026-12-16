// Headless Chrome as an audio lab: serves this folder, runs <script.js> in a page (which may return {files:{path:base64}}), optional screenshot.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const [profile, script, shot, h = 1500] = process.argv.slice(2);
const dir = fileURLToPath(new URL('./', import.meta.url));
const srv = createServer((q, r) => { const u = decodeURIComponent(q.url.slice(1)); if (!u) { r.setHeader('content-type', 'text/html'); return r.end('<body></body>'); } if (u === 'list') return r.end(JSON.stringify(readdirSync(dir + 'src').filter((f) => f.endsWith('.wav')))); if (u.includes('..')) return r.end(); try { r.end(readFileSync(dir + u)); } catch { r.statusCode = 404; r.end(); } }).listen(9388, '127.0.0.1');
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=9389', `--user-data-dir=${profile}`, '--no-first-run', '--mute-audio', '--hide-scrollbars', 'http://127.0.0.1:9388/'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; for (let i = 0; i < 40 && !ws; i++) { try { ws = (await (await fetch('http://127.0.0.1:9389/json')).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!ws) await sleep(250); }
const s = new WebSocket(ws); await new Promise((r) => (s.onopen = r)); await sleep(500);
let id = 0; const pend = new Map(); s.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { pend.get(d.id)?.(d); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); s.send(JSON.stringify({ id: i, method, params })); });
const r = await send('Runtime.evaluate', { expression: readFileSync(script, 'utf8'), awaitPromise: true, returnByValue: true });
if (r.result?.exceptionDetails) console.log('JS error:', r.result.exceptionDetails.exception?.description);
const res = r.result?.result?.value; if (res?.files) { for (const [p, b] of Object.entries(res.files)) writeFileSync(p, Buffer.from(b, 'base64')); delete res.files; }
console.log(typeof res === 'string' ? res : JSON.stringify(res, null, 1));
if (shot) { await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: +h, deviceScaleFactor: 1, mobile: false }); await sleep(300); const p = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(shot, Buffer.from(p.result.data, 'base64')); }
s.close(); chrome.kill(); srv.close(); process.exit(0);
