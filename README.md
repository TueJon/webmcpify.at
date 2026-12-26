# webmcpify.at

Landing page for [webmcpify](https://github.com/TueJon/webmcpify) — an agent skill that
makes existing web apps agent-ready via [WebMCP](https://webmachinelearning.github.io/webmcp/)
(`document.modelContext`), with a human approval gate and real-browser verification of
every exposed tool.

This repository contains the static site: plain HTML, CSS and JavaScript, written by one
script without dependencies.

| Path | Purpose |
|---|---|
| `/` · `/de/` | Start page |
| `/webmcp-agent-skill/` · `/de/webmcp-agent-skill/` | Guide |
| `/docs/site-tools/` · `/de/docs/site-tools/` | WebMCP tools in ChatGPT |
| `/docs/` | Forwards to the guide |
| `/imprint.html` · `/privacy.html` | Legal pages in both languages (`noindex`) |

Production: https://webmcpify.at

## Development

Edit `src/`, then run

```sh
node build.mjs
node --test 'tests/*.test.mjs'
```

and commit the result. The generated files are `index.html` in every folder, `llms.txt`,
`sitemap.xml`, `webmcp/facts.js` and `.well-known/webmcp.json`.

**Claims about WebMCP live in `src/facts.mjs`**, with a date and a source each. Check them there
when something changes, and move the date only after checking all of them. The page states test results: they come
from [`examples/`](https://github.com/TueJon/webmcpify/tree/main/examples) in the skill.

`webmcp/webmcpify.js` is a copy of the skill's `templates/webmcpify.js`.

## The site's own tools

Two tools are registered in JavaScript (`webmcp/tools.js`), a third is the install form on the start
page. Check them in a real Chrome with the skill's script:

```sh
python3 -m http.server 8000 &
node ../webmcpify/skills/webmcpify/scripts/check.mjs tests/webmcp.check.mjs --url http://localhost:8000
```

Visitors without an origin trial token or a browser with WebMCP do not have these tools.

## Measurement

Google Analytics 4 runs only after consent: [`ANALYTICS.md`](ANALYTICS.md),
[`docs/LEGAL_COMPLIANCE_PLAN.md`](docs/LEGAL_COMPLIANCE_PLAN.md).

## Deploy

Pull requests run the tests. A merge to `main` deploys and checks the public addresses.
