/**
 * Gemini Auto Incognito: toolbar popup logic.
 */

const WORDS = {
  ar: {
    title: 'الوضع الخفي لـ Gemini',
    purpose: 'يبدأ محادثة مؤقتة تلقائياً',
    auto: 'التفعيل التلقائي',
    autoHint: 'عند فتح Gemini',
    stateIncognito: 'الوضع الخفي مفعّل',
    stateNormal: 'الوضع العادي',
    stateAway: 'افتح Gemini للتحكم بالوضع',
    stateChecking: 'جارٍ التحقق…',
    toNormal: 'الرجوع للوضع العادي',
    toIncognito: 'تفعيل الوضع الخفي',
    open: 'فتح Gemini',
    failed: 'تعذّر التبديل. افتح محادثة جديدة ثم حاول',
  },
  en: {
    title: 'Gemini Auto Incognito',
    purpose: 'Starts a temporary chat automatically',
    auto: 'Turn on automatically',
    autoHint: 'When Gemini opens',
    stateIncognito: 'Incognito mode is on',
    stateNormal: 'Normal mode',
    stateAway: 'Open Gemini to control the mode',
    stateChecking: 'Checking…',
    toNormal: 'Back to normal mode',
    toIncognito: 'Turn on incognito mode',
    open: 'Open Gemini',
    failed: 'Could not switch. Start a new chat and try again',
  },
};

const GEMINI = 'https://gemini.google.com/';

document.addEventListener('DOMContentLoaded', async () => {
  const $ = (id) => document.getElementById(id);
  let tab = null;
  let stateKey = 'stateChecking';
  let failed = false;

  const ACTIONS = { stateIncognito: 'toNormal', stateNormal: 'toIncognito', stateAway: 'open' };

  function render() {
    $('state-text').textContent = UI.t(stateKey);
    $('state').dataset.state =
      stateKey === 'stateIncognito' ? 'on' : stateKey === 'stateNormal' ? 'warn' : 'idle';
    const action = ACTIONS[stateKey];
    $('action').hidden = !action;
    $('action').textContent = action ? UI.t(action) : '';
    $('message').textContent = failed ? UI.t('failed') : '';
    $('message').dataset.kind = failed ? 'error' : '';
  }

  function show(response) {
    stateKey = !response ? 'stateAway' : response.isIncognito ? 'stateIncognito' : 'stateNormal';
    render();
  }

  const ask = (message) => chrome.tabs.sendMessage(tab.id, message).catch(() => null);

  $('auto').addEventListener('change', (e) => chrome.storage.local.set({ autoIncognito: e.target.checked }));

  $('action').addEventListener('click', async () => {
    if (stateKey === 'stateAway') {
      chrome.tabs.create({ url: `${GEMINI}app` });
      window.close();
      return;
    }
    const wanted = stateKey === 'stateNormal';
    $('action').disabled = true;
    const response = await ask({ type: 'SET_MODE', incognito: wanted });
    $('action').disabled = false;
    failed = !response || response.isIncognito !== wanted;
    show(response);
  });

  const stored = await chrome.storage.local.get({ autoIncognito: true });
  $('auto').checked = stored.autoIncognito;
  UI.start(WORDS, render);

  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  show(tab?.url?.startsWith(GEMINI) ? await ask({ type: 'GET_STATE' }) : null);
});
