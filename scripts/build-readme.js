#!/usr/bin/env node
/**
 * Regenerates the data-driven parts of README.md from data/*.json.
 *
 * Two regions are rewritten; everything outside them is hand-written and left untouched:
 *   <!-- stats:start --> ... <!-- stats:end -->   the at-a-glance strip (counts)
 *   <!-- codes:start --> ... <!-- codes:end -->   the per-brand index + collapsible code tables
 *
 *   node scripts/build-readme.js          # rewrite README.md
 *   node scripts/build-readme.js --check  # exit 1 if README.md is out of date
 */
'use strict';

const fs = require('fs');
const path = require('path');
const codes = require('../index.js');

const README = path.join(__dirname, '..', 'README.md');
const REGIONS = {
  stats: { start: '<!-- stats:start -->', end: '<!-- stats:end -->', render: renderStats },
  codes: { start: '<!-- codes:start -->', end: '<!-- codes:end -->', render: renderCodes }
};

/**
 * README order. `where` and `subBrands` match hotelcorporatecodes.com v1.15.0 (verified 2026-12-05).
 * `hubUrl` links directly to each hotel group's full booking & eligibility guide on the site.
 */
const SECTIONS = [
  {
    key: 'marriott',
    program: 'Marriott Bonvoy',
    brand: 'Marriott',
    site: 'marriott.com',
    url: 'https://www.marriott.com',
    hubUrl: 'https://hotelcorporatecodes.com/marriott-corporate-codes',
    where: 'Lowest Regular Rate -> Corp/Promo Code (App: Special Rates)',
    subBrands: 'Courtyard, Residence Inn, Fairfield, SpringHill Suites, Sheraton, Westin, JW Marriott, W Hotels, The Ritz-Carlton, St. Regis, Autograph Collection'
  },
  {
    key: 'hilton',
    program: 'Hilton Honors',
    brand: 'Hilton',
    site: 'hilton.com',
    url: 'https://www.hilton.com',
    hubUrl: 'https://hotelcorporatecodes.com/hilton-corporate-codes',
    where: 'Special rates -> Corporate Account',
    subBrands: 'Hampton by Hilton, DoubleTree, Hilton Garden Inn, Embassy Suites, Homewood Suites, Home2 Suites, Conrad, Waldorf Astoria, Curio, Tapestry',
    note: 'Hilton also publishes company-specific booking pages at `hilton.com/en/preferred-rates/{company}/`.'
  },
  {
    key: 'ihg',
    program: 'IHG One Rewards',
    brand: 'IHG',
    site: 'ihg.com',
    url: 'https://www.ihg.com',
    hubUrl: 'https://hotelcorporatecodes.com/ihg-corporate-codes',
    where: 'Rate Preference -> Corporate Special Rate -> Corporate ID',
    subBrands: 'Holiday Inn, Holiday Inn Express, Crowne Plaza, InterContinental, Kimpton, Hotel Indigo, Staybridge Suites, Candlewood Suites, voco, Six Senses'
  },
  {
    key: 'hyatt',
    program: 'World of Hyatt',
    brand: 'Hyatt',
    site: 'hyatt.com',
    url: 'https://www.hyatt.com',
    hubUrl: 'https://hotelcorporatecodes.com/hyatt-corporate-codes',
    where: 'Special Rates -> Corporate or Group Code',
    subBrands: 'Hyatt Regency, Grand Hyatt, Hyatt Place, Hyatt House, Hyatt Centric, Park Hyatt, Andaz, Thompson Hotels, Alila, JdV by Hyatt'
  },
  {
    key: 'wyndham',
    program: 'Wyndham Rewards',
    brand: 'Wyndham',
    site: 'wyndhamhotels.com',
    url: 'https://www.wyndhamhotels.com',
    hubUrl: 'https://hotelcorporatecodes.com/wyndham-codes',
    where: 'Special Rates -> Corporate Code',
    subBrands: 'La Quinta, Days Inn, Super 8, Ramada, Wingate, Wyndham Garden, Microtel, Baymont, Hawthorn, Trademark Collection'
  },
  {
    key: 'radisson',
    program: 'Radisson Rewards',
    brand: 'Radisson',
    site: 'radissonhotels.com',
    url: 'https://www.radissonhotels.com',
    hubUrl: 'https://hotelcorporatecodes.com/radisson-corporate-codes',
    where: 'Special Rates -> Corporate account ID',
    subBrands: 'Radisson Blu, Radisson RED, Radisson Collection, Radisson Individuals, Park Plaza, Park Inn by Radisson, Country Inn & Suites'
  },
  {
    key: 'bestwestern',
    program: 'Best Western Rewards',
    brand: 'Best Western',
    site: 'bestwestern.com',
    url: 'https://www.bestwestern.com',
    hubUrl: 'https://hotelcorporatecodes.com/best-western-codes',
    where: 'Special Rates -> Corporate',
    subBrands: 'Best Western, Best Western Plus, Best Western Premier, BW Premier Collection, SureStay, WorldHotels, Aiden, Glo'
  },
  {
    key: 'choice',
    program: 'Choice Privileges',
    brand: 'Choice Hotels',
    site: 'choicehotels.com',
    url: 'https://www.choicehotels.com',
    hubUrl: 'https://hotelcorporatecodes.com/choice-hotels-codes',
    where: 'Special Rate -> Special Rate/Corp ID',
    subBrands: 'Comfort Inn, Comfort Suites, Quality Inn, Sleep Inn, Cambria, Ascend Collection, Country Inn & Suites, WoodSpring Suites, MainStay Suites'
  },
  {
    key: 'accor',
    program: 'Accor ALL',
    brand: 'Accor',
    site: 'all.accor.com',
    url: 'https://all.accor.com',
    hubUrl: 'https://hotelcorporatecodes.com/accor-codes',
    where: 'Business client with contract -> Client code + Access code',
    subBrands: 'Sofitel, Fairmont, Raffles, Pullman, Novotel, Mercure, MGallery, Swissotel, Movenpick, ibis, ibis Styles, Adagio'
  },
  {
    key: 'omni',
    program: 'Omni Select Guest',
    brand: 'Omni',
    site: 'omnihotels.com',
    url: 'https://www.omnihotels.com',
    hubUrl: 'https://hotelcorporatecodes.com/omni-corporate-codes',
    where: 'Special rates -> Corporate Code',
    subBrands: 'Omni Hotels & Resorts'
  }
];

