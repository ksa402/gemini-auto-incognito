/**
 * Gemini Auto Incognito: toolbar popup logic.
 */

document.addEventListener('DOMContentLoaded', () => {
  const statusText = document.getElementById('status-text');
  const returnNormalBtn = document.getElementById('return-normal-btn');
  const enableIncognitoBtn = document.getElementById('enable-incognito-btn');
  const autoToggle = document.getElementById('auto-incognito-toggle');

  // Load saved autoIncognito setting
  chrome.storage.local.get(['autoIncognito'], (res) => {
    autoToggle.checked = typeof res.autoIncognito === 'boolean' ? res.autoIncognito : true;
  });

  autoToggle.addEventListener('change', () => {
    chrome.storage.local.set({ autoIncognito: autoToggle.checked });
  });

  function renderState(state) {
    if (!state) {
      statusText.textContent = 'افتح صفحة Gemini للتحكم بالوضع';
      statusText.className = 'status-text inactive';
      returnNormalBtn.style.display = 'none';
      enableIncognitoBtn.style.display = 'flex';
      enableIncognitoBtn.textContent = '🌐 فتح Gemini بالوضع الخفي';
      enableIncognitoBtn.onclick = () => {
        chrome.tabs.create({ url: 'https://gemini.google.com/app' });
      };
      return;
    }

    if (state.isIncognito) {
      statusText.textContent = 'الوضع الخفي (محادثة مؤقتة) مفعّل';
      statusText.className = 'status-text';
      returnNormalBtn.style.display = 'flex';
      enableIncognitoBtn.style.display = 'none';
    } else {
      statusText.textContent = 'الوضع العادي مفعّل حالياً';
      statusText.className = 'status-text normal';
      returnNormalBtn.style.display = 'none';
      enableIncognitoBtn.style.display = 'flex';
      enableIncognitoBtn.textContent = '🕵️ تفعيل الوضع الخفي الآن';
      enableIncognitoBtn.onclick = () => switchMode(true);
    }
  }

  function queryActiveTab() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.url || !tab.url.startsWith('https://gemini.google.com')) {
        renderState(null);
        return;
      }
      chrome.tabs.sendMessage(tab.id, { type: 'GET_STATE' }, (response) => {
        if (chrome.runtime.lastError || !response) {
          renderState(null);
          return;
        }
        renderState(response);
      });
    });
  }

  function switchMode(incognito) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.id) return;
      chrome.tabs.sendMessage(tab.id, { type: 'SET_MODE', incognito }, (response) => {
        if (!chrome.runtime.lastError && response) {
          renderState(response);
        }
      });
    });
  }

  returnNormalBtn.addEventListener('click', () => {
    switchMode(false);
  });

  queryActiveTab();
});
