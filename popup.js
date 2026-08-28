/**
 * Temu Yerel Ürün Gizleyici - Popup Script (i18n Destekli)
 */

document.addEventListener('DOMContentLoaded', () => {
  const toggleHideLocal = document.getElementById('toggle-hide-local');
  const toggleFloatingWidget = document.getElementById('toggle-floating-widget');
  const selectLanguage = document.getElementById('select-language');
  const statusPill = document.getElementById('status-pill');
  const hiddenCountElem = document.getElementById('hidden-count');
  const devLink = document.getElementById('dev-link');

  let currentLang = 'auto';
  let isHideLocalEnabled = true;

  // Çevirileri arayüze uygula
  function applyTranslations() {
    const lang = currentLang;
    
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && window.TLH_I18N) {
        el.textContent = window.TLH_I18N.t(key, lang);
      }
    });

    updateStatusUI(isHideLocalEnabled);
  }

  function updateStatusUI(isActive) {
    if (!window.TLH_I18N) return;
    if (isActive) {
      statusPill.textContent = window.TLH_I18N.t('active', currentLang);
      statusPill.className = 'status-pill active';
    } else {
      statusPill.textContent = window.TLH_I18N.t('disabled', currentLang);
      statusPill.className = 'status-pill';
    }
  }

  // Kayıtlı ayarları oku
  chrome.storage.local.get({
    hideLocal: true,
    showWidget: true,
    hiddenCount: 0,
    language: 'auto'
  }, (items) => {
    isHideLocalEnabled = items.hideLocal;
    toggleHideLocal.checked = items.hideLocal;
    toggleFloatingWidget.checked = items.showWidget;
    hiddenCountElem.textContent = items.hiddenCount || 0;
    currentLang = items.language || 'auto';
    if (selectLanguage) selectLanguage.value = currentLang;

    applyTranslations();
  });

  // Storage değişikliklerini canlı izle
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local') {
      if (changes.hiddenCount !== undefined) {
        hiddenCountElem.textContent = changes.hiddenCount.newValue;
      }
      if (changes.hideLocal !== undefined) {
        isHideLocalEnabled = changes.hideLocal.newValue;
        toggleHideLocal.checked = isHideLocalEnabled;
        updateStatusUI(isHideLocalEnabled);
      }
      if (changes.language !== undefined) {
        currentLang = changes.language.newValue;
        if (selectLanguage) selectLanguage.value = currentLang;
        applyTranslations();
      }
    }
  });

  // Aktif sekmedeki Temu sayfasından güncel istatistiği al
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].id) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
        if (chrome.runtime.lastError) return;
        if (response) {
          hiddenCountElem.textContent = response.count || '0';
          if (response.hideLocal !== undefined) {
            isHideLocalEnabled = response.hideLocal;
            toggleHideLocal.checked = response.hideLocal;
            updateStatusUI(response.hideLocal);
          }
        }
      });
    }
  });

  // Yerel gizleme toggle olayı
  toggleHideLocal.addEventListener('change', (e) => {
    isHideLocalEnabled = e.target.checked;
    chrome.storage.local.set({ hideLocal: isHideLocalEnabled });
    updateStatusUI(isHideLocalEnabled);

    // Aktif sekmeye haber ver
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0] && tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'toggleHideLocal',
          value: isHideLocalEnabled
        }, (response) => {
          if (response && response.count !== undefined) {
            hiddenCountElem.textContent = response.count;
          }
        });
      }
    });
  });

  // Yüzen buton toggle olayı
  toggleFloatingWidget.addEventListener('change', (e) => {
    const isShowWidget = e.target.checked;
    chrome.storage.local.set({ showWidget: isShowWidget });
  });

  // Dil seçimi olayı
  if (selectLanguage) {
    selectLanguage.addEventListener('change', (e) => {
      currentLang = e.target.value;
      chrome.storage.local.set({ language: currentLang });
      applyTranslations();
    });
  }

  // Geliştirici linkini yeni sekmede aç
  if (devLink) {
    devLink.addEventListener('click', (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: 'https://github.com/armagan153' });
    });
  }
});
