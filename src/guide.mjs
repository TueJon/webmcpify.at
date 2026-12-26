import { CHECKED, DATE, LINKS, VERSION } from './facts.mjs';
import { command, esc, github, outside } from './layout.mjs';

const TOOL = `registerTools([{
  name: 'search_orders',
  naturalLanguageProperties: {
    description: 'Filters the order list by customer name or order number.',
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', description: 'Name or number' } },
      required: ['query'],
    },
    outputSchema: {},
    annotations: { effectHint: 'modifies', outputTrustHint: 'untrusted' },
  },
  async execute({ query }) {
    const orders = await searchOrders(query);   // ${'your existing function'}
    return { count: orders.length, orders: orders.slice(0, 10) };
  },
}]);`;

const FORM = `<form action="/contact" method="post"
      toolname="write_message"
      tooldescription="Fills in the contact form. The user sends it.">
  <input name="email" type="email" required
         toolparamdescription="Address for the reply">
  <button>Send</button>
</form>`;

const RUN = `Chrome/162.0.8240.0, window.toolManager, 2026-12-26
✓ show_tasks  /  400 ms
✓ add_task  /  305 ms
✓ set_task_completed  /  352 ms
✓ rename_task  /  248 ms
4 tools checked`;

const code = (text) => `<pre class="code"><code>${esc(text)}</code></pre>`;

