/** Copy buttons and the install picker. Without JavaScript all commands are visible. */
const german = document.documentElement.lang === 'de';

for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
      getSelection().selectAllChildren(button.closest('.cmd, .pick').querySelector('code:not([hidden])'));
      return;
    }
    button.textContent = german ? 'Kopiert' : 'Copied';
    document.querySelector('#announcement').textContent = button.textContent;
    window.dispatchEvent(new CustomEvent('webmcpify:install-copy'));
    setTimeout(() => { button.textContent = label; document.querySelector('#announcement').textContent = ''; }, 1800);
  });
}

const picker = document.querySelector('#install-picker');
if (picker) {
  const routes = [...picker.querySelectorAll('[data-route]')];
  const show = () => {
    const chosen = routes.find((route) => route.dataset.route === picker.elements.route.value);
    for (const route of routes) route.hidden = route !== chosen;
    const commands = chosen.textContent.trim();
    picker.querySelector('[data-copy]').dataset.copy = commands;
    return commands;
  };
  picker.classList.add('ready');
  picker.elements.route.addEventListener('change', show);
  picker.addEventListener('submit', (event) => {
    event.preventDefault();
    const commands = show();
    if (event.agentInvoked) event.respondWith(Promise.resolve({ shown: commands.split('\n') }));
  });
  show();
}
