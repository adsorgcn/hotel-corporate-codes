import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename } from 'node:path';
import { build, loadData, root, siteUrl } from '../build.mjs';
import { selectRecords, pageRecords, normalize } from '../directory.mjs';

test('search matches company, brand and complete string codes without losing leading zeroes', async () => {
  const { records } = await loadData();
  assert.equal(records.filter(record => record.kind === 'hotel').length, 290);
  assert.equal(records.filter(record => record.kind === 'rental').length, 5);
  const ibm = selectRecords(records, { query: 'IBM', brand: 'marriott' });
  assert.equal(ibm.length, 1);
  assert.equal(ibm[0].code, 'IBM');
  const leading = records.find(record => record.code?.startsWith('0'));
  assert.ok(leading, 'Fixture includes a leading-zero code');
  assert.ok(selectRecords(records, { query: leading.code }).some(record => record.id === leading.id));
  assert.ok(selectRecords(records, { query: 'Siemens', kind: 'rental' }).length > 0);
  assert.equal(selectRecords(records, { query: 'unmatched-xyz-9287' }).length, 0);
  assert.equal(normalize('  HÔTEL  '), 'hotel');
  assert.equal(pageRecords(records).length, 12);
  assert.equal(pageRecords(records, 24).length, 24);
});

test('built project site has all records, correct DOI identity and only working relative assets', async () => {
  const output = await mkdtemp(join(tmpdir(), 'hotel-pages-'));
  try {
    const result = await build(output);
    assert.equal(result.hotelRecords, 290);
    const html = await readFile(join(output, 'index.html'), 'utf8');
    assert.equal((html.match(/data-record="/g) || []).length, 295);
    assert.ok(html.includes(`rel="canonical" href="${siteUrl}"`));
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    const reviewedDoi = '10.5281/zenodo.24061854';
    assert.equal(schema.identifier.value, reviewedDoi);
    assert.ok(html.includes(`name="citation_doi" content="${reviewedDoi}"`));
    assert.equal(html.split(`href="https://doi.org/${reviewedDoi}"`).length - 1, 3);
    assert.ok(!html.includes('10.5281/zenodo.24061853'));
    assert.ok(html.includes('href="https://zenodo.org/records/24061854"'));
    const metadata = JSON.parse(await readFile(join(output, 'build.json'), 'utf8'));
    assert.equal(metadata.versionDoi, reviewedDoi);
    assert.equal(metadata.conceptDoi, '10.5281/zenodo.24061853');
    assert.equal(metadata.sourceCommit, result.sourceCommit);
    assert.equal(metadata.hotelRecords, 290);
    assert.equal(metadata.rentalRecords, 5);
    assert.equal(schema.citation.length, 5);
    assert.equal(schema.distribution.length, 11);
    assert.ok(schema.distribution.every(item => item.contentUrl.includes(result.sourceCommit)));
    assert.ok(schema.sameAs.includes('https://hotelcorporatecodes.com/'));
    for (const match of html.matchAll(/(?:src|href)="\.\/([^"#]+)"/g)) {
      assert.ok((await readFile(join(output, match[1]))).length > 0, match[1]);
      assert.ok(new URL('./' + match[1], siteUrl).pathname.startsWith('/hotel-corporate-codes/'));
    }
    assert.equal((await readdir(output)).includes('CNAME'), false);
    assert.ok((await readFile(join(output, 'llms.txt'), 'utf8')).includes('::ILANG::v5.0'));
    assert.doesNotMatch(html, /http-equiv="refresh"|Marriott official|Independent reference/i);
    const decodedTitle = html.match(/<title>([^<]+)<\/title>/)[1].replace(/&amp;/g, '&');
    assert.doesNotMatch(decodedTitle, /[\u2013\u2014]/);
    assert.ok(decodedTitle.length >= 35 && decodedTitle.length <= 60, `Title length ${decodedTitle.length}: ${decodedTitle}`);
    const decodedDesc = html.match(/<meta name="description" content="([^"]+)"/)[1].replace(/&amp;/g, '&');
    assert.ok(decodedDesc.length >= 120 && decodedDesc.length <= 160, `Description length ${decodedDesc.length}: ${decodedDesc}`);
    assert.ok(html.includes('<meta name="robots" content="index,follow,max-image-preview:large">'));
    assert.ok((await readFile(join(output, 'sitemap.xml'), 'utf8')).includes(`<loc>${siteUrl}</loc>`));
    assert.ok((await readFile(join(output, 'robots.txt'), 'utf8')).includes(`Sitemap: ${siteUrl}sitemap.xml`));
    for (const hub of ['/marriott-corporate-codes', '/hilton-corporate-codes', '/ihg-corporate-codes', '/hyatt-corporate-codes', '/wyndham-codes', '/radisson-corporate-codes', '/best-western-codes', '/choice-hotels-codes', '/accor-codes', '/omni-corporate-codes', '/car-rental-codes']) {
      assert.ok(html.includes(`href="https://hotelcorporatecodes.com${hub}"`), `Missing brand hub link ${hub}`);
    }
    assert.ok(html.includes('href="https://hotelcorporatecodes.com/codes/marriott-siemens"'));
    assert.ok(html.includes('href="https://hotelcorporatecodes.com/codes/marriott-delta-air-lines"'));
    const commercialChainLinks = [...html.matchAll(/<a\b[^>]*href="https:\/\/(?:www\.)?(?:marriott|hilton|ihg|hyatt|wyndhamhotels|radissonhotels|bestwestern|choicehotels|omnihotels|hertz|avis|sixt)\.com[^"]*"[^>]*>/g)].map(m => m[0]);
    assert.ok(commercialChainLinks.length >= 290);
    assert.ok(commercialChainLinks.every(tag => /\brel="[^"]*\bnofollow\b/.test(tag)), 'Commercial booking portals must carry rel=nofollow');
  } finally {
    assert.equal(dirname(resolve(output)), resolve(tmpdir()));
    assert.ok(basename(output).startsWith('hotel-pages-'));
    await rm(output, { recursive: true, force: true });
  }
});

test('Pages workflow confines public deployment to main and has no release trigger', async () => {
  const workflow = await readFile(join(root, '.github/workflows/pages.yml'), 'utf8');
  assert.match(workflow, /push:\s+branches: \[main\]/);
  assert.doesNotMatch(workflow, /^\s+(?:release|pull_request_target):/m);
  assert.match(workflow, /if: github.event_name != 'pull_request' && github.ref == 'refs\/heads\/main'/);
  assert.equal((workflow.match(/uses: actions\/[\w-]+@[a-f0-9]{40}/g) || []).length, 5);
  assert.doesNotMatch(workflow, /ZENODO|secrets\./);
});

test('README and CFF recommend the reviewed dataset DOI', async () => {
  const readme = await readFile(join(root, 'README.md'), 'utf8');
  const citation = readme.split('## Cite this dataset')[1].split('\n## ')[0];
  assert.match(citation, /1\.1\.0\+doi\.1/);
  assert.match(citation, /doi = \{10\.5281\/zenodo\.24061854\}/);
  assert.match(citation, /\[Data set\]\. Zenodo\. https:\/\/doi\.org\/10\.5281\/zenodo\.24061854/);
  assert.doesNotMatch(citation, /24061853/);
  const cff = await readFile(join(root, 'CITATION.cff'), 'utf8');
  assert.match(cff, /^doi: "10\.5281\/zenodo\.24061854"$/m);
});
