#!/usr/bin/env node
/**
 * Black-box acceptance & parity verification suite for Dazzle London Next.js app.
 *
 * Tests strictly against SPEC.md and ORIGINAL_REQUEST.md observable contracts:
 *   (a) Typecheck (npx tsc --noEmit) & production build (npm run build)
 *   (b) Ephemeral HTTP servers for `npm run start` and static `dazzle-home.html` + `assets/`
 *   (c) Headless Playwright Chromium across 1440x900, 1280x800, 1120x800, 390x844:
 *       - Zero console errors, zero page errors, zero failed network requests (status >= 400)
 *       - Zero horizontal overflow (scrollWidth <= innerWidth)
 *       - All <img> loaded (complete && naturalWidth > 0) & image parity with dazzle-home.html
 *       - Fonts loaded (document.fonts.status === 'loaded', Inter body, Sora h1)
 *       - Section count, heading texts, color tokens, grid columns & layout bounding boxes vs dazzle-home.html
 *       - All interactive controls (hero calc, full calc, district chips, FAQ accordion, quote form, mobile drawer)
 *   (d) Structural & hygiene assertions (common components, CSS separation, clean reference files, .gsd & docs)
 *
 * Usage:
 *   node tests/verify-dazzle.mjs               # Run full Gate 1 suite
 *   node tests/verify-dazzle.mjs --skip-build  # Skip tsc & next build (use existing .next)
 *   node tests/verify-dazzle.mjs --structure   # Run structural/hygiene checks only (part d)
 */

import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, '..');
const ARGS = new Set(process.argv.slice(2));
const SKIP_BUILD = ARGS.has('--skip-build');
const STRUCTURE_ONLY = ARGS.has('--structure');

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-1120', width: 1120, height: 800 },
  { name: 'mobile-390', width: 390, height: 844 },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const results = [];
let failures = 0;

function record(group, label, fn) {
  return Promise.resolve()
    .then(fn)
    .then((detail) => {
      results.push({ status: 'PASS', group, label, detail: detail ?? '' });
      console.log(`  [PASS] ${group} :: ${label}${detail ? ` — ${detail}` : ''}`);
    })
    .catch((err) => {
      failures += 1;
      const msg = err instanceof Error ? err.message : String(err);
      results.push({ status: 'FAIL', group, label, detail: msg });
      console.error(`  [FAIL] ${group} :: ${label} — ${msg}`);
    });
}

function normalizeText(str) {
  return String(str ?? '').replace(/\s+/g, ' ').trim();
}

/**
 * Pure pricing formula from SPEC.md Section 4.3
 */
function calculateCleaningEstimate(sizeSqFt, daysPerWeek, extrasTotal = 0) {
  const base = (sizeSqFt / 3000) * (daysPerWeek / 5) * 955 + extrasTotal;
  const low = Math.round((base * 0.9) / 10) * 10;
  const high = Math.round((base * 1.1) / 10) * 10;
  return `£${low.toLocaleString('en-GB')}–${high.toLocaleString('en-GB')}`;
}

