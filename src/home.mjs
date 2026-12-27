import { CHECKED, DATE, INSTALL, LINKS, REPO, SUPPORT, VERSION } from './facts.mjs';
import { command, esc, github, outside } from './layout.mjs';

const STATE = { yes: ['Works', 'Läuft'], trial: ['Trial', 'Testphase'], planned: ['Announced', 'Angekündigt'], no: ['No', 'Nein'] };

const faq = (t) => [
  [t('What is WebMCP?', 'Was ist WebMCP?'),
    t('A proposal for a web standard. A page describes functions, for example “add a task” with a name. The AI agent in the visitor’s browser can call them directly, with the visitor’s own login and in the open page. It is not a backend MCP server: there is no extra service and no new address.',
      'Ein Vorschlag für einen Webstandard. Eine Seite beschreibt Funktionen, zum Beispiel „Aufgabe hinzufügen“ mit einem Namen. Der KI-Agent im Browser kann sie direkt aufrufen, mit der Anmeldung des Besuchers und in der offenen Seite. Es ist kein MCP-Server im Backend: Es gibt keinen zusätzlichen Dienst und keine neue Adresse.')],
  [t('Agents can already click. Why tools?', 'Agenten können doch schon klicken. Wozu Tools?'),
    t('They can, and for many pages that is enough. A tool pays off where clicking is slow or goes wrong: long forms, filters, lists, several steps in a row. It also tells the agent whether the action worked. That is why the skill suggests only a few tools.',
      'Können sie, und für viele Seiten reicht das. Ein Tool lohnt sich dort, wo Klicken langsam ist oder schiefgeht: lange Formulare, Filter, Listen, mehrere Schritte hintereinander. Es sagt dem Agenten auch, ob die Aktion geklappt hat. Deshalb schlägt der Skill nur wenige Tools vor.')],
  [t('Is this a risk for my app?', 'Ist das ein Risiko für meine App?'),
    t('Treat tool calls like any other input you do not trust. An agent can call a tool with the visitor’s rights, with any values and as often as it likes. So your server has to check permissions and input, as it should anyway. Also look at what each tool returns. The skill builds no tools for login, payment or permissions, and asks you separately for every tool that changes data on the server.',
      'Behandle Tool-Aufrufe wie jede andere Eingabe, der du nicht traust. Ein Agent kann ein Tool mit den Rechten des Besuchers aufrufen, mit beliebigen Werten und beliebig oft. Dein Server muss also Rechte und Eingaben prüfen, wie sonst auch. Sieh dir auch an, was jedes Tool zurückgibt. Der Skill baut keine Tools für Anmeldung, Zahlung oder Rechte und fragt dich bei jedem Tool einzeln, das Daten am Server ändert.')],
  [t('What happens in browsers without WebMCP?', 'Was passiert in Browsern ohne WebMCP?'),
    t('Nothing. The code looks for the API and stops if it is missing. The check script can open your pages without WebMCP and report script errors.',
      'Nichts. Der Code sucht die Schnittstelle und hört auf, wenn sie fehlt. Das Prüfskript kann deine Seiten auch ohne WebMCP öffnen und Skriptfehler melden.')],
  [t('What does it cost?', 'Was kostet es?'),
    t('The skill is free and open source under the MIT license. Your coding agent uses tokens as with any other task. In our two test runs that was about 65,000 tokens each.',
      'Der Skill ist kostenlos und Open Source unter der MIT-Lizenz. Dein Coding-Agent verbraucht Tokens wie bei jeder anderen Aufgabe. In unseren zwei Testläufen waren es je rund 65.000.')],
];

