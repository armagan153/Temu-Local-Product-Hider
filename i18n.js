/**
 * Temu Yerel Ürün Gizleyici - Çoklu Dil (i18n) Modülü
 */

const TLH_I18N = {
  // Desteklenen diller
  languages: {
    auto: 'Otomatik / Auto',
    tr: 'Türkçe',
    en: 'English',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español',
    it: 'Italiano',
    pt: 'Português',
    nl: 'Nederlands',
    pl: 'Polski'
  },

  // Tüm dillerde "Yerel" ürün rozet kelimeleri
  localKeywords: [
    // Türkçe
    'yerel', 'yerel depo', 'yerel satıcı', 'yerel teslimat', 'yerel ürün', 'yerel fırsat',
    // İngilizce
    'local', 'local warehouse', 'local seller', 'local delivery', 'local item', 'local deal',
    // Almanca
    'lokal', 'lokales lager', 'lokaler verkäufer', 'inland', 'lokale lieferung',
    // Fransızca
    'local', 'entrepôt local', 'vendeur local', 'livraison locale',
    // İspanyolca
    'local', 'almacén local', 'vendedor local', 'entrega local',
    // İtalyanca
    'locale', 'magazzino locale', 'venditore locale', 'consegna locale',
    // Portekizce
    'local', 'armazém local', 'vendedor local', 'entrega local',
    // Felemenkçe (Hollandaca)
    'lokaal', 'lokaal magazijn', 'lokale verkoper', 'lokale levering',
    // Lehçe (Polonya)
    'lokalny', 'magazyn lokalny', 'lokalny sprzedawca', 'lokalna dostawa',
    // Rusça
    'местный', 'локальный', 'местный склад'
  ],

  // Arayüz Çevirileri
  translations: {
    tr: {
      extTitle: 'Temu Yerel Gizleyici',
      active: 'Aktif',
      disabled: 'Devre Dışı',
      hideLocalTitle: 'Yerel Ürünleri Gizle',
      hideLocalDesc: '"Yerel" etiketli ürünleri sayfadan kaldırır',
      widgetTitle: 'Sayfa İçi Kısayol Butonu',
      widgetDesc: 'Temu üzerinde yüzen hızlı aç/kapa butonu',
      languageTitle: 'Dil / Language',
      languageDesc: 'Arayüz ve algılama dili',
      filteredCountLabel: 'Bu sayfada filtrelenen yerel ürün',
      infoNote: 'Sonsuz kaydırmada yeni yüklenen yerel ürünler de anında otomatik olarak gizlenir.',
      footerText: 'Temu Yerel Ürün Filtresi',
      widgetBadgeHide: 'Yerel Gizle',
      widgetHidden: '{count} gizlendi',
      widgetFound: '{count} bulundu',
      minimize: 'Küçült'
    },
    en: {
      extTitle: 'Temu Local Hider',
      active: 'Active',
      disabled: 'Disabled',
      hideLocalTitle: 'Hide Local Products',
      hideLocalDesc: 'Removes items tagged as "Local" from the page',
      widgetTitle: 'On-Page Floating Button',
      widgetDesc: 'Quick toggle floating pill on Temu',
      languageTitle: 'Language',
      languageDesc: 'Interface & detection language',
      filteredCountLabel: 'Local products filtered on this page',
      infoNote: 'Newly loaded local items during infinite scroll are automatically hidden.',
      footerText: 'Temu Local Product Filter',
      widgetBadgeHide: 'Hide Local',
      widgetHidden: '{count} hidden',
      widgetFound: '{count} found',
      minimize: 'Minimize'
    },
    de: {
      extTitle: 'Temu Lokale Ausblender',
      active: 'Aktiv',
      disabled: 'Deaktiviert',
      hideLocalTitle: 'Lokale Produkte ausblenden',
      hideLocalDesc: 'Entfernt "Lokal" gekennzeichnete Artikel von der Seite',
      widgetTitle: 'Schwebende Schaltfläche',
      widgetDesc: 'Schnellschalter direkt auf Temu',
      languageTitle: 'Sprache',
      languageDesc: 'Oberflächensprache',
      filteredCountLabel: 'Auf dieser Seite gefilterte lokale Produkte',
      infoNote: 'Neu geladene lokale Artikel beim Scrollen werden automatisch ausgeblendet.',
      footerText: 'Temu Lokaler Produktfilter',
      widgetBadgeHide: 'Lokal verbergen',
      widgetHidden: '{count} ausgeblendet',
      widgetFound: '{count} gefunden',
      minimize: 'Minimieren'
    },
    fr: {
      extTitle: 'Temu Masqueur Local',
      active: 'Actif',
      disabled: 'Désactivé',
      hideLocalTitle: 'Masquer les produits locaux',
      hideLocalDesc: 'Supprime les articles étiquetés "Local" de la page',
      widgetTitle: 'Bouton flottant sur page',
      widgetDesc: 'Bascule rapide directement sur Temu',
      languageTitle: 'Langue',
      languageDesc: 'Langue de l\'interface',
      filteredCountLabel: 'Produits locaux filtrés sur cette page',
      infoNote: 'Les nouveaux articles locaux chargés lors du défilement sont automatiquement masqués.',
      footerText: 'Filtre de produits locaux Temu',
      widgetBadgeHide: 'Masquer Local',
      widgetHidden: '{count} masqués',
      widgetFound: '{count} trouvés',
      minimize: 'Réduire'
    },
    es: {
      extTitle: 'Temu Ocultador Local',
      active: 'Activo',
      disabled: 'Desactivado',
      hideLocalTitle: 'Ocultar productos locales',
      hideLocalDesc: 'Elimina los artículos etiquetados como "Local" de la página',
      widgetTitle: 'Botón flotante en página',
      widgetDesc: 'Interruptor rápido flotante en Temu',
      languageTitle: 'Idioma',
      languageDesc: 'Idioma de la interfaz',
      filteredCountLabel: 'Productos locales filtrados en esta página',
      infoNote: 'Los nuevos productos locales cargados al desplazarse se ocultan automáticamente.',
      footerText: 'Filtro de productos locales Temu',
      widgetBadgeHide: 'Ocultar Local',
      widgetHidden: '{count} ocultos',
      widgetFound: '{count} encontrados',
      minimize: 'Minimizar'
    },
    it: {
      extTitle: 'Temu Nascondi Locale',
      active: 'Attivo',
      disabled: 'Disattivato',
      hideLocalTitle: 'Nascondi prodotti locali',
      hideLocalDesc: 'Rimuove gli articoli etichettati come "Locale" dalla pagina',
      widgetTitle: 'Pulsante mobile su pagina',
      widgetDesc: 'Pulsante di commutazione rapida su Temu',
      languageTitle: 'Lingua',
      languageDesc: 'Lingua dell\'interfaccia',
      filteredCountLabel: 'Prodotti locali filtrati in questa pagina',
      infoNote: 'I nuovi articoli locali caricati durante lo scorrimento vengono nascosti automaticamente.',
      footerText: 'Filtro prodotti locali Temu',
      widgetBadgeHide: 'Nascondi Locale',
      widgetHidden: '{count} nascosti',
      widgetFound: '{count} trovati',
      minimize: 'Riduci a icona'
    },
    pt: {
      extTitle: 'Temu Ocultador Local',
      active: 'Ativo',
      disabled: 'Desativado',
      hideLocalTitle: 'Ocultar produtos locais',
      hideLocalDesc: 'Remove os itens com etiqueta "Local" da página',
      widgetTitle: 'Botão flutuante na página',
      widgetDesc: 'Interruptor rápido flutuante no Temu',
      languageTitle: 'Idioma',
      languageDesc: 'Idioma da interface',
      filteredCountLabel: 'Produtos locais filtrados nesta página',
      infoNote: 'Novos itens locais carregados durante a rolagem são ocultados automaticamente.',
      footerText: 'Filtro de produtos locais Temu',
      widgetBadgeHide: 'Ocultar Local',
      widgetHidden: '{count} ocultos',
      widgetFound: '{count} encontrados',
      minimize: 'Minimizar'
    },
    nl: {
      extTitle: 'Temu Lokaal Verbergen',
      active: 'Actief',
      disabled: 'Uitgeschakeld',
      hideLocalTitle: 'Lokale producten verbergen',
      hideLocalDesc: 'Verwijdert artikelen met het label "Lokaal" van de pagina',
      widgetTitle: 'Zwevende knop op pagina',
      widgetDesc: 'Snelle schakelknop op Temu',
      languageTitle: 'Taal',
      languageDesc: 'Interfacetaal',
      filteredCountLabel: 'Lokale producten gefilterd op deze pagina',
      infoNote: 'Nieuw geladen lokale artikelen tijdens het scrollen worden automatisch verborgen.',
      footerText: 'Temu Lokale Productfilter',
      widgetBadgeHide: 'Lokaal verbergen',
      widgetHidden: '{count} verborgen',
      widgetFound: '{count} gevonden',
      minimize: 'Minimaliseren'
    },
    pl: {
      extTitle: 'Temu Ukrywacz Lokalnych',
      active: 'Aktywny',
      disabled: 'Wyłączony',
      hideLocalTitle: 'Ukryj produkty lokalne',
      hideLocalDesc: 'Usuwa przedmioty oznaczone jako "Lokalny" ze strony',
      widgetTitle: 'Pływający przycisk na stronie',
      widgetDesc: 'Szybki przełącznik bezpośrednio na Temu',
      languageTitle: 'Język',
      languageDesc: 'Język interfejsu',
      filteredCountLabel: 'Produkty lokalne przefiltrowane na tej stronie',
      infoNote: 'Nowo załadowane produkty lokalne podczas przewijania są automatycznie ukrywane.',
      footerText: 'Filtr produktów lokalnych Temu',
      widgetBadgeHide: 'Ukryj Lokalne',
      widgetHidden: '{count} ukrytych',
      widgetFound: '{count} znalezionych',
      minimize: 'Zminimalizuj'
    }
  },

  /**
   * Tarayıcı veya kullanıcı tercihine göre geçerli dil kodunu döndürür
   */
  resolveLanguage: function (selectedLang) {
    if (selectedLang && selectedLang !== 'auto' && this.translations[selectedLang]) {
      return selectedLang;
    }
    
    // Tarayıcı dilini tespit et
    const browserLang = (navigator.language || navigator.userLanguage || 'tr').toLowerCase();
    const primaryLang = browserLang.split('-')[0];

    if (this.translations[primaryLang]) {
      return primaryLang;
    }

    return 'en'; // Varsayılan yedek dil
  },

  /**
   * Belirtilen anahtar için çeviri metnini döndürür
   */
  t: function (key, currentLang, params = {}) {
    const lang = this.resolveLanguage(currentLang);
    const dict = this.translations[lang] || this.translations['en'] || this.translations['tr'];
    let text = dict[key] || this.translations['en'][key] || this.translations['tr'][key] || key;

    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
    }
    return text;
  }
};

// Modül veya window tanımlaması
if (typeof window !== 'undefined') {
  window.TLH_I18N = TLH_I18N;
}
