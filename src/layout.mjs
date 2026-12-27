import { LINKS, REPO, VERSION } from './facts.mjs';

export const SITE = 'https://webmcpify.at';
export const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const pick = (lang) => (en, de) => (lang === 'de' ? de : en);
export const outside = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;
export const github = (path, text) => `<a href="${REPO}${path}" data-measure="github-outbound" rel="noopener">${text}</a>`;
const at = (lang, path) => (lang === 'de' ? `/de${path}` : path);

export function command(text, t) {
  return `<div class="cmd"><pre><code>${esc(text)}</code></pre><button class="btn" type="button" data-copy="${esc(text)}">${t('Copy', 'Kopieren')}</button></div>`;
}

export function consent(t) {
  return `<div class="consent" id="consent" role="region" aria-label="${t('Cookie consent', 'Cookie-Einwilligung')}" hidden>
  <div class="wrap consent-inner">
    <p class="consent-text">${t(
    `May we measure how this site is used? <b>Statistics</b> uses Google Analytics 4 and its cookies. <b>Marketing</b> also shares usage signals with our Google Ads account. Without your consent nothing is loaded. You can change your choice at any time under “Cookie settings” at the bottom of every page. Controller: TWB-Digital OG. <a href="/privacy.html?lang=en">Privacy policy</a>`,
    `Dürfen wir messen, wie diese Seite genutzt wird? <b>Statistik</b> verwendet Google Analytics 4 und dessen Cookies. <b>Marketing</b> gibt zusätzlich Nutzungssignale an unser Google-Ads-Konto weiter. Ohne Einwilligung wird nichts geladen. Die Wahl lässt sich jederzeit unten auf jeder Seite unter „Cookie-Einstellungen“ ändern. Verantwortlich: TWB-Digital OG. <a href="/privacy.html?lang=de">Datenschutzerklärung</a>`)}</p>
    <div>
      <fieldset class="consent-cats">
        <legend class="sr-only">${t('Consent categories', 'Einwilligungskategorien')}</legend>
        <label class="consent-cat"><input type="checkbox" data-consent-cat="statistics"> ${t('Statistics', 'Statistik')}</label>
        <label class="consent-cat"><input type="checkbox" data-consent-cat="marketing" disabled> ${t('Marketing (needs Statistics)', 'Marketing (braucht Statistik)')}</label>
      </fieldset>
      <div class="consent-actions">
        <button type="button" class="btn" data-consent-decline>${t('Reject all', 'Alle ablehnen')}</button>
        <button type="button" class="btn" data-consent-save>${t('Save choice', 'Auswahl speichern')}</button>
        <button type="button" class="btn" data-consent-accept>${t('Allow all', 'Alle erlauben')}</button>
      </div>
    </div>
  </div>
</div>`;
}

/** Stacked tables lose their meaning for screen readers on phones unless the roles are written out. */
const tables = (html) => html
  .replaceAll('<table', '<table role="table"').replaceAll('<thead>', '<thead role="rowgroup">').replaceAll('<tbody>', '<tbody role="rowgroup">')
  .replaceAll('<tr>', '<tr role="row">').replaceAll('<td', '<td role="cell"')
  .replaceAll('<th scope="col"', '<th role="columnheader" scope="col"').replaceAll('<th scope="row"', '<th role="rowheader" scope="row"');

/** page: { path, title, description, body, data?, modified } */
export function layout(lang, page) {
  const t = pick(lang);
  const url = SITE + at(lang, page.path);
  const current = (path) => (page.path === path ? ' aria-current="page"' : '');
  const legal = `?lang=${lang}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}${page.path}">
<link rel="alternate" hreflang="de" href="${SITE}/de${page.path}">
<link rel="alternate" hreflang="x-default" href="${SITE}${page.path}">
<link rel="describedby" href="/llms.txt" type="text/markdown">
<link rel="webmcp" href="/.well-known/webmcp" type="application/json">
<meta property="og:type" content="website">
<meta property="og:site_name" content="webmcpify">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="webmcpify: Add WebMCP to your web app">
<meta property="og:locale" content="${t('en_US', 'de_AT')}">
<meta property="og:locale:alternate" content="${t('de_AT', 'en_US')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/familjen-grotesk-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="stylesheet" href="/site.css?v=${VERSION}">
${(page.data ?? []).map((data) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip" href="#content">${t('Skip to content', 'Zum Inhalt')}</a>
${consent(t)}
<header class="site"><div class="wrap">
  <a class="brand" href="${at(lang, '/')}">webmcpify</a>
  <nav aria-label="${t('Main', 'Hauptnavigation')}">
    <a href="${at(lang, '/webmcp-agent-skill/')}"${current('/webmcp-agent-skill/')}>${t('Guide', 'Anleitung')}</a>
    <a class="wide" href="${at(lang, '/docs/site-tools/')}"${current('/docs/site-tools/')}>ChatGPT</a>
    <a href="${REPO}" data-measure="github-outbound" rel="noopener">GitHub</a>
    <a href="${at(lang === 'de' ? 'en' : 'de', page.path)}" hreflang="${t('de', 'en')}" lang="${t('de', 'en')}">${t('Deutsch', 'English')}</a>
  </nav>
</div></header>
<main id="content">
${tables(page.body(t, lang))}
</main>
<footer><div class="wrap">
  <a href="${at(lang, '/webmcp-agent-skill/')}">${t('Guide', 'Anleitung')}</a>
  <a href="${at(lang, '/docs/site-tools/')}">${t('Tools in ChatGPT', 'Tools in ChatGPT')}</a>
  <a href="${LINKS.draft}" rel="noopener">${t('WebMCP draft', 'WebMCP-Entwurf')}</a>
  <a href="/imprint.html${legal}">${t('Imprint', 'Impressum')}</a>
  <a href="/privacy.html${legal}">${t('Privacy', 'Datenschutz')}</a>
  <button type="button" class="foot-btn" data-consent-open hidden>${t('Cookie settings', 'Cookie-Einstellungen')}</button>
</div></footer>
<p class="sr-only" role="status" id="announcement"></p>
<script type="module" src="/site.js?v=${VERSION}"></script>
<script type="module" src="/consent.js"></script>
<script type="module" src="/webmcp/site-tools.js?v=${VERSION}"></script>
</body>
</html>
`;
}