const body = (t, lang) => `<section class="hero"><div class="wrap">
  <div>
    <h1>${t('Add WebMCP to your web app', 'WebMCP für deine Web-App')}</h1>
    <p class="lead">${t(
    'webmcpify is a skill for Claude Code, Codex and other coding agents. It adds tools to your app that AI agents in the browser can call, instead of hunting for buttons. You approve every tool, and each one is tried in a real Chrome.',
    'webmcpify ist ein Skill für Claude Code, Codex und andere Coding-Agenten. Er baut Tools in deine App ein, die KI-Agenten im Browser aufrufen können, statt nach Knöpfen zu suchen. Du gibst jedes Tool frei, und jedes wird in einem echten Chrome ausprobiert.')}</p>
    ${command('npx skills add TueJon/webmcpify', t)}
    <p class="then">${t(
    'Run this in a terminal, then open your project in the agent and type <code>/webmcpify</code> (in Codex <code>$webmcpify</code>). Free, MIT. <a href="#status">Who can use the tools today?</a>',
    'Im Terminal ausführen, dann dein Projekt im Agenten öffnen und <code>/webmcpify</code> eingeben (in Codex <code>$webmcpify</code>). Kostenlos, MIT. <a href="#status">Wer kann die Tools heute nutzen?</a>')}</p>
  </div>
  <figure class="demo">
    <pre><code><span class="d">// ${t('the agent calls', 'der Agent ruft auf')}</span>
add_task({ name: "Buy milk" })
<span class="d">// ${t('and gets back', 'und bekommt zurück')}</span>
{ task: { name: "Buy milk", … } }</code></pre>
    <img src="/img/todo.webp" width="1100" height="520" alt="${t('To-do list with the new entry “Buy milk” at the end', 'Aufgabenliste mit dem neuen Eintrag „Buy milk“ am Ende')}">
    <figcaption>${t(
    `Real call in Chrome 156. The app is ${outside('https://github.com/mdn/todo-react', 'MDN’s React tutorial')}, the tool was built with webmcpify.`,
    `Echter Aufruf in Chrome 156. Die App ist das ${outside('https://github.com/mdn/todo-react', 'React-Tutorial von MDN')}, das Tool wurde mit webmcpify gebaut.`)}</figcaption>
  </figure>
</div></section>

<section id="how"><div class="wrap">
  <h2>${t('How it works', 'So läuft es ab')}</h2>
  <ol class="steps">
    <li><h3>${t('Look', 'Ansehen')}</h3><p>${t('Your coding agent reads what your app can do.', 'Dein Coding-Agent liest, was deine App kann.')}</p></li>
    <li><h3>${t('Propose', 'Vorschlagen')}</h3><p>${t('You get a short table: what each tool does and what it changes.', 'Du bekommst eine kurze Tabelle: was jedes Tool tut und was es ändert.')}</p></li>
    <li class="you"><h3>${t('You approve', 'Du gibst frei')}</h3><p>${t('Nothing is built before that. Tools that change data on the server you approve one by one.', 'Vorher wird nichts gebaut. Tools, die Daten am Server ändern, gibst du einzeln frei.')}</p></li>
    <li><h3>${t('Build', 'Bauen')}</h3><p>${t('Tools call the functions your buttons call. No package is added.', 'Tools rufen die Funktionen auf, die auch deine Knöpfe aufrufen. Kein Paket kommt dazu.')}</p></li>
    <li><h3>${t('Check', 'Prüfen')}</h3><p>${t('A script calls each tool in Chrome and looks at the page afterwards.', 'Ein Skript ruft jedes Tool in Chrome auf und sieht danach auf der Seite nach.')}</p></li>
  </ol>
</div></section>

<section id="status"><div class="wrap">
  <h2>${t('WebMCP is early. This is where it stands.', 'WebMCP ist jung. So ist der Stand.')}</h2>
  <p>${t(`Checked on ${DATE.en}.`, `Geprüft am ${DATE.de}.`)}</p>
  <div class="scroll"><table class="stack">
    <thead><tr><th scope="col">${t('Where', 'Wo')}</th><th scope="col">${t('Today', 'Heute')}</th><th scope="col">${t('Details', 'Details')}</th></tr></thead>
    <tbody>${SUPPORT.map((row) => `
      <tr><th scope="row">${row.name}</th><td><span class="state ${row.state}">${t(...STATE[row.state])}</span></td><td>${row[lang]} ${outside(row.link, t('Source', 'Quelle'))}</td></tr>`).join('')}
    </tbody>
  </table></div>
  <p class="count">${t(
    'Out of 20 million page loads in Chrome, about <strong>190,000</strong> register a tool. About <strong>one</strong> calls one.',
    'Von 20 Millionen Seitenaufrufen in Chrome melden rund <strong>190.000</strong> ein Tool an. Aufgerufen wird es bei etwa <strong>einem</strong>.')}
    <small>${t(
    `Chrome’s own counters of 24 December 2026: ${outside(LINKS.registered, '0.96 % register')}, ${outside(LINKS.executed, '0.000005 % call')}. They count calls through the page’s interface. Agents built into a browser may be missing.`,
    `Chromes eigene Zähler vom 24. Dezember 2026: ${outside(LINKS.registered, '0,96 % melden an')}, ${outside(LINKS.executed, '0,000005 % rufen auf')}. Gezählt werden Aufrufe über die Schnittstelle der Seite. In Browser eingebaute Agenten können fehlen.`)}</small></p>
  <div class="two">
    <div><h3>${t('Worth it now', 'Lohnt sich jetzt')}</h3><p>${t(
    'If your app has actions people repeat and you want to be ready when Chrome switches WebMCP on. The change is small, and visitors without WebMCP notice nothing.',
    'Wenn Leute in deiner App immer wieder dasselbe tun und du bereit sein willst, sobald Chrome WebMCP einschaltet. Die Änderung ist klein, und wer kein WebMCP hat, merkt nichts davon.')}</p></div>
    <div><h3>${t('Not worth it yet', 'Lohnt sich noch nicht')}</h3><p>${t(
    `If you expect visitors or sales from it. Until Chrome ships it, visitors with Chrome only have your tools if your site sends a ${outside(LINKS.trial, 'trial token')}.`,
    `Wenn du dir davon Besucher oder Umsatz erwartest. Bis Chrome es ausliefert, haben Besucher mit Chrome deine Tools nur, wenn deine Seite ein ${outside(LINKS.trial, 'Token für die Testphase')} mitschickt.`)}</p></div>
  </div>
</div></section>

<section id="proof"><div class="wrap">
  <h2>${t('Tried on two apps we did not write', 'Ausprobiert an zwei fremden Apps')}</h2>
  <p>${t(
    'A coding agent got the skill and an app it did not know. All eight tools it built passed their checks in Chrome 156 and 159 and in a test build of Chrome 162 with the new API switched on.',
    'Ein Coding-Agent bekam den Skill und eine App, die er nicht kannte. Alle acht Tools, die er gebaut hat, haben ihre Prüfungen bestanden: in Chrome 156 und 159 und in einer Testversion von Chrome 162 mit eingeschalteter neuer Schnittstelle.')}</p>
  <div class="scroll"><table class="stack">
    <thead><tr><th scope="col">App</th><th scope="col">Tools</th><th scope="col">${t('Left out', 'Weggelassen')}</th><th scope="col">${t('Changed', 'Geändert')}</th><th scope="col">${t('Time', 'Dauer')}</th></tr></thead>
    <tbody>
      <tr><th scope="row">${t('To-do list, React', 'Aufgabenliste, React')}</th>
        <td data-label="Tools"><code>show_tasks</code>, <code>add_task</code>, <code>set_task_completed</code>, <code>rename_task</code></td>
        <td data-label="${t('Left out', 'Weggelassen')}">${t('Deleting, because the app cannot undo it', 'Löschen, weil die App es nicht rückgängig machen kann')}</td>
        <td data-label="${t('Changed', 'Geändert')}">${t('11 lines added, 93 in a new file', '11 Zeilen dazu, 93 in neuer Datei')}</td><td class="nowrap" data-label="${t('Time', 'Dauer')}">${t('2 minutes', '2 Minuten')}</td></tr>
      <tr><th scope="row">Blog, Flask</th>
        <td data-label="Tools"><code>list_posts</code>, <code>create_post</code>, <code>update_post</code>, <code>delete_post</code></td>
        <td data-label="${t('Left out', 'Weggelassen')}">${t('Login and registration', 'Anmeldung und Registrierung')}</td>
        <td data-label="${t('Changed', 'Geändert')}">${t('18 lines added, 7 removed, 20 in a new file', '18 Zeilen dazu, 7 weg, 20 in neuer Datei')}</td><td class="nowrap" data-label="${t('Time', 'Dauer')}">${t('3 minutes', '3 Minuten')}</td></tr>
    </tbody>
  </table></div>
  <p style="margin-top:1.2rem;max-width:66ch">${t(
    `In the blog the agent only fills in the forms. Saving and deleting stay with the person. Each app also gets one copied file of about 110 lines and its checks. ${github('/tree/main/examples', 'Read the notes and see every changed line')}`,
    `Im Blog füllt der Agent die Formulare nur aus. Speichern und Löschen bleiben beim Menschen. Dazu kommen je App eine kopierte Datei mit rund 110 Zeilen und die Prüfungen. ${github('/tree/main/examples', 'Notizen lesen und jede geänderte Zeile ansehen')}`)}</p>
  <p class="muted" style="margin-top:.7rem;max-width:66ch">${t(
    'What this does not show: no AI agent has used the tools yet, only the check script. And two small apps say little about a large one.',
    'Was das nicht zeigt: Verwendet hat die Tools noch kein KI-Agent, nur das Prüfskript. Und zwei kleine Apps sagen wenig über eine große.')}</p>
</div></section>

<section id="limits"><div class="wrap">
  <h2>${t('What it leaves alone', 'Wovon es die Finger lässt')}</h2>
  <ul class="limits">
    <li>${t('Login, sign-up, payment, billing and permissions get no tools.', 'Für Anmeldung, Registrierung, Zahlung, Abrechnung und Rechte gibt es keine Tools.')}</li>
    <li>${t('Nothing is deleted for good unless a person presses the button.', 'Endgültig gelöscht wird nur, wenn ein Mensch den Knopf drückt.')}</li>
    <li>${t('Your server keeps checking everything. Tools take the same way as your interface.', 'Dein Server prüft weiter alles. Tools gehen denselben Weg wie deine Oberfläche.')}</li>
    <li>${t('No clean-ups on the side, no new packages, no commits without your word.', 'Kein Aufräumen nebenbei, keine neuen Pakete, keine Commits ohne dein Wort.')}</li>
  </ul>
  <p class="muted" style="margin-top:1.1rem;max-width:66ch">${t('These are instructions to a coding agent, not a lock. Read the changes before you publish them.', 'Das sind Anweisungen an einen Coding-Agenten, keine Sperre. Lies die Änderungen, bevor du sie veröffentlichst.')}</p>
</div></section>

<section id="install"><div class="wrap">
  <h2>${t('Install', 'Installieren')}</h2>
  <form class="pick" id="install-picker" toolname="show_install_command" tooldescription="${t('Shows the commands for one way to install webmcpify on this page.', 'Zeigt auf dieser Seite die Befehle für einen Weg, webmcpify zu installieren.')}" toolautosubmit>
    <div class="bar">
      <label for="route">${t('For', 'Für')}</label>
      <select id="route" name="route" required toolparamdescription="${t('npx for all agents that load skills, plugin for Claude Code only', 'npx für alle Agenten, die Skills laden, plugin nur für Claude Code')}">
        ${Object.entries(INSTALL).map(([key, { label }]) => `<option value="${key}">${label[lang]}</option>`).join('\n        ')}
      </select>
      <noscript><style>#install-picker .bar{display:none}</style></noscript>
      <button class="btn" type="button" data-copy="">${t('Copy', 'Kopieren')}</button>
    </div>
    <pre>${Object.entries(INSTALL).map(([key, { commands }]) => `<code data-route="${key}">${esc(commands.join('\n'))}\n</code>`).join('')}</pre>
  </form>
  <p style="margin-top:1rem;max-width:64ch">${t(
    `Then open your app’s repository in the coding agent and type <code>/webmcpify</code>. With <code>/webmcpify plan</code> you only get the proposal. <a href="/webmcp-agent-skill/">Read the guide</a>`,
    `Dann das Repository deiner App im Coding-Agenten öffnen und <code>/webmcpify</code> eingeben. Mit <code>/webmcpify plan</code> bekommst du nur den Vorschlag. <a href="/de/webmcp-agent-skill/">Zur Anleitung</a>`)}</p>
</div></section>

<section id="faq"><div class="wrap">
  <h2>${t('Questions', 'Fragen')}</h2>
  ${faq(t).map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>`;

