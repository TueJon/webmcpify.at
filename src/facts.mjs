/** Every dated claim on the site comes from here. Check the sources before changing the date. */
export const VERSION = '0.8.0';
export const REPO = 'https://github.com/TueJon/webmcpify';
export const CHECKED = '2026-12-26';
export const DATE = { en: '26 December 2026', de: '26. Dezember 2026' };

export const LINKS = {
  draft: 'https://webmachinelearning.github.io/webmcp/',
  chrome: 'https://developer.chrome.com/docs/ai/webmcp',
  feature: 'https://chromestatus.com/feature/5117755740913664',
  trial: 'https://developer.chrome.com/origintrials/#/register_trial/4163014905550602241',
  mozilla: 'https://github.com/mozilla/standards-positions/issues/1412',
  webkit: 'https://github.com/WebKit/standards-positions/issues/670',
  clients: 'https://github.com/webmachinelearning/webmcp/blob/main/implementation-status.md',
  openai: 'https://learn.chatgpt.com/docs/webmcp',
  registered: 'https://chromestatus.com/metrics/feature/timeline/popularity/5791',
  executed: 'https://chromestatus.com/metrics/feature/timeline/popularity/5943',
};

/** state: yes, trial, planned or no. Also returned by the site's own get_webmcp_support tool. */
export const SUPPORT = [
  { name: 'Chrome', state: 'trial', link: LINKS.feature,
    en: 'Origin trial since version 149: sites with a trial token have it. Chrome plans to switch it on for everyone in version 162, due 2 February 2027. Approval was requested on 23 December and is still open.',
    de: 'Origin Trial seit Version 149: Seiten mit Token haben es. Für alle einschalten will Chrome es in Version 162, geplant für den 2. Februar 2027. Die Freigabe ist seit 23. Dezember beantragt und noch offen.' },
  { name: 'Edge', state: 'trial', link: LINKS.clients,
    en: 'Origin trial since version 150.', de: 'Origin Trial seit Version 150.' },
  { name: 'Firefox', state: 'no', link: LINKS.mozilla,
    en: 'Not built. Mozilla supports the proposal since 16 December.', de: 'Nicht eingebaut. Mozilla befürwortet den Vorschlag seit 16. Dezember.' },
  { name: 'Safari', state: 'no', link: LINKS.webkit,
    en: 'Not built. The WebKit team opposes the proposal.', de: 'Nicht eingebaut. Das WebKit-Team lehnt den Vorschlag ab.' },
  { name: 'ChatGPT, Codex', state: 'yes', link: LINKS.openai,
    en: 'ChatGPT and Codex call tools in the built-in browser of the desktop app, with a supported model.', de: 'ChatGPT und Codex rufen Tools im eingebauten Browser der Desktop-App auf, mit einem unterstützten Modell.' },
  { name: 'Opera', state: 'yes', link: LINKS.clients,
    en: 'The assistant Opera AI calls tools.', de: 'Der Assistent Opera AI ruft Tools auf.' },
  { name: 'Brave', state: 'planned', link: LINKS.clients,
    en: 'Announced for the assistant Leo in January 2027.', de: 'Für den Assistenten Leo im Jänner 2027 angekündigt.' },
];

export const INSTALL = {
  npx: { label: { en: 'Agents that load skills', de: 'Agenten, die Skills laden' }, commands: ['npx skills add TueJon/webmcpify'] },
  plugin: { label: { en: 'Claude Code plugin', de: 'Plugin für Claude Code' }, commands: ['/plugin marketplace add TueJon/webmcpify', '/plugin install webmcpify@webmcpify'] },
};
