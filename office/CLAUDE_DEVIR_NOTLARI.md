# Ofis konteyneri konfigüratörü — Claude için devir notu (2 Aralık 2026)

Canlı: https://module-t-digital.github.io/module-t-3d/office/
Kod: `docs/office/` (yayın), `office/` (gömme kodu, Apps Script, bu not). Repo: module-t-digital/module-t-3d, GitHub Pages: main /docs.
SN-24 görüntüleyici ayrı proje: `sn24/` + `docs/sn24/` — bu sohbette ona dokunma.

## Mimari
- three.js r170 (yerel, `docs/office/assets/vendor/`), model GLB değil; `scene.js` konteyneri koddan üretir.
- `config.js`: ölçüler, kapı/pencere/klima tipleri, renkler, QUOTE_ENDPOINT, CONTACT_URL. Yeni ölçü = tek satır.
- Flatpack katlıyken duvarlar boşluksuz düz panel (`solid` grubu); kapı/pencere/klima (`open` grubu) yalnızca tamamen açılınca görünür.
- `app.js`: 5 adım + EN/TR metinler. `scene.js`: 3D, duvar boşlukları, ölçü çizgileri, flatpack animasyonu (base/mid/top katmanları).
- index.html'deki küçük script: 3D açılamazsa 25 sn içinde hata nedenini gösterir.

## Kesinleşen bilgiler (kullanıcıdan)
- Standart ölçüler: 300×240, 600×240, 1000×240 cm; dış yükseklik 260 cm. Üçü de flatpack ve monoblok satılır.
- Flatpack: müşteri kurar; istenirse uzaktan destek; süre değişken; bir tıra 10 adet; bağlantı noktaları fabrikada açılır, tesisat/elektrik bağlantılarını müşteri yapar.
- Monoblok: monte ve tesisatı hazır gelir.
- Pencere W01 970×1200 mm (OC-A10000.1 planı). Kapı D01 845×1960 mm olarak okundu — TEYİT EDİLMEDİ.
- 1000'lük varsayılan yerleşim plana göre: ön duvarda 3 pencere + 1 kapı.

## Akış
1 Teslimat (flatpack/monoblok, seçilmeden ilerlenmez) → 2 Ölçü → 3 Renk (şase ve panel ayrı) → 4 Açıklıklar (duvar seç, kapı/pencere/klima ekle, ‹ › kaydır, × sil; çakışma kontrolü) → 5 Özet → teklif.

## Açık işler
- Teklif formu: `office/apps-script.gs` kullanıcı tarafından yayınlanıp URL `QUOTE_ENDPOINT`'e yazılınca form sayfa içinde açılır; şu an boş → seçimleri kopyalayıp module-t.co.uk/contact/ açar.
- Renk seçenekleri (RAL 9002 / 7035 / 7016) varsayım — teyit gerek.
- SIRADAKİ: İç mekân adımı. Hibrit öneri yapıldı: katalog planlarından hazır yerleşim + sınırlı düzenleme (mobilya sürükle/döndür/sil, bölme duvarı + iç kapı, klima iç ünite/priz/aydınlatma). Kullanıcı ofis konteyneri planlarını gönderecek (site linki veya resim). Flatpack'te sıhhi tesisat bağlantısı müşteride — iç mekânda bunu belirt.
- AR yok; mobil cihazda gerçek test yapılmadı.

## Kullanıcı tercihleri
- Türkçe, kısa ve net cevap. Değişiklikleri test edip GitHub'a kendin yükle (push izni var; yeni repo açamazsın).
- Logo kuralı: orijinal renkli Module-T logosu yalnızca kendisi beyaz olan zeminde; beyaz/ters logo veya renkli zemin üstüne beyaz kutu yok.
