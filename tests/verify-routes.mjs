#!/usr/bin/env node
/**
 * Standalone black-box acceptance verification suite for Dazzle London routes,
 * templates, metadata, navigation wiring, and Contact Us page.
 *
 * Uses ONLY Node.js built-ins (node:http, node:net, node:child_process,
 * node:fs, node:path, node:assert/strict, node:module, node:url, node:util, fetch).
 * Optional Playwright browser checks run ONLY if playwright/playwright-core
 * is locally resolvable in this project's node_modules, and skip cleanly otherwise.
 *
 * Usage:
 *   node tests/verify-routes.mjs
 *   node tests/verify-routes.mjs --url=http://127.0.0.1:3000
 */

import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import net from 'node:net';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');

function parseCliUrl(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--url=')) {
      return arg.slice('--url='.length).replace(/\/+$/, '');
    }
    if (arg === '--url' && argv[i + 1]) {
      return argv[i + 1].replace(/\/+$/, '');
    }
  }
  return null;
}

const PROVIDED_URL = parseCliUrl(process.argv.slice(2));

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

function recordSkip(group, label, reason) {
  results.push({ status: 'SKIP', group, label, detail: reason });
  console.log(`  [SKIP] ${group} :: ${label} — ${reason}`);
}

function decodeHtmlEntities(input) {
  return String(input ?? '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&rsquo;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&ldquo;/gi, '“')
    .replace(/&rdquo;/gi, '”')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&middot;/gi, '·')
    .replace(/&nbsp;/gi, ' ');
}

