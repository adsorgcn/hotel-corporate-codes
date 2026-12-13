import { readFile, writeFile, mkdir, cp, readdir } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const siteUrl = 'https://adsorgcn.github.io/hotel-corporate-codes/';
export const conceptDoi = '10.5281/zenodo.24061853';
export const versionDoi = '10.5281/zenodo.24061854';
const mainSite = 'https://hotelcorporatecodes.com';
const gitHub = 'https://github.com/adsorgcn/hotel-corporate-codes';
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const copyIcon = '<svg aria-hidden="true" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="5" width="9" height="11" rx="1"/><path d="M12 5V2H3v11h3"/></svg>';
const gitIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.84.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.83c.85 0 1.71.11 2.51.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';

const hotelBrands = [
  ['marriott', 'Marriott', 'Marriott Bonvoy', 'https://www.marriott.com', 'Lowest Regular Rate -> Corp/Promo Code (App: Special Rates)', '/marriott-corporate-codes', 'Corporate QRV work-email or badge check'],
  ['hilton', 'Hilton', 'Hilton Honors', 'https://www.hilton.com', 'Special rates -> Corporate Account', '/hilton-corporate-codes', 'Corporate Account ID & preferred-rates portal'],
  ['ihg', 'IHG', 'IHG One Rewards', 'https://www.ihg.com', 'Rate Preference -> Corporate Special Rate -> Corporate ID', '/ihg-corporate-codes', 'Numeric Corporate ID (preserve leading zeros)'],
  ['hyatt', 'Hyatt', 'World of Hyatt', 'https://www.hyatt.com', 'Special Rates -> Corporate or Group Code', '/hyatt-corporate-codes', 'Alphanumeric Corporate or Group Code'],
  ['wyndham', 'Wyndham', 'Wyndham Rewards', 'https://www.wyndhamhotels.com', 'Special Rates -> Corporate Code', '/wyndham-codes', '10-digit Corporate or affinity agreement ID'],
  ['radisson', 'Radisson', 'Radisson Rewards', 'https://www.radissonhotels.com', 'Special Rates -> Corporate account ID', '/radisson-corporate-codes', 'Americas vs international account ID boundary'],
  ['bestwestern', 'Best Western', 'Best Western Rewards', 'https://www.bestwestern.com', 'Special Rates -> Corporate', '/best-western-codes', '8-digit Corporate ID at participating properties'],
  ['choice', 'Choice Hotels', 'Choice Privileges', 'https://www.choicehotels.com', 'Special Rate -> Special Rate/Corp ID', '/choice-hotels-codes', 'Special Rate / Corp ID (leading zeros distinct)'],
  ['accor', 'Accor', 'Accor ALL', 'https://all.accor.com', 'Business client with contract -> Client code + Access code', '/accor-codes', 'Paired Client code (SC/SCP/AS) + Access code'],
  ['omni', 'Omni', 'Omni Select Guest', 'https://www.omnihotels.com', 'Special rates -> Corporate Code', '/omni-corporate-codes', 'Corporate account code at Omni properties'],
];
const rentalBrands = [
  ['hertz', 'Hertz', 'https://www.hertz.com', '/car-rental-codes'],
  ['avis', 'Avis', 'https://www.avis.com', '/car-rental-codes'],
  ['sixt', 'Sixt', 'https://www.sixt.com', '/car-rental-codes'],
];
const brandInfo = new Map(hotelBrands.map(([key, name, program, url, instructions, hubPath, fenceRule]) => [
  key, { key, name, program, url, instructions, hubUrl: mainSite + hubPath, fenceRule, kind: 'hotel' }
]));
for (const [key, name, url, hubPath] of rentalBrands) {
  brandInfo.set(key, { key, name, url, hubUrl: mainSite + hubPath, kind: 'rental' });
}