export const home = {
  path: '/',
  modified: CHECKED,
  meta: (t) => ({
    title: t('webmcpify: add WebMCP to your web app', 'webmcpify: WebMCP für deine Web-App'),
    description: t(
      'A WebMCP agent skill for Claude Code, Codex, Cursor and others. It proposes tools for your web app, builds the ones you approve and calls each in a real Chrome.',
      'Ein WebMCP-Agent-Skill für Claude Code, Codex, Cursor und andere. Er schlägt Tools für deine Web-App vor, baut die freigegebenen und prüft jedes in Chrome.'),
    data: [{
      '@type': 'SoftwareApplication', name: 'webmcpify', url: t('https://webmcpify.at/', 'https://webmcpify.at/de/'), inLanguage: t('en', 'de'), softwareVersion: VERSION,
      description: t('Agent skill that adds WebMCP tools to an existing web app.', 'Agent-Skill, der einer bestehenden Web-App WebMCP-Tools hinzufügt.'),
      applicationCategory: 'DeveloperApplication', softwareRequirements: t('A coding agent that loads skills. Node 22 and Chrome for the checks.', 'Ein Coding-Agent, der Skills lädt. Node 22 und Chrome für die Prüfungen.'), license: 'https://opensource.org/license/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      author: { '@type': 'Person', name: 'Jonas Tüchler', url: 'https://jonastuechler.at' },
      publisher: { '@type': 'Organization', name: 'TWB-Digital OG', url: 'https://twb-digital.at' }, sameAs: [REPO],
    }],
  }),
  body,
};