function stripTagsAndNormalize(html) {
  return decodeHtmlEntities(String(html ?? '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeForMatch(text) {
  return decodeHtmlEntities(String(text ?? ''))
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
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

function parseStringArray(arrayBody) {
  const out = [];
  for (const m of String(arrayBody ?? '').matchAll(/(['"])((?:\\.|(?!\1)[\s\S])*?)\1/g)) {
    out.push(m[2].replace(/\\'/g, "'").replace(/\\"/g, '"'));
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

/**
 * Parse canonical catalog entries and internal hrefs directly from data/*.ts
 * without requiring external packages or a TypeScript runtime.
 */
function loadDataContracts() {
  const servicesSrc = fs.readFileSync(path.join(ROOT, 'data', 'services.ts'), 'utf8');
  const servicesSection = sliceBetween(
    servicesSrc,
    'export const SERVICES_CATALOG',
    'export const DYNAMIC_SERVICE_SLUGS'
  );
  const services = [];
  const serviceEntryRe =
    /slug:\s*(['"])([^'"]+)\1[\s\S]*?title:\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3[\s\S]*?shortTitle:\s*(['"])((?:\\.|(?!\5)[\s\S])*?)\5[\s\S]*?relatedSlugs:\s*\[([\s\S]*?)\]/g;
  for (const match of servicesSection.matchAll(serviceEntryRe)) {
    services.push({
      slug: match[2],
      title: match[4].replace(/\\'/g, "'").replace(/\\"/g, '"'),
      shortTitle: match[6].replace(/\\'/g, "'").replace(/\\"/g, '"'),
      relatedSlugs: parseStringArray(match[7]),
    });
  }

  const locationsSrc = fs.readFileSync(path.join(ROOT, 'data', 'locations.ts'), 'utf8');
  const locationsSection = sliceBetween(
    locationsSrc,
    'export const LOCATIONS_CATALOG',
    'export function getLocationBySlug'
  );
  const locations = [];
  const locationEntryRe =
    /slug:\s*(['"])([^'"]+)\1[\s\S]*?name:\s*(['"])((?:\\.|(?!\3)[\s\S])*?)\3[\s\S]*?kind:\s*(['"])(uk-hub|london-district)\5[\s\S]*?popularServiceSlugs:\s*\[([\s\S]*?)\][\s\S]*?nearbySlugs:\s*\[([\s\S]*?)\]/g;
  for (const match of locationsSection.matchAll(locationEntryRe)) {
    locations.push({
      slug: match[2],
      name: match[4].replace(/\\'/g, "'").replace(/\\"/g, '"'),
      kind: match[6],
      popularServiceSlugs: parseStringArray(match[7]),
      nearbySlugs: parseStringArray(match[8]),
    });
  }

  const navSrc = fs.readFileSync(path.join(ROOT, 'data', 'navigation.ts'), 'utf8');
  const homeSrc = fs.readFileSync(path.join(ROOT, 'data', 'home.ts'), 'utf8');
  const contactSrc = fs.readFileSync(path.join(ROOT, 'data', 'contact.ts'), 'utf8');
  const officeCleaningSrc = fs.readFileSync(
    path.join(ROOT, 'data', 'office-cleaning.ts'),
    'utf8'
  );

  const navBlocks = {
    headerNavItems: sliceBetween(
      navSrc,
      'export const HEADER_NAV_ITEMS',
      'export const SERVICES_MEGA_MENU'
    ),
    servicesMegaMenu: sliceBetween(
      navSrc,
      'export const SERVICES_MEGA_MENU',
      'export const INDUSTRIES_MEGA_MENU'
    ),
    industriesMegaMenu: sliceBetween(
      navSrc,
      'export const INDUSTRIES_MEGA_MENU',
      'export const LOCATIONS_MEGA_MENU'
    ),
    locationsMegaMenu: sliceBetween(
      navSrc,
      'export const LOCATIONS_MEGA_MENU',
      'export const ABOUT_MEGA_MENU'
    ),
    aboutMegaMenu: sliceBetween(
      navSrc,
      'export const ABOUT_MEGA_MENU',
      'export const HEADER_RATINGS'
    ),
    footerColumns: sliceBetween(
      navSrc,
      'export const FOOTER_COLUMNS',
      'export const FOOTER_META'
    ),
  };

  const officeBreadcrumbsBlock = sliceBetween(
    officeCleaningSrc,
    'breadcrumbs:',
    'eyebrow:'
  );

  const dataInternalHrefs = new Set();
  for (const src of [navSrc, homeSrc]) {
    for (const match of src.matchAll(/(?:href|ctaHref)\s*:\s*(['"])(\/[^'"]*)\1/g)) {
      if (!match[2].startsWith('//')) {
        dataInternalHrefs.add(match[2]);
      }
    }
  }

  const phoneMatch = navSrc.match(/phoneDisplay\s*:\s*(['"])([^'"]+)\1/);
  const emailMatch = navSrc.match(/emailDisplay\s*:\s*(['"])([^'"]+)\1/);
  const officesMatch = navSrc.match(/offices\s*:\s*\[([\s\S]*?)\]/);
  const offices = [];
  if (officesMatch) {
    for (const m of officesMatch[1].matchAll(/(['"])((?:\\.|(?!\1)[\s\S])*?)\1/g)) {
      offices.push(m[2]);
    }
  }

  return {
    services,
    dynamicServiceSlugs: services
      .filter((s) => s.slug !== 'office-cleaning-london')
      .map((s) => s.slug),
    locations,
    dataInternalHrefs: Array.from(dataInternalHrefs),
    navBlocks,
    officeBreadcrumbsBlock,
    phoneDisplay: phoneMatch ? phoneMatch[2] : '020 3551 9997',
    emailDisplay: emailMatch ? emailMatch[2] : 'hello@dazzle.london',
    offices,
    hasContactData: contactSrc.includes('CONTACT_PAGE_DATA'),
  };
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
      // fall through to SIGTERM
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
      // wait until server is ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }

  await killProcessTree(child);
  throw new Error(`Timed out waiting for Next.js server at ${url}.\n${logs}`);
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

function extractAssetRefs(html) {
  const assets = new Set();
  for (const match of html.matchAll(/\b(?:src|href|content)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
    const raw = decodeHtmlEntities(match[1] ?? match[2] ?? '').trim();
    if (!raw) continue;
    const idx = raw.indexOf('/assets/');
    if (idx === -1) continue;
    // Ignore OG/meta URLs that might point elsewhere unless they start with /assets/ or https://dazzle.london/assets/
    if (
      raw.startsWith('/assets/') ||
      raw.startsWith('https://dazzle.london/assets/') ||
      raw.startsWith('http://dazzle.london/assets/')
    ) {
      const clean = raw.slice(idx).split(/[?#]/)[0];
      assets.add(clean);
    }
  }
  return Array.from(assets);
}

function extractInternalAnchorHrefs(html) {
  const hrefs = new Set();
  for (const match of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = match[1];
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!hrefMatch) continue;
    const href = decodeHtmlEntities((hrefMatch[1] ?? hrefMatch[2] ?? '').trim());
    if (href.startsWith('/') && !href.startsWith('//')) {
      hrefs.add(href);
    }
  }
  return Array.from(hrefs);
}

function locationPath(slug) {
  const londonDistricts = new Set(['city-of-london','shoreditch','west-end','canary-wharf','south-london','holborn','kings-cross','stratford']);
  const nested = { 'kings-cross':'kings-cross-euston', 'stratford':'stratford-olympic-park' };
  return londonDistricts.has(slug) ? `/locations/london/${nested[slug] ?? slug}/` : `/locations/${slug}/`;
}

function stripHashAndQuery(href) {
  const noHash = href.split('#')[0];
  const noQuery = noHash.split('?')[0];
  return noQuery || '/';
}

function hasSelectedOption(html, optionValue) {
  const escaped = optionValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re1 = new RegExp(
    `<option\\b[^>]*\\bvalue\\s*=\\s*["']${escaped}["'][^>]*\\bselected(?:\\s*=\\s*["'][^"']*["'])?`,
    'i'
  );
  const re2 = new RegExp(
    `<option\\b[^>]*\\bselected(?:\\s*=\\s*["'][^"']*["'])?[^>]*\\bvalue\\s*=\\s*["']${escaped}["']`,
    'i'
  );
  return re1.test(html) || re2.test(html);
}

function hasAnyNonEmptySelectedOption(html) {
  for (const match of html.matchAll(/<option\b([^>]*)>/gi)) {
    const attrs = match[1];
    if (!/\bselected(?:\s*=\s*["'][^"']*["'])?/i.test(attrs)) continue;
    const valMatch = attrs.match(/\bvalue\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    const val = valMatch ? (valMatch[1] ?? valMatch[2] ?? '') : '';
    if (val !== '') {
      return true;
    }
  }
  return false;
}

async function fetchRoute(baseUrl, routePath, options = {}) {
  const resp = await fetch(`${baseUrl}${routePath}`, options);
  const html = options.redirect === 'manual' ? '' : await resp.text();
  return { resp, html };
}

function resolveLocalPlaywright() {
  const req = createRequire(path.join(ROOT, 'package.json'));
  for (const pkgName of ['playwright', 'playwright-core']) {
    try {
      const resolved = req.resolve(pkgName);
      // Strictly allow only project-local node_modules
      if (resolved.startsWith(path.join(ROOT, 'node_modules'))) {
        return req(pkgName);
      }
    } catch {
      // not installed locally
    }
  }
  return null;
}

async function runOptionalPlaywrightChecks(baseUrl, contracts) {
  console.log('\n[Phase 4] Optional Local Playwright Browser Checks');
  const pw = resolveLocalPlaywright();
  if (!pw) {
    recordSkip(
      'Browser',
      'Optional Playwright checks',
      'playwright / playwright-core not installed in project node_modules'
    );
    return;
  }

  let browser;
  try {
    browser = await pw.chromium.launch({ headless: true });
  } catch (err) {
    recordSkip(
      'Browser',
      'Optional Playwright checks',
      `Could not launch local Chromium (${err instanceof Error ? err.message : String(err)})`
    );
    return;
  }

  try {
    const samplePages = [
      '/services',
      '/locations',
      '/contact',
      `/services/${contracts.dynamicServiceSlugs[0]}`,
      `/locations/${contracts.locations[0].slug}`,
    ];

    for (const vp of [
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'mobile-390', width: 390, height: 844 },
    ]) {
      await record(`Browser (${vp.name})`, 'Zero overflow & zero runtime errors across new templates', async () => {
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        try {
          for (const route of samplePages) {
            const page = await context.newPage();
            const errors = [];
            page.on('pageerror', (e) => errors.push(e.message));
            page.on('console', (m) => {
              if (m.type() === 'error') errors.push(m.text());
            });
            const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
            assert.equal(resp?.status(), 200, `Expected 200 on ${route}, got ${resp?.status()}`);
            assert.deepEqual(errors, [], `Console/page errors on ${route}: ${errors.join('; ')}`);
            const overflow = await page.evaluate(
              () => document.documentElement.scrollWidth > window.innerWidth
            );
            assert.equal(overflow, false, `Horizontal overflow on ${route} at ${vp.width}px`);
            await page.close();
          }
          return `${samplePages.length} routes clean`;
        } finally {
          await context.close();
        }
      });
    }

    // Interactive checks on /services, /locations, and /contact
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      await record('Browser Interactive', '/services category filter buttons filter cards', async () => {
        const page = await context.newPage();
        await page.goto(`${baseUrl}/services`, { waitUntil: 'networkidle' });
        const initialLinks = await page.locator('main a[href^="/services/"]').count();
        assert.ok(initialLinks >= 12, `Expected >= 12 service links initially, got ${initialLinks}`);
        const auxBtn = page.locator('main button', { hasText: /Auxiliary/i }).first();
        await auxBtn.click();
        const filteredLinks = await page.locator('main a[href^="/services/"]').count();
        assert.ok(
          filteredLinks > 0 && filteredLinks < initialLinks,
          `Expected filtered auxiliary links < ${initialLinks}, got ${filteredLinks}`
        );
        await page.close();
        return `${initialLinks} -> ${filteredLinks} cards on Auxiliary filter`;
      });

      await record('Browser Interactive', '/locations region filter tabs filter cards', async () => {
        const page = await context.newPage();
        await page.goto(`${baseUrl}/locations`, { waitUntil: 'networkidle' });
        const initialLinks = await page.locator('main a[href^="/locations/"]').count();
        assert.ok(initialLinks >= 12, `Expected >= 12 location links initially, got ${initialLinks}`);
        const hubsBtn = page.locator('main button', { hasText: /UK Regional Hubs/i }).first();
        await hubsBtn.click();
        const filteredLinks = await page.locator('main a[href^="/locations/"]').count();
        assert.ok(
          filteredLinks >= 4 && filteredLinks < initialLinks,
          `Expected 4 UK hub links (< ${initialLinks}), got ${filteredLinks}`
        );
        await page.close();
        return `${initialLinks} -> ${filteredLinks} cards on UK Regional Hubs filter`;
      });

      await record('Browser Interactive', '/contact form validation, query prefill & SPA submit', async () => {
        const page = await context.newPage();
        await page.goto(
          `${baseUrl}/contact?service=commercial-cleaning-london&location=canary-wharf`,
          { waitUntil: 'networkidle' }
        );
        await page.evaluate(() => {
          window.__noReload = 'ok';
        });

        const form = page.locator('#quote form').first();
        const selects = form.locator('select');
        assert.equal(await selects.nth(0).inputValue(), 'commercial-cleaning-london');
        assert.equal(await selects.nth(1).inputValue(), 'canary-wharf');

        // Empty submit shows validation alert without reload
        await form.locator('button[type="submit"]').click();
        const alertEl = form.locator('[role="alert"]');
        await alertEl.waitFor({ state: 'visible', timeout: 2000 });

        // Valid submit shows status confirmation without reload
        await form.locator('input[type="text"]').first().fill('Alex Smith');
        const inputs = form.locator('input');
        const inputCount = await inputs.count();
        for (let i = 0; i < inputCount; i += 1) {
          const type = (await inputs.nth(i).getAttribute('type')) || 'text';
          const cur = await inputs.nth(i).inputValue();
          if (cur) continue;
          if (type === 'email') await inputs.nth(i).fill('alex@example.co.uk');
          else if (type === 'tel') await inputs.nth(i).fill('020 7946 0199');
          else await inputs.nth(i).fill('EC2A 4RQ');
        }
        const textarea = form.locator('textarea');
        if ((await textarea.count()) > 0) {
          await textarea.first().fill('4,000 sq ft office, 5 days/week');
        }
        await form.locator('button[type="submit"]').click();
        const statusEl = form.locator('[role="status"]');
        await statusEl.waitFor({ state: 'visible', timeout: 2000 });
        assert.equal(await page.evaluate(() => window.__noReload), 'ok', 'Form caused page reload');
        await page.close();
        return 'prefill, alert validation & SPA submit verified';
      });
    } finally {
      await context.close();
    }
  } finally {
    await browser.close();
  }
}

async function main() {
  console.log('=== Dazzle London Route, Template & Link Acceptance Verification ===');

  const contracts = loadDataContracts();

  console.log('\n[Phase 1] Static Data & Code Hygiene Checks');

  await record('Hygiene', 'Catalog data contracts (12 unique services + 12 unique locations + cross-link integrity)', async () => {
    assert.equal(contracts.services.length, 12, `Expected 12 services in data/services.ts, got ${contracts.services.length}`);
    assert.equal(
      contracts.dynamicServiceSlugs.length,
      11,
      `Expected 11 dynamic service slugs, got ${contracts.dynamicServiceSlugs.length}`
    );
    assert.ok(
      contracts.services.some((s) => s.slug === 'office-cleaning-london'),
      'Expected office-cleaning-london in SERVICES_CATALOG'
    );
    const serviceSlugSet = new Set(contracts.services.map((s) => s.slug));
    assert.equal(
      serviceSlugSet.size,
      contracts.services.length,
      'Duplicate slugs detected in SERVICES_CATALOG'
    );

    assert.equal(contracts.locations.length, 12, `Expected 12 locations in data/locations.ts, got ${contracts.locations.length}`);
    assert.equal(
      contracts.locations.filter((l) => l.kind === 'uk-hub').length,
      4,
      'Expected 4 uk-hub locations'
    );
    assert.equal(
      contracts.locations.filter((l) => l.kind === 'london-district').length,
      8,
      'Expected 8 london-district locations'
    );
    const locationSlugSet = new Set(contracts.locations.map((l) => l.slug));
    assert.equal(
      locationSlugSet.size,
      contracts.locations.length,
      'Duplicate slugs detected in LOCATIONS_CATALOG'
    );

    for (const svc of contracts.services) {
      assert.ok(svc.relatedSlugs.length > 0, `Service ${svc.slug} missing relatedSlugs`);
      for (const rel of svc.relatedSlugs) {
        assert.notEqual(rel, svc.slug, `Service ${svc.slug} has self-referential relatedSlug`);
        assert.ok(serviceSlugSet.has(rel), `Service ${svc.slug} has unknown relatedSlug "${rel}"`);
      }
    }

    for (const loc of contracts.locations) {
      assert.ok(loc.popularServiceSlugs.length > 0, `Location ${loc.slug} missing popularServiceSlugs`);
      for (const svcSlug of loc.popularServiceSlugs) {
        assert.ok(
          serviceSlugSet.has(svcSlug),
          `Location ${loc.slug} has unknown popularServiceSlug "${svcSlug}"`
        );
      }
      assert.ok(loc.nearbySlugs.length > 0, `Location ${loc.slug} missing nearbySlugs`);
      for (const nearSlug of loc.nearbySlugs) {
        assert.notEqual(nearSlug, loc.slug, `Location ${loc.slug} has self-referential nearbySlug`);
        assert.ok(
          locationSlugSet.has(nearSlug),
          `Location ${loc.slug} has unknown nearbySlug "${nearSlug}"`
        );
      }
    }

    assert.ok(contracts.hasContactData, 'Expected CONTACT_PAGE_DATA in data/contact.ts');
    assert.ok(contracts.offices.length >= 2, 'Expected at least 2 offices in CONTACT_INFO');
    return '12 unique services, 12 unique locations, all cross-links valid';
  });

  await record('Hygiene', 'Navigation external-URL regression check (0 https:// in Services/Locations/Footer; Industries/About kept)', async () => {
    for (const [name, block] of [
      ['HEADER_NAV_ITEMS', contracts.navBlocks.headerNavItems],
      ['SERVICES_MEGA_MENU', contracts.navBlocks.servicesMegaMenu],
      ['LOCATIONS_MEGA_MENU', contracts.navBlocks.locationsMegaMenu],
      ['FOOTER_COLUMNS', contracts.navBlocks.footerColumns],
    ]) {
      const externalMatches = block.match(/https?:\/\//gi) || [];
      assert.equal(
        externalMatches.length,
        0,
        `${name} in data/navigation.ts still contains external URL(s): ${externalMatches.join(', ')}`
      );
    }
    assert.match(
      contracts.navBlocks.industriesMegaMenu,
      /https:\/\//i,
      'INDUSTRIES_MEGA_MENU should retain its existing https:// links'
    );
    assert.match(contracts.navBlocks.aboutMegaMenu, /href:\s*['"]\/[a-z#]/i, 'ABOUT_MEGA_MENU should retain working internal links');
    return 'Services/Locations/Footer 0 external URLs; Industries/About intact';
  });

  await record('Hygiene', 'Office Cleaning breadcrumb data points to /services (not /#services)', async () => {
    assert.match(
      contracts.officeBreadcrumbsBlock,
      /href:\s*['"]\/services['"]/,
      'data/office-cleaning.ts OFFICE_HERO_DATA.breadcrumbs must link Services to "/services"'
    );
    assert.ok(
      !/href:\s*['"]\/#services['"]/.test(contracts.officeBreadcrumbsBlock),
      'data/office-cleaning.ts OFFICE_HERO_DATA.breadcrumbs must not contain "/#services"'
    );
    return 'OFFICE_HERO_DATA.breadcrumbs -> /services';
  });

  await record('Hygiene', 'Zero <style> tags in app/ or components/', async () => {
    const codeFiles = [
      ...walkFiles(path.join(ROOT, 'app'), ['.ts', '.tsx', '.js', '.jsx']),
      ...walkFiles(path.join(ROOT, 'components'), ['.ts', '.tsx', '.js', '.jsx']),
    ];
    assert.ok(codeFiles.length > 0, 'Expected files under app/ and components/');
    for (const file of codeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      assert.ok(!/<style[\s>]/i.test(content), `Forbidden <style> tag found in ${path.relative(ROOT, file)}`);
    }
    return `${codeFiles.length} files clean`;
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
    console.log(`\n[Phase 2] Route Status, Metadata, Canonical, Assets & Content Checks (${baseUrl})`);

    const renderedPages = new Map();
    const discoveredAssets = new Set();
    const discoveredInternalHrefs = new Set(contracts.dataInternalHrefs);

    const staticCoreRoutes = [
      { path: '/', label: 'Home', expectedCanonicalPath: '/' },
      { path: '/services', label: 'Main Services', expectedCanonicalPath: '/services/' },
      { path: '/locations', label: 'Main Locations', expectedCanonicalPath: '/locations/' },
      { path: '/contact', label: 'Contact Us', expectedCanonicalPath: '/contactus/' },
      {
        path: '/services/office-cleaning-london',
        label: 'Office Cleaning London (static)',
        expectedCanonicalPath: '/services/office-cleaning-london/',
      },
    ];

    const dynamicServiceRoutes = contracts.dynamicServiceSlugs.map((slug) => ({
      path: `/services/${slug}`,
      label: `Service: ${slug}`,
      expectedCanonicalPath: `/services/${slug}/`,
      expectedName: contracts.services.find((s) => s.slug === slug)?.title,
    }));

    const dynamicLocationRoutes = contracts.locations.map((loc) => ({
      path: `/locations/${loc.slug}`,
      label: `Location: ${loc.slug}`,
      expectedCanonicalPath: locationPath(loc.slug),
      expectedName: loc.slug === "stratford" ? "Stratford & Olympic Park" : loc.name,
    }));

    const allRoutesToVerify = [
      ...staticCoreRoutes,
      ...dynamicServiceRoutes,
      ...dynamicLocationRoutes,
    ];

    let homeTitle = '';

    for (const route of allRoutesToVerify) {
      await record('Routes', `GET ${route.path} -> 200, H1, title, canonical`, async () => {
        const { resp, html } = await fetchRoute(baseUrl, route.path);
        assert.equal(resp.status, 200, `Expected HTTP 200 on ${route.path}, got ${resp.status}`);

        renderedPages.set(route.path, html);
        for (const asset of extractAssetRefs(html)) {
          discoveredAssets.add(asset);
        }
        for (const href of extractInternalAnchorHrefs(html)) {
          discoveredInternalHrefs.add(href);
        }

        const title = extractTitle(html);
        assert.ok(title.length > 0, `Empty or missing <title> on ${route.path}`);
        assert.match(title, /dazzle/i, `<title> on ${route.path} missing "Dazzle": "${title}"`);
        if (route.path === '/') {
          homeTitle = title;
        } else if (homeTitle) {
          assert.notEqual(title, homeTitle, `Subpage ${route.path} must have a route-specific <title>`);
        }

        const h1s = extractH1s(html);
        assert.ok(h1s.length >= 1, `Missing <h1> on ${route.path}`);
        assert.ok(h1s[0].length > 0, `Empty <h1> on ${route.path}`);

        if (route.expectedName) {
          const normH1 = normalizeForMatch(h1s[0]).toLowerCase();
          const normName = normalizeForMatch(route.expectedName).toLowerCase();
          assert.ok(
            normH1.includes(normName) || normH1.includes(normName.replace(/\s+london$/i, '')),
            `<h1> "${h1s[0]}" on ${route.path} does not reflect "${route.expectedName}"`
          );
        }

        const canonicals = extractCanonicalHrefs(html);
        assert.ok(canonicals.length >= 1, `Missing <link rel="canonical"> on ${route.path}`);
        const expectedSuffix = route.expectedCanonicalPath === '/' ? '/' : route.expectedCanonicalPath;
        const hasExpectedCanonical = canonicals.some((href) => {
          if (href === expectedSuffix) return true;
          try {
            return new URL(href).pathname === expectedSuffix;
          } catch {
            return href.endsWith(expectedSuffix);
          }
        });
        assert.ok(
          hasExpectedCanonical,
          `Canonical on ${route.path} (${JSON.stringify(canonicals)}) does not end with "${expectedSuffix}"`
        );

        return `200 | h1="${h1s[0].slice(0, 48)}${h1s[0].length > 48 ? '...' : ''}"`;
      });
    }

    await record('Routes', 'GET /contact?service=commercial-cleaning-london&location=canary-wharf preselects options', async () => {
      const route = '/contact?service=commercial-cleaning-london&location=canary-wharf';
      const { resp, html } = await fetchRoute(baseUrl, route);
      assert.equal(resp.status, 200, `Expected HTTP 200 on ${route}, got ${resp.status}`);
      assert.ok(
        hasSelectedOption(html, 'commercial-cleaning-london'),
        'Expected service option "commercial-cleaning-london" to be preselected in rendered HTML'
      );
      assert.ok(
        hasSelectedOption(html, 'canary-wharf'),
        'Expected location option "canary-wharf" to be preselected in rendered HTML'
      );
      return 'service & location preselected in SSR HTML';
    });

    await record('Routes', 'GET /contact?service=office-cleaning-london preselects static service', async () => {
      const route = '/contact?service=office-cleaning-london';
      const { resp, html } = await fetchRoute(baseUrl, route);
      assert.equal(resp.status, 200, `Expected HTTP 200 on ${route}, got ${resp.status}`);
      assert.ok(
        hasSelectedOption(html, 'office-cleaning-london'),
        'Expected static service option "office-cleaning-london" to be preselected in rendered HTML'
      );
      return 'office-cleaning-london preselected';
    });

    await record('Routes', 'GET /contact array searchParams handled gracefully (HTTP 200, no crash)', async () => {
      const route = '/contact?service=commercial-cleaning-london&service=window-cleaning-london';
      const { resp, html } = await fetchRoute(baseUrl, route);
      assert.equal(resp.status, 200, `Expected HTTP 200 on ${route}, got ${resp.status}`);
      assert.match(html, /<form\b/i, 'Expected <form> rendered for array searchParams');
      assert.ok(
        hasSelectedOption(html, 'commercial-cleaning-london') || !hasAnyNonEmptySelectedOption(html),
        'Array searchParams should pick first valid option or leave unselected without crashing'
      );
      return 'array searchParams handled cleanly';
    });

    await record('Routes', 'GET /contact invalid slugs render HTTP 200 with no non-empty <option selected>', async () => {
      const route = '/contact?service=does-not-exist&location=does-not-exist';
      const { resp, html } = await fetchRoute(baseUrl, route);
      assert.equal(resp.status, 200, `Expected HTTP 200 on ${route}, got ${resp.status}`);
      assert.match(html, /<form\b/i, 'Expected <form> rendered for invalid searchParams');
      assert.equal(
        hasSelectedOption(html, 'does-not-exist'),
        false,
        'Invalid slug "does-not-exist" must not be selected'
      );
      assert.equal(
        hasAnyNonEmptySelectedOption(html),
        false,
        'Expected no non-empty <option selected> when both query slugs are invalid'
      );
      return 'invalid slugs ignored cleanly';
    });

    await record('Redirects & 404', 'GET /contact redirects (307/308) to /contactus/ and resolves 200', async () => {
      const { resp: manualResp } = await fetchRoute(baseUrl, '/contact/', { redirect: 'manual' });
      assert.ok(
        [301, 302, 307, 308].includes(manualResp.status),
        `Expected redirect status (307/308) on /contactus, got ${manualResp.status}`
      );
      const locationHeader = manualResp.headers.get('location') || '';
      assert.ok(
        locationHeader === '/contactus/' || locationHeader.endsWith('/contactus/'),
        `Expected Location header "/contact" on /contactus redirect, got "${locationHeader}"`
      );

      const { resp: followedResp } = await fetchRoute(baseUrl, '/contact/', { redirect: 'follow' });
      assert.equal(followedResp.status, 200, `Expected followed /contactus to return 200, got ${followedResp.status}`);
      assert.equal(new URL(followedResp.url).pathname, '/contactus/', 'Followed URL pathname must be /contact');
      return `${manualResp.status} -> /contactus/ (200)`;
    });

    for (const badRoute of ['/services/does-not-exist', '/locations/does-not-exist']) {
      await record('Redirects & 404', `GET ${badRoute} returns HTTP 404`, async () => {
        const { resp } = await fetchRoute(baseUrl, badRoute);
        assert.equal(resp.status, 404, `Expected HTTP 404 on ${badRoute}, got ${resp.status}`);
        return '404 Not Found';
      });
    }

    await record('Content', '/services HTML lists all 12 services and links', async () => {
      const html = renderedPages.get('/services') || '';
      const normHtml = normalizeForMatch(stripTagsAndNormalize(html)).toLowerCase();
      for (const svc of contracts.services) {
        assert.ok(
          html.includes(`/services/${svc.slug}`),
          `/services HTML missing link to /services/${svc.slug}`
        );
        const normTitle = normalizeForMatch(svc.title).toLowerCase();
        const normShort = normalizeForMatch(svc.shortTitle).toLowerCase();
        assert.ok(
          normHtml.includes(normTitle) || normHtml.includes(normShort),
          `/services HTML missing service title "${svc.title}"`
        );
      }
      return 'All 12 services present';
    });

    await record('Content', '/locations HTML lists all 12 locations and links', async () => {
      const html = renderedPages.get('/locations') || '';
      const normHtml = normalizeForMatch(stripTagsAndNormalize(html)).toLowerCase();
      for (const loc of contracts.locations) {
        assert.ok(
          html.includes(locationPath(loc.slug)),
          `/locations HTML missing link to /locations/${loc.slug}`
        );
        const normName = normalizeForMatch(loc.name).toLowerCase();
        assert.ok(
          normHtml.includes(normName),
          `/locations HTML missing location name "${loc.name}"`
        );
      }
      return 'All 12 locations present';
    });

    await record('Content', '/contact HTML renders #quote form fields, offices, phone & email', async () => {
      const html = renderedPages.get('/contact') || '';
      const normText = normalizeForMatch(stripTagsAndNormalize(html));
      assert.match(html, /id=["']quote["']/i, '/contact missing #quote anchor');
      assert.match(html, /<form\b/i, '/contact missing <form> element');
      assert.match(html, /<input\b/i, '/contact missing <input> fields');
      assert.match(html, /<select\b/i, '/contact missing <select> fields');
      assert.match(html, /<textarea\b/i, '/contact missing <textarea> field');
      assert.match(html, /type=["']submit["']/i, '/contact missing submit button');

      assert.ok(normText.includes(contracts.phoneDisplay), `/contact missing phone ${contracts.phoneDisplay}`);
      assert.ok(normText.includes(contracts.emailDisplay), `/contact missing email ${contracts.emailDisplay}`);
      for (const office of contracts.offices) {
        assert.ok(normText.includes(normalizeForMatch(office)), `/contact missing office address "${office}"`);
      }
      return 'Form controls, both offices, phone & email verified';
    });

    await record('Content', '/services/office-cleaning-london HTML breadcrumb links to /services (not /#services)', async () => {
      const html = renderedPages.get('/services/office-cleaning-london') || '';
      assert.ok(
        /href=["']\/services\/?["']/.test(html),
        '/services/office-cleaning-london HTML missing breadcrumb/nav href="/services"'
      );
      assert.ok(
        !html.includes('href="/#services"') && !html.includes("href='/#services'"),
        '/services/office-cleaning-london HTML still contains legacy href="/#services"'
      );
      return 'breadcrumb /services verified (0 /#services)';
    });

    await record('Content', 'Dynamic /services/[slug] & /locations/[slug] HTML render cross-links & prefilled /contact CTAs', async () => {
      for (const slug of contracts.dynamicServiceSlugs) {
        const svc = contracts.services.find((s) => s.slug === slug);
        const html = renderedPages.get(`/services/${slug}`) || '';
        assert.ok(
          html.includes(`/contactus/?service=${slug}`),
          `/services/${slug} missing prefilled CTA href="/contact?service=${slug}"`
        );
        for (const rel of svc.relatedSlugs) {
          assert.ok(
            html.includes(`/services/${rel}`),
            `/services/${slug} missing related service link /services/${rel}`
          );
        }
      }

      for (const loc of contracts.locations) {
        const html = renderedPages.get(`/locations/${loc.slug}`) || '';
        assert.ok(
          html.includes(`/contactus/?location=${loc.slug}`),
          `/locations/${loc.slug} missing prefilled CTA href="/contact?location=${loc.slug}"`
        );
        for (const svcSlug of loc.popularServiceSlugs) {
          assert.ok(
            html.includes(`/services/${svcSlug}`),
            `/locations/${loc.slug} missing popular service link /services/${svcSlug}`
          );
        }
        for (const nearSlug of loc.nearbySlugs) {
          assert.ok(
            html.includes(locationPath(nearSlug)),
            `/locations/${loc.slug} missing nearby location link /locations/${nearSlug}`
          );
        }
      }
      return '11 service + 12 location cross-links & prefilled /contact CTAs verified';
    });

    await record('Content', 'Header, Footer & homepage links point to /services, /locations, /contact & sample entries', async () => {
      const homeHtml = renderedPages.get('/') || '';
      const expectedLinks = [
        '/services',
        '/locations',
        '/contactus/',
        '/services/office-cleaning-london',
        '/services/commercial-cleaning-london',
        '/locations/london/city-of-london/',
        '/locations/london/shoreditch/',
      ];
      for (const href of expectedLinks) {
        assert.ok(extractInternalAnchorHrefs(homeHtml).some((link) => link.replace(/\/$/, '') === href.replace(/\/$/, '')), `Homepage HTML missing link "${href}"`);
      }
      return `${expectedLinks.length} key navigation & card links verified`;
    });

    await record('Assets', 'Every /assets/... file referenced across all rendered pages exists in public/assets/', async () => {
      assert.ok(discoveredAssets.size > 0, 'Expected at least 1 /assets/... reference across rendered pages');
      const missing = [];
      for (const assetPath of discoveredAssets) {
        const diskPath = path.join(ROOT, 'public', assetPath.replace(/^\/+/, ''));
        if (!fs.existsSync(diskPath)) {
          missing.push(assetPath);
        }
      }
      assert.deepEqual(missing, [], `Missing files in public/assets/: ${missing.join(', ')}`);
      return `${discoveredAssets.size} unique referenced assets verified on disk`;
    });

    console.log('\n[Phase 3] Internal Link Crawl Across Rendered Pages & Navigation Data');

    await record('Link Crawl', 'Zero broken internal <a href="/..."> links across rendered pages & data/{navigation,home}.ts', async () => {
      const normalizedPaths = new Set();
      for (const rawHref of discoveredInternalHrefs) {
        normalizedPaths.add(stripHashAndQuery(rawHref));
      }

      const broken = [];
      for (const routePath of Array.from(normalizedPaths).sort()) {
        if (renderedPages.has(routePath)) continue;
        try {
          const { resp } = await fetchRoute(baseUrl, routePath, { redirect: 'follow' });
          if (resp.status !== 200) {
            broken.push(`${routePath} -> HTTP ${resp.status}`);
          }
        } catch (err) {
          broken.push(`${routePath} -> ${err instanceof Error ? err.message : String(err)}`);
        }
      }
      assert.deepEqual(broken, [], `Broken internal links found:\n  ${broken.join('\n  ')}`);
      return `${normalizedPaths.size} unique internal routes verified (0 broken)`;
    });

    await runOptionalPlaywrightChecks(baseUrl, contracts);
  } finally {
    if (serverInfo?.child) {
      await killProcessTree(serverInfo.child);
    }
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const skipped = results.filter((r) => r.status === 'SKIP').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\n=== Summary: ${passed} passed, ${skipped} skipped, ${failed} failed (${results.length} total) ===`);

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error('Fatal error in verify-routes runner:', err);
  process.exit(1);
});