const TABLE_HEADER = [
  '| Code | Company | Discount | Region | ID check | Source |',
  '|:-----|:--------|:---------|:-------|:---------|:------:|'
].join('\n');

/** Escape a cell value for a markdown table; unknown (null/empty) -> ASCII hyphen. */
function cell(value) {
  if (value === null || value === undefined || value === '') return '-';
  return String(value).replace(/\|/g, '\\|');
}

function idCheck(value) {
  if (value === null || value === undefined || value === '') return '-';
  const text = cell(value);
  switch (String(value).trim().toLowerCase()) {
    case 'no':
    case 'rarely':
      return `✅ ${text}`;
    case 'sometimes':
    case 'may ask':
      return `⚠️ ${text}`;
    case 'yes':
      return '❌ Required';
    default:
      return text;
  }
}

const SITE_RECORD_OVERRIDES = {
  'marriott:DLA': 'https://hotelcorporatecodes.com/codes/marriott-delta-air-lines'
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

/** A `source` on the brand's own domain is official evidence; one on hotelcorporatecodes.com is the site's record page. */
function officialSource(record) {
  return typeof record.source === 'string' && record.source.startsWith('https://') && !/https:\/\/(www\.)?hotelcorporatecodes\.com\//.test(record.source);
}

function siteRecordUrl(brandKey, record, brandRecords) {
  const override = SITE_RECORD_OVERRIDES[`${brandKey}:${record.code}`];
  if (override) return override;
  const companySlug = slugify(record.company);
  const first = brandRecords.find((other) => slugify(other.company) === companySlug);
  const suffix = first && first.code !== record.code ? `-${slugify(record.code)}` : '';
  return `https://hotelcorporatecodes.com/codes/${brandKey}-${companySlug}${suffix}`;
}

function source(brandKey, record, brandRecords) {
  if (officialSource(record)) return `[official ↗](${record.source})`;
  if (typeof record.source === 'string' && record.source) return `[site ↗](${record.source})`;
  return `[guide ↗](${siteRecordUrl(brandKey, record, brandRecords)})`;
}

function row(brandKey, record, brandRecords) {
  const code = record.discount === null || record.discount === undefined
    ? `\`${cell(record.code)}\``
    : `**\`${cell(record.code)}\`**`;
  return `| ${code} | ${cell(record.company)} | ${cell(record.discount)} | ${cell(record.region)} | ${idCheck(record.idRequired)} | ${source(brandKey, record, brandRecords)} |`;
}

function table(brandKey, records, allBrandRecords) {
  return [TABLE_HEADER, ...records.map((record) => row(brandKey, record, allBrandRecords))].join('\n');
}

function orderedRecords(key) {
  const records = codes.getBrand(key);
  const withDiscount = records.filter((r) => r.discount !== null && r.discount !== undefined);
  const withoutDiscount = records.filter((r) => r.discount === null || r.discount === undefined);
  return withDiscount.concat(withoutDiscount);
}

function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}