async function runCmd(command, args, label) {
  const isWin = process.platform === 'win32';
  const bin = isWin ? 'cmd.exe' : command;
  const finalArgs = isWin ? ['/d', '/s', '/c', `${command} ${args.join(' ')}`] : args;
  const { stdout, stderr } = await execFileAsync(bin, finalArgs, {
    cwd: ROOT,
    maxBuffer: 10 * 1024 * 1024,
    env: { ...process.env, FORCE_COLOR: '0' },
  });
  return { stdout, stderr, label };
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

function startStaticRefServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || '/').split('?')[0];
      const rel = rawUrl === '/' || rawUrl === '/dazzle-home.html'
        ? 'dazzle-home.html'
        : rawUrl.replace(/^\/+/, '');
      const safePath = path.normalize(path.join(ROOT, rel));
      if (!safePath.startsWith(ROOT)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      fs.readFile(safePath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(safePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, url: `http://127.0.0.1:${addr.port}` });
    });
  });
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
  child.stdout?.on('data', (d) => { logs += d.toString(); });
  child.stderr?.on('data', (d) => { logs += d.toString(); });

  const url = `http://127.0.0.1:${port}`;
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Next.js server exited prematurely with code ${child.exitCode}.\n${logs}`);
    }
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        return { child, url, logs };
      }
    } catch {
      // keep polling until deadline
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  await killProcessTree(child);
  throw new Error(`Timed out waiting for Next.js server at ${url}.\n${logs}`);
}

async function killProcessTree(child) {
  if (!child || child.exitCode !== null) return;
  if (process.platform === 'win32' && child.pid) {
    try {
      await execFileAsync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
      return;
    } catch {
      // fallback
    }
  }
  try {
    child.kill('SIGTERM');
  } catch {
    // ignore
  }
}

async function loadPlaywright() {
  const candidates = [
    process.env.PLAYWRIGHT_MODULE_PATH,
    'playwright',
    'playwright-core',
    path.join(
      process.env.LOCALAPPDATA ? path.dirname(process.env.LOCALAPPDATA) : '',
      '..',
      '.gemini',
      'antigravity',
      'scratch',
      'teamwork_tmp',
      'playwright_runner',
      'node_modules',
      'playwright-core',
      'index.mjs'
    ),
    'C:\\Users\\Admin\\.gemini\\antigravity\\scratch\\teamwork_tmp\\playwright_runner\\node_modules\\playwright-core\\index.mjs',
  ].filter(Boolean);

  for (const mod of candidates) {
    try {
      if (path.isAbsolute(mod)) {
        if (!fs.existsSync(mod)) continue;
        return await import(pathToFileURL(mod).href);
      }
      return await import(mod);
    } catch {
      // try next candidate
    }
  }
  throw new Error(
    'Could not load playwright or playwright-core. Set PLAYWRIGHT_MODULE_PATH or install playwright-core in scratch runner.'
  );
}

function findChromiumExecutable() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH && fs.existsSync(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH)) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }
  const cacheDir = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright');
  if (!fs.existsSync(cacheDir)) return undefined;

  const entries = fs.readdirSync(cacheDir);
  const chromiumDirs = entries
    .filter((d) => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));

  for (const dir of chromiumDirs) {
    const winExe = path.join(cacheDir, dir, 'chrome-win64', 'chrome.exe');
    if (fs.existsSync(winExe)) return winExe;
    const linuxExe = path.join(cacheDir, dir, 'chrome-linux', 'chrome');
    if (fs.existsSync(linuxExe)) return linuxExe;
  }

  const shellDirs = entries
    .filter((d) => /^chromium_headless_shell-\d+$/.test(d))
    .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));

  for (const dir of shellDirs) {
    const winShell = path.join(cacheDir, dir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');
    if (fs.existsSync(winShell)) return winShell;
  }
  return undefined;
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

async function runStructuralChecks() {
  console.log('\n[Phase D] Structural, Component, Stylesheet & Hygiene Checks');

  await record('Structure', 'Reference files (dazzle-home.html, index.html, assets/) untouched in git', async () => {
    const { stdout: statusOut } = await runCmd('git', ['status', '--porcelain', '--', 'dazzle-home.html', 'index.html', 'assets'], 'git status');
    const { stdout: diffOut } = await runCmd('git', ['diff', '--', 'dazzle-home.html', 'index.html', 'assets'], 'git diff');
    assert.equal(statusOut.trim(), '', `Expected clean git status for reference files, got:\n${statusOut}`);
    assert.equal(diffOut.trim(), '', `Expected clean git diff for reference files, got:\n${diffOut}`);
    const assetCount = fs.readdirSync(path.join(ROOT, 'assets')).length;
    assert.equal(assetCount, 73, `Expected 73 files in assets/, found ${assetCount}`);
    return '73 assets + HTML references clean';
  });

  await record('Structure', 'public/assets/ contains exact copy of all 73 reference assets', async () => {
    const srcAssets = fs.readdirSync(path.join(ROOT, 'assets')).sort();
    const pubDir = path.join(ROOT, 'public', 'assets');
    assert.ok(fs.existsSync(pubDir), 'public/assets/ directory missing');
    const pubAssets = fs.readdirSync(pubDir).sort();
    assert.deepEqual(pubAssets, srcAssets, 'public/assets/ file list does not match assets/');
    return `${pubAssets.length} files synced`;
  });

  await record('Structure', 'Common components (Header, Footer, Button) exist, use next/link & Button variants', async () => {
    const commonDir = path.join(ROOT, 'components', 'common');
    const headerPath = path.join(commonDir, 'Header.tsx');
    const footerPath = path.join(commonDir, 'Footer.tsx');
    const buttonPath = path.join(commonDir, 'Button.tsx');
    for (const p of [headerPath, footerPath, buttonPath]) {
      assert.ok(fs.existsSync(p), `Missing required common component: ${path.relative(ROOT, p)}`);
    }
    const headerSrc = fs.readFileSync(headerPath, 'utf8');
    const footerSrc = fs.readFileSync(footerPath, 'utf8');
    const buttonSrc = fs.readFileSync(buttonPath, 'utf8');

    assert.match(headerSrc, /from\s+['"]next\/link['"]/, 'Header.tsx must import next/link');
    assert.match(footerSrc, /from\s+['"]next\/link['"]/, 'Footer.tsx must import next/link');
    assert.match(buttonSrc, /from\s+['"]next\/link['"]/, 'Button.tsx must import next/link');

    for (const variant of ['primary', 'outline', 'outline-dark', 'link']) {
      assert.ok(buttonSrc.includes(`'${variant}'`) || buttonSrc.includes(`"${variant}"`), `Button.tsx missing variant '${variant}'`);
    }

    const pageSrc = fs.readFileSync(path.join(ROOT, 'app', 'page.tsx'), 'utf8');
    assert.match(pageSrc, /Header/, 'app/page.tsx must render Header');
    assert.match(pageSrc, /Footer/, 'app/page.tsx must render Footer');
    const homeCode = [
      pageSrc,
      ...walkFiles(path.join(ROOT, 'components', 'home'), ['.ts', '.tsx']).map((f) => fs.readFileSync(f, 'utf8')),
    ].join('\n');
    assert.match(homeCode, /Button/, 'Homepage must use common Button component');
    return 'Header, Footer, Button verified & used';
  });

  await record('Structure', 'Zero <style> tags in app/ or components/', async () => {
    const codeFiles = [
      ...walkFiles(path.join(ROOT, 'app'), ['.ts', '.tsx', '.js', '.jsx']),
      ...walkFiles(path.join(ROOT, 'components'), ['.ts', '.tsx', '.js', '.jsx']),
    ];
    assert.ok(codeFiles.length > 0, 'Expected files in app/ and components/');
    for (const file of codeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(!/<style[\s>]/i.test(content), `Forbidden <style> tag found in ${path.relative(ROOT, file)}`);
    }
    return `${codeFiles.length} JSX/TS files checked`;
  });

  await record('Structure', 'Stylesheets separated (styles/common.css & styles/home.css) and imported properly', async () => {
    const commonCssPath = path.join(ROOT, 'styles', 'common.css');
    const homeCssPath = path.join(ROOT, 'styles', 'home.css');
    assert.ok(fs.existsSync(commonCssPath), 'styles/common.css missing');
    assert.ok(fs.existsSync(homeCssPath), 'styles/home.css missing');

    const commonCss = fs.readFileSync(commonCssPath, 'utf8');
    const homeCss = fs.readFileSync(homeCssPath, 'utf8');
    assert.ok(commonCss.length > 500, 'styles/common.css is unexpectedly small');
    assert.ok(homeCss.length > 500, 'styles/home.css is unexpectedly small');

    assert.ok(!/url\(["']?assets\//i.test(commonCss), 'styles/common.css has non-root url("assets/...")');
    assert.ok(!/url\(["']?assets\//i.test(homeCss), 'styles/home.css has non-root url("assets/...")');

    const layoutSrc = fs.readFileSync(path.join(ROOT, 'app', 'layout.tsx'), 'utf8');
    const pageSrc = fs.readFileSync(path.join(ROOT, 'app', 'page.tsx'), 'utf8');
    assert.match(layoutSrc, /common\.css/, 'app/layout.tsx must import styles/common.css');
    assert.match(layoutSrc, /next\/font\/google/, 'app/layout.tsx must import next/font/google');
    assert.match(layoutSrc, /\bInter\b/, 'app/layout.tsx must configure Inter font');
    assert.match(layoutSrc, /\bSora\b/, 'app/layout.tsx must configure Sora font');
    assert.match(pageSrc, /home\.css/, 'app/page.tsx must import styles/home.css');
    return 'common.css + home.css + next/font/google verified';
  });

  await record('Structure', '.gsd/ artifacts, .gsd/templates/, and docs/PROJECT_STRUCTURE.md exist & non-empty', async () => {
    const requiredGsdFiles = [
      'SPEC.md',
      'REQUIREMENTS.md',
      'ROADMAP.md',
      'STATE.md',
      'DECISIONS.md',
      'JOURNAL.md',
      'TODO.md',
      'ARCHITECTURE.md',
    ];
    for (const f of requiredGsdFiles) {
      const p = path.join(ROOT, '.gsd', f);
      assert.ok(fs.existsSync(p), `Missing .gsd/${f}`);
      assert.ok(fs.readFileSync(p, 'utf8').trim().length > 50, `.gsd/${f} is empty or stub`);
    }

    const phasesDir = path.join(ROOT, '.gsd', 'phases');
    assert.ok(fs.existsSync(phasesDir) && fs.readdirSync(phasesDir).length > 0, '.gsd/phases/ missing or empty');

    const templatesDir = path.join(ROOT, '.gsd', 'templates');
    assert.ok(fs.existsSync(templatesDir), '.gsd/templates/ missing');
    for (const t of ['INNER_PAGE_GUIDE.md', 'inner-page.tsx.template', 'inner-page.css.template']) {
      const p = path.join(templatesDir, t);
      assert.ok(fs.existsSync(p), `Missing .gsd/templates/${t}`);
      assert.ok(fs.readFileSync(p, 'utf8').trim().length > 50, `.gsd/templates/${t} is empty`);
    }

    const docPath = path.join(ROOT, 'docs', 'PROJECT_STRUCTURE.md');
    assert.ok(fs.existsSync(docPath), 'Missing docs/PROJECT_STRUCTURE.md');
    const docSrc = fs.readFileSync(docPath, 'utf8');
    assert.ok(docSrc.trim().length > 300, 'docs/PROJECT_STRUCTURE.md is too short');
    for (const kw of ['Header', 'Footer', 'Button', 'common.css']) {
      assert.ok(docSrc.includes(kw), `docs/PROJECT_STRUCTURE.md missing section/reference for ${kw}`);
    }
    return 'All .gsd/ artifacts, templates & PROJECT_STRUCTURE.md verified';
  });
}

async function collectDomSnapshot(page) {
  return page.evaluate(() => {
    const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
    const header = document.querySelector('.site-header');
    const footer = document.querySelector('.site-footer');
    const h1 = document.querySelector('h1');
    const mainSections = Array.from(document.querySelectorAll('main > section'));
    const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
      src: img.getAttribute('src') || '',
      filename: (img.getAttribute('src') || '').split('/').pop(),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      inMain: Boolean(img.closest('main')),
    }));

    const gridSelectors = [
      '.services-grid',
      '.industries-grid',
      '.districts-grid',
      '.case-grid',
      '.steps-grid',
      '.reviews-grid',
      '.blog-grid',
      '.people-row',
      '.footer-grid',
    ];
    const gridColumns = {};
    for (const sel of gridSelectors) {
      const el = document.querySelector(sel);
      if (el) {
        const gtc = getComputedStyle(el).gridTemplateColumns;
        gridColumns[sel] = gtc === 'none' ? 0 : gtc.trim().split(/\s+/).filter(Boolean).length;
      }
    }

    const colorTokens = {};
    for (const sel of ['body', 'h1', '.section--dark', '.section--plum', '.section--blush', '.section--alt', '.btn--primary', '.btn--outline']) {
      const el = document.querySelector(sel);
      if (el) {
        const cs = getComputedStyle(el);
        colorTokens[sel] = {
          color: cs.color,
          backgroundColor: cs.backgroundColor,
          backgroundImage: cs.backgroundImage,
          borderColor: cs.borderColor,
        };
      }
    }

    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      fontsStatus: document.fonts.status,
      bodyFont: getComputedStyle(document.body).fontFamily,
      h1Font: h1 ? getComputedStyle(h1).fontFamily : '',
      h1FontSize: h1 ? getComputedStyle(h1).fontSize : '',
      h1Text: h1 ? norm(h1.textContent) : '',
      h2Texts: mainSections.map((s) => Array.from(s.querySelectorAll('h2')).map((h) => norm(h.textContent))).flat(),
      sectionCount: mainSections.length,
      sectionRects: mainSections.map((s) => {
        const r = s.getBoundingClientRect();
        return { top: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) };
      }),
      headerRect: header ? { height: Math.round(header.getBoundingClientRect().height), width: Math.round(header.getBoundingClientRect().width) } : null,
      footerRect: footer ? { height: Math.round(footer.getBoundingClientRect().height), width: Math.round(footer.getBoundingClientRect().width) } : null,
      imgs,
      mainImgCount: imgs.filter((i) => i.inMain).length,
      gridColumns,
      colorTokens,
    };
  });
}

async function runPlaywrightVerification(nextUrl, refUrl) {
  const pw = await loadPlaywright();
  const executablePath = findChromiumExecutable();
  const browser = await pw.chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  try {
    console.log('\n[Phase C] Playwright Browser Parity & Interactive Verification');

    for (const vp of VIEWPORTS) {
      const refContext = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const refPage = await refContext.newPage();
      await refPage.goto(refUrl, { waitUntil: 'networkidle' });
      await refPage.evaluate(() => document.fonts.ready);
      const refSnap = await collectDomSnapshot(refPage);
      await refContext.close();

      const nextContext = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await nextContext.newPage();

      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];
      const errorResponses = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });
      page.on('requestfailed', (req) => {
        failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText || 'failed'})`);
      });
      page.on('response', (res) => {
        if (res.status() >= 400) {
          errorResponses.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(nextUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const nextSnap = await collectDomSnapshot(page);

      await record(`Viewport ${vp.name}`, 'Zero console/page errors & failed network requests', async () => {
        assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
        assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
        assert.deepEqual(failedRequests, [], `Failed requests: ${failedRequests.join('; ')}`);
        assert.deepEqual(errorResponses, [], `HTTP >= 400 responses: ${errorResponses.join('; ')}`);
        return 'clean network & console';
      });

      await record(`Viewport ${vp.name}`, 'Zero horizontal overflow (scrollWidth <= innerWidth)', async () => {
        assert.ok(
          nextSnap.scrollWidth <= nextSnap.innerWidth,
          `Horizontal overflow: scrollWidth=${nextSnap.scrollWidth} > innerWidth=${nextSnap.innerWidth}`
        );
        return `${nextSnap.scrollWidth} <= ${nextSnap.innerWidth}`;
      });

      await record(`Viewport ${vp.name}`, 'All <img> loaded (complete && naturalWidth > 0) & asset parity', async () => {
        const broken = nextSnap.imgs.filter((i) => !i.complete || i.naturalWidth <= 0);
        assert.equal(broken.length, 0, `Broken images: ${JSON.stringify(broken)}`);
        assert.equal(
          nextSnap.mainImgCount,
          refSnap.mainImgCount,
          `Main <img> count mismatch: Next=${nextSnap.mainImgCount} vs Ref=${refSnap.mainImgCount}`
        );
        assert.ok(
          nextSnap.imgs.length >= refSnap.imgs.length,
          `Total <img> count (${nextSnap.imgs.length}) < reference (${refSnap.imgs.length})`
        );
        const nextNames = new Set(nextSnap.imgs.map((i) => i.filename));
        const missingFromRef = refSnap.imgs.filter((i) => !nextNames.has(i.filename)).map((i) => i.filename);
        assert.deepEqual(missingFromRef, [], `Images in reference missing from Next.js: ${missingFromRef.join(', ')}`);
        return `${nextSnap.imgs.length} images loaded (${nextSnap.mainImgCount} in main)`;
      });

      await record(`Viewport ${vp.name}`, 'Fonts loaded (Inter body + Sora h1)', async () => {
        assert.equal(nextSnap.fontsStatus, 'loaded', `Expected document.fonts.status === 'loaded', got ${nextSnap.fontsStatus}`);
        assert.match(nextSnap.bodyFont, /inter/i, `Body fontFamily does not match /inter/i: ${nextSnap.bodyFont}`);
        assert.match(nextSnap.h1Font, /sora/i, `H1 fontFamily does not match /sora/i: ${nextSnap.h1Font}`);
        return `body=${nextSnap.bodyFont.split(',')[0]}, h1=${nextSnap.h1Font.split(',')[0]}`;
      });

      await record(`Viewport ${vp.name}`, 'Section count, headings, color tokens, grids & layout alignment vs dazzle-home.html', async () => {
        assert.equal(nextSnap.sectionCount, refSnap.sectionCount, `Section count: Next=${nextSnap.sectionCount} vs Ref=${refSnap.sectionCount}`);
        assert.equal(nextSnap.h1Text, refSnap.h1Text, `H1 mismatch: "${nextSnap.h1Text}" vs "${refSnap.h1Text}"`);
        assert.deepEqual(nextSnap.h2Texts, refSnap.h2Texts, 'H2 heading texts diverge from dazzle-home.html');

        // Color tokens parity
        for (const sel of ['.section--dark', '.section--plum', '.section--blush', '.section--alt']) {
          assert.equal(
            nextSnap.colorTokens[sel]?.backgroundColor,
            refSnap.colorTokens[sel]?.backgroundColor,
            `Background color mismatch on ${sel}: ${nextSnap.colorTokens[sel]?.backgroundColor} vs ${refSnap.colorTokens[sel]?.backgroundColor}`
          );
        }
        assert.equal(nextSnap.colorTokens.h1?.color, refSnap.colorTokens.h1?.color, 'H1 color mismatch');
        assert.equal(nextSnap.colorTokens['.btn--primary']?.color, refSnap.colorTokens['.btn--primary']?.color, '.btn--primary text color mismatch');

        // Grid column counts parity
        assert.deepEqual(nextSnap.gridColumns, refSnap.gridColumns, `Grid columns mismatch: ${JSON.stringify(nextSnap.gridColumns)} vs ${JSON.stringify(refSnap.gridColumns)}`);

        // Header & section bounding box alignment
        assert.ok(nextSnap.headerRect && refSnap.headerRect, 'Header rect missing');
        assert.ok(
          Math.abs(nextSnap.headerRect.height - refSnap.headerRect.height) <= 12,
          `Header height mismatch: Next=${nextSnap.headerRect.height} vs Ref=${refSnap.headerRect.height}`
        );

        let prevTop = -Infinity;
        const isDesktop = vp.width >= 1280;
        for (let i = 0; i < nextSnap.sectionRects.length; i++) {
          const nr = nextSnap.sectionRects[i];
          const rr = refSnap.sectionRects[i];
          assert.ok(nr.height > 0, `Section ${i} has zero height`);
          assert.ok(nr.width <= vp.width, `Section ${i} width (${nr.width}) exceeds viewport (${vp.width})`);
          assert.ok(nr.top >= prevTop, `Section ${i} top (${nr.top}) < previous (${prevTop})`);
          prevTop = nr.top;
          if (isDesktop) {
            const tol = Math.max(80, Math.round(rr.height * 0.2));
            assert.ok(
              Math.abs(nr.height - rr.height) <= tol,
              `Section ${i} height diverged beyond tolerance (${tol}px): Next=${nr.height}px vs Ref=${rr.height}px`
            );
          }
        }
        return `${nextSnap.sectionCount} sections, ${Object.keys(nextSnap.gridColumns).length} grids aligned`;
      });

      await nextContext.close();
    }

    // Interactive tests on Desktop (1440x900)
    {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.goto(nextUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      await record('Interactive', 'Hero calculator updates #hero-price accurately', async () => {
        const defaultPrice = normalizeText(await page.locator('#hero-price').textContent());
        assert.ok(defaultPrice.includes(calculateCleaningEstimate(3000, 5)), `Default hero price "${defaultPrice}" missing expected £860–1,050`);

        await page.locator('#hero-size').fill('6000');
        await page.locator('#hero-size').dispatchEvent('input');
        const sizeLabel = normalizeText(await page.locator('#hero-size-val').textContent());
        assert.equal(sizeLabel, '6,000 sq ft', `Expected "6,000 sq ft", got "${sizeLabel}"`);

        await page.locator('#hero-days .day-btn[data-days="7"]').click();
        const isActive = await page.locator('#hero-days .day-btn[data-days="7"]').evaluate((el) => el.classList.contains('active'));
        assert.ok(isActive, 'Day 7 button did not receive .active class');

        const expected = calculateCleaningEstimate(6000, 7);
        const updatedPrice = normalizeText(await page.locator('#hero-price').textContent());
        assert.ok(updatedPrice.includes(expected), `Expected hero price to include "${expected}", got "${updatedPrice}"`);
        return `3000x5=${calculateCleaningEstimate(3000, 5)} -> 6000x7=${expected}`;
      });

      await record('Interactive', 'Full pricing calculator updates #full-price across slider, days & all 4 extras', async () => {
        const defaultFull = normalizeText(await page.locator('#full-price').textContent());
        assert.equal(defaultFull, calculateCleaningEstimate(3000, 5, 0), `Default full price mismatch: "${defaultFull}"`);

        await page.locator('#full-size').fill('6000');
        await page.locator('#full-size').dispatchEvent('input');
        await page.locator('#full-days .day-btn[data-days="7"]').click();

        let expected = calculateCleaningEstimate(6000, 7, 0);
        assert.equal(normalizeText(await page.locator('#full-price').textContent()), expected);

        const extras = [
          { label: 'Consumables', amount: 120 },
          { label: 'Sanitary bins', amount: 80 },
          { label: 'Windows', amount: 150 },
          { label: 'Carpets', amount: 200 },
        ];
        let totalExtra = 0;
        for (const ex of extras) {
          const btn = page.locator('#full-extras .extra-btn', { hasText: ex.label });
          await btn.click();
          totalExtra += ex.amount;
          expected = calculateCleaningEstimate(6000, 7, totalExtra);
          const actual = normalizeText(await page.locator('#full-price').textContent());
          assert.equal(actual, expected, `After adding ${ex.label}: expected ${expected}, got ${actual}`);
        }

        // Toggle off Consumables (-120)
        await page.locator('#full-extras .extra-btn', { hasText: 'Consumables' }).click();
        expected = calculateCleaningEstimate(6000, 7, totalExtra - 120);
        const afterRemove = normalizeText(await page.locator('#full-price').textContent());
        assert.equal(afterRemove, expected, `After toggling off Consumables: expected ${expected}, got ${afterRemove}`);
        return `Verified base + 4 cumulative extras + toggle-off (${afterRemove})`;
      });

      await record('Interactive', 'District chips activate matching chip & .district-card', async () => {
        const chips = page.locator('.district-chip');
        const count = await chips.count();
        assert.equal(count, 8, `Expected 8 district chips, found ${count}`);

        for (let i = 0; i < count; i++) {
          const chip = chips.nth(i);
          const area = await chip.getAttribute('data-area');
          assert.ok(area, `District chip ${i} missing data-area`);
          await chip.click();

          const activeChips = await page.locator('.district-chip.active').evaluateAll((els) => els.map((e) => e.getAttribute('data-area')));
          const activeCards = await page.locator('.district-card.active').evaluateAll((els) => els.map((e) => e.getAttribute('data-area')));
          assert.deepEqual(activeChips, [area], `Expected active chip [${area}], got ${JSON.stringify(activeChips)}`);
          assert.deepEqual(activeCards, [area], `Expected active card [${area}], got ${JSON.stringify(activeCards)}`);
        }
        return `${count} district chips & cards verified`;
      });

      await record('Interactive', 'FAQ accordion starts with item 0 open and toggles .open & aria-expanded', async () => {
        const items = page.locator('.faq-item');
        const count = await items.count();
        assert.equal(count, 8, `Expected 8 FAQ items, found ${count}`);

        assert.ok(await items.nth(0).evaluate((el) => el.classList.contains('open')), 'FAQ item 0 should start .open');
        assert.equal(await items.nth(0).locator('.faq-q').getAttribute('aria-expanded'), 'true', 'FAQ 0 aria-expanded should start "true"');
        assert.ok(!(await items.nth(1).evaluate((el) => el.classList.contains('open'))), 'FAQ item 1 should start closed');

        await items.nth(0).locator('.faq-q').click();
        assert.ok(!(await items.nth(0).evaluate((el) => el.classList.contains('open'))), 'FAQ item 0 should close on click');
        assert.equal(await items.nth(0).locator('.faq-q').getAttribute('aria-expanded'), 'false', 'FAQ 0 aria-expanded should become "false"');

        await items.nth(2).locator('.faq-q').click();
        assert.ok(await items.nth(2).evaluate((el) => el.classList.contains('open')), 'FAQ item 2 should open on click');
        assert.equal(await items.nth(2).locator('.faq-q').getAttribute('aria-expanded'), 'true', 'FAQ 2 aria-expanded should become "true"');
        return '8 items, independent open/close + aria-expanded verified';
      });

      await record('Interactive', 'Quote form blocks invalid empty submit & shows confirmation without reload on valid submit', async () => {
        await page.evaluate(() => { window.__dazzleNoReloadSentinel = 'alive'; });
        const form = page.locator('#quote-form');
        const submitBtn = form.locator('button[type="submit"]');
        const msg = page.locator('#form-msg');

        // Attempt empty submit — native HTML5 validation must block it
        await submitBtn.click();
        const isValidEmpty = await form.evaluate((f) => f.checkValidity());
        assert.equal(isValidEmpty, false, 'Empty quote form should fail HTML5 checkValidity()');
        assert.equal(await msg.isVisible(), false, '#form-msg should remain hidden after invalid empty submit');

        // Fill all 7 required fields
        const inputs = form.locator('input:not([type="hidden"]), textarea');
        assert.equal(await inputs.count(), 6, 'Expected 6 text/email/tel inputs in quote form');
        await inputs.nth(0).fill('Jane Doe');
        await inputs.nth(1).fill('Acme London Ltd');
        await inputs.nth(2).fill('jane@acme.co.uk');
        await inputs.nth(3).fill('020 7946 0123');
        await inputs.nth(4).fill('EC2A 4RQ');
        await form.locator('select').selectOption({ index: 1 });
        await inputs.nth(5).fill('5,000 sq ft, 5 days/week');

        await submitBtn.click();
        await msg.waitFor({ state: 'visible', timeout: 3000 });
        const msgText = normalizeText(await msg.textContent());
        assert.equal(msgText, 'Thank you! Our London team will respond within 30 minutes.');

        const sentinel = await page.evaluate(() => window.__dazzleNoReloadSentinel);
        assert.equal(sentinel, 'alive', 'Quote form submission triggered a full page reload!');
        return 'HTML5 validation + SPA submit confirmation verified';
      });

      await context.close();
    }

    // Mobile drawer test at 390x844
    {
      const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      await page.goto(nextUrl, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);

      await record('Interactive', 'Mobile drawer at 390x844 (aria-expanded, Escape, nav click, zero overflow)', async () => {
        const toggle = page.locator('.menu-toggle');
        assert.equal(await toggle.isVisible(), true, '.menu-toggle must be visible at 390x844');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', '.menu-toggle aria-expanded must start "false"');

        const controlsId = await toggle.getAttribute('aria-controls');
        assert.ok(controlsId, '.menu-toggle must define aria-controls');

        const overflowClosed = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        assert.equal(overflowClosed, false, 'Horizontal overflow at 390x844 when drawer closed');

        // Open drawer
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true', '.menu-toggle aria-expanded must become "true" on click');
        const drawer = page.locator(`#${controlsId}`);
        await drawer.waitFor({ state: 'visible', timeout: 2000 });

        const overflowOpen = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        assert.equal(overflowOpen, false, 'Horizontal overflow at 390x844 while drawer is open');

        // Close on Escape
        await page.keyboard.press('Escape');
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', 'Drawer did not close on Escape');

        // Re-open and close on nav link click
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
        await drawer.waitFor({ state: 'visible', timeout: 2000 });
        await drawer.locator('a').first().click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', 'Drawer did not close after clicking a nav link');
        return 'Drawer open/Escape/link-close & overflow=0 verified';
      });

      await context.close();
    }
  } finally {
    await browser.close();
  }
}

async function main() {
  console.log('=== Dazzle London Acceptance & Parity Verification ===');

  await runStructuralChecks();

  if (STRUCTURE_ONLY) {
    printSummary();
    process.exit(failures > 0 ? 1 : 0);
  }

  let buildFailed = false;
  if (!SKIP_BUILD) {
    const beforeBuildFailures = failures;
    console.log('\n[Phase A] Typecheck & Production Build');
    await record('Build', 'npx tsc --noEmit', async () => {
      await runCmd('npx', ['tsc', '--noEmit'], 'tsc');
      return '0 errors';
    });
    await record('Build', 'npm run build', async () => {
      await runCmd('npm', ['run', 'build'], 'next build');
      return 'build succeeded';
    });

    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    if (pkg.scripts?.lint) {
      await record('Build', 'npm run lint', async () => {
        await runCmd('npm', ['run', 'lint'], 'lint');
        return 'lint clean';
      });
    }
    buildFailed = failures > beforeBuildFailures;
  }

  if (buildFailed) {
    console.error('\nAborting runtime server checks because build/typecheck failed.');
    printSummary();
    process.exit(1);
  }

  console.log('\n[Phase B] Starting Ephemeral Reference & Next.js Servers');
  let refServerInfo;
  let nextServerInfo;
  try {
    refServerInfo = await startStaticRefServer();
    console.log(`  Static reference server listening at ${refServerInfo.url}`);
    const nextPort = await getFreePort();
    nextServerInfo = await startNextServer(nextPort);
    console.log(`  Next.js production server listening at ${nextServerInfo.url}`);

    await runPlaywrightVerification(nextServerInfo.url, refServerInfo.url);
  } finally {
    if (nextServerInfo?.child) {
      await killProcessTree(nextServerInfo.child);
    }
    if (refServerInfo?.server) {
      await new Promise((r) => refServerInfo.server.close(() => r()));
    }
  }

  printSummary();
  process.exit(failures > 0 ? 1 : 0);
}

function printSummary() {
  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\n=== Summary: ${passed} passed, ${failed} failed (${results.length} total) ===`);
}

main().catch((err) => {
  console.error('Fatal error in verification runner:', err);
  process.exit(1);
});
