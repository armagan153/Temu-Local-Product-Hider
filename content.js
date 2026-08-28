/**
 * Temu Yerel Ürün Gizleyici - Content Script (Çoklu Dil / i18n Destekli)
 * Tarayıcı diline göre otomatik uyum sağlar ve tüm dillerdeki yerel ürünleri tespit eder.
 */

(function () {
  'use strict';

  // Durum
  let isHideLocalEnabled = true;
  let isWidgetVisible = true;
  let currentLanguage = 'auto';
  let hiddenProductsCount = 0;
  let isScanning = false;
  let scanPending = false;

  // Çoklu dil anahtar kelimeleri
  function getKeywords() {
    if (window.TLH_I18N && window.TLH_I18N.localKeywords) {
      return window.TLH_I18N.localKeywords;
    }
    return ['yerel', 'yerel depo', 'yerel satıcı', 'yerel teslimat', 'local warehouse', 'local', 'lokal', 'locale', 'lokaal', 'lokalny'];
  }

  function getText(key, params = {}) {
    if (window.TLH_I18N && window.TLH_I18N.t) {
      return window.TLH_I18N.t(key, currentLanguage, params);
    }
    return key;
  }

  // Ayarları yükle
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get({
      hideLocal: true,
      showWidget: true,
      language: 'auto'
    }, (items) => {
      isHideLocalEnabled = items.hideLocal;
      isWidgetVisible = items.showWidget;
      currentLanguage = items.language || 'auto';
      applyHideState();
      createOrUpdateWidget();
      scheduleScan();
    });

    // Depolama değişikliklerini dinle
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local') {
        if (changes.hideLocal !== undefined) {
          isHideLocalEnabled = changes.hideLocal.newValue;
          applyHideState();
          createOrUpdateWidget();
          scheduleScan();
        }
        if (changes.showWidget !== undefined) {
          isWidgetVisible = changes.showWidget.newValue;
          createOrUpdateWidget();
        }
        if (changes.language !== undefined) {
          currentLanguage = changes.language.newValue;
          createOrUpdateWidget();
        }
      }
    });

    // Mesaj dinleyici
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === 'getStatus') {
        sendResponse({
          hideLocal: isHideLocalEnabled,
          showWidget: isWidgetVisible,
          language: currentLanguage,
          count: hiddenProductsCount
        });
      } else if (request.action === 'toggleHideLocal') {
        isHideLocalEnabled = request.value;
        chrome.storage.local.set({ hideLocal: isHideLocalEnabled });
        applyHideState();
        createOrUpdateWidget();
        scheduleScan();
        sendResponse({ success: true, count: hiddenProductsCount });
      }
      return true;
    });
  }

  /**
   * Metnin yerel ürün rozeti olup olmadığını kontrol eder
   */
  function isLocalText(str) {
    if (!str) return false;
    const clean = str.trim().toLowerCase().replace(/[\[\]\(\)\{\}:]/g, '').trim();
    if (!clean) return false;

    const keywords = getKeywords();
    for (const kw of keywords) {
      if (clean === kw || clean.startsWith(kw + ' ') || clean.endsWith(' ' + kw) || clean === kw + 'e özel') {
        return true;
      }
    }
    return false;
  }

  /**
   * Bir elementin "Yerel" rozeti/etiketi olup olmadığını doğrular
   */
  function isLocalBadge(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    
    // Header, nav, widget içindeyse yoksay
    if (el.closest('header, nav, footer, #temu-local-hider-widget, [role="banner"], [role="navigation"]')) {
      return false;
    }

    // 1. Doğrudan textContent kontrolü
    const text = el.textContent ? el.textContent.trim() : '';
    if (text.length > 0 && text.length <= 25) {
      if (isLocalText(text)) {
        return true;
      }
    }

    // 2. Attribute kontrolleri (aria-label, title, alt)
    const aria = el.getAttribute('aria-label') || '';
    const title = el.getAttribute('title') || '';
    const alt = el.getAttribute('alt') || '';
    if (isLocalText(aria) || isLocalText(title) || isLocalText(alt)) {
      return true;
    }

    return false;
  }

  /**
   * Bulunan yerel etiketinden yukarı çıkarak EN UYGUN ürün kartı kapsayıcısını bulur
   */
  function findProductCard(startElement) {
    if (!startElement) return null;

    let curr = startElement.nodeType === Node.TEXT_NODE ? startElement.parentElement : startElement;
    if (!curr) return null;

    if (curr.closest('header, nav, footer, #temu-local-hider-widget, [role="banner"], [role="navigation"]')) {
      return null;
    }

    let candidate = null;
    let depth = 0;
    const maxDepth = 18;

    while (curr && curr !== document.body && curr !== document.documentElement && depth < maxDepth) {
      const links = curr.querySelectorAll('a');
      const images = curr.querySelectorAll('img, picture');
      
      if (links.length > 8 || images.length > 6) {
        break;
      }

      const hasImg = images.length >= 1;
      const textContent = curr.textContent || '';
      const hasPrice = textContent.includes('TL') || textContent.includes('₺') || textContent.includes('TEPF') || textContent.includes('€') || textContent.includes('$') || /\d+[\.,]\d{2}/.test(textContent);
      const isAnchorCard = curr.tagName === 'A' || curr.querySelector('a') !== null;

      if (hasImg && (hasPrice || isAnchorCard)) {
        candidate = curr;

        const parent = curr.parentElement;
        if (parent && parent !== document.body) {
          const parentImages = parent.querySelectorAll('img, picture');
          const parentChildren = parent.children.length;

          if (parentChildren >= 2 && parentImages.length > images.length) {
            candidate = curr;
            break;
          }
        }
      }

      curr = curr.parentElement;
      depth++;
    }

    if (!candidate) return null;

    // Tek çocuklu gereksiz sarmalayıcı (wrapper) div'leri de kapsama al
    let optimal = candidate;
    while (
      optimal.parentElement &&
      optimal.parentElement !== document.body &&
      optimal.parentElement.children.length === 1 &&
      optimal.parentElement.tagName !== 'BODY' &&
      optimal.parentElement.tagName !== 'MAIN'
    ) {
      optimal = optimal.parentElement;
    }

    return optimal;
  }

  /**
   * Tüm sayfayı derinlemesine tarayarak yerel ürünleri tespit eder
   */
  function scanAndTagLocalProducts() {
    const keywords = getKeywords();

    // 1. YÖNTEM: TreeWalker ile tüm metin düğümlerini tara
    const textWalker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node || !node.nodeValue) return NodeFilter.FILTER_REJECT;
          const val = node.nodeValue.trim().toLowerCase();
          if (val.length > 0 && val.length <= 30) {
            for (const kw of keywords) {
              if (val === kw || val === `[${kw}]` || val.startsWith(kw + ' ') || val.endsWith(' ' + kw)) {
                return NodeFilter.FILTER_ACCEPT;
              }
            }
          }
          return NodeFilter.FILTER_REJECT;
        }
      }
    );

    let textNode;
    while ((textNode = textWalker.nextNode())) {
      const card = findProductCard(textNode);
      if (card) {
        card.setAttribute('data-temu-local-product', 'true');
      }
    }

    // 2. YÖNTEM: "Yerel / Local" içeren tüm etiket/rozet elementlerini tara
    const potentialBadges = document.querySelectorAll('span, div, em, p, b, strong, i, a, [aria-label], [title], [alt]');
    potentialBadges.forEach((el) => {
      if (el.id === 'temu-local-hider-widget' || el.closest('#temu-local-hider-widget')) return;

      if (isLocalBadge(el)) {
        const card = findProductCard(el);
        if (card) {
          card.setAttribute('data-temu-local-product', 'true');
        }
      }
    });

    // 3. YÖNTEM: Kart bazlı regex kontrolü
    const allCards = document.querySelectorAll('[class*="goods"], [class*="Goods"], [class*="card"], [class*="Card"], [class*="item"], [class*="Item"], div[role="listitem"], li');
    const badgeRegex = new RegExp(`^\\s*(\\[?\\s*(${keywords.join('|')})\\s*\\]?|seçimler\\s+yerel|fırsat\\s+yerel|yerel\\s+fırsat|top\\s+deal\\s+local)`, 'i');

    allCards.forEach((card) => {
      if (card.hasAttribute('data-temu-local-product')) return;
      if (card.id === 'temu-local-hider-widget' || card.closest('#temu-local-hider-widget')) return;

      const innerText = card.innerText || card.textContent || '';
      if (badgeRegex.test(innerText)) {
        const optimal = findProductCard(card) || card;
        optimal.setAttribute('data-temu-local-product', 'true');
      }
    });

    // Tespit edilen ürünleri gizle veya göster
    applyHideState();
  }

  /**
   * Gizleme / Gösterme stil sınıflarını uygular ve sayacı günceller
   */
  function applyHideState() {
    const localCards = document.querySelectorAll('[data-temu-local-product="true"]');
    const totalCount = localCards.length;

    localCards.forEach((card) => {
      if (isHideLocalEnabled) {
        if (!card.classList.contains('temu-local-product-hidden')) {
          card.classList.add('temu-local-product-hidden');
        }
      } else {
        if (card.classList.contains('temu-local-product-hidden')) {
          card.classList.remove('temu-local-product-hidden');
        }
      }
    });

    hiddenProductsCount = isHideLocalEnabled ? totalCount : 0;
    updateWidgetCount(totalCount);

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ hiddenCount: hiddenProductsCount });
    }
  }

  /**
   * Tarama işlemini planlar
   */
  function scheduleScan() {
    if (isScanning) {
      scanPending = true;
      return;
    }

    isScanning = true;
    requestAnimationFrame(() => {
      scanAndTagLocalProducts();
      isScanning = false;
      if (scanPending) {
        scanPending = false;
        scheduleScan();
      }
    });
  }

  /**
   * Sayfa üzerinde yüzen kontrol widget'ını oluşturur veya günceller
   */
  function createOrUpdateWidget() {
    let widget = document.getElementById('temu-local-hider-widget');

    if (!isWidgetVisible) {
      if (widget) widget.remove();
      return;
    }

    const titleText = getText('widgetBadgeHide');
    const activeText = isHideLocalEnabled ? getText('active') : getText('disabled');
    const minimizeText = getText('minimize');

    if (!widget) {
      widget = document.createElement('div');
      widget.id = 'temu-local-hider-widget';
      
      widget.innerHTML = `
        <div class="tlh-icon-wrapper" title="Temu Local Product Hider">
          <svg viewBox="0 0 24 24">
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
          </svg>
        </div>
        <div class="tlh-content">
          <div class="tlh-title">
            <span id="tlh-title-text">${titleText}</span>
            <span class="tlh-badge-count" id="tlh-counter">0</span>
          </div>
          <div class="tlh-subtitle" id="tlh-status-text">${activeText}</div>
        </div>
        <label class="tlh-switch" title="${titleText}">
          <input type="checkbox" id="tlh-toggle-switch" ${isHideLocalEnabled ? 'checked' : ''}>
          <span class="tlh-slider"></span>
        </label>
        <button class="tlh-minimize-btn" id="tlh-minimize-btn" title="${minimizeText}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 12H6" />
          </svg>
        </button>
      `;

      document.body.appendChild(widget);

      const toggleSwitch = widget.querySelector('#tlh-toggle-switch');
      toggleSwitch.addEventListener('change', (e) => {
        isHideLocalEnabled = e.target.checked;
        if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
          chrome.storage.local.set({ hideLocal: isHideLocalEnabled });
        }
        applyHideState();
        updateWidgetState();
        scheduleScan();
      });

      const minBtn = widget.querySelector('#tlh-minimize-btn');
      minBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        widget.classList.toggle('tlh-minimized');
      });

      widget.addEventListener('click', (e) => {
        if (widget.classList.contains('tlh-minimized')) {
          widget.classList.remove('tlh-minimized');
        }
      });
    } else {
      const toggleSwitch = widget.querySelector('#tlh-toggle-switch');
      if (toggleSwitch) toggleSwitch.checked = isHideLocalEnabled;
      const titleSpan = widget.querySelector('#tlh-title-text');
      if (titleSpan) titleSpan.textContent = titleText;
      updateWidgetState();
    }
  }

  /**
   * Widget metin ve durumunu günceller
   */
  function updateWidgetState() {
    const widget = document.getElementById('temu-local-hider-widget');
    if (!widget) return;
    const statusText = widget.querySelector('#tlh-status-text');
    if (statusText) {
      statusText.textContent = isHideLocalEnabled ? getText('active') : getText('disabled');
      statusText.style.color = isHideLocalEnabled ? '#10b981' : '#6b7280';
    }
  }

  /**
   * Widget üzerindeki gizlenen yerel ürün sayacını günceller
   */
  function updateWidgetCount(count) {
    const widget = document.getElementById('temu-local-hider-widget');
    if (!widget) return;
    const counter = widget.querySelector('#tlh-counter');
    if (counter) {
      if (isHideLocalEnabled) {
        counter.textContent = getText('widgetHidden', { count });
        counter.style.background = '#fee2e2';
        counter.style.color = '#dc2626';
      } else {
        counter.textContent = getText('widgetFound', { count });
        counter.style.background = '#f3f4f6';
        counter.style.color = '#4b5563';
      }
    }
  }

  // DOM değişikliklerini izle (Sonsuz kaydırma)
  const observer = new MutationObserver((mutations) => {
    let shouldScan = false;
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE && node.id !== 'temu-local-hider-widget') {
            shouldScan = true;
            break;
          }
        }
      }
      if (shouldScan) break;
    }

    if (shouldScan) {
      scheduleScan();
    }
  });

  observer.observe(document.documentElement || document.body, {
    childList: true,
    subtree: true
  });

  window.addEventListener('scroll', scheduleScan, { passive: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      createOrUpdateWidget();
      scheduleScan();
    });
  } else {
    createOrUpdateWidget();
    scheduleScan();
  }

  setInterval(scheduleScan, 1500);

})();
