# Module-T 3D ürün görüntüleyicileri

Her ürün `docs/<ürün>/` altında yayınlanır (GitHub Pages, klasör: `/docs`).

| Ürün | Canlı adres | Kaynak |
|---|---|---|
| SN-24 Tek WC kabini | https://module-t-digital.github.io/module-t-3d/sn24/ | `sn24/` |
| Ofis konteyneri konfigüratörü | https://module-t-digital.github.io/module-t-3d/office/ | `docs/office/` |

## WordPress'e ekleme
`sn24/EMBED.html` içeriğini sayfaya "Custom HTML" bloğu olarak yapıştır.
Dil varsayılan İngilizce; adrese `?lang=tr` eklenirse Türkçe açılır.

## Modelleri yeniden üretme
Python 3 + NumPy ve Node.js gerekir: `sn24/scripts/build_all.sh`
Ayrıntılar ve onaylı kurallar: `sn24/CLAUDE_DEVIR_NOTLARI.md`.

## Ofis konteyneri konfigüratörü
- Ölçüler, renkler, kapı/pencere tipleri: `docs/office/assets/config.js` (tek dosya).
- Model tarayıcıda three.js ile koddan üretilir; GLB dosyası yoktur.
- Teklif formu: `office/apps-script.gs` Apps Script olarak yayınlanıp adresi `QUOTE_ENDPOINT`'e yazılınca
  talepler e-postayla gelir. Adres boşken buton seçimleri kopyalayıp iletişim sayfasını açar.
- 1. adım teslimat tipi: Flatpack (müşteri kurar, uzaktan destek, tıra 10 adet, bağlantıları müşteri yapar) / Monoblok (monte ve tesisatlı gelir).
- Adres parametreleri: `?lang=tr`, `?size=3000|6000|10000`, `?delivery=flatpack|monoblock`.
