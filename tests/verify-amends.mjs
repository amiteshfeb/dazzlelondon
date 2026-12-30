#!/usr/bin/env node
/**
 * Black-box acceptance & regression verification suite for Dazzle London
 * remaining Web Amends (R1–R6).
 *
 * Uses ONLY Node.js built-in modules (including Node's built-in WebSocket client
 * speaking Chrome DevTools Protocol against a locally installed Chromium /
 * Chrome / Edge binary). Zero external package dependencies.
 *
 * Usage:
 *   node tests/verify-amends.mjs               # Run typecheck, lint, build + full suite
 *   node tests/verify-amends.mjs --skip-build  # Use existing .next build
 *   node tests/verify-amends.mjs --url=http://127.0.0.1:3000
 */

import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');

function parseArgs(argv) {
  const flags = new Set();
  let url = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--url=')) {
      url = arg.slice('--url='.length).replace(/\/+$/, '');
    } else if (arg === '--url' && argv[i + 1]) {
      url = argv[i + 1].replace(/\/+$/, '');
      i += 1;
    } else {
      flags.add(arg);
    }
  }
  return {
    skipBuild: flags.has('--skip-build'),
    providedUrl: url,
  };
}

const { skipBuild: SKIP_BUILD, providedUrl: PROVIDED_URL } = parseArgs(process.argv.slice(2));

const results = [];
let failures = 0;

async function record(group, label, fn) {
  try {
    const detail = await fn();
    results.push({ status: 'PASS', group, label, detail: detail ?? '' });
    console.log(`  [PASS] ${group} :: ${label}${detail ? ` — ${detail}` : ''}`);
  } catch (err) {
    failures += 1;
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ status: 'FAIL', group, label, detail: msg });
    console.error(`  [FAIL] ${group} :: ${label} — ${msg}`);
  }
}

const EXPECTED_SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/dazzleofficecleaningcompanylondon' },
  { label: 'Instagram', href: 'https://www.instagram.com/dazzle.london/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/dazzle-london/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@dazzle.london' },
  { label: 'Messenger', href: 'https://m.me/dazzleofficecleaningcompanylondon' },
  { label: 'WhatsApp', href: 'https://wa.me/447977468312' },
  { label: 'Google Maps', href: 'https://maps.app.goo.gl/K3V56sfPhEC7i7rE6' },
];

const EXPECTED_LONDON_ADDRESS_LINES = [
  '32-38 Scrutton Street,',
  'London EC2A 4RQ',
];

const EXPECTED_BIRMINGHAM_ADDRESS_LINES = [
  '1, Izabella House,',
  '24-26 Regent Place,',
  'Birmingham, B1 3NJ',
];

const EXPECTED_LONDON_AREAS_BY_REGION = {
  city: [
    'City of London',
    'Barbican',
    'Liverpool Street',
    'Old Street',
    'Moorgate',
    'Cannon Street',
    'Fenchurch Street',
    'Bishopsgate',
    'Monument',
    'Bank',
    "St Paul's",
    'Blackfriars',
    'Farringdon',
    'Clerkenwell',
    'Finsbury',
  ],
  central: [
    'West End',
    'Soho',
    'Covent Garden',
    'The Strand',
    'Bloomsbury',
    'Holborn',
    'Regent Street',
    'Bond Street',
    'Piccadilly Circus',
  ],
  west: [
    'West London',
    'Mayfair',
    'Marylebone',
    'Belgravia',
    'Pimlico',
    'Westminster',
  ],
  north: [
    'North London',
    'Camden',
    'Angel',
    "King's Cross & Euston",
  ],
  east: [
    'East London',
    'Shoreditch',
    'Bethnal Green',
    'Whitechapel',
    'Hackney',
    'Canary Wharf',
    'Stratford & Olympic Park',
  ],
  south: [
    'South London',
    'Southwark',
    'Vauxhall & Nine Elms',
    'London Bridge & Bermondsey',
    'Croydon',
    'Brighton',
    'Bromley',
    'Crawley Gatwick',
  ],
};

