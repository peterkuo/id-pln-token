import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';
import { loadProfile } from './test-profile.mjs';

const require = createRequire(import.meta.url);
const { messages, detectLanguage } = require('../locales.js');
const {
  LAW_META,
  isLawReviewDue,
  fmtIdr,
  fmtIdrSen,
  parseWholeIntStrict,
  parseCommaDecimalStrict,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computePlnToken
} = require('../app.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('R219 test scope is versioned, linked and distinguishes draft from verified coverage', t => {
  const plan = loadProfile(process.cwd());
  assert.ok(!plan.reasons.includes('missing'), 'Restore tools/test-profile.json');
  assert.match(read('docs/HANDOFF.md'), /\]\(\.\.\/tools\/test-profile\.json\)/);
  if (plan.status !== 'planned') t.diagnostic('R219 scope pending. Structural verification only. Run test-profile.mjs --require-confirmed before delivery.');
});

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /<html\b[^>]*\blang="id"[^>]*\bdata-region="ID"/);
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A) class ID region UI: id + en locales, complete labels, safe fallback to en', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'id']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['id-ID']), 'id');
  assert.equal(detectLanguage(['id']), 'id');
  assert.equal(detectLanguage(['in-ID']), 'id');
  assert.equal(detectLanguage(['ja-JP', 'id-ID']), 'id');
  assert.equal(detectLanguage(['zh-TW']), 'en');
  assert.equal(detectLanguage([], 'id-ID'), 'id');
  assert.equal(detectLanguage([], 'fr-FR'), 'en');
});

test('Indonesia PLN 2025-2026 forward & reverse token math, PBJT-TL & Bea Meterai', () => {
  // 1. Default: Rp 100,000, R-1/TR 1,300 VA, DKI Jakarta 2.40%, admin Rp 2,500
  const def = computePlnToken({
    calcMode: 'forward',
    vaClass: 'r1_1300',
    tokenNominalRp: '100000',
    targetKwh: '100,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '5,0'
  });
  assert.equal(def.ok, true);
  assert.equal(def.netElectricityValueRp, 97656);
  assert.equal(def.pbjtTaxRp, 2344);
  assert.equal(def.kwhReceivedX100, 6760);
  assert.equal(def.stampDutyRp, 0);
  assert.equal(def.totalPaidRp, 102500);
  assert.equal(def.effectiveRateSen, 151627);
  assert.equal(def.estimatedDaysX10, 135);

  // 2. 10% PBJT-TL (UU HKPD cap)
  const bdg = computePlnToken({
    calcMode: 'forward',
    vaClass: 'r1_1300',
    tokenNominalRp: '100000',
    targetKwh: '100,00',
    pbjtRatePct: '10,00',
    adminFeeRp: '3000',
    dailyKwh: '5,0'
  });
  assert.equal(bdg.netElectricityValueRp, 90909);
  assert.equal(bdg.pbjtTaxRp, 9091);
  assert.equal(bdg.kwhReceivedX100, 6293);
  assert.equal(bdg.totalPaidRp, 103000);

  // 3. Reverse 100.00 kWh at R-1 1,300 VA, DKI 2.40%
  const rev = computePlnToken({
    calcMode: 'reverse',
    vaClass: 'r1_1300',
    tokenNominalRp: '100000',
    targetKwh: '100,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '5,0'
  });
  assert.equal(rev.netElectricityValueRp, 144470);
  assert.equal(rev.pbjtTaxRp, 3467);
  assert.equal(rev.effectiveNominalRp, 147937);
  assert.equal(rev.totalPaidRp, 150437);
  assert.equal(rev.recommendedDenomRp, 200000);

  // 4. Meterai cliff: 5,000,000 -> 0, 5,000,001 -> 10,000
  const mAt = computePlnToken({
    calcMode: 'forward',
    vaClass: 'r3_6600',
    tokenNominalRp: '5000000',
    targetKwh: '100,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '25,0'
  });
  assert.equal(mAt.stampDutyRp, 0);
  const mOver = computePlnToken({
    calcMode: 'forward',
    vaClass: 'r3_6600',
    tokenNominalRp: '5000001',
    targetKwh: '100,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '25,0'
  });
  assert.equal(mOver.stampDutyRp, 10000);
  assert.equal(mOver.totalPaidRp, 5012501);

  // 5. Zero boundary
  const zero = computePlnToken({
    calcMode: 'forward',
    vaClass: 'r1_1300',
    tokenNominalRp: '0',
    targetKwh: '100,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '5,0'
  });
  assert.equal(zero.totalPaidRp, 0);
  assert.equal(zero.appliedAdminFeeRp, 0);
  assert.equal(zero.kwhReceivedX100, 0);
  assert.equal(zero.effectiveRateSen, 0);

  // 6. Reverse mode > Rp 10,000,000 single token cap returns null denomination (P1-03)
  const hugeRev = computePlnToken({
    calcMode: 'reverse',
    vaClass: 'r3_6600',
    tokenNominalRp: '100000',
    targetKwh: '20000,00',
    pbjtRatePct: '2,40',
    adminFeeRp: '2500',
    dailyKwh: '50,0'
  });
  assert.equal(hugeRev.ok, true);
  assert.ok(hugeRev.effectiveNominalRp > 10000000);
  assert.equal(hugeRev.recommendedDenomRp, null);
});