const body = (t, lang) => `<div class="text">
<h1>${t('The WebMCP agent skill: a guide', 'Der WebMCP-Agent-Skill: eine Anleitung')}</h1>
<p class="lead">${t(
  'webmcpify teaches your coding agent, such as Claude Code or Codex, to add WebMCP to a web app you already have. This page shows how to install it, what it asks you and what it leaves in your code.',
  'webmcpify bringt deinem Coding-Agenten, zum Beispiel Claude Code oder Codex, bei, WebMCP in eine bestehende Web-App einzubauen. Hier steht, wie du es installierst, was es dich fragt und was danach in deinem Code steht.')}</p>

<h2 id="claude-codex">${t('Do Claude and Codex support WebMCP?', 'Können Claude und Codex WebMCP?')}</h2>
<p>${t(
  'There are two sides. <b>Building tools:</b> Claude Code and Codex can, that is what this skill is for. <b>Calling tools</b> on a page is up to the browser or agent the visitor uses.',
  'Es gibt zwei Seiten. <b>Tools bauen:</b> Das können Claude Code und Codex, dafür ist dieser Skill da. <b>Tools aufrufen</b> ist Sache des Browsers oder Agenten, den der Besucher verwendet.')}</p>
<p>${t(
  `<b>Codex</b> can call them in the built-in browser of the ChatGPT desktop app, <a href="/docs/site-tools/">according to OpenAI</a>. <b>Claude</b> was not on the ${outside(LINKS.clients, 'list kept by the WebMCP group')} on ${DATE.en}. The list also names Opera AI, and Brave for January 2027.`,
  `<b>Codex</b> kann sie im eingebauten Browser der ChatGPT-Desktop-App aufrufen, <a href="/de/docs/site-tools/">sagt OpenAI</a>. <b>Claude</b> stand am ${DATE.de} nicht auf der ${outside(LINKS.clients, 'Liste der WebMCP-Gruppe')}. Dort stehen auch Opera AI und, für Jänner 2027, Brave.`)}</p>

<h2 id="install">${t('Install', 'Installieren')}</h2>
<p>${t('For Claude Code, Codex, Cursor, opencode, GitHub Copilot and other agents that load skills:', 'Für Claude Code, Codex, Cursor, opencode, GitHub Copilot und andere Agenten, die Skills laden:')}</p>
${command('npx skills add TueJon/webmcpify', t)}
<p>${t('In Claude Code it also works as a plugin:', 'In Claude Code geht es auch als Plugin:')}</p>
${command('/plugin marketplace add TueJon/webmcpify', t)}
${command('/plugin install webmcpify@webmcpify', t)}
<p>${t(
  `Or copy the folder ${github('/tree/main/skills/webmcpify', '<code>skills/webmcpify</code>')} to your agent’s skills directory. To check the tools you need Node 22 and Chrome.`,
  `Oder den Ordner ${github('/tree/main/skills/webmcpify', '<code>skills/webmcpify</code>')} in das Skill-Verzeichnis deines Agenten kopieren. Zum Prüfen der Tools brauchst du Node 22 und Chrome.`)}</p>

<h2 id="run">${t('Run it', 'Starten')}</h2>
<p>${t('Open your app’s repository in the coding agent and type one of these. In Codex, write <code>$webmcpify</code> instead. Elsewhere “use webmcpify on this app” works too.', 'Öffne das Repository deiner App im Coding-Agenten und gib eines davon ein. In Codex schreibst du stattdessen <code>$webmcpify</code>. Sonst geht auch „verwende webmcpify für diese App“.')}</p>
<ul>
  <li><code>/webmcpify</code> ${t('does everything and stops once to ask you.', 'macht alles und hält einmal an, um dich zu fragen.')}</li>
  <li><code>/webmcpify plan</code> ${t('only makes the proposal and changes no code.', 'macht nur den Vorschlag und ändert keinen Code.')}</li>
  <li><code>/webmcpify check</code> ${t('calls the existing tools again and repairs what fails.', 'ruft die vorhandenen Tools noch einmal auf und repariert, was nicht klappt.')}</li>
</ul>
<p>${t('You can add what to cover, for example “only the search”.', 'Du kannst dazusagen, worum es gehen soll, zum Beispiel „nur die Suche“.')}</p>

<h2 id="approve">${t('What you approve', 'Was du freigibst')}</h2>
<p>${t('The agent shows you a table like this one and says what it left out:', 'Der Agent zeigt dir eine Tabelle wie diese und sagt, was er weggelassen hat:')}</p>
<div class="scroll"><table class="stack">
  <thead><tr><th scope="col">Tool</th><th scope="col">${t('What it does', 'Was es tut')}</th><th scope="col">${t('Changes', 'Ändert')}</th></tr></thead>
  <tbody>
    <tr><th scope="row"><code>list_posts</code></th><td>${t('Returns the posts on the front page', 'Liefert die Beiträge der Startseite')}</td><td data-label="${t('Changes', 'Ändert')}">${t('nothing', 'nichts')}</td></tr>
    <tr><th scope="row"><code>create_post</code></th><td>${t('Fills in the form, the person presses Save', 'Füllt das Formular aus, der Mensch drückt Speichern')}</td><td data-label="${t('Changes', 'Ändert')}">${t('<b>the server</b>, once the person saves', '<b>den Server</b>, sobald der Mensch speichert')}</td></tr>
  </tbody>
</table></div>
<p>${t(
  'Tools that change data on the server you approve one by one. The table stays in your repository as <code>WEBMCP.md</code>, with your approvals and with the date and Chrome version of the last check.',
  'Tools, die Daten am Server ändern, gibst du einzeln frei. Die Tabelle bleibt als <code>WEBMCP.md</code> in deinem Repository, mit deinen Freigaben und mit Datum und Chrome-Version der letzten Prüfung.')}</p>

<h2 id="code">${t('What ends up in your code', 'Was in deinem Code landet')}</h2>
<p>${t('A form becomes a tool through a few attributes. The agent fills it in, the person sends it:', 'Ein Formular wird durch ein paar Attribute zum Tool. Der Agent füllt es aus, der Mensch schickt es ab:')}</p>
${code(FORM)}
<p>${t('Everything else is registered in JavaScript and calls a function your interface already uses:', 'Alles andere wird in JavaScript angemeldet und ruft eine Funktion auf, die deine Oberfläche schon verwendet:')}</p>
${code(TOOL)}
<p>${t(
  `This is the shape of the current draft. ${github('/blob/main/skills/webmcpify/templates/webmcpify.ts', '<code>registerTools</code>')} comes from one small file that is copied into your app. It translates the tools for the Chrome versions people have today, checks the input, and does nothing where WebMCP is missing. Once all browsers you care about have the final API, you can register the tools directly and delete the file. Keep the input checks then.`,
  `Das ist die Form des aktuellen Entwurfs. ${github('/blob/main/skills/webmcpify/templates/webmcpify.ts', '<code>registerTools</code>')} kommt aus einer kleinen Datei, die in deine App kopiert wird. Sie übersetzt die Tools für die heute verbreiteten Chrome-Versionen, prüft die Eingaben und tut nichts, wo WebMCP fehlt. Sobald alle für dich wichtigen Browser die endgültige Schnittstelle haben, kannst du die Tools direkt anmelden und die Datei löschen. Die Eingabeprüfung behältst du dann selbst bei.`)}</p>

<h2 id="check">${t('How the tools are checked', 'Wie die Tools geprüft werden')}</h2>
<p>${t(
  'The coding agent writes a small file with checks. A script that comes with the skill opens your app in Chrome, calls each tool the way an AI agent would and looks at the page afterwards. It also tries a call the tool must refuse.',
  'Der Coding-Agent schreibt eine kleine Datei mit Prüfungen. Ein Skript, das beim Skill dabei ist, öffnet deine App in Chrome, ruft jedes Tool so auf wie ein KI-Agent und sieht danach auf der Seite nach. Es probiert auch einen Aufruf, den das Tool ablehnen muss.')}</p>
${code(RUN)}
<p>${t(
  `The checks work with the origin trial and with the coming API. ${github('/blob/main/skills/webmcpify/references/checking.md', 'How to write checks')}`,
  `Die Prüfungen laufen mit der Testphase und mit der kommenden Schnittstelle. ${github('/blob/main/skills/webmcpify/references/checking.md', 'So schreibt man Prüfungen')} (Englisch)`)}</p>

<h2 id="visitors">${t('Getting the tools to visitors', 'Damit Besucher die Tools haben')}</h2>
<p>${t(
  `<b>To try it yourself:</b> switch on <code>chrome://flags/#enable-webmcp-testing</code>, restart Chrome and open your app on <code>localhost</code>. The DevTools list your tools under Application, WebMCP, and can run them.`,
  `<b>Selbst ausprobieren:</b> <code>chrome://flags/#enable-webmcp-testing</code> einschalten, Chrome neu starten und deine App auf <code>localhost</code> öffnen. Die DevTools zeigen deine Tools unter Application, WebMCP, und können sie ausführen.`)}</p>