const EXPECTED_CORPORATE_RECOMMENDED_SERVICES = [
  { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
  { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
  { label: 'Window & Facade Cleaning', href: '/services/window-cleaning-london' },
  { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
];

const EXPECTED_LONDON_KEY_AREA_HREFS = [
  '/locations/london/city-of-london/',
  '/locations/london/shoreditch/',
  '/locations/london/west-end/',
  '/locations/london/canary-wharf/',
  '/locations/london/holborn/',
  '/locations/london/kings-cross-euston/',
  '/locations/london/south-london/',
  '/locations/london/stratford-olympic-park/',
];

const REPLACED_ASSET_PATHS = [
  '/assets/office-cleaning-london-stock.jpg',
  '/assets/waste-truck-london.jpg',
  '/assets/office-washroom-commercial-london.jpg',
];

function decodeHtmlEntities(input) {
  return String(input ?? '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&ldquo;/g, '“')
    .replace(/&rdquo;/g, '”')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&middot;/g, '·')
    .replace(/&nbsp;/g, ' ');
}

function normalizeApostrophes(str) {
  return String(str ?? '').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
}

function extractAnchorHrefs(html) {
  const hrefs = [];
  for (const match of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = match[1];
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (hrefMatch) {
      hrefs.push(decodeHtmlEntities((hrefMatch[1] ?? hrefMatch[2] ?? '').trim()));
    }
  }
  return hrefs;
}

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (!exts || exts.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function sliceBetween(src, startMarker, endMarker) {
  const start = src.indexOf(startMarker);
  assert.ok(start !== -1, `Missing marker: ${startMarker}`);
  if (!endMarker) return src.slice(start);
  const end = src.indexOf(endMarker, start);
  assert.ok(end !== -1, `Missing end marker: ${endMarker}`);
  return src.slice(start, end);
}

function loadStaticCatalogs() {
  const locationsSrc = fs.readFileSync(path.join(ROOT, 'data', 'locations.ts'), 'utf8');
  const locationsSection = sliceBetween(
    locationsSrc,
    'export const LOCATIONS_CATALOG',
    'export function getLocationBySlug'
  );
  const locationSlugs = [];
  for (const m of locationsSection.matchAll(/slug:\s*(['"])([^'"]+)\1/g)) {
    locationSlugs.push(m[2]);
  }

  const industriesSrc = fs.readFileSync(path.join(ROOT, 'data', 'industries.ts'), 'utf8');
  const industriesSection = sliceBetween(
    industriesSrc,
    'export const INDUSTRIES_CATALOG',
    'export const INDUSTRIES_OVERVIEW_DATA'
  );
  const industrySlugs = [];
  for (const m of industriesSection.matchAll(/slug:\s*(['"])([^'"]+)\1[\s\S]*?title:\s*(['"])/g)) {
    industrySlugs.push(m[2]);
  }

  return { locationSlugs, industrySlugs };
}

async function runCmd(command, args) {
  const isWin = process.platform === 'win32';
  const bin = isWin ? 'cmd.exe' : command;
  const finalArgs = isWin ? ['/d', '/s', '/c', `${command} ${args.join(' ')}`] : args;
  return execFileAsync(bin, finalArgs, {
    cwd: ROOT,
    maxBuffer: 20 * 1024 * 1024,
    env: { ...process.env, FORCE_COLOR: '0' },
  });
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function killProcessTree(child) {
  if (!child || child.exitCode !== null) return;
  if (process.platform === 'win32' && child.pid) {
    try {
      await execFileAsync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
      return;
    } catch {
      // fall through
    }
  }
  try {
    child.kill('SIGTERM');
  } catch {
    // ignore
  }
}

async function startNextServer(port) {
  const isWin = process.platform === 'win32';
  const child = isWin
    ? spawn('cmd.exe', ['/d', '/s', '/c', `npm run start -- -p ${port} -H 127.0.0.1`], {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env, PORT: String(port) },
      })
    : spawn('npm', ['run', 'start', '--', '-p', String(port), '-H', '127.0.0.1'], {
        cwd: ROOT,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env, PORT: String(port) },
      });

  let logs = '';
  child.stdout?.on('data', (d) => {
    logs += d.toString();
  });
  child.stderr?.on('data', (d) => {
    logs += d.toString();
  });

  const url = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Next.js server exited prematurely (code ${child.exitCode}).\n${logs}`);
    }
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        return { child, url };
      }
    } catch {
      // poll until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }

  await killProcessTree(child);
  throw new Error(`Timed out waiting for Next.js server at ${url}.\n${logs}`);
}

function findBrowserExecutable() {
  const envPath =
    process.env.CHROME_PATH || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  if (envPath && fs.existsSync(envPath)) {
    return envPath;
  }

  const candidates = [];

  if (process.platform === 'win32') {
    const localAppData = process.env.LOCALAPPDATA || '';
    const msPlaywrightDir = path.join(localAppData, 'ms-playwright');
    if (fs.existsSync(msPlaywrightDir)) {
      const entries = fs.readdirSync(msPlaywrightDir);
      const chromiumDirs = entries
        .filter((d) => /^chromium-\d+$/.test(d))
        .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
      for (const dir of chromiumDirs) {
        candidates.push(path.join(msPlaywrightDir, dir, 'chrome-win64', 'chrome.exe'));
      }
      const shellDirs = entries
        .filter((d) => /^chromium_headless_shell-\d+$/.test(d))
        .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));
      for (const dir of shellDirs) {
        candidates.push(
          path.join(msPlaywrightDir, dir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')
        );
      }
    }
    candidates.push(
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
    );
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium'
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/usr/bin/microsoft-edge'
    );
  }

  for (const exe of candidates) {
    if (exe && fs.existsSync(exe)) {
      return exe;
    }
  }
  throw new Error(
    'No local Chrome, Chromium, or Edge binary found. Set CHROME_PATH or install Chromium/Edge.'
  );
}

/**
 * Minimal Chrome DevTools Protocol client over Node's built-in WebSocket.
 */
async function launchCdpBrowser() {
  const executablePath = findBrowserExecutable();
  const cdpPort = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dazzle-amends-cdp-'));

  const child = spawn(
    executablePath,
    [
      '--headless=new',
      `--remote-debugging-port=${cdpPort}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--disable-background-networking',
      '--disable-extensions',
      '--disable-dev-shm-usage',
      '--mute-audio',
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let stderrLog = '';
  child.stderr?.on('data', (d) => {
    stderrLog += d.toString();
  });

  try {
    const versionUrl = `http://127.0.0.1:${cdpPort}/json/version`;
    let wsDebuggerUrl = null;
    const deadline = Date.now() + 20_000;

    while (Date.now() < deadline) {
      if (child.exitCode !== null) {
        throw new Error(`Browser exited early (${child.exitCode}):\n${stderrLog}`);
      }
      try {
        const resp = await fetch(versionUrl);
        if (resp.ok) {
          const info = await resp.json();
          if (info?.webSocketDebuggerUrl) {
            wsDebuggerUrl = info.webSocketDebuggerUrl;
            break;
          }
        }
      } catch {
        // poll
      }
      await new Promise((r) => setTimeout(r, 150));
    }

    if (!wsDebuggerUrl) {
      throw new Error(`Timed out waiting for browser DevTools endpoint at ${versionUrl}`);
    }

    const ws = new WebSocket(wsDebuggerUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('WebSocket open timeout')), 10_000);
      ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      ws.addEventListener('error', (err) => {
        clearTimeout(timer);
        reject(new Error(`WebSocket error: ${err?.message || 'connection failed'}`));
      });
    });

    let nextId = 1;
    const pending = new Map();
    const sessionHandlers = new Map();

    ws.addEventListener('message', (event) => {
      const raw = typeof event.data === 'string' ? event.data : String(event.data);
      const msg = JSON.parse(raw);
      if (typeof msg.id === 'number') {
        const entry = pending.get(msg.id);
        if (!entry) return;
        pending.delete(msg.id);
        clearTimeout(entry.timer);
        if (msg.error) {
          entry.reject(new Error(`${entry.method}: ${msg.error.message} (${msg.error.code})`));
        } else {
          entry.resolve(msg.result);
        }
        return;
      }
      if (msg.sessionId && sessionHandlers.has(msg.sessionId)) {
        for (const handler of sessionHandlers.get(msg.sessionId)) {
          handler(msg.method, msg.params);
        }
      }
    });

    ws.addEventListener('close', () => {
      for (const [, entry] of pending) {
        clearTimeout(entry.timer);
        entry.reject(new Error(`WebSocket closed before ${entry.method} completed`));
      }
      pending.clear();
    });

    function send(method, params = {}, sessionId = undefined) {
      const id = nextId;
      nextId += 1;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`CDP timeout calling ${method}`));
        }, 25_000);
        pending.set(id, { resolve, reject, timer, method });
        const payload = sessionId ? { id, sessionId, method, params } : { id, method, params };
        ws.send(JSON.stringify(payload));
      });
    }

    async function createPage({ width, height }) {
      const { browserContextId } = await send('Target.createBrowserContext');
      const { targetId } = await send('Target.createTarget', {
        url: 'about:blank',
        browserContextId,
      });
      const { sessionId } = await send('Target.attachToTarget', {
        targetId,
        flatten: true,
      });

      const handlers = new Set();
      sessionHandlers.set(sessionId, handlers);

      const state = {
        consoleErrors: [],
        pageErrors: [],
        failedRequests: [],
        errorResponses: [],
        requests: new Map(),
        loadResolvers: [],
      };

      handlers.add((method, params) => {
        if (method === 'Page.loadEventFired') {
          const resolvers = state.loadResolvers.splice(0);
          for (const r of resolvers) r();
        } else if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
          const text = (params.args || [])
            .map((a) => a.value ?? a.description ?? '[object]')
            .join(' ');
          state.consoleErrors.push(text);
        } else if (method === 'Runtime.exceptionThrown') {
          const details = params.exceptionDetails || {};
          const msg =
            details.exception?.description || details.text || 'Uncaught exception';
          state.pageErrors.push(msg);
        } else if (method === 'Network.requestWillBeSent') {
          state.requests.set(params.requestId, {
            url: params.request?.url || '',
            method: params.request?.method || 'GET',
            type: params.type || 'Other',
          });
        } else if (method === 'Network.loadingFailed') {
          if (!params.canceled) {
            const req = state.requests.get(params.requestId);
            state.failedRequests.push(
              `${req?.method || 'GET'} ${req?.url || params.requestId} (${params.errorText || 'failed'})`
            );
          }
        } else if (method === 'Network.responseReceived') {
          const status = params.response?.status ?? 0;
          if (status >= 400) {
            state.errorResponses.push({
              status,
              url: params.response?.url || '',
              type: params.type || 'Other',
            });
          }
        }
      });

      const pSend = (method, params = {}) => send(method, params, sessionId);

      await pSend('Page.enable');
      await pSend('Runtime.enable');
      await pSend('Network.enable');
      await pSend('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });

      function resetDiagnostics() {
        state.consoleErrors.length = 0;
        state.pageErrors.length = 0;
        state.failedRequests.length = 0;
        state.errorResponses.length = 0;
      }

      async function evalFn(fn, arg) {
        const serializedArg = arg === undefined ? '' : JSON.stringify(arg);
        const expression = `(${fn.toString()})(${serializedArg})`;
        const res = await pSend('Runtime.evaluate', {
          expression,
          awaitPromise: true,
          returnByValue: true,
        });
        if (res.exceptionDetails) {
          const errMsg =
            res.exceptionDetails.exception?.description ||
            res.exceptionDetails.text ||
            'Evaluation failed';
          throw new Error(`Browser eval error: ${errMsg}`);
        }
        return res.result?.value;
      }

      async function waitForFunction(fn, arg, timeoutMs = 8000) {
        const deadline = Date.now() + timeoutMs;
        while (Date.now() < deadline) {
          const ok = await evalFn(fn, arg);
          if (ok) return ok;
          await new Promise((r) => setTimeout(r, 50));
        }
        throw new Error(`Timed out after ${timeoutMs}ms waiting for condition: ${fn.toString()}`);
      }

      async function goto(targetUrl) {
        resetDiagnostics();
        const loadPromise = new Promise((resolve) => {
          state.loadResolvers.push(resolve);
        });
        await pSend('Page.navigate', { url: targetUrl });
        await Promise.race([
          loadPromise,
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error(`Timed out loading ${targetUrl}`)), 20_000)
          ),
        ]);
        await waitForFunction(() => document.readyState === 'complete', undefined, 10_000);
        await evalFn(async () => {
          await document.fonts.ready;
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        });
        await new Promise((r) => setTimeout(r, 150));
      }

      async function clickByPoint(point) {
        assert.ok(
          point && Number.isFinite(point.x) && Number.isFinite(point.y),
          'Target element not visible or missing bounding rect'
        );
        await pSend('Input.dispatchMouseEvent', {
          type: 'mouseMoved',
          x: point.x,
          y: point.y,
        });
        await pSend('Input.dispatchMouseEvent', {
          type: 'mousePressed',
          x: point.x,
          y: point.y,
          button: 'left',
          clickCount: 1,
        });
        await pSend('Input.dispatchMouseEvent', {
          type: 'mouseReleased',
          x: point.x,
          y: point.y,
          button: 'left',
          clickCount: 1,
        });
      }

      async function clickButtonByText(textRegexSource, containerSelector = 'main') {
        const point = await evalFn(
          ({ sel, pattern }) => {
            const root = document.querySelector(sel) || document;
            const re = new RegExp(pattern, 'i');
            const buttons = Array.from(root.querySelectorAll('button'));
            const match = buttons.find((b) =>
              re.test((b.textContent || '').replace(/\s+/g, ' ').trim())
            );
            if (!match) return null;
            let rect = match.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return null;
            if (rect.top < 80 || rect.bottom > window.innerHeight - 20) {
              match.scrollIntoView({ behavior: 'instant', block: 'center' });
              rect = match.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) return null;
            }
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
          },
          { sel: containerSelector, pattern: textRegexSource }
        );
        assert.ok(
          point,
          `Could not find visible button matching /${textRegexSource}/i in ${containerSelector}`
        );
        await clickByPoint(point);
      }

      async function close() {
        sessionHandlers.delete(sessionId);
        try {
          await send('Target.closeTarget', { targetId });
        } catch {
          // ignore
        }
        try {
          await send('Target.disposeBrowserContext', { browserContextId });
        } catch {
          // ignore
        }
      }

      return {
        goto,
        evalFn,
        waitForFunction,
        clickButtonByText,
        diagnostics: () => ({
          consoleErrors: [...state.consoleErrors],
          pageErrors: [...state.pageErrors],
          failedRequests: [...state.failedRequests],
          errorResponses: [...state.errorResponses],
        }),
        close,
      };
    }

    async function close() {
      try {
        ws.close();
      } catch {
        // ignore
      }
      await killProcessTree(child);
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
      } catch {
        // Windows Chrome may briefly hold a lock on Crashpad/Metrics files
      }
    }

    return { executablePath, createPage, close };
  } catch (err) {
    await killProcessTree(child);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
    } catch {
      // ignore
    }
    throw err;
  }
}