test('mode-specific share hash whitelist & inactive draft isolation (P1-02 / P2-01)', () => {
  const fwdHash = encodeScenarioHash({
    calcMode: 'forward',
    vaClass: 'r1_1300',
    tokenNominalRp: 200000,
    targetKwhX100: 77700,
    pbjtBps: 800,
    adminFeeRp: 2500,
    dailyKwhX10: 50
  });
  assert.match(fwdHash, /\bn=200000\b/);
  assert.doesNotMatch(fwdHash, /\bk=/, 'Forward hash must not leak hidden targetKwh');

  const revHash = encodeScenarioHash({
    calcMode: 'reverse',
    vaClass: 'r2_3500',
    tokenNominalRp: 555000,
    targetKwhX100: 15000,
    pbjtBps: 1000,
    adminFeeRp: 3000,
    dailyKwhX10: 100
  });
  assert.match(revHash, /\bk=15000\b/);
  assert.doesNotMatch(revHash, /\bn=/, 'Reverse hash must not leak hidden tokenNominalRp');

  // Parsing ignores inactive mode's parameter
  const parsedRev = parseScenarioHash('#m=reverse&v=r1_1300&n=999999&k=12500&p=240&a=2500&d=50');
  assert.equal(parsedRev.calcMode, 'reverse');
  assert.equal(parsedRev.targetKwhX100, 12500);
  assert.equal(parsedRev.tokenNominalRp, 100000);

  // Inactive mode's invalid draft must not block active mode evaluation
  const revEval = evaluateRuntimeWithDrafts(
    { calcMode: 'reverse', vaClass: 'r1_1300', tokenNominalRp: 100000, targetKwhX100: 10000, pbjtBps: 240, adminFeeRp: 2500, dailyKwhX10: 50 },
    { tokenNominalRp: 'bad-draft' }
  );
  assert.equal(revEval.ok, true);
  assert.equal(revEval.effectiveNominalRp, 147937);
});

test('strict parsers & sign-after-rounding IDR formatters', () => {
  assert.equal(parseWholeIntStrict('100000', { min: 0, max: 10000000 }).value, 100000);
  for (const bad of ['', '-1', '10000001', '100000,5', '100.000', '100 000']) {
    assert.equal(parseWholeIntStrict(bad, { min: 0, max: 10000000 }).ok, false, 'should reject ' + bad);
  }
  assert.equal(parseCommaDecimalStrict('2,40', { digits: 2, min: 0, max: 1000 }).value, 240);
  for (const bad of ['', '-1,00', '10,01', '2.40', '2 40']) {
    assert.equal(parseCommaDecimalStrict(bad, { digits: 2, min: 0, max: 1000 }).ok, false, 'should reject ' + bad);
  }
  assert.equal(fmtIdr(-0.4, 'id'), 'Rp\u00A00');
  assert.equal(fmtIdr(-0.4, 'en'), 'IDR\u00A00');
  assert.equal(fmtIdr(-1, 'id'), '−Rp\u00A01');
  assert.equal(fmtIdr(102500, 'id'), 'Rp\u00A0102.500');
  assert.equal(fmtIdr(102500, 'en'), 'IDR\u00A0102,500');
  assert.equal(fmtIdrSen(144470, 'id'), 'Rp\u00A01.444,70');
  assert.equal(fmtIdrSen(144470, 'en'), 'IDR\u00A01,444.70');
});

