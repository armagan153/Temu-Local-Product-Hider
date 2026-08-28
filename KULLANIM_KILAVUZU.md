# 📖 Temu Yerel Ürün Gizleyici / Temu Local Product Hider
## 📘 Kullanım Kılavuzu & User Guide

---

<!-- TOC -->
* [🇹🇷 Türkçe Kullanım Kılavuzu](#-türkçe-kullanım-kılavuzu)
  * [1. Nedir ve Ne İşe Yarar?](#1-nedir-ve-ne-işe-yarar)
  * [2. Chrome'a Kurulum Adımları](#2-chromea-kurulum-adımları)
  * [3. Nasıl Kullanılır?](#3-nasıl-kullanılır)
  * [4. Sonsuz Kaydırma (Infinite Scroll)](#4-sonsuz-kaydırma-infinite-scroll)
  * [5. Sıkça Sorulan Sorular (SSS)](#5-sıkça-sorulan-sorular-sss)
* [🇬🇧 English User Guide](#-english-user-guide)
  * [1. What is it and What does it do?](#1-what-is-it-and-what-does-it-do)
  * [2. Chrome Installation Steps](#2-chrome-installation-steps)
  * [3. How to Use?](#3-how-to-use)
  * [4. Infinite Scroll Support](#4-infinite-scroll-support)
  * [5. Frequently Asked Questions (FAQ)](#5-frequently-asked-questions-faq)
<!-- TOC -->

---

# 🇹🇷 Türkçe Kullanım Kılavuzu

### 1. Nedir ve Ne İşe Yarar?
Temu web sitesinde gezinirken bazı ürünlerin üzerinde yeşil çerçeveli **"Yerel"** (veya **"Yerel Depo"**) etiketi yer alır. Bu ürünler yerel depolardan gönderildiği için standart yurt dışı Temu ürünlerinden farklı fiyatlandırma ve çeşitliliğe sahiptir.

Bu eklenti:
- Sayfadaki **"Yerel"** rozetine sahip ürünleri otomatik olarak tespit eder.
- Tek bir tıkla veya otomatik olarak tüm yerel ürünleri tamamen gizler.
- Sayfada sadece standart / yurt dışı ürünlerin görüntülenmesini sağlar.

---

### 2. Chrome'a Kurulum Adımları
Eklentiyi Google Chrome'a yüklemek yalnızca 1 dakikanızı alır:

1. **Klasörü İndirin:** Proje dosyalarını bilgisayarınızda bir klasöre kaydedin.
2. **Uzantılar Sayfasına Gidin:** Google Chrome'u açın, adres çubuğuna `chrome://extensions` yazıp `Enter` tuşuna basın.
3. **Geliştirici Modunu Açın:** Sayfanın sağ üst köşesindeki **"Geliştirici modu" (Developer mode)** anahtarını aktif edin.
4. **Klasörü Yükleyin:** Sol üstte beliren **"Paketlenmemiş öge yükle" (Load unpacked)** butonuna basın ve bu proje klasörünü seçin.
5. **Hazır!** Eklenti yüklendi. Artık [temu.com](https://www.temu.com) adresinde otomatik çalışacaktır.

---

### 3. Nasıl Kullanılır?

#### 🔘 Sayfa İçi Yüzen Kontrol Butonu (Floating Widget)
Temu sayfasına girdiğinizde sağ alt köşede zarif bir kontrol paneli belirir:
- **Canlı Sayaç:** Sayfada o an kaç adet yerel ürünün gizlendiğini gösterir (Örn: `14 gizlendi`).
- **Açma / Kapama Anahtarı:** Butona tıklayarak yerel ürünleri istediğiniz an görünür yapabilir veya tekrar gizleyebilirsiniz.
- **Küçültme Butonu (-):** Panel yer kaplamasın isterseniz küçük yuvarlak bir simgeye dönüştürebilirsiniz.

#### 🎛️ Eklenti Açılır Menüsü (Popup)
Chrome araç çubuğundaki eklenti simgesine tıklayarak:
- Filtreyi açıp kapatabilirsiniz.
- Yüzen butonun görünürlüğünü değiştirebilirsiniz.
- Arayüz dilini manuel değiştirebilir veya otomatik tarayıcı dilinde bırakabilirsiniz.

---

### 4. Sonsuz Kaydırma (Infinite Scroll)
Temu'da sayfayı aşağı kaydırdıkça yeni ürünler yüklenir. Eklentimiz **MutationObserver** mimarisi sayesinde yeni yüklenen tüm yerel ürünleri **sıfır gecikmeyle** otomatik olarak algılar ve gizler.

---

### 5. Sıkça Sorulan Sorular (SSS)
- **S: Ürünler gizlenmedi, ne yapmalıyım?**  
  *C:* Sayfayı `F5` ile yenileyin. Kod güncellemesi yaptıysanız `chrome://extensions` adresinden eklentiyi yenileyin (🔄).
- **S: Verilerim güvende mi?**  
  *C:* Kesinlikle evet. Eklenti tamamen açık kaynaklıdır ve hiçbir veri toplamaz (%100 yerel çalışır).

---

<br>

---

# 🇬🇧 English User Guide

### 1. What is it and What does it do?
While shopping on Temu, certain items feature a green **"Local"** (or **"Local Warehouse"**) badge. These items are sourced from local sellers and may differ in pricing, catalog, and delivery conditions compared to standard global Temu products.

This extension:
- Automatically detects all products with a **"Local"** tag.
- Completely hides all local products automatically or with a single toggle.
- Keeps your feed clean with only global / standard Temu items.

---

### 2. Chrome Installation Steps
Installing the extension takes less than a minute:

1. **Download the Folder:** Save/clone the repository folder to your computer.
2. **Open Extensions Page:** In Google Chrome, go to `chrome://extensions`.
3. **Enable Developer Mode:** Turn on the **"Developer mode"** toggle in the top-right corner.
4. **Load the Extension:** Click the **"Load unpacked"** button in the top-left corner and select this project folder.
5. **Done!** The extension is ready. Visit [temu.com](https://www.temu.com) to start using it.

---

### 3. How to Use?

#### 🔘 On-Page Floating Widget
When browsing Temu, a sleek floating control widget appears at the bottom-right corner:
- **Live Counter:** Shows how many local products are currently hidden on the page (e.g., `14 hidden`).
- **Toggle Switch:** Instantly show or hide local products with one click.
- **Minimize Button (-):** Collapse the widget into a compact pill/circle if you want a cleaner view.

#### 🎛️ Extension Popup Menu
Click the extension icon in Chrome's toolbar to:
- Turn the filter On / Off.
- Show or hide the on-page floating widget.
- Select your preferred language (Auto-detects browser language by default).

---

### 4. Infinite Scroll Support
As you scroll down Temu pages, new items load continuously. Powered by **MutationObserver**, the extension filters new incoming local items in real-time with zero lag.

---

### 5. Frequently Asked Questions (FAQ)
- **Q: Local items are not hiding, what should I do?**  
  *A:* Refresh the page (`F5`). If you recently updated the extension code, click the **Reload (🔄)** button on `chrome://extensions`.
- **Q: Is my data safe?**  
  *A:* Absolutely. The extension is 100% open-source, operates strictly client-side, and collects zero personal data.

---

👨‍💻 **Geliştirici / Author:** [Armağan Öner](https://github.com/armagan153)