async function scrollAndCheckImages(page) {
  return page.evalFn(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    for (const img of imgs) {
      if (!img.complete || img.naturalWidth === 0) {
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
        await new Promise((r) => setTimeout(r, 80));
      }
    }
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline) {
      if (imgs.every((i) => i.complete && i.naturalWidth > 0)) break;
      await new Promise((r) => setTimeout(r, 80));
    }
    const broken = imgs
      .filter((i) => !i.complete || i.naturalWidth <= 0)
      .map((i) => ({
        src: i.getAttribute('src'),
        complete: i.complete,
        naturalWidth: i.naturalWidth,
      }));
    return { total: imgs.length, broken };
  });
}

function assertCleanDiagnostics(diag, contextLabel) {
  assert.deepEqual(
    diag.consoleErrors,
    [],
    `Console errors (${contextLabel}): ${diag.consoleErrors.join('; ')}`
  );
  assert.deepEqual(
    diag.pageErrors,
    [],
    `Page errors (${contextLabel}): ${diag.pageErrors.join('; ')}`
  );
  assert.deepEqual(
    diag.failedRequests,
    [],
    `Failed requests (${contextLabel}): ${diag.failedRequests.join('; ')}`
  );
  assert.deepEqual(
    diag.errorResponses,
    [],
    `HTTP >= 400 responses (${contextLabel}): ${JSON.stringify(diag.errorResponses)}`
  );
}

