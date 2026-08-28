# Temu Yerel Ürün Gizleyici / Temu Local Product Hider 🛍️🚫

<p align="center">
  <img src="icons/icon128.png" width="96" height="96" alt="Temu Local Hider Logo" />
</p>

<p align="center">
  <b>Temu üzerinde 'Yerel / Local' etiketli ürünleri tek tıkla veya otomatik gizleyen modern Chrome Eklentisi (Manifest V3).</b><br>
  <i>A modern Chrome Extension (Manifest V3) that hides 'Local / Local Warehouse' products on Temu with a single click or automatically.</i>
</p>

<p align="center">
  <a href="https://github.com/armagan153"><img src="https://img.shields.io/badge/Developer-Armağan_Öner-fb7701?style=flat-square&logo=github" alt="Developer" /></a>
  <img src="https://img.shields.io/badge/Manifest-V3-orange?style=flat-square" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Chrome-Extension-4285F4?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome Extension" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License MIT" />
  <img src="https://img.shields.io/badge/i18n-Multi--Language-blue?style=flat-square" alt="Multi-Language" />
</p>

---

## 🇹🇷 Türkçe Açıklama

Bu Chrome eklentisi, **Temu** (temu.com) üzerinde gezinirken yeşil etiketli **"Yerel"** (Local Warehouse / Yerel Depo) ibaresine sahip ürünleri otomatik olarak tespit edip gizlemenizi sağlar.

### 🌟 Özellikler

- 🎯 **Akıllı Yerel Ürün Tespiti:** 3 kademeli (TreeWalker, Rozet analizi, Başlık analizi) tarama motoru ile CSS sınıflarına bağımlı olmadan tüm yerel ürünleri eksiksiz yakalar.
- ⚡ **Sonsuz Kaydırma (Infinite Scroll) Desteği:** Sayfayı aşağı kaydırdıkça yüklenen yeni ürünleri arka planda `MutationObserver` ile gecikmesiz olarak filtreler.
- 🎛️ **Sayfa İçi Hızlı Kontrol Paneli (Floating Widget):** Temu sayfasının sağ alt köşesinde yer alan zarif panel sayesinde eklenti menüsünü açmadan tek tıkla filtreyi açıp kapatabilir, kaç adet yerel ürünün gizlendiğini anlık görebilirsiniz.
- 🌐 **Otomatik Tarayıcı Dili (i18n):** Tarayıcınız hangi dildeyse otomatik olarak o dilde açılır (Türkçe, İngilizce, Almanca, Fransızca, İspanyolca vb.).
- 🎨 **Modern Popup Arayüzü:** Eklenti simgesine tıklandığında açılan açma/kapama, dil seçimi ve ayar menüsü.
- 🔒 **Güvenli ve Gizlilik Dostu:** Hiçbir kullanıcı verisi toplamaz veya dış sunuculara göndermez. Sadece yerel depolama (`chrome.storage.local`) kullanır.

### 📥 Kurulum Adımları

1. **Google Chrome** tarayıcınızı açın.
2. Adres çubuğuna `chrome://extensions` yazın ve `Enter`'a basın.
3. Sağ üst köşedeki **"Geliştirici modu" (Developer mode)** anahtarını açın.
4. Sol üstte beliren **"Paketlenmemiş öge yükle" (Load unpacked)** butonuna tıklayın.
5. Bu proje klasörünü seçin ve **Klasör Seç**'e basın.
6. [temu.com](https://www.temu.com) adresine giderek kullanmaya başlayın!

---

## 🇬🇧 English Description

This Chrome extension allows you to automatically hide products tagged as **"Local"** (Local Warehouse / Local Seller) while browsing **Temu** (temu.com).

### 🌟 Features

- 🎯 **Smart Local Product Detection:** Multi-layered scanning engine (TreeWalker, badge detection, title parsing) accurately identifies local products regardless of dynamic CSS class names.
- ⚡ **Infinite Scroll Support:** Automatically filters newly loaded products in real-time as you scroll down.
- 🎛️ **On-Page Floating Widget:** Sleek floating pill at the bottom-right corner of Temu to easily toggle filtering on/off and see the live count of hidden items.
- 🌐 **Multi-Language & Auto-Detect (i18n):** Automatically matches your browser's language (English, Turkish, German, French, Spanish, etc.) and detects local product tags across multiple languages.
- 🔒 **Privacy-First:** Zero data collection, no telemetry, runs 100% locally in your browser.

### 📥 Installation Guide

1. Open **Google Chrome**.
2. Navigate to `chrome://extensions`.
3. Enable **"Developer mode"** in the top-right corner.
4. Click **"Load unpacked"** in the top-left corner.
5. Select this project repository folder.
6. Visit [temu.com](https://www.temu.com) and enjoy!

---

## 👨‍💻 Geliştirici / Author

**Armağan Öner**
- GitHub: [@armagan153](https://github.com/armagan153)

---

## 📁 Proje Dosya Yapısı / Project Structure

```
Temu-Locale-Hider/
├── manifest.json         # Chrome Manifest V3 konfigürasyonu
├── i18n.js               # Çoklu dil çevirileri ve anahtar kelimeler
├── content.js            # Temu sayfasındaki ürünleri tespit edip gizleyen betik
├── content.css           # Gizleme ve sayfa içi yüzen kontrol paneli stilleri
├── popup.html            # Eklenti açılır pencere arayüzü
├── popup.css             # Popup stilleri
├── popup.js              # Popup mantığı ve sekmeler arası iletişim
├── generate_icons.py     # İkon üretici script
├── icons/                # 16x16, 48x48, 128x128 eklenti ikonları
├── .gitignore            # Git yoksayma kuralları
├── LICENSE               # MIT Açık Kaynak Lisansı
└── README.md             # Kullanım ve kurulum kılavuzu
```

---

## 📄 Lisans / License

Bu proje **MIT Lisansı** ile lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına göz atabilirsiniz.
