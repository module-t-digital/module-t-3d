# Module-T 3D ürün görüntüleyicileri

Her ürün `docs/<ürün>/` altında yayınlanır (GitHub Pages, klasör: `/docs`).

| Ürün | Canlı adres | Kaynak |
|---|---|---|
| SN-24 Tek WC kabini | https://module-t-digital.github.io/module-t-3d/sn24/ | `sn24/` |

## WordPress'e ekleme
`sn24/EMBED.html` içeriğini sayfaya "Custom HTML" bloğu olarak yapıştır.
Dil varsayılan İngilizce; adrese `?lang=tr` eklenirse Türkçe açılır.

## Modelleri yeniden üretme
Python 3 + NumPy ve Node.js gerekir: `sn24/scripts/build_all.sh`
Ayrıntılar ve onaylı kurallar: `sn24/CLAUDE_DEVIR_NOTLARI.md`.