/** Per-brand index: links both to the anchor table below and to the live Brand Hub guide on hotelcorporatecodes.com. */
function indexTable() {
  const lines = [
    '| Hotel group | Codes | With reported discount | Where to enter on brand site | Full booking & FAQ guide |',
    '|:------------|------:|-----------------------:|:-----------------------------|:------------------------:|'
  ];
  for (const s of SECTIONS) {
    const records = codes.getBrand(s.key);
    const reported = records.filter((r) => r.discount !== null && r.discount !== undefined).length;
    lines.push(`| [${s.program}](#${anchor(s)}) | **${records.length}** | ${reported} | [${s.site}](${s.url}) -> ${s.where} | [${s.brand} Guide ↗](${s.hubUrl}) |`);
  }
  return lines.join('\n');
}

function anchor(s) {
  return `${s.program} ${plural(codes.getBrand(s.key).length, 'code', 'codes')}`
    .toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-');
}

function section(s) {
  const allBrandRecords = codes.getBrand(s.key);
  const rows = orderedRecords(s.key);
  const out = [
    `### ${s.program} (${plural(rows.length, 'code', 'codes')})`,
    '',
    `- **Booking field:** [${s.site}](${s.url}) -> ${s.where}.${s.note ? ' ' + s.note : ''}`,
    `- **Portfolio brands:** ${s.subBrands}.`,
    `- **Interactive directory & check-in FAQ:** [${s.brand} Corporate Codes on HotelCorporateCodes.com ↗](${s.hubUrl})`,
    '',
    '<details>',
    `<summary>${rows.length === 1 ? 'Show the code' : `Show all ${rows.length} ${s.brand} codes`}</summary>`,
    '',
    table(s.key, rows, allBrandRecords),
    '',
    '</details>'
  ];
  return out.join('\n');
}

function renderStats() {
  const total = codes.totalCodes;
  const groups = codes.brands.length;
  const reported = codes.brands.reduce((n, b) => n + codes.getBrand(b).filter((r) => r.discount !== null && r.discount !== undefined).length, 0);
  const sourced = codes.brands.reduce((n, b) => n + codes.getBrand(b).filter(officialSource).length, 0);
  return [
    '<table align="center">',
    '  <tr>',
    `    <td align="center"><h3>${total}</h3><sub>hotel codes</sub></td>`,
    `    <td align="center"><h3>${groups}</h3><sub>hotel groups</sub></td>`,
    `    <td align="center"><h3>${reported}</h3><sub>reported ranges</sub></td>`,
    `    <td align="center"><h3>${sourced}</h3><sub>official sources</sub></td>`,
    `    <td align="center"><h3>${codes.carRental.length}</h3><sub>car-rental deals</sub></td>`,
    '  </tr>',
    '</table>'
  ].join('\n');
}

function renderCodes() {
  const covered = new Set(SECTIONS.map((s) => s.key));
  for (const brand of codes.brands) {
    if (!covered.has(brand)) throw new Error(`scripts/build-readme.js has no README section for brand "${brand}"`);
  }
  return [indexTable(), '', SECTIONS.map(section).join('\n\n')].join('\n');
}

function replaceRegion(current, { start, end, render }) {
  const a = current.indexOf(start);
  const b = current.indexOf(end);
  if (a === -1 || b === -1 || b < a) throw new Error(`README.md must contain ${start} followed by ${end}`);
  return current.slice(0, a + start.length) + '\n\n' + render() + '\n\n' + current.slice(b);
}

function build(current) {
  return Object.values(REGIONS).reduce(replaceRegion, current);
}

function main() {
  // A Windows checkout with core.autocrlf may hand us CRLF; the repository is LF, so compare and write LF.
  const current = fs.readFileSync(README, 'utf8').replace(/\r\n/g, '\n');
  const next = build(current);
  const changed = next !== current;

  if (process.argv.includes('--check')) {
    if (changed) {
      console.error('README.md is out of date: run `npm run build:readme`');
      process.exit(1);
    }
    console.log('README.md is up to date');
    return;
  }

  if (changed) fs.writeFileSync(README, next);
  console.log(`README.md ${changed ? 'updated' : 'already up to date'} (${codes.totalCodes} codes, ${codes.brands.length} brands)`);
}

if (require.main === module) main();

module.exports = { render: renderCodes, renderStats, build };
