#!/usr/bin/env node
/**
 * Dedicated black-box acceptance & browser UI verification suite for the
 * Dazzle London Blog (/blog and /blog/[slug]).
 *
 * Uses ONLY in-project files and Node.js built-in modules (including Node's
 * built-in WebSocket client speaking Chrome DevTools Protocol against a locally
 * installed Chromium / Edge / Chrome binary). Zero external package dependencies.
 *
 * Usage:
 *   node tests/verify-blog.mjs               # Run tsc, lint, build + full suite
 *   node tests/verify-blog.mjs --skip-build  # Use existing .next build
 *   node tests/verify-blog.mjs --url=http://127.0.0.1:3000
 */

import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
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

function stripTagsAndNormalize(html) {
  return decodeHtmlEntities(String(html ?? '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeMatch(text) {
  return decodeHtmlEntities(String(text ?? ''))
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? stripTagsAndNormalize(match[1]) : '';
}

function extractH1s(html) {
  const out = [];
  for (const match of html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)) {
    out.push(stripTagsAndNormalize(match[1]));
  }
  return out;
}

function extractCanonicalHrefs(html) {
  const hrefs = [];
  for (const match of html.matchAll(/<link\b([^>]*)>/gi)) {
    const attrs = match[1];
    if (!/\brel\s*=\s*(?:["']canonical["']|canonical\b)/i.test(attrs)) continue;
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (hrefMatch) {
      hrefs.push(decodeHtmlEntities(hrefMatch[1] ?? hrefMatch[2] ?? ''));
    }
  }
  return hrefs;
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
      // keep polling until ready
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
 * Minimal self-contained Chrome DevTools Protocol client over Node's built-in WebSocket.
 */
async function launchCdpBrowser() {
  const executablePath = findBrowserExecutable();
  const cdpPort = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dazzle-blog-cdp-'));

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
        // poll until DevTools HTTP endpoint responds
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
            const match = buttons.find((b) => re.test((b.textContent || '').replace(/\s+/g, ' ').trim()));
            if (!match) return null;
            match.scrollIntoView({ behavior: 'instant', block: 'center' });
            const rect = match.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return null;
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
          },
          { sel: containerSelector, pattern: textRegexSource }
        );
        assert.ok(point, `Could not find visible button matching /${textRegexSource}/i in ${containerSelector}`);
        await clickByPoint(point);
      }

      async function clickSelector(selector) {
        const point = await evalFn((sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          el.scrollIntoView({ behavior: 'instant', block: 'center' });
          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return null;
          return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }, selector);
        assert.ok(point, `Could not find visible element for selector: ${selector}`);
        await clickByPoint(point);
      }

      async function pressTab() {
        await pSend('Input.dispatchKeyEvent', {
          type: 'rawKeyDown',
          key: 'Tab',
          code: 'Tab',
          windowsVirtualKeyCode: 9,
          nativeVirtualKeyCode: 9,
        });
        await pSend('Input.dispatchKeyEvent', {
          type: 'keyUp',
          key: 'Tab',
          code: 'Tab',
          windowsVirtualKeyCode: 9,
          nativeVirtualKeyCode: 9,
        });
      }

      async function goBack() {
        const hist = await pSend('Page.getNavigationHistory');
        assert.ok(hist.currentIndex > 0, 'Cannot go back: no previous history entry');
        const prevEntry = hist.entries[hist.currentIndex - 1];
        await pSend('Page.navigateToHistoryEntry', { entryId: prevEntry.id });
        return prevEntry.url;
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
        clickSelector,
        pressTab,
        goBack,
        resetDiagnostics,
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
      fs.rmSync(userDataDir, { recursive: true, force: true });
    }

    return { executablePath, createPage, close };
  } catch (err) {
    await killProcessTree(child);
    fs.rmSync(userDataDir, { recursive: true, force: true });
    throw err;
  }
}

async function scrollAndCheckImages(page) {
  return page.evalFn(async () => {
    const imgs = Array.from(document.querySelectorAll('img'));
    for (const img of imgs) {
      if (!img.complete) {
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
      }
    }
    await new Promise((r) => setTimeout(r, 150));
    const deadline = Date.now() + 5000;
    while (Date.now() < deadline) {
      if (imgs.every((i) => i.complete)) break;
      await new Promise((r) => setTimeout(r, 50));
    }
    const broken = imgs
      .filter((i) => !i.complete || i.naturalWidth <= 0)
      .map((i) => ({ src: i.getAttribute('src'), complete: i.complete, naturalWidth: i.naturalWidth }));
    return { total: imgs.length, broken };
  });
}

async function main() {
  console.log('=== Dazzle London Blog Acceptance & Browser UI Verification ===');

  if (!SKIP_BUILD && !PROVIDED_URL) {
    console.log('\n[Phase 0] TypeScript, ESLint & Production Build');
    await record('Build', 'npx tsc --noEmit', async () => {
      await runCmd('npx', ['tsc', '--noEmit']);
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

  console.log('\n[Phase 1] Static Data, Assets, Navigation & Hygiene Checks');

  const blogMod = await import(pathToFileURL(path.join(ROOT, 'data', 'blog.ts')).href);
  const homeMod = await import(pathToFileURL(path.join(ROOT, 'data', 'home.ts')).href);
  const navMod = await import(pathToFileURL(path.join(ROOT, 'data', 'navigation.ts')).href);

  const { BLOG_POSTS, BLOG_CATEGORIES, BLOG_TAGS, POSTS_PER_PAGE } = blogMod;
  const { INSIGHTS_DATA } = homeMod;
  const { HEADER_NAV_ITEMS, ABOUT_MEGA_GROUPS, FOOTER_COLUMNS } = navMod;

  await record('Data', '12 unique slugs, 4 categories (3 posts each), 8 tags, valid relatedSlugs', async () => {
    assert.equal(POSTS_PER_PAGE, 6, `Expected POSTS_PER_PAGE=6, got ${POSTS_PER_PAGE}`);
    assert.equal(BLOG_POSTS.length, 12, `Expected 12 blog posts, got ${BLOG_POSTS.length}`);
    const slugSet = new Set(BLOG_POSTS.map((p) => p.slug));
    assert.equal(slugSet.size, 12, 'Duplicate blog post slugs detected');

    assert.equal(BLOG_CATEGORIES.length, 4, `Expected 4 categories, got ${BLOG_CATEGORIES.length}`);
    const catMap = new Map(BLOG_CATEGORIES.map((c) => [c.slug, c]));
    assert.equal(catMap.size, 4, 'Duplicate category slugs detected');
    for (const cat of BLOG_CATEGORIES) {
      const count = BLOG_POSTS.filter((p) => p.category === cat.slug).length;
      assert.equal(count, 3, `Expected 3 posts in category "${cat.slug}", got ${count}`);
    }

    assert.equal(BLOG_TAGS.length, 8, `Expected 8 tags, got ${BLOG_TAGS.length}`);
    const tagSet = new Set(BLOG_TAGS.map((t) => t.slug));
    assert.equal(tagSet.size, 8, 'Duplicate tag slugs detected');
    for (const tag of BLOG_TAGS) {
      const count = BLOG_POSTS.filter((p) => p.tags.includes(tag.slug)).length;
      assert.ok(count >= 1, `Unused tag "${tag.slug}" in BLOG_TAGS`);
    }

    for (const post of BLOG_POSTS) {
      const cat = catMap.get(post.category);
      assert.ok(cat, `Post "${post.slug}" has unknown category "${post.category}"`);
      assert.equal(
        post.categoryLabel,
        cat.label,
        `Post "${post.slug}" categoryLabel "${post.categoryLabel}" !== "${cat.label}"`
      );
      assert.ok(post.tags.length > 0, `Post "${post.slug}" has no tags`);
      for (const t of post.tags) {
        assert.ok(tagSet.has(t), `Post "${post.slug}" has unknown tag "${t}"`);
      }
      assert.equal(
        post.relatedSlugs.length,
        3,
        `Post "${post.slug}" expected 3 relatedSlugs, got ${post.relatedSlugs.length}`
      );
      const relSet = new Set(post.relatedSlugs);
      assert.equal(relSet.size, 3, `Post "${post.slug}" has duplicate relatedSlugs`);
      for (const rel of post.relatedSlugs) {
        assert.notEqual(rel, post.slug, `Post "${post.slug}" has self-referential relatedSlug`);
        assert.ok(slugSet.has(rel), `Post "${post.slug}" has unknown relatedSlug "${rel}"`);
      }
    }
    return '12 posts, 4 categories x3, 8 tags, all relatedSlugs valid';
  });

  await record('Data', 'Every section with a heading has a unique non-empty id; all blog assets exist in public/assets/', async () => {
    const publicDir = path.join(ROOT, 'public');
    let checkedAssets = 0;

    for (const post of BLOG_POSTS) {
      const sectionIds = new Set();
      assert.ok(post.sections.length > 0, `Post "${post.slug}" has empty sections`);
      for (const sec of post.sections) {
        if (sec.heading) {
          assert.ok(
            typeof sec.id === 'string' && sec.id.trim().length > 0,
            `Post "${post.slug}" section with heading "${sec.heading}" missing non-empty id`
          );
        }
        if (sec.id) {
          assert.ok(
            !sectionIds.has(sec.id),
            `Post "${post.slug}" has duplicate section id "${sec.id}"`
          );
          sectionIds.add(sec.id);
        }
      }

      for (const assetUrl of [post.heroImage?.src, post.author?.avatarSrc]) {
        assert.ok(
          typeof assetUrl === 'string' && assetUrl.startsWith('/assets/'),
          `Post "${post.slug}" invalid asset path "${assetUrl}"`
        );
        const absAsset = path.join(publicDir, assetUrl.replace(/^\//, ''));
        assert.ok(
          fs.existsSync(absAsset),
          `Missing asset on disk for post "${post.slug}": ${absAsset}`
        );
        checkedAssets += 1;
      }
    }
    return `${checkedAssets} image/avatar files verified + unique section IDs`;
  });

  await record('Data', 'Navigation & Homepage INSIGHTS_DATA wired to /blog and /blog/[slug]', async () => {
    const headerBlog = HEADER_NAV_ITEMS.find((i) => i.label === 'Blog');
    assert.equal(headerBlog?.href, '/blog', 'HEADER_NAV_ITEMS Blog must point to /blog');

    const aboutLinks = ABOUT_MEGA_GROUPS.flatMap((g) => g.links);
    const insightsNav = aboutLinks.find((l) => /insights/i.test(l.label));
    assert.equal(insightsNav?.href, '/blog', 'ABOUT_MEGA_GROUPS Insights link must point to /blog');

    const footerLinks = FOOTER_COLUMNS.flatMap((c) => c.links);
    const footerBlog = footerLinks.find((l) => l.label === 'Blog');
    assert.equal(footerBlog?.href, '/blog', 'FOOTER_COLUMNS Blog must point to /blog');

    assert.equal(INSIGHTS_DATA.ctaHref, '/blog', 'INSIGHTS_DATA.ctaHref must be /blog');
    assert.equal(INSIGHTS_DATA.posts.length, 3, 'INSIGHTS_DATA.posts must have 3 featured posts');
    const slugSet = new Set(BLOG_POSTS.map((p) => p.slug));
    for (const p of INSIGHTS_DATA.posts) {
      assert.ok(p.slug && slugSet.has(p.slug), `INSIGHTS_DATA post "${p.title}" has invalid slug "${p.slug}"`);
    }
    return 'Header, MegaMenu, Footer, and INSIGHTS_DATA wired to /blog';
  });

  await record('Hygiene', 'Zero <style> tags in blog TSX and zero non-root url("assets/...") in blog CSS', async () => {
    const tsxFiles = [
      ...walkFiles(path.join(ROOT, 'app', 'blog'), ['.ts', '.tsx']),
      ...walkFiles(path.join(ROOT, 'components', 'blog'), ['.ts', '.tsx']),
    ];
    assert.ok(tsxFiles.length > 0, 'Expected files under app/blog/ and components/blog/');
    for (const f of tsxFiles) {
      const content = fs.readFileSync(f, 'utf8');
      assert.ok(!/<style[\s>]/i.test(content), `Forbidden <style> tag in ${path.relative(ROOT, f)}`);
    }

    const cssFiles = ['blog.css', 'blog-detail.css'].map((name) =>
      path.join(ROOT, 'styles', 'pages', name)
    );
    for (const f of cssFiles) {
      assert.ok(fs.existsSync(f), `Missing stylesheet: ${path.relative(ROOT, f)}`);
      const css = fs.readFileSync(f, 'utf8');
      assert.ok(!/url\(\s*["']?assets\//i.test(css), `Non-root url("assets/...") in ${path.relative(ROOT, f)}`);
    }
    return `${tsxFiles.length} TSX + ${cssFiles.length} CSS files clean`;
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

    const homeResp = await fetch(`${baseUrl}/`);
    const homeHtml = await homeResp.text();
    const homeTitle = extractTitle(homeHtml);

    await record('SSR', 'Homepage GET / -> 200 & links to /blog + 3 featured /blog/<slug> posts', async () => {
      assert.equal(homeResp.status, 200, `Expected 200 on /, got ${homeResp.status}`);
      const hrefs = new Set(extractAnchorHrefs(homeHtml));
      assert.ok(hrefs.has('/blog') || hrefs.has('/blog/'), 'Homepage missing link to /blog');
      for (const p of INSIGHTS_DATA.posts) {
        assert.ok(
          hrefs.has(`/blogs/${p.slug}/`),
          `Homepage missing featured card link to /blog/${p.slug}`
        );
      }
      return '/blog + 3 featured post links present';
    });

    let blogIndexTitle = '';
    await record('SSR', 'GET /blog -> 200, unique <title>, single <h1>, canonical /blog', async () => {
      const resp = await fetch(`${baseUrl}/blog`);
      assert.equal(resp.status, 200, `Expected 200 on /blog, got ${resp.status}`);
      const html = await resp.text();
      blogIndexTitle = extractTitle(html);
      assert.ok(blogIndexTitle.length > 0, 'Missing <title> on /blog');
      assert.notEqual(blogIndexTitle, homeTitle, '/blog <title> must differ from homepage <title>');
      const h1s = extractH1s(html);
      assert.equal(h1s.length, 1, `Expected 1 <h1> on /blog, found ${h1s.length}`);
      const canonicals = extractCanonicalHrefs(html);
      assert.ok(
        canonicals.some((c) => c.endsWith('/blog/')),
        `Expected canonical ending with /blog, got ${JSON.stringify(canonicals)}`
      );
      return `title="${blogIndexTitle}"`;
    });

    await record('SSR', 'GET /blog query variations (valid, invalid, out-of-range, repeated params) -> 200', async () => {
      const queries = [
        {
          path: '/blog?category=office-cleaning',
          expectSlugs: BLOG_POSTS.filter((p) => p.category === 'office-cleaning').map((p) => p.slug),
        },
        {
          path: '/blog?tag=esg-sustainability',
          expectSlugs: BLOG_POSTS.filter((p) => p.tags.includes('esg-sustainability')).map((p) => p.slug),
        },
        {
          path: '/blog?page=2',
          expectSlugs: BLOG_POSTS.slice(6, 12).map((p) => p.slug),
        },
        {
          path: '/blog?category=invalid&tag=bad&page=abc',
          expectSlugs: BLOG_POSTS.slice(0, 6).map((p) => p.slug),
        },
        {
          path: '/blog?page=999',
          expectSlugs: BLOG_POSTS.slice(6, 12).map((p) => p.slug),
        },
        {
          path: '/blog?category=office-cleaning&category=sector-guides',
          expectSlugs: [],
        },
      ];

      for (const q of queries) {
        const resp = await fetch(`${baseUrl}${q.path}`);
        assert.equal(resp.status, 200, `Expected 200 on ${q.path}, got ${resp.status}`);
        const html = await resp.text();
        const hrefs = new Set(extractAnchorHrefs(html));
        for (const slug of q.expectSlugs) {
          assert.ok(
            hrefs.has(`/blogs/${slug}/`),
            `SSR HTML for ${q.path} missing expected link /blog/${slug}`
          );
        }
      }
      return `${queries.length} query variations returned 200 with expected SSR output`;
    });

    await record('SSR', 'All 12 GET /blog/[slug] -> 200, unique <title>, single <h1>, canonical, content & 3 related posts', async () => {
      const seenTitles = new Set([homeTitle, blogIndexTitle]);

      for (const post of BLOG_POSTS) {
        const route = `/blogs/${post.slug}/`;
        const resp = await fetch(`${baseUrl}${route}`);
        assert.equal(resp.status, 200, `Expected 200 on ${route}, got ${resp.status}`);
        const html = await resp.text();

        const title = extractTitle(html);
        assert.ok(title.length > 0, `Missing <title> on ${route}`);
        assert.ok(!seenTitles.has(title), `Duplicate <title> on ${route}: "${title}"`);
        seenTitles.add(title);

        const h1s = extractH1s(html);
        assert.equal(h1s.length, 1, `Expected 1 <h1> on ${route}, found ${h1s.length}`);
        assert.equal(
          normalizeMatch(h1s[0]),
          normalizeMatch(post.title),
          `H1 mismatch on ${route}: "${h1s[0]}" vs "${post.title}"`
        );

        const canonicals = extractCanonicalHrefs(html);
        assert.ok(
          canonicals.some((c) => c.endsWith(route)),
          `Expected canonical ending with ${route}, got ${JSON.stringify(canonicals)}`
        );

        const bodyText = normalizeMatch(stripTagsAndNormalize(html));
        assert.ok(
          bodyText.includes(normalizeMatch(post.author.name)),
          `Missing author "${post.author.name}" on ${route}`
        );
        assert.ok(
          bodyText.includes(normalizeMatch(post.dateDisplay)),
          `Missing date "${post.dateDisplay}" on ${route}`
        );
        assert.ok(
          bodyText.includes(normalizeMatch(post.categoryLabel)),
          `Missing category "${post.categoryLabel}" on ${route}`
        );
        for (const sec of post.sections) {
          if (sec.heading) {
            assert.ok(
              bodyText.includes(normalizeMatch(sec.heading)),
              `Missing section heading "${sec.heading}" on ${route}`
            );
          }
        }

        const hrefs = new Set(extractAnchorHrefs(html));
        for (const rel of post.relatedSlugs) {
          assert.ok(
            hrefs.has(`/blogs/${rel}/`),
            `Missing related post link /blog/${rel} on ${route}`
          );
        }
      }
      return 'All 12 single post SSR routes verified';
    });

    await record('SSR', 'Case-variant & trailing-space/dot slugs do not poison canonical lowercase /blog/[slug] route cache', async () => {
      const lowerSlug = 'office-cleaning-schedule-london';
      const upperSlug = lowerSlug.toUpperCase();

      const upperResp = await fetch(`${baseUrl}/blog/${upperSlug}`);
      assert.equal(
        upperResp.status,
        200,
        `Expected HTTP 200 on case-variant /blog/${upperSlug}, got ${upperResp.status}`
      );
      const upperHtml = await upperResp.text();
      const upperCanonicals = extractCanonicalHrefs(upperHtml);
      assert.ok(
        upperCanonicals.some((c) => c.endsWith(`/blogs/${lowerSlug}/`)),
        `Case-variant /blog/${upperSlug} canonical must point to /blog/${lowerSlug}, got ${JSON.stringify(upperCanonicals)}`
      );

      for (const probePath of [`/blog/${lowerSlug}%20`, `/blog/${lowerSlug}.`]) {
        const probeResp = await fetch(`${baseUrl}${probePath}`);
        assert.equal(
          probeResp.status,
          404,
          `Expected HTTP 404 on Windows-normalization probe ${probePath}, got ${probeResp.status}`
        );
      }

      const lowerResp = await fetch(`${baseUrl}/blog/${lowerSlug}`);
      assert.equal(
        lowerResp.status,
        200,
        `Expected HTTP 200 on /blog/${lowerSlug} after case-variant and trailing-space/dot probes, got ${lowerResp.status}`
      );
      const lowerHtml = await lowerResp.text();
      const lowerCanonicals = extractCanonicalHrefs(lowerHtml);
      assert.ok(
        lowerCanonicals.some((c) => c.endsWith(`/blogs/${lowerSlug}/`)),
        `Lowercase /blog/${lowerSlug} canonical mismatch: ${JSON.stringify(lowerCanonicals)}`
      );
      return `Case-variant (200), trailing-space/dot probes (404), and canonical /blog/${lowerSlug} (200) verified`;
    });

    await record('SSR', 'GET /blog/does-not-exist -> 404 with branded Dazzle "Article not found" UI & /blog link', async () => {
      const resp = await fetch(`${baseUrl}/blog/does-not-exist`);
      assert.equal(resp.status, 404, `Expected 404 on /blog/does-not-exist, got ${resp.status}`);
      const html = await resp.text();
      assert.match(html, /Article not found/i, '404 page missing "Article not found" heading/copy');
      const hrefs = new Set(extractAnchorHrefs(html));
      const hasStreamedBlogHref =
        hrefs.has('/blog') || hrefs.has('/blog/') || html.includes('"/blog"') || html.includes('\\"href\\":\\"/blog\\"');
      assert.ok(hasStreamedBlogHref, '404 response missing link/payload reference back to /blog');
      return 'HTTP 404 + branded not-found UI + /blog link verified';
    });

    console.log('\n[Phase 3] Real Browser UI Inspection via Built-in CDP (Desktop 1440x900 & Mobile 390x844)');

    const browser = await launchCdpBrowser();
    try {
      const samplePost = BLOG_POSTS[0];

      for (const vp of [
        { name: 'desktop-1440', width: 1440, height: 900 },
        { name: 'mobile-390', width: 390, height: 844 },
      ]) {
        const page = await browser.createPage({ width: vp.width, height: vp.height });
        try {
          await record(`Browser (${vp.name})`, '/blog clean diagnostics, zero overflow, images, landmarks, 44px targets & AA contrast', async () => {
            await page.goto(`${baseUrl}/blog`);
            const diag = page.diagnostics();
            assert.deepEqual(diag.consoleErrors, [], `Console errors: ${diag.consoleErrors.join('; ')}`);
            assert.deepEqual(diag.pageErrors, [], `Page errors: ${diag.pageErrors.join('; ')}`);
            assert.deepEqual(diag.failedRequests, [], `Failed requests: ${diag.failedRequests.join('; ')}`);
            assert.deepEqual(diag.errorResponses, [], `HTTP >= 400 responses: ${JSON.stringify(diag.errorResponses)}`);

            const imgStats = await scrollAndCheckImages(page);
            assert.ok(imgStats.total > 0, 'Expected images on /blog');
            assert.deepEqual(imgStats.broken, [], `Broken images on /blog: ${JSON.stringify(imgStats.broken)}`);

            await page.evalFn(() => {
              document.querySelector('#blog-directory')?.scrollIntoView({ behavior: 'instant', block: 'start' });
            });
            await page.waitForFunction(() => {
              const sec = document.querySelector('#blog-directory');
              if (!sec || !sec.classList.contains('is-inview')) return false;
              const children = Array.from(sec.querySelectorAll(':scope > .container > *'));
              return children.every((el) => {
                const t = getComputedStyle(el).transform;
                return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
              });
            }, undefined, 8000);

            const audit = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;
              const landmarks = {
                header: Boolean(document.querySelector('header')),
                nav: Boolean(document.querySelector('nav')),
                main: Boolean(document.querySelector('main')),
                article: document.querySelectorAll('article').length,
                footer: Boolean(document.querySelector('footer')),
                h1Count: document.querySelectorAll('h1').length,
              };
              const filterAndPageButtons = Array.from(
                document.querySelectorAll(
                  '[aria-label="Filter articles by category"] button, [aria-label="Filter articles by topic tag"] button, nav[aria-label="Blog pagination"] button'
                )
              );
              const smallButtons = filterAndPageButtons
                .map((b) => ({
                  text: (b.textContent || '').trim(),
                  height: Math.round(b.getBoundingClientRect().height * 10) / 10,
                }))
                .filter((b) => b.height < 44);

              const lightEyebrow = document.querySelector('.bl-section .eyebrow');
              const lightCardLink = document.querySelector('.bl-section .card-link');
              return {
                scrollW,
                innerW,
                landmarks,
                buttonCount: filterAndPageButtons.length,
                smallButtons,
                lightEyebrowColor: lightEyebrow ? getComputedStyle(lightEyebrow).color : null,
                lightCardLinkColor: lightCardLink ? getComputedStyle(lightCardLink).color : null,
              };
            });

            assert.ok(
              audit.scrollW <= audit.innerW,
              `Horizontal overflow on /blog (${vp.name}): ${audit.scrollW} > ${audit.innerW}`
            );
            assert.ok(audit.landmarks.header && audit.landmarks.nav && audit.landmarks.main && audit.landmarks.footer, `Missing landmark on /blog: ${JSON.stringify(audit.landmarks)}`);
            assert.ok(audit.landmarks.article >= 6, `Expected >= 6 <article> cards on /blog, got ${audit.landmarks.article}`);
            assert.equal(audit.landmarks.h1Count, 1, `Expected 1 <h1> on /blog`);
            assert.ok(audit.buttonCount >= 12, `Expected filter + pagination buttons, got ${audit.buttonCount}`);
            assert.deepEqual(audit.smallButtons, [], `Buttons under 44px height: ${JSON.stringify(audit.smallButtons)}`);
            if (audit.lightEyebrowColor) {
              assert.equal(
                audit.lightEyebrowColor,
                'rgb(184, 16, 92)',
                `Light-surface .eyebrow must use #b8105c (rgb(184, 16, 92)), got ${audit.lightEyebrowColor}`
              );
            }
            if (audit.lightCardLinkColor) {
              assert.equal(
                audit.lightCardLinkColor,
                'rgb(184, 16, 92)',
                `Light-surface .card-link must use #b8105c (rgb(184, 16, 92)), got ${audit.lightCardLinkColor}`
              );
            }
            return `${imgStats.total} images OK, overflow ${audit.scrollW}<=${audit.innerW}, ${audit.buttonCount} targets >=44px`;
          });

          await record(`Browser (${vp.name})`, `/blog/${samplePost.slug} clean diagnostics, zero overflow, images, landmarks & contrast`, async () => {
            await page.goto(`${baseUrl}/blog/${samplePost.slug}`);
            const diag = page.diagnostics();
            assert.deepEqual(diag.consoleErrors, [], `Console errors: ${diag.consoleErrors.join('; ')}`);
            assert.deepEqual(diag.pageErrors, [], `Page errors: ${diag.pageErrors.join('; ')}`);
            assert.deepEqual(diag.failedRequests, [], `Failed requests: ${diag.failedRequests.join('; ')}`);
            assert.deepEqual(diag.errorResponses, [], `HTTP >= 400 responses: ${JSON.stringify(diag.errorResponses)}`);

            const imgStats = await scrollAndCheckImages(page);
            assert.ok(imgStats.total > 0, 'Expected images on single post page');
            assert.deepEqual(imgStats.broken, [], `Broken images: ${JSON.stringify(imgStats.broken)}`);

            await page.evalFn(() => {
              document.querySelector('.bd-section')?.scrollIntoView({ behavior: 'instant', block: 'start' });
            });
            await page.waitForFunction(() => {
              const sec = document.querySelector('.bd-section');
              if (!sec) return false;
              if (document.documentElement.classList.contains('sr-ready') && !sec.classList.contains('is-inview')) {
                return false;
              }
              const children = Array.from(sec.querySelectorAll(':scope > .container > *'));
              return children.every((el) => {
                const t = getComputedStyle(el).transform;
                return t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)';
              });
            }, undefined, 8000);

            const audit = await page.evalFn(() => {
              const scrollW = document.documentElement.scrollWidth;
              const innerW = window.innerWidth;
              const aside = document.querySelector('aside');
              const asideSection = aside ? aside.closest('section') : null;
              const lightEyebrow = document.querySelector('.bd-section:not(.section--plum) .eyebrow');
              const lightCardLink = document.querySelector('.bd-section:not(.section--plum) .card-link');
              const quoteCta = aside?.querySelector('.bd-quote-actions a.btn--primary');
              const quoteRect = quoteCta?.getBoundingClientRect();
              const asideRect = aside?.getBoundingClientRect();
              const quote = quoteCta && quoteRect && asideRect ? {
                href: new URL(quoteCta.href).pathname,
                text: quoteCta.textContent.trim(),
                height: quoteRect.height,
                contained: quoteRect.top >= asideRect.top - 2 && quoteRect.bottom <= asideRect.bottom + 2,
              } : null;
              const tagLinks = Array.from(document.querySelectorAll('a[href^="/blog?tag="], a[href^="/blog/?tag="]')).map((a) =>
                a.getAttribute('href')
              );
              const heroCategory = document.querySelector('.bd-hero-category');
              const heroCategoryHeight = heroCategory
                ? Math.round(heroCategory.getBoundingClientRect().height * 10) / 10
                : null;
              const interactiveTargets = Array.from(
                document.querySelectorAll('.bd-hero-category, .bd-hero-tag, .bd-topic-pill, .bd-toc-link')
              );
              const smallInteractiveTargets = interactiveTargets
                .map((el) => ({
                  className: el.className,
                  text: (el.textContent || '').replace(/\s+/g, ' ').trim(),
                  height: Math.round(el.getBoundingClientRect().height * 10) / 10,
                }))
                .filter((item) => item.height < 44);
              return {
                scrollW,
                innerW,
                hasHeader: Boolean(document.querySelector('header')),
                hasNav: Boolean(document.querySelector('nav')),
                hasMain: Boolean(document.querySelector('main')),
                hasArticle: Boolean(document.querySelector('article')),
                hasAside: Boolean(aside),
                hasFooter: Boolean(document.querySelector('footer')),
                h1Count: document.querySelectorAll('h1').length,
                asidePosition: aside ? getComputedStyle(aside).position : null,
                sectionOverflowX: asideSection ? getComputedStyle(asideSection).overflowX : null,
                sectionOverflowY: asideSection ? getComputedStyle(asideSection).overflowY : null,
                quote,
                tagLinks,
                heroCategoryHeight,
                interactiveTargetCount: interactiveTargets.length,
                smallInteractiveTargets,
                lightEyebrowColor: lightEyebrow ? getComputedStyle(lightEyebrow).color : null,
                lightCardLinkColor: lightCardLink ? getComputedStyle(lightCardLink).color : null,
              };
            });

            assert.ok(
              audit.scrollW <= audit.innerW,
              `Horizontal overflow on /blog/${samplePost.slug} (${vp.name}): ${audit.scrollW} > ${audit.innerW}`
            );
            assert.ok(
              audit.hasHeader && audit.hasNav && audit.hasMain && audit.hasArticle && audit.hasAside && audit.hasFooter,
              `Missing semantic landmark on single post: ${JSON.stringify(audit)}`
            );
            assert.equal(audit.h1Count, 1, 'Expected single <h1> on single post page');
            assert.ok(
              audit.heroCategoryHeight !== null && audit.heroCategoryHeight >= 44,
              `Expected .bd-hero-category height >= 44px, got ${audit.heroCategoryHeight}`
            );
            assert.ok(
              audit.interactiveTargetCount > 0,
              'Expected single-post interactive targets (.bd-hero-category, .bd-hero-tag, .bd-topic-pill, .bd-toc-link)'
            );
            assert.deepEqual(
              audit.smallInteractiveTargets,
              [],
              `Single-post interactive targets under 44px height: ${JSON.stringify(audit.smallInteractiveTargets)}`
            );
            if (vp.width >= 1200) {
              assert.equal(audit.asidePosition, 'sticky', `Expected sticky <aside> on desktop, got ${audit.asidePosition}`);
              assert.notEqual(
                audit.sectionOverflowX,
                'hidden',
                `Section ancestor of sticky <aside> must not have overflow-x: hidden`
              );
              assert.notEqual(
                audit.sectionOverflowY,
                'hidden',
                `Section ancestor of sticky <aside> must not have overflow-y: hidden`
              );
              const stickyScroll = await page.evalFn(async () => {
                window.scrollTo({ top: 0, behavior: 'instant' });
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const aside = document.querySelector('aside');
                if (!aside) return null;
                const docTop = Math.round(aside.getBoundingClientRect().top + window.scrollY);
                window.scrollTo({ top: Math.round(docTop + 220), behavior: 'instant' });
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const scrollY1 = Math.round(window.scrollY);
                const topAt1 = Math.round(aside.getBoundingClientRect().top);
                window.scrollTo({ top: Math.round(docTop + 340), behavior: 'instant' });
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const scrollY2 = Math.round(window.scrollY);
                const topAt2 = Math.round(aside.getBoundingClientRect().top);
                return { docTop, scrollY1, topAt1, scrollY2, topAt2 };
              });
              assert.ok(stickyScroll, 'Missing <aside> during sticky scroll check');
              assert.ok(
                stickyScroll.scrollY1 >= stickyScroll.docTop &&
                  stickyScroll.scrollY2 > stickyScroll.scrollY1 &&
                  Math.abs(stickyScroll.topAt1 - 84) <= 2 &&
                  Math.abs(stickyScroll.topAt2 - 84) <= 2 &&
                  Math.abs(stickyScroll.topAt1 - stickyScroll.topAt2) <= 2,
                `Sticky <aside> did not remain pinned near top: 84px on scroll (${JSON.stringify(stickyScroll)})`
              );
            }
            assert.ok(audit.quote, 'Expected quote CTA inside simplified sidebar');
            assert.equal(audit.quote.href, '/contactus/');
            assert.match(audit.quote.text, /get a free quote/i);
            assert.ok(audit.quote.height >= 44 && audit.quote.contained, `Quote CTA clipped or undersized: ${JSON.stringify(audit.quote)}`);
            assert.ok(audit.tagLinks.length > 0, 'Expected tag pills linking to /blog?tag=...');
            if (audit.lightEyebrowColor) {
              assert.equal(audit.lightEyebrowColor, 'rgb(184, 16, 92)');
            }
            if (audit.lightCardLinkColor) {
              assert.equal(audit.lightCardLinkColor, 'rgb(184, 16, 92)');
            }
            return `${imgStats.total} images OK, quote CTA accessible & unclipped, overflow ${audit.scrollW}<=${audit.innerW}`;
          });

          await record(`Browser (${vp.name})`, '/blog/does-not-exist renders branded 404 with zero overflow', async () => {
            await page.goto(`${baseUrl}/blog/does-not-exist`);
            const diag = page.diagnostics();
            assert.deepEqual(diag.pageErrors, [], `Page errors on 404: ${diag.pageErrors.join('; ')}`);
            const nonDocErrors = diag.errorResponses.filter((r) => r.type !== 'Document');
            assert.deepEqual(nonDocErrors, [], `Unexpected subresource errors on 404: ${JSON.stringify(nonDocErrors)}`);
            const info = await page.evalFn(() => ({
              scrollW: document.documentElement.scrollWidth,
              innerW: window.innerWidth,
              text: document.body.innerText,
              hasBlogLink: Boolean(document.querySelector('main a[href="/blog"], main a[href="/blog/"]')),
            }));
            assert.ok(info.scrollW <= info.innerW, `Horizontal overflow on 404: ${info.scrollW} > ${info.innerW}`);
            assert.match(info.text, /Article not found/i);
            assert.ok(info.hasBlogLink, '404 view missing main link back to /blog');
            return `overflow ${info.scrollW}<=${info.innerW}, "Article not found" + /blog link`;
          });
        } finally {
          await page.close();
        }
      }

      // Interactive flows on Desktop 1440x900
      const page = await browser.createPage({ width: 1440, height: 900 });
      try {
        await record('Browser Interactive', 'Pagination Page 1 <-> Page 2 updates cards, aria-current, disabled states & URL', async () => {
          await page.goto(`${baseUrl}/blog`);
          const page1 = await page.evalFn(() => {
            const cards = Array.from(document.querySelectorAll('#blog-directory article a[href^="/blogs/"]'));
            const hrefs = [...new Set(cards.map((a) => a.getAttribute('href')))];
            const status = document.querySelector('#blog-directory [aria-live="polite"]')?.textContent?.trim() || '';
            const prev = Array.from(document.querySelectorAll('nav[aria-label="Blog pagination"] button')).find((b) =>
              /previous/i.test(b.textContent || '')
            );
            const next = Array.from(document.querySelectorAll('nav[aria-label="Blog pagination"] button')).find((b) =>
              /next/i.test(b.textContent || '')
            );
            const cur = document.querySelector('nav[aria-label="Blog pagination"] button[aria-current="page"]')?.textContent?.trim();
            return {
              hrefs,
              status,
              prevDisabled: Boolean(prev?.disabled),
              nextDisabled: Boolean(next?.disabled),
              cur,
            };
          });

          assert.equal(page1.hrefs.length, 6, `Expected 6 cards on page 1, got ${page1.hrefs.length}`);
          assert.match(page1.status, /Showing\s+1[–-]6\s+of\s+12\s+articles/i);
          assert.equal(page1.prevDisabled, true, 'Previous button should be disabled on page 1');
          assert.equal(page1.nextDisabled, false, 'Next button should be enabled on page 1');
          assert.equal(page1.cur, '1', 'Page 1 button should have aria-current="page"');

          await page.clickButtonByText('^2$', 'nav[aria-label="Blog pagination"]');
          await page.waitForFunction(() => window.location.search.includes('page=2'));
          await page.waitForFunction(() =>
            /Showing\s+7[–-]12\s+of\s+12\s+articles/i.test(
              document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
            )
          );

          const page2 = await page.evalFn(() => {
            const cards = Array.from(document.querySelectorAll('#blog-directory article a[href^="/blogs/"]'));
            const hrefs = [...new Set(cards.map((a) => a.getAttribute('href')))];
            const prev = Array.from(document.querySelectorAll('nav[aria-label="Blog pagination"] button')).find((b) =>
              /previous/i.test(b.textContent || '')
            );
            const next = Array.from(document.querySelectorAll('nav[aria-label="Blog pagination"] button')).find((b) =>
              /next/i.test(b.textContent || '')
            );
            const cur = document.querySelector('nav[aria-label="Blog pagination"] button[aria-current="page"]')?.textContent?.trim();
            return {
              hrefs,
              prevDisabled: Boolean(prev?.disabled),
              nextDisabled: Boolean(next?.disabled),
              cur,
            };
          });

          assert.equal(page2.hrefs.length, 6, `Expected 6 cards on page 2, got ${page2.hrefs.length}`);
          assert.equal(
            page2.hrefs.filter((h) => page1.hrefs.includes(h)).length,
            0,
            'Page 2 should render the remaining 6 distinct posts'
          );
          assert.equal(page2.cur, '2', 'Page 2 button should have aria-current="page"');
          assert.equal(page2.prevDisabled, false, 'Previous should be enabled on page 2');
          assert.equal(page2.nextDisabled, true, 'Next should be disabled on page 2');
          return 'Page 1 (6 cards) -> Page 2 (6 remaining cards) verified';
        });

        await record('Browser Interactive', 'Category + Tag AND-filtering, empty state, and Reset all filters', async () => {
          // From page=2, click "Office Cleaning" -> must reset to page 1 and show 3 matching cards
          await page.clickButtonByText('Office Cleaning', '[aria-label="Filter articles by category"]');
          await page.waitForFunction(() => {
            const params = new URLSearchParams(window.location.search);
            return params.get('category') === 'office-cleaning' && !params.has('page');
          });
          await page.waitForFunction(() =>
            /Showing\s+1[–-]3\s+of\s+3\s+articles/i.test(
              document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
            )
          );

          const catState = await page.evalFn(() => {
            const btn = Array.from(
              document.querySelectorAll('[aria-label="Filter articles by category"] button')
            ).find((b) => /Office Cleaning/i.test(b.textContent || ''));
            const hrefs = [...new Set(
              Array.from(document.querySelectorAll('#blog-directory article a[href^="/blogs/"]')).map((a) =>
                a.getAttribute('href')
              )
            )];
            return { pressed: btn?.getAttribute('aria-pressed'), hrefs };
          });
          assert.equal(catState.pressed, 'true', 'Office Cleaning pill should have aria-pressed="true"');
          assert.equal(catState.hrefs.length, 3, `Expected 3 office-cleaning cards, got ${catState.hrefs.length}`);

          // Click "London Offices" tag -> AND-filter (2 matching posts in office-cleaning)
          await page.clickButtonByText('London Offices', '[aria-label="Filter articles by topic tag"]');
          await page.waitForFunction(() => {
            const params = new URLSearchParams(window.location.search);
            return (
              params.get('category') === 'office-cleaning' &&
              params.get('tag') === 'london-offices'
            );
          });
          await page.waitForFunction(() =>
            /Showing\s+1[–-]2\s+of\s+2\s+articles/i.test(
              document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
            )
          );

          // Click "Retail & Legal" tag -> 0 matching posts in office-cleaning -> empty state
          await page.clickButtonByText('Retail & Legal', '[aria-label="Filter articles by topic tag"]');
          await page.waitForFunction(() => {
            const cards = document.querySelectorAll('#blog-directory article');
            const buttons = Array.from(document.querySelectorAll('#blog-directory button'));
            return cards.length === 0 && buttons.some((b) => /Reset all filters/i.test(b.textContent || ''));
          });

          // Click "Reset all filters" -> restores all 12 posts
          await page.clickButtonByText('Reset all filters', '#blog-directory');
          await page.waitForFunction(() => {
            const params = new URLSearchParams(window.location.search);
            return !params.has('category') && !params.has('tag') && !params.has('page');
          });
          await page.waitForFunction(() =>
            /Showing\s+1[–-]6\s+of\s+12\s+articles/i.test(
              document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
            )
          );
          return 'Category (3) -> Tag AND (2) -> Empty state (0) -> Reset (12) verified';
        });

        await record('Browser Interactive', 'Keyboard Tab navigation reaches filter & card controls', async () => {
          await page.goto(`${baseUrl}/blog`);
          const visitedTags = [];
          let reachedMainControl = false;
          for (let i = 0; i < 45; i += 1) {
            await page.pressTab();
            const active = await page.evalFn(() => {
              const el = document.activeElement;
              if (!el) return null;
              return {
                tag: el.tagName,
                inMain: Boolean(el.closest('#blog-directory')),
                text: (el.textContent || '').trim().slice(0, 40),
              };
            });
            if (active) {
              visitedTags.push(active.tag);
              if (active.inMain && (active.tag === 'BUTTON' || active.tag === 'A')) {
                reachedMainControl = true;
                break;
              }
            }
          }
          assert.ok(
            reachedMainControl,
            `Tab navigation did not reach #blog-directory controls within 45 presses (last: ${visitedTags.slice(-5).join(',')})`
          );
          return `Keyboard Tab reached #blog-directory after ${visitedTags.length} presses`;
        });

        await record('Browser Interactive', 'Card click -> /blog/[slug] -> Browser Back preserves /blog filter state', async () => {
          await page.goto(`${baseUrl}/blog`);
          await page.clickButtonByText('Office Cleaning', '[aria-label="Filter articles by category"]');
          await page.waitForFunction(
            () => new URLSearchParams(window.location.search).get('category') === 'office-cleaning'
          );
          await page.waitForFunction(
            () => document.querySelectorAll('#blog-directory article').length === 3
          );

          const targetHref = await page.evalFn(() =>
            document.querySelector('#blog-directory article a[href^="/blogs/"]')?.getAttribute('href')
          );
          assert.ok(targetHref, 'Missing post card link in filtered directory');

          await page.clickSelector(`#blog-directory article a[href="${targetHref}"]`);
          await page.waitForFunction(
            (expectedPath) => window.location.pathname === expectedPath,
            targetHref
          );
          await page.waitForFunction(() => Boolean(document.querySelector('main article')));

          const detailCheck = await page.evalFn(() => {
            const aside = document.querySelector('aside');
            const sec = aside ? aside.closest('section') : null;
            return {
              h1: document.querySelector('h1')?.textContent?.trim(),
              asidePos: aside ? getComputedStyle(aside).position : null,
              secOverflowX: sec ? getComputedStyle(sec).overflowX : null,
              secOverflowY: sec ? getComputedStyle(sec).overflowY : null,
            };
          });
          assert.ok(detailCheck.h1, 'Missing H1 after client navigation to post');
          assert.equal(detailCheck.asidePos, 'sticky', 'Expected sticky aside after navigation');
          assert.notEqual(detailCheck.secOverflowX, 'hidden', 'Section overflow-x must not be hidden');
          assert.notEqual(detailCheck.secOverflowY, 'hidden', 'Section overflow-y must not be hidden');

          await page.goBack();
          await page.waitForFunction(() => window.location.pathname === '/blog/');
          await page.waitForFunction(
            () => new URLSearchParams(window.location.search).get('category') === 'office-cleaning'
          );
          await page.waitForFunction(() => {
            const btn = Array.from(
              document.querySelectorAll('[aria-label="Filter articles by category"] button')
            ).find((b) => /Office Cleaning/i.test(b.textContent || ''));
            return (
              btn?.getAttribute('aria-pressed') === 'true' &&
              document.querySelectorAll('#blog-directory article').length === 3
            );
          });

          const diag = page.diagnostics();
          assert.deepEqual(diag.consoleErrors, [], `Console errors during interactive flow: ${diag.consoleErrors.join('; ')}`);
          assert.deepEqual(diag.pageErrors, [], `Page errors during interactive flow: ${diag.pageErrors.join('; ')}`);
          assert.deepEqual(diag.failedRequests, [], `Failed requests during interactive flow: ${diag.failedRequests.join('; ')}`);
          assert.deepEqual(diag.errorResponses, [], `HTTP >= 400 during interactive flow: ${JSON.stringify(diag.errorResponses)}`);

          return `Navigated to ${targetHref} and restored ?category=office-cleaning (3 cards) on Back`;
        });

        await record('Browser Interactive', '/blog?category=office-cleaning -> All Articles -> post -> Back stays unfiltered (12 articles)', async () => {
          await page.goto(`${baseUrl}/blog?category=office-cleaning`);
          await page.waitForFunction(() => {
            const btn = Array.from(
              document.querySelectorAll('[aria-label="Filter articles by category"] button')
            ).find((b) => /Office Cleaning/i.test(b.textContent || ''));
            return (
              btn?.getAttribute('aria-pressed') === 'true' &&
              document.querySelectorAll('#blog-directory article').length === 3
            );
          });

          await page.clickButtonByText('All Articles', '[aria-label="Filter articles by category"]');
          await page.waitForFunction(() => {
            const params = new URLSearchParams(window.location.search);
            return !params.has('category') && !params.has('tag') && !params.has('page');
          });
          await page.waitForFunction(() =>
            /Showing\s+1[–-]6\s+of\s+12\s+articles/i.test(
              document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
            )
          );

          const postHref = await page.evalFn(() =>
            document.querySelector('#blog-directory article a[href^="/blogs/"]')?.getAttribute('href')
          );
          assert.ok(postHref, 'Missing post card link after switching to All Articles');

          await page.clickSelector(`#blog-directory article a[href="${postHref}"]`);
          await page.waitForFunction((expected) => window.location.pathname === expected, postHref);
          await page.waitForFunction(() => Boolean(document.querySelector('main article')));

          await page.goBack();
          await page.waitForFunction(() => window.location.pathname === '/blog/');
          await page.waitForFunction(() => {
            const params = new URLSearchParams(window.location.search);
            const allBtn = Array.from(
              document.querySelectorAll('[aria-label="Filter articles by category"] button')
            ).find((b) => /All Articles/i.test(b.textContent || ''));
            return (
              !params.has('category') &&
              allBtn?.getAttribute('aria-pressed') === 'true' &&
              document.querySelectorAll('#blog-directory article').length === 6 &&
              /Showing\s+1[–-]6\s+of\s+12\s+articles/i.test(
                document.querySelector('#blog-directory [aria-live="polite"]')?.textContent || ''
              )
            );
          });
          return `Navigated from /blog?category=office-cleaning -> All Articles -> ${postHref} -> Back remained unfiltered (12 articles)`;
        });
      } finally {
        await page.close();
      }
    } finally {
      await browser.close();
    }
  } finally {
    if (serverInfo?.child) {
      await killProcessTree(serverInfo.child);
    }
  }

  console.log('\n=== Verification Summary ===');
  const passed = results.filter((r) => r.status === 'PASS').length;
  console.log(`Passed: ${passed}/${results.length}, Failed: ${failures}`);
  if (failures > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Fatal verification error:', err);
  process.exitCode = 1;
});