test('LAW_META statutory metadata and reviewDue boundary in Asia/Jakarta', () => {
  assert.equal(LAW_META.region, 'ID');
  assert.equal(LAW_META.jurisdiction, 'ID-National');
  assert.equal(LAW_META.taxYear, 2027);
  assert.equal(LAW_META.effectiveFrom, '2025-01-01');
  assert.equal(LAW_META.effectiveTo, '2027-03-31');
  assert.equal(LAW_META.reviewDue, '2027-04-01');
  assert.equal(LAW_META.timeZone, 'Asia/Jakarta');
  assert.equal(LAW_META.officialUrl, 'https://web.pln.co.id/pelanggan/tarif-tenaga-listrik/tariff-adjustment');

  const dueDayId = new Date('2027-04-01T00:00:00+07:00');
  assert.equal(isLawReviewDue(new Date(+dueDayId - 1)), false);
  assert.equal(isLawReviewDue(dueDayId), true);
  assert.equal(isLawReviewDue(new Date(+dueDayId + 86400000)), true);

  // Verify historical 2026 ruleset and active Q1 2027 ruleset both evaluate accurately
  const r2026 = computePlnToken({
    calcMode: 'forward', vaClass: 'r1_1300', tokenNominalRp: '100000',
    targetKwh: '100,00', pbjtRatePct: '2,40', adminFeeRp: '2500', dailyKwh: '5,0'
  }, { evaluationDate: '2026-07-15' });
  assert.equal(r2026.ok, true);
  assert.equal(r2026.ruleSetId, 'id-pln-esdm-2026');
  assert.equal(r2026.kwhReceivedX100, 6760);

  const r2027 = computePlnToken({
    calcMode: 'forward', vaClass: 'r1_1300', tokenNominalRp: '100000',
    targetKwh: '100,00', pbjtRatePct: '2,40', adminFeeRp: '2500', dailyKwh: '5,0'
  }, { evaluationDate: '2027-01-15' });
  assert.equal(r2027.ok, true);
  assert.equal(r2027.ruleSetId, 'id-pln-esdm-2027-q1');
  assert.equal(r2027.kwhReceivedX100, 6760);
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  const release = read('version.js').trim().match(/^const RELEASE = '(v(?:\d{3}|[1-9]\d{3,}))';$/)?.[1];
  assert.ok(release, 'Unrecognized version.js');
  assert.ok(html.includes(read('version.js').trim()));
  const homeUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/?$/;
  const feedbackUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?/;
  const staticHtml = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m => m.slice(0, m.indexOf('>') + 1))
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  const badRefs = [];
  for (const m of staticHtml.matchAll(/<([a-zA-Z][\w:-]*)\b([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    for (const am of m[2].matchAll(/\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi)) {
      const val = (am[2] ?? am[3] ?? am[4] ?? '').trim();
      if (!val || val.startsWith('#') || val.startsWith('data:') || val.startsWith('blob:')) continue;
      if (tag === 'a' && am[1].toLowerCase() === 'href' && (homeUrlRe.test(val) || feedbackUrlRe.test(val))) continue;
      badRefs.push(`${tag}[${am[1]}=${val}]`);
    }
  }
  assert.deepEqual(badRefs, [], 'Unexpected external/local href or src in offline.html');
  assert.doesNotMatch(staticHtml, /google-site-verification/i);
  assert.doesNotMatch(html, /goatcounter/i);
  assert.match(html, /id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=[^"&]+&amp;lang=en/);
  const indexHtml = read('index.html');
  const fbVerMatch = /https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"'<>]*?(?:\?|&amp;|&)v=(v\d{3,})/.exec(indexHtml);
  if (fbVerMatch) assert.equal(fbVerMatch[1], release, 'feedback ?v= must match version.js (R142)');
  assert.match(indexHtml, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="moreApps"[\s\S]*?<\/dialog>/);
  assert.doesNotMatch(indexHtml.replace(/<dialog\b[\s\S]*?<\/dialog>/, ''), /id="moreApps"|https:\/\/peterkuo\.github\.io\/webApps\//);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(indexHtml, /href="\.\/offline\.html" download=/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), {
    document: {
      addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
      getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
    }
  });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('directory names cover all 18 public languages', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  validateDirectoryNames(names);
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html.replace('</body>', '<script>fetch(url)</script></body>'), version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html.replace('</body>', '<script>localStorage.clear()</script></body>'), version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/project/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'test' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.split(/[?#]/)[0].replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});
