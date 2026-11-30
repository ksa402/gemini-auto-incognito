/**
 * Gemini Auto Incognito: content script.
 */

(() => {
  'use strict';

  let autoIncognito = true;
  let manualNormalOverride = false;
  let isMinimized = false;
  let autoActivatedForCurrentUrl = false;
  let isClicking = false;
  let lastPath = location.pathname;

  let renderedState = {
    active: null,
    minimized: null,
  };

  let uiRefs = null;

  const WORDS = {
    ar: {
      incognito: 'الوضع الخفي مفعّل',
      normal: 'الوضع العادي',
      toNormal: 'الرجوع للوضع العادي',
      toIncognito: 'تفعيل الوضع الخفي',
      minimise: 'تصغير',
      expand: 'تكبير',
    },
    en: {
      incognito: 'Incognito mode is on',
      normal: 'Normal mode',
      toNormal: 'Back to normal',
      toIncognito: 'Go incognito',
      minimise: 'Minimise',
      expand: 'Expand',
    },
  };
  // the language picked in the popup, otherwise the browser's
  let language = (chrome.i18n?.getUILanguage?.() || navigator.language || '').startsWith('ar') ? 'ar' : 'en';

  // Load saved preferences
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(['autoIncognito', 'miniPopupMinimized', 'uiLang'], (res) => {
      if (WORDS[res.uiLang]) language = res.uiLang;
      if (typeof res.autoIncognito === 'boolean') {
        autoIncognito = res.autoIncognito;
      }
      if (typeof res.miniPopupMinimized === 'boolean') {
        isMinimized = res.miniPopupMinimized;
      }
      updateMiniPopupUI(true);
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local') {
        if (WORDS[changes.uiLang?.newValue]) {
          language = changes.uiLang.newValue;
          updateMiniPopupUI(true);
        }
        if (changes.autoIncognito) {
          autoIncognito = changes.autoIncognito.newValue;
          if (autoIncognito && !manualNormalOverride) {
            autoActivatedForCurrentUrl = false;
          }
        }
        if (changes.miniPopupMinimized) {
          isMinimized = changes.miniPopupMinimized.newValue;
          updateMiniPopupUI(true);
        }
      }
    });
  }

  function isTargetEntryUrl() {
    const path = location.pathname.replace(/\/+$/, '');
    return path === '' || path === '/app';
  }

  function isGeminiReady() {
    if (document.readyState !== 'complete') return false;
    const inputReady = document.querySelector('.input-area.children-ready, rich-textarea .ql-editor');
    return !!inputReady;
  }

  function isTempChatActive() {
    if (document.querySelector('chat-window.is-temporary-chat')) return true;
    if (document.querySelector('temp-chat-button .temp-chat-on, .temp-chat-button.temp-chat-on')) return true;
    if (
      document.querySelector(
        'temp-chat-button mat-icon[data-mat-icon-name="close"], temp-chat-button mat-icon[fonticon="close"]',
      )
    )
      return true;
    if (document.querySelector('zero-state-v2 .temporary-chat-card, .temporary-chat-card-container'))
      return true;
    return false;
  }

  function findTempChatButton() {
    const selectors = [
      '[data-test-id="temp-chat-button-container"] temp-chat-button button',
      'temp-chat-button button',
      'gem-icon-button.temp-chat-button button',
      'button[jslog*="274589"]',
      'button[aria-label="محادثة مؤقتة"]',
      'button[aria-label*="Temporary chat" i]',
    ];

    for (const sel of selectors) {
      const els = document.querySelectorAll(sel);
      for (const btn of els) {
        const rect = btn.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && !btn.disabled) {
          return btn;
        }
      }
    }
    return null;
  }

  function setChatMode(targetIncognito, isManual = false) {
    if (isManual) {
      manualNormalOverride = !targetIncognito;
      autoActivatedForCurrentUrl = true;
    }

    const currentlyIncognito = isTempChatActive();
    if (currentlyIncognito === targetIncognito) {
      updateMiniPopupUI(true);
      return true;
    }

    const btn = findTempChatButton();
    if (btn) {
      btn.click();
      setTimeout(() => updateMiniPopupUI(true), 300);
      setTimeout(() => updateMiniPopupUI(true), 700);
      return true;
    }
    return false;
  }

  function tryAutoActivateIncognito() {
    if (!autoIncognito || manualNormalOverride || autoActivatedForCurrentUrl || isClicking) return;
    if (!isTargetEntryUrl()) return;
    if (!isGeminiReady()) return;

    if (isTempChatActive()) {
      autoActivatedForCurrentUrl = true;
      updateMiniPopupUI();
      return;
    }

    const btn = findTempChatButton();
    if (!btn) return;

    const closeIcon = btn.querySelector('mat-icon[data-mat-icon-name="close"], mat-icon[fonticon="close"]');
    if (!closeIcon) {
      isClicking = true;
      setTimeout(() => {
        if (!manualNormalOverride && !isTempChatActive() && isTargetEntryUrl()) {
          const currentBtn = findTempChatButton();
          if (currentBtn) {
            autoActivatedForCurrentUrl = true;
            currentBtn.click();
          }
        }
        isClicking = false;
        setTimeout(() => updateMiniPopupUI(true), 350);
      }, 400);
    }
  }

  // Respect user's manual click on Gemini's native temp-chat button
  document.addEventListener(
    'click',
    (e) => {
      if (!e.isTrusted) return;
      const tempBtn =
        e.target.closest && e.target.closest('temp-chat-button, [data-test-id="temp-chat-button-container"]');
      if (tempBtn) {
        manualNormalOverride = isTempChatActive();
        autoActivatedForCurrentUrl = true;
        setTimeout(() => updateMiniPopupUI(true), 300);
      }
    },
    true,
  );

  /**
   * Builds the floating Mini-Popup using safe DOM APIs (no innerHTML, CSP/TrustedTypes compliant)
   */
  function ensureMiniPopup() {
    if (!document.body) return null;
    if (uiRefs && document.body.contains(uiRefs.container)) {
      return uiRefs;
    }

    const container = document.createElement('div');
    container.id = 'gemini-incognito-mini-popup';

    const card = document.createElement('div');
    card.className = 'gimp-card';

    const status = document.createElement('div');
    status.className = 'gimp-status';

    const dot = document.createElement('span');
    dot.className = 'gimp-dot';

    const label = document.createElement('span');
    label.className = 'gimp-label';

    status.appendChild(dot);
    status.appendChild(label);

    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'gimp-action-btn';

    const minimizeBtn = document.createElement('button');
    minimizeBtn.type = 'button';
    minimizeBtn.className = 'gimp-minimize-btn';

    card.appendChild(status);
    card.appendChild(actionBtn);
    card.appendChild(minimizeBtn);
    container.appendChild(card);

    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const active = isTempChatActive();
      setChatMode(!active, true);
    });

    minimizeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      isMinimized = !isMinimized;
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ miniPopupMinimized: isMinimized });
      }
      updateMiniPopupUI(true);
    });

    document.body.appendChild(container);
    uiRefs = { container, label, actionBtn, minimizeBtn };
    return uiRefs;
  }

  function updateMiniPopupUI(force = false) {
    const refs = ensureMiniPopup();
    if (!refs) return;

    const active = isTempChatActive();
    if (!force && renderedState.active === active && renderedState.minimized === isMinimized) {
      return;
    }

    renderedState.active = active;
    renderedState.minimized = isMinimized;

    refs.container.classList.toggle('is-incognito', active);
    refs.container.classList.toggle('is-minimized', isMinimized);

    const words = WORDS[language];
    refs.container.dir = language === 'ar' ? 'rtl' : 'ltr';
    refs.container.lang = language;
    refs.label.textContent = active ? words.incognito : words.normal;
    refs.actionBtn.textContent = active ? words.toNormal : words.toIncognito;
    // minimised, only the status dot remains and pressing it brings the rest back
    refs.minimizeBtn.textContent = isMinimized ? '' : '–';
    refs.minimizeBtn.title = isMinimized ? `${refs.label.textContent} (${words.expand})` : words.minimise;
    refs.minimizeBtn.setAttribute('aria-label', refs.minimizeBtn.title);
  }

  function tick() {
    if (location.pathname !== lastPath) {
      lastPath = location.pathname;
      if (isTargetEntryUrl() && !manualNormalOverride) {
        autoActivatedForCurrentUrl = false;
      }
    }
    tryAutoActivateIncognito();
    updateMiniPopupUI();
  }

  setInterval(tick, 800);

  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
      if (msg.type === 'GET_STATE') {
        sendResponse({
          isIncognito: isTempChatActive(),
          autoIncognito,
          manualNormalOverride,
          hasButton: !!findTempChatButton(),
        });
        return true;
      }
      if (msg.type === 'SET_MODE') {
        const ok = setChatMode(!!msg.incognito, true);
        setTimeout(() => {
          sendResponse({
            ok,
            isIncognito: isTempChatActive(),
            autoIncognito,
            manualNormalOverride,
          });
        }, 300);
        return true;
      }
    });
  }
})();
