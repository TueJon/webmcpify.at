import assert from 'node:assert/strict';

const install = async ({ call, fails }) => {
  assert.deepEqual((await call({ route: 'npx' })).commands, ['npx skills add TueJon/webmcpify']);
  assert.equal((await call({ route: 'plugin' })).commands.length, 2);
  assert.match(await fails({ route: 'git' }), /npx, plugin/);
};

export default {
  url: 'http://localhost:8000',
  tools: {
    get_install_command: { at: '/webmcp-agent-skill/', check: install },
    get_webmcp_support: {
      at: '/de/docs/site-tools/',
      async check({ call, fails }) {
        const { checked, support } = await call();
        assert.match(checked, /^\d{4}-\d\d-\d\d$/);
        assert(support.some(({ name, source }) => name === 'Chrome' && source.startsWith('https://')));
        assert.match(await fails({ browser: 'Chrome' }), /not a parameter/);
      },
    },
    show_install_command: {
      at: '/de/',
      async check({ call, page }) {
        assert.match(await page.text('#install-picker pre'), /npx skills add/);
        assert.equal((await call({ route: 'plugin' })).shown.length, 2);
        const shown = await page.text('#install-picker pre');
        assert.match(shown, /plugin install webmcpify@webmcpify/);
        assert.doesNotMatch(shown, /npx skills add/);

        // The copy buttons only announce something and change nothing else.
        const status = await page.text('#status');
        await page.click('.hero [data-copy]');
        await page.waitFor(() => document.querySelector('#announcement').textContent === 'Kopiert' || getSelection().toString());
        assert.equal(await page.text('#status'), status);
      },
    },
  },
};