async function main() {
  console.log('=== Dazzle London Web Amends (R1–R6) Acceptance & Regression Suite ===');

  if (!SKIP_BUILD && !PROVIDED_URL) {
    console.log('\n[Phase 0] TypeScript, ESLint & Production Build');
    await record('Build', 'npm run typecheck', async () => {
      await runCmd('npm', ['run', 'typecheck']);
      return '0 type errors';
    });
    await record('Build', 'npm run lint', async () => {
      await runCmd('npm', ['run', 'lint']);
      return '0 lint errors';
    });
    await record('Build', 'npm run build', async () => {
      await runCmd('npm', ['run', 'build']);
      return '.next production build succeeded';
    });
  } else if (!PROVIDED_URL) {
    assert.ok(
      fs.existsSync(path.join(ROOT, '.next')),
      'Missing .next directory when running with --skip-build. Run npm run build first.'
    );
  }

  const catalogs = loadStaticCatalogs();

  console.log('\n[Phase 1] Static Hygiene & R6 Regression File Checks');

  await record('Hygiene', 'Zero <style> tags in app/ and components/', async () => {
    const codeFiles = [
      ...walkFiles(path.join(ROOT, 'app'), ['.ts', '.tsx', '.js', '.jsx']),
      ...walkFiles(path.join(ROOT, 'components'), ['.ts', '.tsx', '.js', '.jsx']),
    ];
    assert.ok(codeFiles.length > 0, 'Expected files under app/ and components/');
    for (const file of codeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(
        !/<style[\s>]/i.test(content),
        `Forbidden <style> tag found in ${path.relative(ROOT, file)}`
      );
    }
    return `${codeFiles.length} TSX/JS files clean`;
  });

  await record('Hygiene', 'Zero non-root url("assets/...") paths in styles/', async () => {
    const cssFiles = walkFiles(path.join(ROOT, 'styles'), ['.css']);
    assert.ok(cssFiles.length > 0, 'Expected CSS files under styles/');
    for (const file of cssFiles) {
      const css = fs.readFileSync(file, 'utf8');
      assert.ok(
        !/url\(\s*["']?assets\//i.test(css),
        `Non-root url("assets/...") found in ${path.relative(ROOT, file)}`
      );
    }
    return `${cssFiles.length} CSS files clean`;
  });

  await record('R6 Static', 'Replaced image files exist, £10M Public & Staff Liability text, pink filter & .bd-sidebar CSS intact', async () => {
    for (const relAsset of REPLACED_ASSET_PATHS) {
      const abs = path.join(ROOT, 'public', relAsset.replace(/^\//, ''));
      assert.ok(fs.existsSync(abs), `Missing replaced asset in public/: ${relAsset}`);
    }

    const liabilityFiles = [
      'data/home.ts',
      'data/services.ts',
      'data/industries.ts',
      'data/navigation.ts',
      'data/locations.ts',
      'data/office-cleaning.ts',
      'data/blog.ts',
    ];
    for (const rel of liabilityFiles) {
      const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
      assert.ok(
        src.includes('£10M Public & Staff Liability'),
        `Missing "£10M Public & Staff Liability" in ${rel}`
      );
    }

    const servicesCss = fs.readFileSync(path.join(ROOT, 'styles', 'pages', 'services.css'), 'utf8');
    assert.match(servicesCss, /\.sv-card-icon\s+img[\s\S]*?filter\s*:/, 'Missing pink SVG filter on .sv-card-icon img');
    assert.match(servicesCss, /\.sv-standard-icon\s+img[\s\S]*?filter\s*:/, 'Missing pink SVG filter on .sv-standard-icon img');

    const blogDetailCss = fs.readFileSync(path.join(ROOT, 'styles', 'pages', 'blog-detail.css'), 'utf8');
    assert.match(
      blogDetailCss,
      /\.bd-sidebar\s*\{[\s\S]*?position:\s*sticky;[\s\S]*?top:\s*84px;/,
      'Missing .bd-sidebar sticky top: 84px rule in styles/pages/blog-detail.css'
    );

    return '3 assets on disk, 7 data files liability text, services.css filter & blog-detail.css sticky verified';
  });

  let serverInfo = null;
  const baseUrl = PROVIDED_URL
    ? PROVIDED_URL
    : await (async () => {
        const port = await getFreePort();
        console.log(`\nStarting ephemeral Next.js server on port ${port}...`);
        serverInfo = await startNextServer(port);
        return serverInfo.url;
      })();

  try {
    console.log(`\n[Phase 2] HTTP & SSR Verification (${baseUrl})`);

    await record('R5 SSR', 'GET /locations SSR HTML includes all 12 LOCATIONS_CATALOG links', async () => {
      assert.equal(catalogs.locationSlugs.length, 12, `Expected 12 locations in catalog, got ${catalogs.locationSlugs.length}`);
      const resp = await fetch(`${baseUrl}/locations`);
      assert.equal(resp.status, 200, `Expected 200 on /locations, got ${resp.status}`);
      const html = await resp.text();
      const hrefs = new Set(extractAnchorHrefs(html));
      const districtSlugs = new Set(['city-of-london','shoreditch','west-end','canary-wharf','south-london','holborn','kings-cross','stratford']);
      const specialSlugs = { 'kings-cross':'kings-cross-euston','stratford':'stratford-olympic-park' };
      const missing = catalogs.locationSlugs.filter((slug) => !hrefs.has(districtSlugs.has(slug) ? `/locations/london/${specialSlugs[slug] ?? slug}/` : `/locations/${slug}/`));
      assert.deepEqual(
        missing,
        [],
        `Missing /locations/<slug> links in /locations SSR HTML: ${missing.join(', ')}`
      );
      return 'All 12 LOCATIONS_CATALOG links rendered in SSR HTML';
    });

    await record('R4 SSR', 'All 9 /industries/[slug] pages -> 200 with hyperlinked recommendedServices returning HTTP 200', async () => {
      assert.equal(catalogs.industrySlugs.length, 9, `Expected 9 industries in catalog, got ${catalogs.industrySlugs.length}`);
      const checkedTargets = new Set();

      for (const slug of catalogs.industrySlugs) {
        const route = `/industries/${slug}`;
        const resp = await fetch(`${baseUrl}${route}`);
        assert.equal(resp.status, 200, `Expected 200 on ${route}, got ${resp.status}`);
        const html = await resp.text();

        const wrapMatch = html.match(/<div class="ind-sectors-wrap">([\s\S]*?)<\/div>/i);
        assert.ok(wrapMatch, `Missing .ind-sectors-wrap on ${route}`);
        const wrapHtml = wrapMatch[1];

        const linkHrefs = extractAnchorHrefs(wrapHtml);
        assert.ok(
          linkHrefs.length >= 4,
          `Expected >= 4 recommendedService <a> links on ${route}, found ${linkHrefs.length}`
        );
        assert.ok(
          !/<span\b[^>]*class="[^"]*\bind-sector-pill\b/i.test(wrapHtml),
          `Found unlinked <span class="ind-sector-pill"> on ${route}`
        );

        for (const target of linkHrefs) {
          assert.ok(
            target.startsWith('/services/'),
            `Unexpected recommendedService href "${target}" on ${route}`
          );
          if (!checkedTargets.has(target)) {
            const targetResp = await fetch(`${baseUrl}${target}`);
            assert.equal(
              targetResp.status,
              200,
              `Broken recommendedService link ${target} from ${route}: HTTP ${targetResp.status}`
            );
            checkedTargets.add(target);
          }
        }
      }
      return `9 industry pages verified, ${checkedTargets.size} unique /services/* targets return 200`;
    });

    await record('R6 HTTP', 'Replaced image assets return HTTP 200', async () => {
      for (const assetPath of REPLACED_ASSET_PATHS) {
        const resp = await fetch(`${baseUrl}${assetPath}`);
        assert.equal(resp.status, 200, `Expected 200 for ${assetPath}, got ${resp.status}`);
      }
      return '3 replaced images returned HTTP 200';
    });

    console.log('\n[Phase 3] Real Browser Acceptance Checks via CDP (Desktop 1440x900 & Mobile 390x844)');

    const browser = await launchCdpBrowser();
    try {
      const viewports = [
        { name: 'desktop-1440', width: 1440, height: 900 },
        { name: 'mobile-390', width: 390, height: 844 },
      ];

      // R1, R2, R3, R4, R5, R6 checks across both Desktop (1440x900) and Mobile (390x844)
      for (const vp of viewports) {
        const page = await browser.createPage({ width: vp.width, height: vp.height });
        try {
          // R1: /services social icons in first fold + footer + pink SVG icons + overflow
          await record(`R1 (${vp.name})`, '/services has 2 social icon areas (first fold .sv-hero-socials + footer .socials-bar), 7 exact URLs, SVGs & pink filter', async () => {
            await page.goto(`${baseUrl}/services`);
            assertCleanDiagnostics(page.diagnostics(), `/services ${vp.name}`);
            const imgStats = await scrollAndCheckImages(page);
            assert.deepEqual(imgStats.broken, [], `Broken images on /services: ${JSON.stringify(imgStats.broken)}`);

            await page.evalFn(() => window.scrollTo({ top: 0, behavior: 'instant' }));
            await page.evalFn(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));

            const r1 = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;

              function inspectLinks(container) {
                if (!container) return null;
                const rect = container.getBoundingClientRect();
                const anchors = Array.from(container.querySelectorAll('a'));
                return {
                  rect: {
                    top: Math.round(rect.top),
                    bottom: Math.round(rect.bottom),
                    width: Math.round(rect.width),
                    height: Math.round(rect.height),
                  },
                  links: anchors.map((a) => {
                    const aRect = a.getBoundingClientRect();
                    const svg = a.querySelector('svg');
                    const svgRect = svg ? svg.getBoundingClientRect() : null;
                    return {
                      href: a.getAttribute('href') || '',
                      text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
                      ariaLabel: a.getAttribute('aria-label') || '',
                      width: Math.round(aRect.width),
                      height: Math.round(aRect.height),
                      hasSvg: Boolean(svg),
                      svgWidth: svgRect ? Math.round(svgRect.width) : 0,
                      svgHeight: svgRect ? Math.round(svgRect.height) : 0,
                    };
                  }),
                };
              }

              const heroSocialsEl = document.querySelector('section.page-hero .sv-hero-socials');
              const heroSocials = inspectLinks(heroSocialsEl);
              const footerSocials = inspectLinks(document.querySelector('.socials-bar .social-links'));
              const cardIconFilter = document.querySelector('.sv-card-icon img')
                ? getComputedStyle(document.querySelector('.sv-card-icon img')).filter
                : 'none';
              const standardIconFilter = document.querySelector('.sv-standard-icon img')
                ? getComputedStyle(document.querySelector('.sv-standard-icon img')).filter
                : 'none';

              return {
                scrollW,
                innerW,
                innerH: window.innerHeight,
                heroSocialsInPageHero: Boolean(heroSocialsEl),
                heroSocials,
                footerSocials,
                cardIconFilter,
                standardIconFilter,
              };
            });

            assert.ok(r1.scrollW <= r1.innerW, `Horizontal overflow on /services (${vp.name}): ${r1.scrollW} > ${r1.innerW}`);
            assert.ok(r1.heroSocials && r1.heroSocialsInPageHero, 'Missing first-fold .sv-hero-socials inside section.page-hero on /services');
            assert.ok(
              r1.heroSocials.rect.width > 0 && r1.heroSocials.rect.height > 0,
              `.sv-hero-socials has zero bounding box (${vp.name}): ${JSON.stringify(r1.heroSocials.rect)}`
            );
            assert.ok(r1.footerSocials, 'Missing footer .socials-bar .social-links on /services');
            if (vp.width >= 1200) {
              assert.ok(
                r1.heroSocials.rect.top >= 0 && r1.heroSocials.rect.top < r1.innerH,
                `.sv-hero-socials not visible in first fold (${vp.name}): top=${r1.heroSocials.rect.top}, innerH=${r1.innerH}`
              );
            }

            for (const [areaName, area] of [
              ['.sv-hero-socials', r1.heroSocials],
              ['footer .socials-bar', r1.footerSocials],
            ]) {
              assert.equal(
                area.links.length,
                EXPECTED_SOCIALS.length,
                `Expected ${EXPECTED_SOCIALS.length} social links in ${areaName}, got ${area.links.length}`
              );
              for (const expected of EXPECTED_SOCIALS) {
                const match = area.links.find((l) => l.href === expected.href);
                assert.ok(match, `Missing expected social URL "${expected.href}" (${expected.label}) in ${areaName}`);
                assert.ok(
                  match.width > 0 && match.height > 0,
                  `Social link ${expected.label} in ${areaName} has zero bounding box (${match.width}x${match.height})`
                );
                assert.ok(match.hasSvg, `Social link ${expected.label} in ${areaName} missing inline <svg>`);
                assert.ok(
                  match.svgWidth > 0 && match.svgHeight > 0,
                  `Social icon SVG for ${expected.label} in ${areaName} has zero size (${match.svgWidth}x${match.svgHeight})`
                );
              }
            }

            assert.notEqual(r1.cardIconFilter, 'none', 'Pink SVG filter missing on .sv-card-icon img');
            assert.notEqual(r1.standardIconFilter, 'none', 'Pink SVG filter missing on .sv-standard-icon img');
            return `2 areas x 7 live URLs with SVGs, first-fold top=${r1.heroSocials.rect.top}px, overflow=${r1.scrollW}<=${r1.innerW}`;
          });

          // R2: Shared footer address across /, /services, /industries, /locations, /blog, /contact
          await record(`R2 (${vp.name})`, 'Shared footer <address class="footer-offices"> renders exact multi-line London & Birmingham addresses across all 6 core routes', async () => {
            const routes = ['/', '/services', '/industries', '/locations', '/blog', '/contact'];
            for (const route of routes) {
              await page.goto(`${baseUrl}${route}`);
              assertCleanDiagnostics(page.diagnostics(), `${route} ${vp.name}`);

              const footerCheck = await page.evalFn(() => {
                const scrollW = document.documentElement.scrollWidth;
                const innerW = window.innerWidth;
                const addrEl = document.querySelector('footer address.footer-offices');
                const entries = addrEl
                  ? Array.from(addrEl.querySelectorAll('.footer-office-lines')).map((el) =>
                      (el.innerText || '')
                        .split(/\r?\n/)
                        .map((l) => l.trim())
                        .filter(Boolean)
                    )
                  : [];
                const rawLines = addrEl
                  ? (addrEl.innerText || '')
                      .split(/\r?\n/)
                      .map((l) => l.trim())
                      .filter(Boolean)
                  : [];
                return {
                  scrollW,
                  innerW,
                  hasAddressTag: Boolean(addrEl),
                  entries,
                  rawLines,
                };
              });

              assert.ok(
                footerCheck.scrollW <= footerCheck.innerW,
                `Horizontal overflow on ${route} (${vp.name}): ${footerCheck.scrollW} > ${footerCheck.innerW}`
              );
              assert.ok(
                footerCheck.hasAddressTag,
                `Missing <address class="footer-offices"> in footer on ${route}`
              );

              if (footerCheck.entries.length >= 2) {
                assert.deepEqual(
                  footerCheck.entries[0],
                  EXPECTED_LONDON_ADDRESS_LINES,
                  `London footer address lines mismatch on ${route}: ${JSON.stringify(footerCheck.entries[0])}`
                );
                assert.deepEqual(
                  footerCheck.entries[1],
                  EXPECTED_BIRMINGHAM_ADDRESS_LINES,
                  `Birmingham footer address lines mismatch on ${route}: ${JSON.stringify(footerCheck.entries[1])}`
                );
              } else {
                assert.deepEqual(
                  footerCheck.rawLines,
                  [...EXPECTED_LONDON_ADDRESS_LINES, ...EXPECTED_BIRMINGHAM_ADDRESS_LINES],
                  `Footer address lines mismatch on ${route}: ${JSON.stringify(footerCheck.rawLines)}`
                );
              }
            }
            return `6 routes verified with exact 2-line London & 3-line Birmingham <address>`;
          });

          // R3: /services/office-cleaning-london 4 right-hand boxes
          await record(`R3 (${vp.name})`, '/services/office-cleaning-london 4 right-hand .oc-bento-tile boxes populated, balanced & R6 liability intact', async () => {
            await page.goto(`${baseUrl}/services/office-cleaning-london`);
            assertCleanDiagnostics(page.diagnostics(), `/services/office-cleaning-london ${vp.name}`);
            const imgStats = await scrollAndCheckImages(page);
            assert.deepEqual(imgStats.broken, [], `Broken images on /services/office-cleaning-london: ${JSON.stringify(imgStats.broken)}`);

            const r3 = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;
              const bodyText = document.body.innerText || '';
              const anchorCard = document.querySelector('.oc-plum-anchor');
              const anchorHeight = anchorCard ? Math.round(anchorCard.getBoundingClientRect().height) : 0;
              const tiles = Array.from(document.querySelectorAll('.oc-bento-tile')).map((tile) => {
                const r = tile.getBoundingClientRect();
                const badges = Array.from(tile.querySelectorAll('.oc-bento-tile-badges > *'))
                  .map((el) => (el.textContent || '').trim())
                  .filter(Boolean);
                const heading = tile.querySelector('h3')?.textContent?.trim() || '';
                const desc = tile.querySelector('p')?.textContent?.trim() || '';
                const highlights = Array.from(tile.querySelectorAll('ul li'))
                  .map((li) => (li.textContent || '').trim())
                  .filter(Boolean);
                const foot = tile.querySelector('.oc-bento-tile-foot')?.textContent?.trim() || '';
                return {
                  height: Math.round(r.height),
                  width: Math.round(r.width),
                  badges,
                  heading,
                  desc,
                  highlights,
                  foot,
                };
              });
              return { scrollW, innerW, anchorHeight, tiles, hasLiability: bodyText.includes('£10M Public & Staff Liability') };
            });

            assert.ok(r3.scrollW <= r3.innerW, `Horizontal overflow on /services/office-cleaning-london (${vp.name}): ${r3.scrollW} > ${r3.innerW}`);
            assert.ok(r3.hasLiability, 'Missing "£10M Public & Staff Liability" text on /services/office-cleaning-london');
            assert.equal(r3.tiles.length, 4, `Expected 4 .oc-bento-tile boxes, got ${r3.tiles.length}`);

            for (const tile of r3.tiles) {
              assert.ok(tile.heading.length > 0, 'Tile missing <h3> heading');
              assert.ok(tile.desc.length > 0, `Tile "${tile.heading}" missing description`);
              assert.ok(
                tile.badges.length >= 2,
                `Tile "${tile.heading}" expected badge + metric (>=2 pills), got ${JSON.stringify(tile.badges)}`
              );
              assert.ok(
                tile.highlights.length >= 3,
                `Tile "${tile.heading}" expected >=3 checklist highlights, got ${tile.highlights.length}`
              );
              assert.ok(tile.foot.length > 0, `Tile "${tile.heading}" missing grounded footer note`);
              assert.ok(tile.height >= 200, `Tile "${tile.heading}" height unexpectedly small: ${tile.height}px`);
            }

            const heights = r3.tiles.map((t) => t.height);
            const minH = Math.min(...heights);
            const maxH = Math.max(...heights);
            assert.ok(
              maxH / minH <= 1.35,
              `Unbalanced .oc-bento-tile heights (${vp.name}): min=${minH}px, max=${maxH}px`
            );
            return `4 tiles populated (heights ${minH}–${maxH}px), overflow=${r3.scrollW}<=${r3.innerW}`;
          });

          // R4: /industries centering + /industries/corporate-and-multi-site-cleaning-london/ links
          await record(`R4 (${vp.name})`, '/industries .in-standards-grid centered & /industries/corporate-and-multi-site-cleaning-london/ links all 4 recommendedServices', async () => {
            await page.goto(`${baseUrl}/industries`);
            assertCleanDiagnostics(page.diagnostics(), `/industries ${vp.name}`);
            const indImgStats = await scrollAndCheckImages(page);
            assert.deepEqual(indImgStats.broken, [], `Broken images on /industries: ${JSON.stringify(indImgStats.broken)}`);

            const indAudit = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;
              const grid = document.querySelector('.in-standards-grid');
              const container = grid ? grid.closest('.container') : null;
              const cards = grid ? Array.from(grid.querySelectorAll('.in-standard-card')) : [];
              const gtc = grid ? getComputedStyle(grid).gridTemplateColumns : 'none';
              const colCount = gtc === 'none' ? 0 : gtc.trim().split(/\s+/).filter(Boolean).length;
              const gRect = grid ? grid.getBoundingClientRect() : null;
              const cRect = container ? container.getBoundingClientRect() : null;
              const gridRect = gRect ? { left: gRect.left, right: gRect.right, width: gRect.width } : null;
              const containerRect = cRect ? { left: cRect.left, right: cRect.right, width: cRect.width } : null;
              const cardRects = cards.map((c) => {
                const r = c.getBoundingClientRect();
                return { left: r.left, right: r.right, width: r.width };
              });
              return { scrollW, innerW, colCount, gridRect, containerRect, cardRects };
            });

            assert.ok(indAudit.scrollW <= indAudit.innerW, `Horizontal overflow on /industries (${vp.name}): ${indAudit.scrollW} > ${indAudit.innerW}`);
            assert.equal(indAudit.cardRects.length, 3, `Expected 3 .in-standard-card elements, got ${indAudit.cardRects.length}`);

            if (vp.width >= 1200) {
              assert.equal(indAudit.colCount, 3, `Expected 3 columns in .in-standards-grid on desktop, got ${indAudit.colCount}`);
              const leftMargin = indAudit.cardRects[0].left - indAudit.containerRect.left;
              const rightMargin = indAudit.containerRect.right - indAudit.cardRects[2].right;
              assert.ok(
                Math.abs(leftMargin - rightMargin) <= 6,
                `3 square cards not centered in container: leftMargin=${leftMargin.toFixed(1)}px vs rightMargin=${rightMargin.toFixed(1)}px`
              );
            }

            await page.goto(`${baseUrl}/industries/corporate-and-multi-site-cleaning-london/`);
            assertCleanDiagnostics(page.diagnostics(), `/industries/corporate-and-multi-site-cleaning-london/ ${vp.name}`);

            const corpAudit = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;
              const wrap = document.querySelector('.ind-sectors-wrap');
              const links = wrap
                ? Array.from(wrap.querySelectorAll('a')).map((a) => ({
                    label: (a.textContent || '').replace(/\s+/g, ' ').trim(),
                    href: a.getAttribute('href') || '',
                  }))
                : [];
              const spans = wrap ? wrap.querySelectorAll('span.ind-sector-pill').length : 0;
              return { scrollW, innerW, links, spans };
            });

            assert.ok(corpAudit.scrollW <= corpAudit.innerW, `Horizontal overflow on /industries/corporate-and-multi-site-cleaning-london/ (${vp.name})`);
            assert.equal(corpAudit.spans, 0, 'Found non-link span.ind-sector-pill on /industries/corporate-and-multi-site-cleaning-london/');
            assert.equal(corpAudit.links.length, EXPECTED_CORPORATE_RECOMMENDED_SERVICES.length);
            for (const expected of EXPECTED_CORPORATE_RECOMMENDED_SERVICES) {
              const found = corpAudit.links.find((l) => l.href.replace(/\/$/, '') === expected.href.replace(/\/$/, '') && l.label.includes(expected.label));
              assert.ok(
                found,
                `Missing hyperlinked recommendedService ${expected.label} -> ${expected.href}; got ${JSON.stringify(corpAudit.links)}`
              );
            }
            return `3-col centered=${vp.width >= 1200 ? 'yes' : 'mobile-1col'}, 4 hyperlinked recommendedServices`;
          });
        } finally {
          await page.close();
        }
      }

      // Desktop-specific deep interactive & geometry tests (R5 & R6 sticky sidebar)
      const desktopPage = await browser.createPage({ width: 1440, height: 900 });
      try {
        await record('R5 Interactive (desktop-1440)', '/locations #london-areas has all 49 areas across 6 sub-regions, loads 3->6->9 on click & scroll, resets on sub-region switch & stays visible after UK Regional Hubs -> All Locations', async () => {
          await desktopPage.goto(`${baseUrl}/locations`);
          assertCleanDiagnostics(desktopPage.diagnostics(), '/locations interactive');
          const imgStats = await scrollAndCheckImages(desktopPage);
          assert.deepEqual(imgStats.broken, [], `Broken images on /locations: ${JSON.stringify(imgStats.broken)}`);

          // Check initial state: 12 catalog cards + 3 progressive London area cards
          const initial = await desktopPage.evalFn(() => {
            const districtLinks = Array.from(
              document.querySelectorAll('#locations-directory .lc-districts-grid a[href^="/locations/"]')
            ).map((a) => a.getAttribute('href'));
            const areaCards = Array.from(document.querySelectorAll('#london-areas .lc-area-card'));
            const regionBtns = Array.from(
              document.querySelectorAll('#london-areas [role="group"] button')
            ).map((b) => (b.textContent || '').replace(/\s+/g, ' ').trim());
            const status = document.querySelector('#london-areas [aria-live="polite"]')?.textContent?.trim() || '';
            return {
              districtLinkCount: districtLinks.length,
              initialAreaCount: areaCards.length,
              regionBtns,
              status,
            };
          });

          assert.equal(initial.districtLinkCount, 8, `Expected all 8 district cards in #locations-directory, got ${initial.districtLinkCount}`);
          assert.equal(initial.initialAreaCount, 3, `Expected #london-areas to initially show 3 cards, got ${initial.initialAreaCount}`);
          assert.match(initial.status, /Showing\s+3\s+of\s+49\s+London\s+areas/i);
          assert.equal(initial.regionBtns.length, 7, `Expected 7 region filter buttons (All + 6 sub-regions), got ${initial.regionBtns.length}`);

          // Scroll sentinel into view once -> IntersectionObserver loads strictly +3 (3 -> 6) without cascading
          await desktopPage.evalFn(() => {
            const sentinel = document.querySelector('#london-areas .lc-areas-sentinel');
            if (sentinel) sentinel.scrollIntoView({ behavior: 'instant', block: 'center' });
          });
          await desktopPage.waitForFunction(
            () => document.querySelectorAll('#london-areas .lc-area-card').length >= 6,
            undefined,
            6000
          );
          await desktopPage.evalFn(() => new Promise((r) => setTimeout(r, 400)));
          const afterScrollCount = await desktopPage.evalFn(
            () => document.querySelectorAll('#london-areas .lc-area-card').length
          );
          assert.equal(
            afterScrollCount,
            6,
            `Expected single sentinel intersection to load strictly 6 cards (no cascade), got ${afterScrollCount}`
          );

          // Click "Load 3 more areas" -> increments by strictly +3 (6 -> 9) without cascading
          await desktopPage.clickButtonByText('Load 3 more areas', '#london-areas');
          await desktopPage.waitForFunction(
            () => document.querySelectorAll('#london-areas .lc-area-card').length >= 9,
            undefined,
            6000
          );
          await desktopPage.evalFn(() => new Promise((r) => setTimeout(r, 400)));
          const afterClickCount = await desktopPage.evalFn(
            () => document.querySelectorAll('#london-areas .lc-area-card').length
          );
          assert.equal(
            afterClickCount,
            9,
            `Expected clicking "Load 3 more areas" to advance strictly 6 -> 9 (no cascade), got ${afterClickCount}`
          );

          // Switch to each sub-region while #london-areas is in view -> resets strictly to 3 & stays at 3 after 400ms
          const allRenderedHrefs = new Set();
          for (const [regionKey, expectedNames] of Object.entries(EXPECTED_LONDON_AREAS_BY_REGION)) {
            const labelPatternMap = {
              city: '^City of London',
              central: '^Central / West End',
              west: '^West London',
              north: '^North London',
              east: '^East London',
              south: '^South London',
            };

            await desktopPage.clickButtonByText(labelPatternMap[regionKey], '#london-areas [role="group"]');
            await desktopPage.waitForFunction(
              () => document.querySelectorAll('#london-areas .lc-area-card').length === 3,
              undefined,
              4000
            );
            await desktopPage.evalFn(() => new Promise((r) => setTimeout(r, 400)));
            const countAfterSwitch = await desktopPage.evalFn(
              () => document.querySelectorAll('#london-areas .lc-area-card').length
            );
            assert.equal(
              countAfterSwitch,
              3,
              `Sub-region "${regionKey}" did not remain at 3 cards after 400ms (auto-cascaded to ${countAfterSwitch})`
            );

            // Load remaining areas in this sub-region 3 at a time via button
            for (let step = 0; step < 6; step += 1) {
              const curCount = await desktopPage.evalFn(
                () => document.querySelectorAll('#london-areas .lc-area-card').length
              );
              if (curCount >= expectedNames.length) break;
              await desktopPage.clickButtonByText('Load 3 more areas', '#london-areas');
              await desktopPage.waitForFunction(
                (prev) => document.querySelectorAll('#london-areas .lc-area-card').length > prev,
                curCount
              );
            }

            const rendered = await desktopPage.evalFn(() => {
              const cards = Array.from(document.querySelectorAll('#london-areas .lc-area-card'));
              return cards.map((c) => ({
                name: c.querySelector('h3')?.textContent?.trim() || '',
                hrefs: Array.from(c.querySelectorAll('a')).map((a) => a.getAttribute('href') || ''),
              }));
            });

            assert.equal(
              rendered.length,
              expectedNames.length,
              `Sub-region "${regionKey}" expected ${expectedNames.length} areas, got ${rendered.length}`
            );

            const renderedNames = rendered.map((r) => normalizeApostrophes(r.name));
            const expectedNormalized = expectedNames.map((n) => normalizeApostrophes(n));
            assert.deepEqual(
              renderedNames,
              expectedNormalized,
              `Sub-region "${regionKey}" area names mismatch`
            );

            for (const card of rendered) {
              assert.ok(card.hrefs.length >= 1, `Area card "${card.name}" missing link`);
              for (const href of card.hrefs) {
                allRenderedHrefs.add(href);
              }
            }
          }

          // Verify every collected area href returns HTTP 200
          for (const href of allRenderedHrefs) {
            const resp = await fetch(`${baseUrl}${href}`);
            assert.equal(resp.status, 200, `Area link ${href} returned HTTP ${resp.status}`);
          }

          // Toggle UK Regional Hubs -> All Locations and verify #london-areas remains visible (opacity: 1)
          await desktopPage.clickButtonByText('^UK Regional Hubs', '#locations-directory .lc-filter-row');
          await desktopPage.waitForFunction(
            () => !document.querySelector('#london-areas')
          );

          await desktopPage.clickButtonByText('^All Locations', '#locations-directory .lc-filter-row');
          await desktopPage.waitForFunction(
            () => Boolean(document.querySelector('#london-areas'))
          );
          await desktopPage.evalFn(() => {
            document.querySelector('#london-areas')?.scrollIntoView({ behavior: 'instant', block: 'center' });
          });
          await desktopPage.evalFn(() => new Promise((r) => setTimeout(r, 250)));

          const visibilityAfterToggle = await desktopPage.evalFn(() => {
            const sec = document.querySelector('#locations-directory');
            const areas = document.querySelector('#london-areas');
            return {
              sectionOpacity: sec ? getComputedStyle(sec).opacity : '0',
              areasOpacity: areas ? getComputedStyle(areas).opacity : '0',
              areasHeight: areas ? Math.round(areas.getBoundingClientRect().height) : 0,
            };
          });

          assert.equal(visibilityAfterToggle.sectionOpacity, '1', '#locations-directory stuck below opacity 1 after filter toggle');
          assert.equal(visibilityAfterToggle.areasOpacity, '1', '#london-areas stuck below opacity 1 after filter toggle');
          assert.ok(visibilityAfterToggle.areasHeight > 100, '#london-areas collapsed after filter toggle');

          return `49 areas across 6 sub-regions verified, 3->6->9 click & scroll, ${allRenderedHrefs.size} unique hrefs HTTP 200, post-toggle opacity=1`;
        });

        await record('R5 Hub (desktop-1440)', '/locations/london has clickable links for all 8 keyAreas + /locations#london-areas CTA', async () => {
          await desktopPage.goto(`${baseUrl}/locations/london`);
          assertCleanDiagnostics(desktopPage.diagnostics(), '/locations/london');

          const londonAudit = await desktopPage.evalFn(() => {
            const panel = document.querySelector('.ld-areas-panel');
            const links = panel
              ? Array.from(panel.querySelectorAll('a')).map((a) => ({
                  text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
                  href: a.getAttribute('href') || '',
                }))
              : [];
            return { hasPanel: Boolean(panel), links };
          });

          assert.ok(londonAudit.hasPanel, 'Missing .ld-areas-panel on /locations/london');
          const hrefSet = new Set(londonAudit.links.map((l) => l.href));

          for (const expectedHref of EXPECTED_LONDON_KEY_AREA_HREFS) {
            assert.ok(
              hrefSet.has(expectedHref),
              `Missing clickable keyArea link ${expectedHref} in .ld-areas-panel on /locations/london; got ${JSON.stringify([...hrefSet])}`
            );
            const resp = await fetch(`${baseUrl}${expectedHref}`);
            assert.equal(resp.status, 200, `District link ${expectedHref} returned HTTP ${resp.status}`);
          }

          assert.ok(
            hrefSet.has('/locations#london-areas') || hrefSet.has('/locations/#london-areas'),
            `Missing /locations#london-areas CTA in .ld-areas-panel on /locations/london`
          );
          return '8 clickable keyArea links + /locations#london-areas CTA verified';
        });

        await record('R6 Regression (desktop-1440)', '/blogs/retail-cleaning-guide/ .bd-sidebar sticky spacing keeps quote button unclipped', async () => {
          await desktopPage.goto(`${baseUrl}/blogs/retail-cleaning-guide/`);
          assertCleanDiagnostics(desktopPage.diagnostics(), '/blogs/retail-cleaning-guide/');

          const stickyAudit = await desktopPage.evalFn(async () => {
            const sidebar = document.querySelector('.bd-sidebar');
            if (!sidebar) return null;
            const docTop = Math.round(sidebar.getBoundingClientRect().top + window.scrollY);
            window.scrollTo({ top: Math.round(docTop + 260), behavior: 'instant' });
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

            // Scroll sidebar internally to its bottom so the quote CTA is brought into view if needed
            sidebar.scrollTop = sidebar.scrollHeight;
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

            const cs = getComputedStyle(sidebar);
            const sidebarRect = sidebar.getBoundingClientRect();
            const quoteBtn = sidebar.querySelector('.bd-quote-actions a, .bd-quote-actions .btn');
            const btnRect = quoteBtn ? quoteBtn.getBoundingClientRect() : null;

            return {
              position: cs.position,
              top: cs.top,
              maxHeight: cs.maxHeight,
              overflowY: cs.overflowY,
              sidebarRect: {
                top: Math.round(sidebarRect.top),
                bottom: Math.round(sidebarRect.bottom),
                height: Math.round(sidebarRect.height),
              },
              btnRect: btnRect
                ? {
                    top: Math.round(btnRect.top),
                    bottom: Math.round(btnRect.bottom),
                    height: Math.round(btnRect.height),
                  }
                : null,
              viewportH: window.innerHeight,
            };
          });

          assert.ok(stickyAudit, 'Missing .bd-sidebar on /blogs/retail-cleaning-guide/');
          assert.equal(stickyAudit.position, 'sticky', `Expected .bd-sidebar position: sticky, got ${stickyAudit.position}`);
          assert.equal(stickyAudit.top, '84px', `Expected .bd-sidebar top: 84px, got ${stickyAudit.top}`);
          assert.ok(stickyAudit.btnRect, 'Missing quote CTA button inside .bd-sidebar .bd-quote-actions');
          assert.ok(
            stickyAudit.btnRect.height >= 40 &&
              stickyAudit.btnRect.bottom <= stickyAudit.viewportH &&
              stickyAudit.btnRect.bottom <= stickyAudit.sidebarRect.bottom + 2,
            `Quote CTA button clipped in .bd-sidebar: ${JSON.stringify(stickyAudit)}`
          );

          return `sticky top=84px, quote CTA bottom=${stickyAudit.btnRect.bottom}px <= viewport ${stickyAudit.viewportH}px`;
        });
      } finally {
        await desktopPage.close();
      }
    } finally {
      await browser.close();
    }
  } finally {
    if (serverInfo?.child) {
      await killProcessTree(serverInfo.child);
    }
  }

  console.log('\n=== Summary ===');
  const passed = results.filter((r) => r.status === 'PASS').length;
  console.log(`Passed: ${passed}/${results.length} | Failed: ${failures}`);
  if (failures > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('\nFatal error:', err);
  process.exit(1);
});
