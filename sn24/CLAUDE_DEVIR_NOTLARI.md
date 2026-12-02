# SN-24 — Claude için proje devri

Bu çalışma, Module-T SN-24 tek WC kabininin etkileşimli 3D ürün görüntüleyicisidir.
Güncel kaynak revizyonu: c29376987081f924663c066014e79f8dc0eb72b0

## Kesinleşen ölçüler
- SN-24 dış tabanı: 143 × 143 cm.
- SN-24 dış yüksekliği: 230 cm. Önceki 250 cm tahmini iptal edilmiştir.
- 240 × 240 cm kabinlerin dış yüksekliği de 230 cm.
- 240 × 240 cm serisinden sonraki daha büyük ürünlerde dış yükseklik 260 cm.
- Bu paketteki 12 GLB varyantının hepsi SN-24, yani 143 × 143 × 230 cm'dir.
- Ürün ailesi kuralları: docs/sn24/assets/product-dimensions.json.
- Plandaki kapı etiketi 70 × 185 cm olarak yorumlanmıştır; dış ölçüleri keyfi değiştirme.

## Kullanıcının onayladığı davranışlar
- Gün ışığı sabittir; stüdyo/gün ışığı seçim düğmelerini geri ekleme.
- Dış 3D, ön, yan ve İç mekân görünümleri korunacak. İç kısmı kaldırma.
- İç mekân modunda ön/sağ duvar yüzleri ve ön dikmeler gizlenir; tavan yerinde kalır.
- Kapıyı aç / Kapıyı kapat düğmeleri modelin üzerinde, kaydırmadan erişilebilir.
- İç donanım: WC, lavabo, ayna, sabunluk, tesisat, havalandırma ve elektrik detayları.
- Priz/anahtar, sigorta kutusu ve iç LED için bilgi noktaları var.
- Malzeme ve donanım seçenekleri çalışacak; WC/duvar varyantı yenilendiğinde seçimler korunacak.
- Logo kaldırıldı. Logoyu veya sağ alttaki kaynak/model kapsamı kutusunu geri ekleme.
- Bilgi kartları başlık ve teknik bilgiler içerir. Ürün ailesi/konum notu,
  Fransız kaynak bağlantıları ve Yakından incele düğmesi kartlara geri eklenmeyecek.
- Rampa, giriş sahanlığı ve sundurma istenmiyor; ekleme.

## Modelin kaynağı ve teknik sınırı
Ürün geometrisi, verilen SN-24 planı ve iki dış fotoğraf üzerinden Python koduyla
üretilmiştir. Üreticiden alınmış CAD/SketchUp modeli değildir. Dış taban ve
230 cm yükseklik kullanıcı verisidir. Ekipman formları ve montaj konumları
temsili ürün görselleştirmesidir; üretim/sertifika beyanı üretme.

## Sürüm 2 (2 Aralık 2026) değişiklikleri
- Arayüz baştan yazıldı: İngilizce varsayılan + TR/EN düğmesi; Bebas Neue/Montserrat; 3 adımlı seçenek paneli (Yapı / Tesisat / Ekstralar).
- "Get a quote" butonları module-t.co.uk/contact/ adresine gider ve seçim özetini panoya kopyalar.
- Kapıya tıklayınca açılır/kapanır. Ölçek figürü (1,75 m) ayrı -fig modelinde; gizli halde gölge düşürmesin diye.
- 12 GLB yerine 8 GLB: duvar başına bir dosya, 3 WC tipi aynı dosyada (opt:wcclassic/inox/turk), meshopt ile ~175 KB.
- CPU yedek görüntüleyici kaldırıldı (WebGL olmayan tarayıcıda hata ekranı + fotoğraflar).
- Işık: model-viewer "neutral" ortamı (sabit; seçim düğmesi yok). Eski daylight.hdr kaldırıldı.
- GLB indirme düğmesi kaldırıldı; PNG görüntü indirme duruyor.
- Yayın klasörü dist/ yerine docs/sn24/ (GitHub Pages). Gömme kodu: EMBED.html. Sayfa yüksekliğini postMessage ile bildirir.
- Seçeneklerin hepsinin gerçekten satılıp satılmadığı henüz teyit edilmedi.
- (v2.1) Bilgi noktaları varsayılan olarak sadece kırmızı nokta; dokununca etiket+kart açılır, tekrar dokununca kapanır. "Tüm etiketleri göster" düğmesi hepsini açar/kapatır.
- (v2.1) Ölçek figürünün üstünde "İnsan · 1,75 m" etiketi. 360° düğmesi kaldırıldı.
- (v2.1) Renk seçimi çerçeve, köşe dikmeleri, çatı ve panel derzlerini de boyar ("Kabin rengi").

## Durum (2 Aralık 2026)
- Canlı: https://module-t-digital.github.io/module-t-3d/sn24/ — WordPress gömme kodu `sn24/EMBED.html`.
- Patrona sunum taslağı hazırlandı; onay bekleniyor.
- Açık işler: model üzerine Module-T logosu (kullanıcı orijinal renkli logoyu SVG/PNG gönderecek; logo yalnızca beyaz zeminde kuralı — renk seçimi artık çerçeveyi de boyadığından koyu renkte logoyu gizleme gibi bir çözüm gerekiyor), seçeneklerin satışta olup olmadığının teyidi, AR'ın gerçek telefonda testi, sonra diğer sanitasyon ürünlerine (SN-20, SN-21, SN-25...) aynı altyapıyla geçiş.
- Ofis konteyneri konfigüratörü ayrı proje: `office/` — bu sohbette ona dokunma.
