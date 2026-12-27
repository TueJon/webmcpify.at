import { CHECKED, DATE, LINKS } from './facts.mjs';
import { outside } from './layout.mjs';

const body = (t) => `<div class="text">
<h1>${t('Use a site’s WebMCP tools in ChatGPT', 'WebMCP-Tools einer Website in ChatGPT verwenden')}</h1>
<p class="lead">${t(
  'ChatGPT calls them “Site tools”. ChatGPT and Codex can use them in the browser built into the desktop app, on pages that offer tools.',
  'ChatGPT nennt sie „Site tools“. ChatGPT und Codex können sie im eingebauten Browser der Desktop-App verwenden, auf Seiten, die Tools anbieten.')}</p>
<p class="muted small">${t(
  `From ${outside(LINKS.openai, 'OpenAI’s documentation')}, read on ${DATE.en}. We have not tested it with a ChatGPT account of our own.`,
  `Aus der ${outside(LINKS.openai, 'Dokumentation von OpenAI')}, gelesen am ${DATE.de}. Mit einem eigenen ChatGPT-Konto haben wir es nicht getestet.`)}</p>

<h2>${t('See which tools a page has', 'Sehen, welche Tools eine Seite hat')}</h2>
<ol>
  <li>${t('Update the ChatGPT desktop app and open the page in its built-in browser.', 'Die ChatGPT-Desktop-App aktualisieren und die Seite im eingebauten Browser öffnen.')}</li>
  <li>${t('Choose <b>Site tools</b> in the address bar.', 'In der Adressleiste <b>Site tools</b> wählen.')}</li>
  <li>${t('Open <b>Available site tools</b>. The list shows what the open page offers right now.', '<b>Available site tools</b> öffnen. Die Liste zeigt, was die offene Seite gerade anbietet.')}</li>
</ol>
<p>${t('To try it, use this website: it offers <code>get_install_command</code>, <code>get_webmcp_support</code> and, on the start page, <code>show_install_command</code>.', 'Zum Ausprobieren eignet sich diese Website: Sie bietet <code>get_install_command</code>, <code>get_webmcp_support</code> und auf der Startseite <code>show_install_command</code> an.')}</p>

<h2>${t('If your tool is missing', 'Wenn dein Tool fehlt')}</h2>
<ul>
  <li><b>${t('No “Site tools” at all:', 'Gar kein „Site tools“:')}</b> ${t('it needs a supported model. In a company account the administrator may have turned it off. In the app, look under Settings, Browser, Permissions.', 'Es braucht ein unterstütztes Modell. In einem Firmenkonto kann es die Verwaltung abgeschaltet haben. In der App unter Settings, Browser, Permissions nachsehen.')}</li>
  <li><b>${t('The tool is not on the list:', 'Das Tool steht nicht auf der Liste:')}</b> ${t('the page must use https. Check in Chrome’s DevTools under Application, WebMCP, whether it registers the tool there.', 'Die Seite muss https verwenden. In Chromes DevTools unter Application, WebMCP nachsehen, ob sie das Tool dort anmeldet.')}</li>
  <li><b>${t('It was there and is gone:', 'Es war da und ist weg:')}</b> ${t('tools belong to the open page. They disappear when the page is closed or another one is opened.', 'Tools gehören zur offenen Seite. Sie verschwinden, wenn man die Seite schließt oder eine andere öffnet.')}</li>
  <li><b>${t('ChatGPT clicks instead:', 'ChatGPT klickt stattdessen:')}</b> ${t('that alone does not mean your tool is broken. Look at the list first.', 'Das allein heißt nicht, dass dein Tool kaputt ist. Zuerst auf die Liste sehen.')}</li>
</ul>

<h2>${t('Which interface ChatGPT reads', 'Welche Schnittstelle ChatGPT liest')}</h2>
<p>${t(
  'OpenAI describes <code>document.modelContext</code>, the interface of Chrome’s origin trial. The newer <code>window.toolManager</code> is not mentioned there yet. Tools built with webmcpify register with whichever one the browser has.',
  'OpenAI beschreibt <code>document.modelContext</code>, die Schnittstelle aus Chromes Testphase. Das neuere <code>window.toolManager</code> kommt dort noch nicht vor. Mit webmcpify gebaute Tools melden sich bei der an, die der Browser hat.')}</p>
<p>${t('ChatGPT may ask for confirmation before a call. A check in Chrome shows that your tool works. It does not show that a certain ChatGPT account can use it.', 'ChatGPT kann vor einem Aufruf nachfragen. Eine Prüfung in Chrome zeigt, dass dein Tool funktioniert. Sie zeigt nicht, dass ein bestimmtes ChatGPT-Konto es verwenden kann.')}</p>
</div>`;

export const chatgpt = {
  path: '/docs/site-tools/',
  modified: CHECKED,
  meta: (t) => ({
    title: t('ChatGPT Site tools: use WebMCP tools | webmcpify', 'ChatGPT Site tools: WebMCP-Tools verwenden | webmcpify'),
    description: t('Where to find a website’s WebMCP tools in the ChatGPT desktop app, and what to check when a tool is missing.', 'Wo du die WebMCP-Tools einer Website in der ChatGPT-Desktop-App findest und was zu prüfen ist, wenn ein Tool fehlt.'),
  }),
  body,
};