<p>${t(
  `<b>For visitors with Chrome:</b> until Chrome switches WebMCP on for everyone, your site needs a free token. Register its https address for the ${outside(LINKS.trial, 'origin trial')} and send the token with every page, as <code>Origin-Trial</code> header or as`,
  `<b>Für Besucher mit Chrome:</b> Bis Chrome WebMCP für alle einschaltet, braucht deine Seite ein kostenloses Token. Melde ihre https-Adresse beim ${outside(LINKS.trial, 'Origin Trial')} an und sende das Token mit jeder Seite, als Header <code>Origin-Trial</code> oder als`)}</p>
${code('<meta http-equiv="origin-trial" content="TOKEN">')}
<p>${t('Which browsers and agents take part is on the <a href="/#status">start page</a>.', 'Welche Browser und Agenten mitmachen, steht auf der <a href="/de/#status">Startseite</a>.')}</p>

<h2 id="old">${t('Coming from version 0.7', 'Umstieg von Version 0.7')}</h2>
<p>${t(
  `Install the skill again and run <code>/webmcpify</code>. It takes over your approved tools and converts them. The Workbench, the parity mode and the mutation journal are gone. ${github('/blob/main/skills/webmcpify/references/patterns.md#coming-from-version-07-or-older', 'What changes')}`,
  `Installiere den Skill neu und starte <code>/webmcpify</code>. Er übernimmt deine freigegebenen Tools und stellt sie um. Workbench, Paritätsmodus und Mutation Journal gibt es nicht mehr. ${github('/blob/main/skills/webmcpify/references/patterns.md#coming-from-version-07-or-older', 'Was sich ändert')} (Englisch)`)}</p>
<p class="muted small">${t('Written for version', 'Geschrieben für Version')} ${VERSION}, ${t(DATE.en, DATE.de)}. ${github('/releases', t('All versions', 'Alle Versionen'))}</p>
</div>`;

export const guide = {
  path: '/webmcp-agent-skill/',
  modified: CHECKED,
  meta: (t) => ({
    title: t('WebMCP agent skill for Claude Code & Codex | webmcpify', 'WebMCP-Agent-Skill für Claude Code & Codex | webmcpify'),
    description: t(
      'Install the skill, approve the proposed tools and have each one called in a real Chrome. Guide for Claude Code, Codex, Cursor and other coding agents.',
      'Skill installieren, vorgeschlagene Tools freigeben und jedes in Chrome aufrufen lassen. Anleitung für Claude Code, Codex, Cursor und andere Agenten.'),
  }),
  body,
};
