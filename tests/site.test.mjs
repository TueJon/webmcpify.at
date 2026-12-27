import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { render } from '../build.mjs';
import { SUPPORT, VERSION } from '../src/facts.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(root, path), 'utf8');
const HTML = globSync('**/*.html', { cwd: root }).sort();
const MOVED = 'docs/index.html';
const LEGAL = ['imprint.html', 'privacy.html'];
const PAGES = HTML.filter((page) => page !== MOVED && !LEGAL.includes(page));
const one = (html, pattern) => html.match(pattern)?.[1];

test('all generated files are current (node build.mjs)', async () => {
  for (const [path, content] of await render()) assert.equal(read(path), content, path);
});

test('every page exists in both languages and points to the other one', () => {
  const english = PAGES.filter((page) => !page.startsWith('de/'));
  assert.equal(english.length, 3);
  assert.deepEqual(PAGES.filter((page) => page.startsWith('de/')), english.map((page) => `de/${page}`));
  for (const page of PAGES) {
    const html = read(page);
    const path = `/${page.replace('index.html', '')}`;
    assert.equal(one(html, /<html lang="(\w+)"/), page.startsWith('de/') ? 'de' : 'en');
    assert.equal(one(html, /rel="canonical" href="([^"]+)"/), `https://webmcpify.at${path}`);
    assert.ok(html.includes(`hreflang="de" href="https://webmcpify.at/de${path.replace(/^\/de/, '')}"`), page);
    assert.ok(read('sitemap.xml').includes(`<loc>https://webmcpify.at${path}</loc>`), page);
    assert.doesNotMatch(html, /noindex/);
  }
});

test('titles and descriptions fit a search result and are unique', () => {
  const seen = new Set();
  for (const page of PAGES) {
    const title = one(read(page), /<title>([^<]+)/).replaceAll('&amp;', '&');
    const description = one(read(page), /name="description" content="([^"]+)"/);
    assert.ok(title.length <= 65, `${page}: title has ${title.length} characters`);
    assert.ok(description.length >= 90 && description.length <= 165, `${page}: description has ${description.length} characters`);
    assert.ok(!seen.has(title), page);
    seen.add(title);
    assert.equal(read(page).match(/<h1/g).length, 1, page);
    assert.equal(read(page).match(/<main/g).length, 1, page);
  }
});

/** "webmcpify" matches no search for "webmcp agent skill". This page does, and brings most visitors. */
test('the guide carries the search phrase in title and heading', () => {
  for (const page of ['webmcp-agent-skill/index.html', 'de/webmcp-agent-skill/index.html']) {
    for (const pattern of [/<title>([^<]+)/, /<h1>([^<]+)/]) assert.match(one(read(page), pattern), /WebMCP[ -]agent[ -]skill/i);
  }
});

test('every internal link, script, style and image exists, anchors too', () => {
  for (const page of HTML) {
    for (const [, target] of read(page).matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
      const url = new URL(target, `https://x/${page}`);
      let file = url.pathname.slice(1);
      if (file === '.well-known/webmcp') file += '.json';
      if (file === '' || file.endsWith('/')) file += 'index.html';
      assert.ok(existsSync(join(root, file)), `${page} links ${target}`);
      if (url.hash.length > 1) assert.ok(read(file).includes(`id="${url.hash.slice(1)}"`), `${page} links ${target}`);
    }
  }
});

test('no ID is used twice', () => {
  for (const page of HTML) {
    const ids = [...read(page).matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.deepEqual(ids.filter((id, index) => ids.indexOf(id) !== index), [], page);
  }
});

test('the old overview forwards to the guide', () => {
  assert.match(read(MOVED), /url=\/webmcp-agent-skill\/"/);
});

test('every page has the whole consent banner, nothing ticked, three equal buttons', () => {
  for (const page of [...PAGES, ...LEGAL]) {
    const html = read(page);
    for (const part of ['id="consent"', 'data-consent-cat="statistics"', 'data-consent-open', 'src="/consent.js"', 'TWB-Digital OG', 'href="/privacy.html']) {
      assert.ok(html.includes(part), `${page} lacks ${part}`);
    }
    assert.match(html, /data-consent-cat="marketing" disabled/, page);
    assert.doesNotMatch(html, /data-consent-cat="[^"]+"[^>]*\schecked/, page);
    assert.equal([...html.matchAll(/<button type="button" class="btn" data-consent-(?:decline|save|accept)>/g)].length, 3, page);
    assert.doesNotMatch(html, /fonts\.googleapis|googletagmanager/, page);
  }
});

test('structured data is valid JSON and names the version', () => {
  const data = JSON.parse(one(read('index.html'), /ld\+json">([\s\S]*?)<\/script>/));
  assert.equal(data.softwareVersion, VERSION);
});

test('every claim about support has a source and appears on both start pages', () => {
  for (const { name, link, en, de } of SUPPORT) {
    assert.match(link, /^https:\/\//, name);
    assert.ok(read('index.html').includes(en), name);
    assert.ok(read('de/index.html').includes(de), name);
  }
  for (const page of ['index.html', 'de/index.html']) assert.match(read(page), /0[.,]000005 %/);
});

test('the manifest lists the tools of the start page', () => {
  const { tools } = JSON.parse(read('.well-known/webmcp.json'));
  assert.deepEqual(tools.map(({ name }) => name), ['get_install_command', 'get_webmcp_support', 'show_install_command']);
});

test('without JavaScript every install command is visible', () => {
  for (const page of ['index.html', 'de/index.html']) {
    const form = one(read(page), /(<form[\s\S]*?<\/form>)/);
    for (const command of ['npx skills add TueJon/webmcpify', '/plugin install webmcpify@webmcpify']) assert.ok(form.includes(command));
    assert.doesNotMatch(form, /<code[^>]*hidden/);
  }
});
