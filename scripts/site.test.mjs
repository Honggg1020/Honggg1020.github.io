import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { load } from 'cheerio';
import { profile, education, asOfEN, asOfKO, interests } from '../src/config/site.ts';
import { base, origin } from '../src/config/deployment.mjs';
import { markdownProcessor } from '../src/lib/markdown.mjs';

const read = (file) => readFileSync(join('dist', file), 'utf8');
const pages = new Map(
  globSync('dist/**/*.html').map((name) => {
    const file = relative('dist', name);
    return [base + file.replace(/index\.html$/, ''), load(read(file))];
  }),
);
function page(path) {
  const content = pages.get(base + path);
  assert.ok(content, 'Missing page ' + path);
  return content;
}
const urlFor = (path) => new URL(path, origin);
const normalize = (text) => text.replace(/\s+/g, ' ').trim();
function localLink(link, from) {
  const target = new URL(link, urlFor(from));
  assert.equal(target.protocol, 'https:', link);
  if (target.origin !== origin) return;
  assert.ok(target.pathname.startsWith(base), `Missing base in ${link} on ${from}`);
  const pathname = decodeURIComponent(target.pathname);
  const file = pathname.slice(base.length) + (pathname.endsWith('/') ? 'index.html' : '');
  assert.ok(existsSync(join('dist', file)), `Missing ${file} on ${from}`);
  if (target.hash && pages.has(pathname)) {
    const doc = pages.get(pathname);
    const id = decodeURIComponent(target.hash.slice(1));
    assert.ok(
      doc('[id]')
        .toArray()
        .some((el) => el.attribs.id === id),
      `Missing #${id} in ${pathname}`,
    );
  }
}

test('main routes, metadata, language and one current navigation link', () => {
  for (const path of [
    '',
    'projects/',
    'about/',
    'research/',
    'writeups/',
    'achievements/',
    'cv/',
    '404.html',
  ])
    page(path);
  for (const [path, $] of pages) {
    assert.equal($('main h1').length, 1, path);
    assert.equal($('html').attr('lang'), 'ko');
    assert.ok($('title').text().includes(profile.name));
    for (const sel of [
      'meta[name=description]',
      'meta[property="og:title"]',
      'meta[property="og:description"]',
      'meta[property="og:image"]',
    ]) {
      assert.ok($(sel).attr('content')?.trim(), path + ' ' + sel);
    }
    const is404 = path === base + '404.html';
    assert.equal($('.primary-nav [aria-current=page]').length, is404 ? 0 : 1, path);
    if (is404) assert.equal($('meta[name=robots]').attr('content'), 'noindex');
    else assert.equal($('link[rel=canonical]').attr('href'), urlFor(path).href);
    const ids = $('[id]')
      .map((_, el) => el.attribs.id)
      .get();
    assert.equal(ids.length, new Set(ids).size, path + ' duplicate id');
    assert.equal($('img:not([alt])').length, 0, path);
    assert.equal($('main [data-post][hidden]').length, 0);
  }
});

test('local paths, headings, assets, sitemap, CSS and no remote scripts', () => {
  for (const [path, $] of pages) {
    $('a[href],link[href],img[src],script[src],meta[property="og:image"]').each((_, el) => {
      const target = el.attribs.href || el.attribs.src || el.attribs.content;
      assert.ok(target, 'Missing link on ' + path);
      if (el.name !== 'a') assert.equal(new URL(target, origin).origin, origin, target);
      localLink(target, path);
    });
  }
  for (const css of globSync('dist/**/*.css')) {
    const source = readFileSync(css, 'utf8');
    for (const match of source.matchAll(/url\(["']?([^)"']+)["']?\)/g)) {
      if (!match[1].startsWith('data:')) localLink(match[1], base + relative('dist', css));
    }
  }
  const sitemap = load(read('sitemap-0.xml'), { xml: true });
  const urls = sitemap('loc')
    .map((_, el) => sitemap(el).text())
    .get();
  const expected = [...pages.keys()].filter((p) => p !== base + '404.html').map((p) => urlFor(p).href);
  assert.deepEqual(urls.sort(), expected.sort());
  assert.ok(read('robots.txt').includes(urlFor(base + 'sitemap-index.xml').href));
});