const SITE_RECORD_OVERRIDES = {
  'marriott:DLA': `${mainSite}/codes/marriott-delta-air-lines`,
};
function slugify(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}
function isOfficialExternalSource(record) {
  return typeof record.source === 'string' && /^https:\/\//.test(record.source) && !/^https:\/\/(www\.)?hotelcorporatecodes\.com\//.test(record.source);
}
function resolveMainSiteRecordUrl(brandKey, record, brandRows) {
  if (typeof record.source === 'string' && /^https:\/\/hotelcorporatecodes\.com\//.test(record.source)) return record.source;
  const override = SITE_RECORD_OVERRIDES[`${brandKey}:${record.code}`];
  if (override) return override;
  const coSlug = slugify(record.company);
  const first = brandRows.find(other => slugify(other.company) === coSlug);
  const suffix = first && first.code !== record.code ? `-${slugify(record.code)}` : '';
  return `${mainSite}/codes/${brandKey}-${coSlug}${suffix}`;
}

export async function loadData() {
  const records = [];
  for (const [brand, brandName] of hotelBrands) {
    const rows = JSON.parse(await readFile(join(root, 'data', brand + '.json'), 'utf8'));
    for (const [index, record] of rows.entries()) {
      if (typeof record.code !== 'string') throw new Error(`Expected string code: ${brand}:${index}`);
      const guideUrl = resolveMainSiteRecordUrl(brand, record, rows);
      records.push({ ...record, id: `${brand}-${index}`, brand, brandName, guideUrl, kind: 'hotel' });
    }
  }
  const rentals = JSON.parse(await readFile(join(root, 'data/car-rental.json'), 'utf8'));
  for (const [index, record] of rentals.entries()) {
    if (typeof record.businessCode !== 'string' || typeof record.leisureCode !== 'string') throw new Error('Rental codes must stay strings');
    const brand = record.brand.toLowerCase();
    records.push({ ...record, id: `rental-${index}`, brand, brandName: record.brand, guideUrl: `${mainSite}/car-rental-codes`, kind: 'rental' });
  }
  records.sort((a, b) => a.kind.localeCompare(b.kind) || a.company.localeCompare(b.company, 'en') || a.brandName.localeCompare(b.brandName, 'en'));
  return { records, brands: [...brandInfo.values()] };
}

function codeLine(value, company, label = '') {
  return `${label ? `<p class="code-caption">${escape(label)}</p>` : ''}<div class="code-line"><code>${escape(value)}</code><button type="button" class="copy-button" data-copy="${escape(value)}" aria-label="Copy ${escape(company)} code ${escape(value)}">${copyIcon}<span class="copy-label">Copy</span></button></div>`;
}

function card(record) {
  const info = brandInfo.get(record.brand);
  const isHotel = record.kind === 'hotel';
  const officialExt = isHotel && isOfficialExternalSource(record) ? record.source : null;
  const sourceLabel = officialExt ? 'Official source' : (record.discount ? 'Reported range' : 'Reference record');
  const details = isHotel
    ? `<p>Confirm that your organisation’s agreement covers your stay, and check the required proof before booking.</p><dl><dt>Recorded discount</dt><dd>${escape(record.discount || 'Not recorded')}</dd><dt>Historical ID report</dt><dd>${escape(record.idRequired || 'Not recorded')}</dd></dl>${record.note ? `<p>${escape(record.note)}</p>` : ''}<p>Discounts and ID reports are historical records, not a promise of current availability or eligibility.</p><p><strong>Where to enter the code</strong><br>${escape(info.instructions)}</p>`
    : `<p>These records distinguish business and leisure use. Check your employer’s policy and the rental terms, including insurance.</p>${record.note ? `<p>${escape(record.note)}</p>` : ''}`;
  return `<article class="code-card" data-record="${record.id}" aria-label="${escape(record.company)} · ${escape(record.brandName)}">
    <div class="card-top"><a class="brand-name" href="${escape(info.hubUrl)}">${escape(record.brandName)}</a><span class="source-label">${isHotel ? sourceLabel : 'Car rental'}</span></div>
    <h3>${escape(record.company)}</h3>
    ${isHotel ? codeLine(record.code, record.company) : codeLine(record.businessCode, record.company, 'Business') + codeLine(record.leisureCode, record.company, 'Leisure')}
    <div class="record-meta"><span>${escape(record.region || (isHotel ? 'Region not recorded' : record.note || 'Employer agreement'))}</span><span>${record.verified ? `Recorded ${escape(record.verified)}` : 'Date not recorded'}</span></div>
    <details class="card-details"><summary>Schema details &amp; verification guide</summary><div class="detail-body">${details}<a href="${escape(record.guideUrl)}">Full check-in &amp; booking guide on HotelCorporateCodes.com ↗</a>${isHotel ? `<a href="${escape(info.hubUrl)}">All ${escape(info.name)} corporate rate rules ↗</a>` : `<a href="${mainSite}/national-rental-car-rental-corporate-codes.html">National Car Rental historical codes archive ↗</a>`}${officialExt ? `<a href="${escape(officialExt)}" target="_blank" rel="nofollow noopener noreferrer">Published brand source ↗</a>` : ''}<a class="book-link" href="${info.url}" target="_blank" rel="nofollow noopener noreferrer">Booking portal (${escape(info.name)}) <span aria-hidden="true">↗</span></a></div></details>
  </article>`;
}

function benchmarkRows(records) {
  return hotelBrands.map(([key, name, program, , instructions, hubPath, fenceRule]) => {
    const groupRecords = records.filter(r => r.kind === 'hotel' && r.brand === key);
    const withRange = groupRecords.filter(r => r.discount).length;
    return `<tr>
      <td><strong><a href="${mainSite}${hubPath}">${escape(program)}</a></strong></td>
      <td>${groupRecords.length}</td>
      <td>${withRange}</td>
      <td><code>${escape(instructions)}</code></td>
      <td>${escape(fenceRule)}</td>
      <td><a class="hub-pill" href="${mainSite}${hubPath}">${escape(name)} Guide ↗</a></td>
    </tr>`;
  }).join('\n');
}

function wordmark() {
  return '<span class="monogram" aria-hidden="true">H</span><span><strong>Rate Fence Dataset</strong><small>Open JSON Schema &amp; DOI Archive</small></span>';
}

export async function build(output = join(root, '_site')) {
  const model = await loadData();
  const hotels = model.records.filter(record => record.kind === 'hotel').length;
  const rentals = model.records.length - hotels;
  const zenodo = JSON.parse(await readFile(join(root, '.zenodo.json'), 'utf8'));
  const papers = zenodo.related_identifiers.filter(item => item.identifier.startsWith('10.'));
  const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
  const schema = {
    '@context': 'https://schema.org', '@type': 'Dataset',
    name: zenodo.title, description: `An open collection of ${hotels} hotel corporate-rate code records across ${hotelBrands.length} hotel groups, with ${rentals} car-rental records. Source fields and historical reports are preserved in the repository.`,
    url: siteUrl, identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: versionDoi },
    sameAs: ['https://hotelcorporatecodes.com/', 'https://zenodo.org/records/24061854', gitHub, 'https://www.npmjs.com/package/@adsorgcn/hotel-corporate-codes'],
    license: 'https://spdx.org/licenses/MIT.html', inLanguage: 'en',
    creator: { '@type': 'Organization', name: 'iLang Inc.', url: 'https://ilang.ai' },
    citation: papers.map(paper => 'https://doi.org/' + paper.identifier),
    distribution: (await readdir(join(root, 'data'))).filter(file => file.endsWith('.json')).sort().map(file => ({ '@type': 'DataDownload', name: file, contentUrl: `https://raw.githubusercontent.com/adsorgcn/hotel-corporate-codes/${sourceCommit}/data/${file}`, encodingFormat: 'application/json' })),
  };
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hotel Rate Fence Dataset &amp; Open JSON Schema (${hotels} Records)</title>
<meta name="description" content="Open MIT JSON dataset and rate-fence benchmark of ${hotels} hotel corporate rate records across ${hotelBrands.length} hotel groups, with MCP APIs, Zenodo DOI, and field paths.">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${siteUrl}"><meta name="theme-color" content="#853e47">
<meta property="og:type" content="website"><meta property="og:title" content="Corporate Hotel Rate Fence Dataset &amp; Open JSON Schema"><meta property="og:description" content="Machine-readable JSON dataset, rate-fence benchmark matrix, and Zenodo DOI archive across ${hotelBrands.length} hotel groups."><meta property="og:url" content="${siteUrl}"><meta property="og:image" content="${siteUrl}assets/hotel-courtyard.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="citation_title" content="${escape(zenodo.title)}"><meta name="citation_author" content="iLang Inc."><meta name="citation_doi" content="${versionDoi}"><meta name="citation_publication_date" content="2026-11-08"><meta name="citation_public_url" content="${siteUrl}">
<link rel="icon" href="./assets/favicon.svg" type="image/svg+xml"><link rel="preload" as="image" href="./assets/hotel-courtyard.jpg"><link rel="stylesheet" href="./styles.css">
<script type="application/ld+json">${json(schema)}</script><script type="module" src="./app.mjs"></script>
</head><body>
<a class="skip" href="#benchmark">Skip to the rate-fence benchmark</a>
<div class="utility"><div class="wrap"><span class="utility-note">OPEN RATE-FENCE RESEARCH &amp; MACHINE-READABLE JSON SPECIFICATION</span><a href="${gitHub}">${gitIcon} GITHUB DATASET REPOSITORY <span aria-hidden="true">↗</span></a></div></div>
<header class="site-header"><div class="wrap header-inner"><a class="wordmark" href="./" aria-label="Rate Fence Dataset home">${wordmark()}</a><button type="button" id="menu-toggle" aria-expanded="false" aria-controls="main-nav">MENU ☰</button><nav class="main-nav" id="main-nav" aria-label="Main navigation"><a href="#benchmark">Rate-fence matrix</a><a href="#directory">JSON inspector</a><a href="#schema">Schema &amp; MCP</a><a href="#cite">DOI &amp; literature</a><a class="nav-button" href="https://hotelcorporatecodes.com/">Live Booking Directory ↗</a></nav></div></header>
<main>
<section class="hero" aria-labelledby="hero-title"><img src="./assets/hotel-courtyard.jpg" alt="Palm trees and open-air pavilions around a hotel’s illuminated seaside pools" width="2200" height="685" fetchpriority="high"><div class="wrap hero-content"><div class="hero-copy"><div class="eyebrow">OPEN DATA SPECIFICATION · MIT LICENSE · ZENODO DOI</div><h1 id="hero-title">Corporate Rate Fence<br>Dataset &amp; JSON Schema.</h1><p>A source-linked open reference of ${hotels} corporate hotel rate agreements across ${hotelBrands.length} hotel groups and ${rentals} car-rental contracts, built for revenue-management research, npm packages, and MCP agents.</p><a class="text-link" href="#benchmark">Inspect the 10-group rate-fence matrix</a></div></div><div class="hero-index"><strong>${hotels}</strong>JSON RECORDS · 10 GROUPS</div></section>
<div class="wrap finder-wrap"><form class="finder" id="finder" action="#directory" role="search" aria-label="Filter JSON dataset records"><div class="field"><label for="search">Filter by organisation or string code</label><input id="search" name="q" type="search" placeholder="e.g. Siemens, IBM, 000243132, Deloitte" autocomplete="off"></div><div class="field"><label for="brand">Hotel group partition</label><select id="brand" name="brand"><option value="">All hotel groups</option>${hotelBrands.map(([key, name]) => `<option value="${key}">${escape(name)}</option>`).join('')}</select></div><button class="primary-button" type="submit">Inspect records <span aria-hidden="true">→</span></button></form><div class="snapshot-line"><div class="snapshot-stats"><span><strong>${hotels}</strong> hotel JSON records</span><span><strong>${hotelBrands.length}</strong> hotel groups</span><span><strong>${rentals}</strong> car-rental agreements</span></div><a href="https://doi.org/${versionDoi}">Zenodo Archive DOI ${versionDoi} ↗</a></div></div>
<section class="benchmark wrap" id="benchmark" aria-labelledby="benchmark-title"><div class="section-intro"><div><p class="eyebrow">CROSS-GROUP RATE-FENCE BENCHMARK</p><h2 id="benchmark-title">Booking field paths &amp;<br>verification fences.</h2></div><p>Each hotel group enforces distinct rate-entry paths and eligibility fences. Open the dedicated brand guide on HotelCorporateCodes.com for step-by-step check-in rules, sub-brand coverage, and live FAQs.</p></div><div class="table-scroll"><table class="benchmark-table"><thead><tr><th>Loyalty program</th><th>Records</th><th>With range</th><th>Verified entry field path</th><th>Fence &amp; verification model</th><th>Full brand guide</th></tr></thead><tbody>${benchmarkRows(model.records)}<tr><td><strong><a href="${mainSite}/car-rental-codes">Car Rental Contracts (Hertz / Avis / Sixt)</a></strong></td><td>${rentals}</td><td>${rentals}</td><td><code>CDP / AWD / Corporate Code</code></td><td>Separate business vs leisure contract identifiers; check CDW/LDW terms</td><td><a class="hub-pill" href="${mainSite}/car-rental-codes">Car Rental Guide ↗</a></td></tr></tbody></table></div></section>
<section class="brands wrap" id="brands" aria-label="Filter by hotel group"><p class="eyebrow">FILTER JSON PARTITIONS OR OPEN BRAND GUIDES</p><div class="brand-list">${hotelBrands.map(([key, name]) => `<button type="button" data-brand-filter="${key}" aria-pressed="false" aria-label="Filter ${escape(name)} JSON records">${escape(name)}</button>`).join('')}</div></section>
<section class="directory" id="directory" aria-labelledby="directory-title"><div class="wrap"><div class="section-intro"><div><p class="eyebrow">MACHINE-READABLE RECORD INSPECTOR</p><h2 id="directory-title">String-preserved records<br>across ten partitions.</h2></div><p>Leading zeros stay intact as JSON strings.<br>Expand any record for its check-in guide<br>on HotelCorporateCodes.com.</p></div><div class="directory-toolbar"><div class="tabs" aria-label="Record category"><button type="button" data-kind="hotel" aria-pressed="true">Hotel records <small>${hotels}</small></button><button type="button" data-kind="rental" aria-pressed="false">Car-rental records <small>${rentals}</small></button></div><div class="result-actions"><span id="result-count" role="status" aria-live="polite">${model.records.length} records</span><button type="button" class="clear-button" id="clear-filters" data-reset hidden>Clear filters</button></div></div><noscript><p>All ${model.records.length} records are listed below. Use your browser’s Find command to search; JavaScript enables instant filters and copy buttons.</p></noscript><div class="records" id="records">${model.records.map(card).join('\n')}</div><div class="empty-state" id="empty-state" hidden><h3>No matching records.</h3><p>Try a company name, a different hotel group, or the exact string code.</p><button type="button" class="outline-button" data-reset>Clear filters</button></div><div class="more-wrap"><button type="button" class="outline-button" id="show-more" hidden>Show more records</button></div><p class="directory-note">A listed code is an archival reference record and does not establish eligibility. Rates, availability, and required proof depend on your organisation’s agreement and the property.</p></div></section>
<section class="before-booking" id="schema"><div class="wrap guide-layout"><div class="guide-intro"><p class="eyebrow">SCHEMA, NPM &amp; MCP INTEGRATION</p><h2>Zero-dependency JSON.<br>Live MCP &amp; REST APIs.</h2><p>Consume the static JSON arrays directly in Node.js, query the live MCP server from Claude Code or Cursor, or browse the human booking guides.</p><a class="text-link" href="https://hotelcorporatecodes.com/tips">Read the complete booking &amp; check-in methodology</a></div><ol class="guide-steps"><li><div><h3>1. Strict String-Typed JSON Schema</h3><p>Every record preserves exact leading zeros (such as IHG <code>000243132</code> or Choice <code>00845160</code>) as UTF-8 strings alongside nullable <code>discount</code>, <code>region</code>, <code>idRequired</code>, and <code>verified</code> fields. Download raw snapshot <a href="./dataset.json"><code>dataset.json</code></a> or install <a href="https://www.npmjs.com/package/@adsorgcn/hotel-corporate-codes"><code>@adsorgcn/hotel-corporate-codes</code></a>.</p></div></li><li><div><h3>2. Live Agent &amp; MCP Endpoints</h3><p>Connect AI agents via Streamable HTTP MCP at <a href="${mainSite}/mcp"><code>hotelcorporatecodes.com/mcp</code></a>, discovery card <a href="${mainSite}/.well-known/mcp.json"><code>/.well-known/mcp.json</code></a>, OpenAPI 3.1 <a href="${mainSite}/openapi.json"><code>/openapi.json</code></a>, and <a href="${mainSite}/llms.txt"><code>/llms.txt</code></a>.</p></div></li><li><div><h3>3. Brand-Specific Eligibility &amp; Rate Comparison</h3><p>Fixed-tier fenced discounts do not guarantee the lowest payable rate. Always compare against public member rates on <a href="${mainSite}/marriott-corporate-codes">Marriott</a>, <a href="${mainSite}/hilton-corporate-codes">Hilton</a>, <a href="${mainSite}/ihg-corporate-codes">IHG</a>, and <a href="${mainSite}/hyatt-corporate-codes">Hyatt</a> guides before booking.</p></div></li></ol></div></section>
<section class="citation" id="cite"><div class="wrap citation-inner"><div><p class="eyebrow">ACADEMIC ARCHIVE &amp; RATE-FENCE LITERATURE</p><h2>Reviewed Zenodo snapshot.<br>Reproducible citations.</h2></div><div class="citation-copy"><p>Archived under MIT license on Zenodo (release <code>1.1.0+doi.1</code>) and contextualized with peer-reviewed hospitality revenue-management research on fixed-tier pricing and customer rate fences (Cornell Hospitality Quarterly &amp; Tourism Management).</p><div class="citation-links"><a class="text-link" href="https://doi.org/${versionDoi}">Cite Zenodo DOI</a><a href="${gitHub}">GitHub Repository ↗</a><a href="https://www.npmjs.com/package/@adsorgcn/hotel-corporate-codes">npm Package ↗</a><a href="${mainSite}/national-rental-car-rental-corporate-codes.html">National Car Rental Archive ↗</a></div></div></div></section>
</main><footer class="site-footer"><div class="wrap"><div class="footer-top"><div><a class="wordmark" href="./">${wordmark()}</a><p class="footer-caption">Open JSON specification and rate-fence benchmark powering <a href="https://hotelcorporatecodes.com/">HotelCorporateCodes.com</a>.</p></div><div class="footer-links"><div><strong>Brand Guides</strong><a href="${mainSite}/marriott-corporate-codes">Marriott Corporate Codes</a><a href="${mainSite}/hilton-corporate-codes">Hilton Corporate Codes</a><a href="${mainSite}/ihg-corporate-codes">IHG Corporate Codes</a><a href="${mainSite}/hyatt-corporate-codes">Hyatt Corporate Codes</a><a href="${mainSite}/wyndham-codes">Wyndham &amp; More Brands</a></div><div><strong>Open Data &amp; API</strong><a href="${gitHub}">GitHub repository</a><a href="https://zenodo.org/records/24061854">Zenodo dataset record</a><a href="${mainSite}/.well-known/mcp.json">MCP server card</a><a href="${mainSite}/car-rental-codes">Car rental agreements</a></div><div><strong>Verification Guides</strong><a href="${mainSite}/q/do-hotels-check-corporate-codes.html">Do Hotels Check IDs?</a><a href="${mainSite}/q/where-to-enter-corporate-code-marriott.html">Marriott Code Entry</a><a href="${mainSite}/q/hilton-corporate-rate-vs-honors-member-rate.html">Hilton Corporate vs Member</a><a href="${mainSite}/q/does-car-rental-corporate-rate-include-insurance.html">Rental Rate Insurance</a><a href="${mainSite}/q">All 25+ Reviewed Guides</a></div><div><strong>Ecosystem</strong><a href="https://hotelcorporatecodes.com/">HotelCorporateCodes.com</a><a href="https://www.youtube.com/@hotelcorporatecodes">YouTube channel</a><a href="https://ilang.ai/">iLang Protocol</a><a href="${gitHub}/blob/main/site/ASSETS.md">Photo credits</a></div></div></div><div class="footer-bottom"><span>© 2026 Hotel Corporate Codes · Data &amp; code: MIT</span><a href="https://doi.org/${versionDoi}">DOI ${versionDoi} ↗</a></div></div></footer>
<div class="sr-only" id="copy-status" role="status" aria-live="polite"></div><script type="application/json" id="directory-data">${json(model)}</script>
</body></html>\n`;
  const llmsTxt = `::ILANG::v5.0
[TYPE:companion_dataset_index][PROJECT:hotel_corporate_codes_dataset][LANG:en]
::STATE{@DATASET_PAGES, url:${siteUrl}}
::STATE{@PRIMARY_DIRECTORY, url:${mainSite}/}
::STATE{@MCP_ENDPOINT, url:${mainSite}/mcp}
::STATE{@OPENAPI, url:${mainSite}/openapi.json}
::STATE{@ZENODO_DOI, doi:${versionDoi}, url:https://zenodo.org/records/24061854}
::STATE{@GITHUB_REPO, url:${gitHub}}
::MODULE{BRAND_GUIDES}
  marriott: ${mainSite}/marriott-corporate-codes
  hilton: ${mainSite}/hilton-corporate-codes
  ihg: ${mainSite}/ihg-corporate-codes
  hyatt: ${mainSite}/hyatt-corporate-codes
  wyndham: ${mainSite}/wyndham-codes
  radisson: ${mainSite}/radisson-corporate-codes
  best_western: ${mainSite}/best-western-codes
  choice_hotels: ${mainSite}/choice-hotels-codes
  accor: ${mainSite}/accor-codes
  omni: ${mainSite}/omni-corporate-codes
  car_rental: ${mainSite}/car-rental-codes
::ILANG::COMPLETE::
`;
  await mkdir(output, { recursive: true });
  await writeFile(join(output, 'index.html'), html);
  await writeFile(join(output, '.nojekyll'), '');
  await writeFile(join(output, 'llms.txt'), llmsTxt);
  await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`);
  await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}</loc><lastmod>2026-12-12</lastmod></url></urlset>\n`);
  await writeFile(join(output, 'dataset.json'), JSON.stringify(model, null, 2) + '\n');
  await writeFile(join(output, 'build.json'), JSON.stringify({ repository: gitHub, sourceCommit, hotelRecords: hotels, hotelGroups: hotelBrands.length, rentalRecords: rentals, conceptDoi, versionDoi, files: { 'index.html': createHash('sha256').update(html).digest('hex') } }, null, 2) + '\n');
  for (const name of ['styles.css', 'app.mjs', 'directory.mjs']) await cp(join(root, 'site', name), join(output, name));
  await cp(join(root, 'site/assets'), join(output, 'assets'), { recursive: true });
  return { output, hotelRecords: hotels, rentalRecords: rentals, sourceCommit };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(await build(process.argv[2] ? resolve(process.argv[2]) : undefined), null, 2));
}