test('semester data has two-decimal grades, a valid month and whole credits', () => {
  const { cumulativeGPA, majorGPA, scale, credits, asOf } = education;
  assert.match(asOf, /^\d{4}-(?:0[1-9]|1[0-2])$/, 'Use YYYY-MM for education.asOf');
  assert.ok(Number.isSafeInteger(credits) && credits >= 0, 'Credits must be a non-negative integer');
  for (const value of [scale, cumulativeGPA, majorGPA]) {
    assert.match(value, /^\d+\.\d{2}$/, 'Keep two decimal places for GPA and scale');
  }
  assert.ok(Number(scale) > 0);
  for (const value of [cumulativeGPA, majorGPA]) {
    assert.ok(Number(value) <= Number(scale), 'GPA exceeds the grading scale');
  }
});

test('profile and education always match the central configuration', () => {
  const home = page(''),
    about = page('about/'),
    cv = page('cv/');
  assert.equal(home('h1').text(), profile.name);
  assert.equal(home('.focus').text(), profile.title);
  assert.ok(home('title').text().includes(profile.title));
  for (const text of [...profile.bioEN, ...profile.bioKO])
    assert.ok(about('.bio').text().includes(text), text);
  for (const $ of [home, about, cv]) {
    const text = normalize($('.education,.edu-line').text());
    for (const value of [
      education.cumulativeGPA,
      education.majorGPA,
      education.scale,
      education.credits,
      $ === home ? asOfEN : asOfKO,
    ]) {
      assert.ok(text.includes(String(value)), String(value));
    }
    const names = $('.interests li')
      .map((_, el) => $(el).text())
      .get();
    assert.deepEqual(names, interests);
  }
  assert.equal(normalize(about('.education').text()), normalize(cv('.education').text()));
  assert.equal(cv('[data-print]').length, 1);
});

test('projects, award and CTF data stay in sync', () => {
  const list = page('projects/'),
    cv = page('cv/'),
    awards = page('achievements/');
  const urls = ($, selector) =>
    $(selector)
      .map((_, e) => e.attribs.href)
      .get();
  assert.deepEqual(urls(list, '.project .text-link'), urls(cv, '.cv-project h3 a'));
  for (const kind of ['award', 'competition']) {
    const selector = '.results li.' + kind + ' strong';
    const names = ($) =>
      $(selector)
        .map((_, e) => $(e).text())
        .get();
    assert.deepEqual(names(awards), names(cv));
  }
  for (const $ of pages.values()) {
    $('.prose>p,.prose>li').each((_, el) => {
      const copy = $(el).clone();
      copy.find('code').remove();
      assert.doesNotMatch(copy.text(), /\*\*[^\n]*\*\*/, 'Unrendered Markdown emphasis');
    });
    assert.equal($('.prose script,.prose iframe,.prose object,.prose embed,.prose style').length, 0);
  }
});

test('archives, recent posts and RSS contain only published entries, newest first', () => {
  const posts = [];
  for (const section of ['writeups', 'research']) {
    const $ = page(section + '/');
    const rows = $('[data-post]');
    assert.equal($('.filters').length, rows.length > 0 ? 1 : 0);
    assert.equal($('.empty').length, rows.length > 0 ? 0 : 1);
    const records = rows.toArray().map((el) => ({
      path: $(el).find('a').attr('href'),
      date: $(el).find('time').first().attr('datetime'),
    }));
    assert.deepEqual(
      records.map((r) => r.date),
      records
        .map((r) => r.date)
        .sort()
        .reverse(),
    );
    posts.push(...records);
  }
  const rss = load(read('rss.xml'), { xml: true });
  const links = rss('item link')
    .map((_, e) => rss(e).text())
    .get();
  assert.deepEqual([...links].sort(), posts.map((p) => urlFor(p.path).href).sort());
  const recent = page('')('[data-recent] [data-post] a')
    .map((_, e) => urlFor(e.attribs.href).href)
    .get();
  assert.deepEqual(recent, links.slice(0, 4));
  assert.equal(page('')('[data-recent]').length, posts.length ? 1 : 0);
});

test('Markdown drops raw HTML, keeps highlighted code, and rewrites local links', async () => {
  const renderer = await markdownProcessor('/demo/').createRenderer({ syntaxHighlight: false });
  const md = [
    '## Title',
    '',
    '<div>HTML</div>',
    '',
    '[Home](/)',
    '',
    '```js',
    'const total = 2 + 3;',
    '```',
  ].join('\n');
  const { code } = await renderer.render(md);
  const $ = load(code);
  assert.equal($('div').length, 0);
  assert.equal($('h2').attr('id'), 'title');
  assert.equal($('a').attr('href'), '/demo/');
  assert.equal($('pre.astro-code').length, 1);
  assert.ok($('pre span[style]').length > 0);
});
