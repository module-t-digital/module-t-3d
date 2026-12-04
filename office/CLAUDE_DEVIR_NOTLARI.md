# Ofis konteyneri konfigüratörü — Claude için devir notu (2 Aralık 2026)

Canlı: https://module-t-digital.github.io/module-t-3d/office/
Kod: `docs/office/` (yayın), `office/` (gömme kodu, Apps Script, bu not). Repo: module-t-digital/module-t-3d, GitHub Pages: main /docs.
SN-24 görüntüleyici ayrı proje: `sn24/` + `docs/sn24/` — bu sohbette ona dokunma.

## Mimari
- three.js r170 (yerel, `docs/office/assets/vendor/`), model GLB değil; `scene.js` konteyneri koddan üretir.
- `plans.js`: katalogdaki (OFFICE-CONTAINER-PLAN-UK.pdf) 15 tek modül plan: açıklıklar, bölmeler, mobilya/ıslak hacim (cm, x soldan, y arka duvardan). FURN = mobilya tipleri ve ölçüleri.
- `config.js`: ölçüler, kapı/pencere/klima tipleri (W02 = 600×400 WC penceresi), renkler, QUOTE_ENDPOINT, CONTACT_URL. Yeni ölçü = tek satır.
- Flatpack katlıyken duvarlar boşluksuz düz panel (`solid` grubu); kapı/pencere/klima (`open` grubu) yalnızca tamamen açılınca görünür.
- `app.js`: 6 adım + EN/TR metinler. `scene.js`: 3D, duvar boşlukları, ölçü çizgileri, flatpack animasyonu (base/mid/top katmanları).
- index.html'deki küçük script: 3D açılamazsa 25 sn içinde hata nedenini gösterir.

## Kesinleşen bilgiler (kullanıcıdan)
- Standart ölçüler: 300×240, 600×240, 1000×240 cm; dış yükseklik 260 cm. Üçü de flatpack ve monoblok satılır.
- Flatpack: müşteri kurar; istenirse uzaktan destek; süre değişken; bir tıra 10 adet; bağlantı noktaları fabrikada açılır, tesisat/elektrik bağlantılarını müşteri yapar.
- Monoblok: monte ve tesisatı hazır gelir.
- Pencere W01 970×1200 mm (OC-A10000.1 planı). Kapı D01 845×1960 mm olarak okundu — TEYİT EDİLMEDİ.
- 1000'lük varsayılan yerleşim plana göre: ön duvarda 3 pencere + 1 kapı.

## Akış
1 Teslimat (flatpack/monoblok, seçilmeden ilerlenmez) → 2 Ölçü → 3 Renk (şase ve panel ayrı) → 4 İç mekân → 5 Açıklıklar (duvar seç, kapı/pencere/klima/WC penceresi ekle, ‹ › kaydır, × sil; çakışma kontrolü) → 6 Özet → teklif.

İç mekân (2 Aralık 2026): çatı gizlenir, üstten bakılır. Plan kartı seçilince kapı/pencereler plandaki yerlerine gelir ve 5. adımda değiştirilebilir. Kullanıcı kapı/pencereleri kendisi değiştirdiyse (S.openEdited) sonradan seçilen plan dış cepheye dokunmaz; "Kapı ve pencereleri de plana göre yerleştir" düğmesi çıkar (kullanıcı isteği: dış cephe habersiz değişmesin); korunan bir kapı/pencere planın bölmesine/eşyasına denk gelirse aynı duvarda en yakın uygun yere kayar (yer yoksa planın açıklıkları kullanılır) ve durum mesajında sayısı yazar (3 Aralık düzeltmesi); sonradan yapılan her değişiklik planı "düzenlendi" yapar. Mobilya ve bölmeler sürüklenir (5 cm adım), seçilen öğe döndürülür/silinir (R, Delete); bölmeye kapı eklenip kaldırılır; klima iç ünitesi en yakın duvara yapışır; priz (FURN.socket, duvara yapışır) ve LED armatür (FURN.light, tavan katmanı) gerçek nesnedir: plan/boşken otomatik dağıtılır (LED'ler eşit aralık, prizler masalara yakın duvar), sürüklenir/silinir; −/+ en yakın boş yere ekler/sonuncuyu siler. Teknik föy planında sembolleriyle çizilir. Islak hacim varsa flatpack/monoblok tesisat notu çıkar. URL: `?plan=OC-22`.

## Patron geri bildirimi (4 Aralık 2026)
- Omegalar: uzun duvarlarda (ön/arka) sabit ara dikmeler. 6 m: 1,35 / 4,65 m; 10 m: 2,15 / 5,0 / 7,85 m (fabrika fotoğraflarından ölçüldü, yaklaşık; 3 m'de yok — teyit edilmedi). config.js SIZES.omegas. Kapı/pencere omegaya denk gelemez (fits → omegaHit); 6 m varsayılan açıklıklar buna göre değişti (pencere 0,74 / kapı 3,0 / pencere 5,26). 3D, föy planı ve görünüşlerde çiziliyor.
- Panel yuvaları (4 Aralık): standart panel 1000 mm; kapı (D01) ve pencere (W01) bir panelin yerine geçer, sadece yuva merkezlerine konur (app.js slotsFor/cands/fits). 6 m uzun duvar: fabrika çiziminden SIZES.slots = 0,77 / 1,99 / 2,99 / 3,99 / 5,23 (uçlar omegaya binmesin diye 0,85/5,13'ten çekildi; açıklık omegaya değerse fits reddeder). 10 m ve 3 m: omegalar ve köşeler arasına ortalanmış 1000 mm paneller (TAHMİN — 10 m: 1,117 / 3,075 / 4,075 / 5,925 / 6,925 / 8,883; 3 m: 1,0 / 2,0). Kısa duvarlar: ortada tek yuva (1,2 m; 6 m çiziminde 585|1000|585). WC penceresi ve klima serbest. 3D'de panel birleşim çizgileri. Bekleyen: 10 m ve 3 m standart panel çizimleri, çizimdeki yeşil 1–4 numaralarının anlamı, 3 m çizimindeki W4 1200/1000 ve W5 1975/1000 pencereler standart mı.
- Renkler: çerçeve RAL 9002 / 7016 / "Diğer renkler" (RAL_OTHER açılır listesi); panel aynısı + ahşap görünümlü. Ahşap seçilince çerçeve zorunlu RAL 7016, diğer çerçeve renkleri kilitli; kapı ve pencere çerçeveleri antrasit (fabrika fotoğrafı). Eski 'grey' (7035) artık 'ral7035'.
- Islak hacim (klozet, lavabo, duş, mutfak tezgâhı; FURN.against): her zaman sırtı en yakın duvar yüzüne (dış duvar veya bölmenin bir yüzü) dayalı; yön otomatik, döndürme yok; yakın mesafede mevcut yön korunur (app.js snapToWall).
- 4 Aralık akşam: kapı üstü oval dış lamba 3D'de; koyu panelde (RAL 7016 vb., luminance<.25) ve ahşapta pencere çerçeveleri antrasit; dış kapı açılış yönü (item.hinge 'l'/'r', listede ⇄) 3D + föy planı + görünüşte; iç mekânda oda m² etiketleri (plans.js roomAreas, taşkın dolgusu; föy de aynısını kullanır); fareyle üstüne gelince eşya adı; bölmedeki iç kapının konumu (seçim çubuğunda ‹ ›, 10 cm); klima çift: iç ünite eklenince aynı duvarın dışına dış ünite, dış ünite eklenince içine iç ünite (pair), biri silinince diğeri de silinir; özette ayrı "Klima" satırı.
- İç mekân ekleme düğmeleri iki grupta: "Ürüne dahil olanlar" (ıslak hacim, bölme, klima, priz/LED) ve "Yerleşimi deneyin (ürüne dahil değil)" (mobilya).
- Adım düğmeleri: İleri büyük ve koyu, sonraki adımın adını yazar; "Teklif iste" ara adımlarda çerçeveli/sade, Özet adımında büyük kırmızı.
- Açıklık–iç mekân çakışması (5. adım): kapı/pencere ‹ › ile kaydırılırken ya da eklenirken iç mekândaki eşya/bölme engel olursa durur, çatı gizlenir, engel kırmızı yanar ve kutu çıkar: "Eşyayı kenara kaydır" (eşyaları en yakın boş yere taşır, kapıyı istenen yere koyar; bölmede yok), "Engelin ötesine atla", "Vazgeç".
- Mobilyalar temsilidir ibaresi: iç mekân panelinde not, 3D'de sarı etiket, özette "(temsili, dahil değil)", föyde lejant ve şartname satırı. Islak hacim özet satırı ayrı.

## Otomatik kural testi (4 Aralık)
- `office/tests/run_rules.py` + `rules_fuzz.js` (rastgele işlem: plan, açıklık ekle/kaydır/sil, eşya ekle/taşı/sil, bölme ekle/uzat, iç kapı, renk, ölçü) ve `rules_plans.js` (15 plan). `?debug=1` ile app.js `window.__mt` kancası açılır.
- Kurallar: kapı/pencere panel yuvasında, omegaya/köşeye/birbirine binmiyor, içeriden engellenmiyor; eşyalar konteyner içinde, çakışmasız, kapı geçişleri boş; ıslak hacim tüm genişliğiyle bir duvara/bölmeye yaslı; bölmeler içeride, ≥40 cm, kapısı duvarda, kapı geçişi başka bölmeye değmiyor; klima iç/dış çifti tam; oda alanları toplamı ≤ taban.
- Bulunup düzeltilenler: plan/boş iç mekânda eşsiz klima dış ünitesi; prizin üstüne bölme; iç kapı geçişinin başka bölmeye değmesi; bölmenin kendi doğrultusunda dışarı taşınması; bölme değişince havada kalan klozet/tezgâh (artık yeniden yaslanır, yer yoksa değişiklik geri alınır); kısa bölmeye yarım yaslanan tezgâh; LED'ler artık oda başına (8 m²'de bir).
- HER DEĞİŞİKLİKTEN SONRA çalıştır; 0 ihlal beklenir.

## Teknik föy (iç ekip, 2 Aralık 2026)
- Amaç: mimarın elle çizdiği plan + iş emrini (fiche technique) konfigüratörden otomatik üretmek. Şimdilik sadece Module-T UK (EN); başarılı olursa diğer şirketler.
- İç mod: `?internal=1` ile açılınca sayfa içi "Module-T ekip girişi" kartı çıkar (tarayıcı prompt'u değil; iptal = normal müşteri görünümü). Ekip modunda başlıkta "Ekip modu · Çıkış" etiketi var. Şifre (kodda yalnız SHA-256 özeti, TEAM_HASH). Doğru şifre tarayıcıda hatırlanır; `?internal=0` çıkış yapar. Özet adımında "Teknik föy (PDF)" düğmesi çıkar. Şifre kullanıcıya sohbette verildi; repoya yazılmadı. Bu gerçek erişim kontrolü değil (statik, herkese açık site) — gerçek koruma için iç aracı ayrı, girişli bir yere taşımak gerekir (Cloudflare Access veya Google Workspace'e kısıtlı Apps Script önerildi).
- `docs/office/assets/sheet.js`: COMPANIES (şirket başlık/adres), GENERAL (genel şartname metni, FR260826 föyünün 5–6. sayfalarından çevrildi), planSvg (ölçülü plan, kodlar, kapı yayları, mobilya sembolleri, oda m²), elevationSvg (4 cephe, kapı üstü lamba), projectSpec (seçimlerden madde madde şartname), sheetHtml (sayfalar).
- Sayfalar: 1 plan + ön görünüş, 2 arka/sol/sağ görünüş, 3 proje şartnamesi, 4 3D görüntüler (scene.capture), 5–6 genel şartname. PDF = tarayıcının "PDF olarak kaydet"i (A4, kenar boşluğu yok).
- Referans: önek + YYAA + ayın sıra no (ör. UK261201). FR örneklerinden çıkarım (FR261214, FR260826); kullanıcı kuralı bilmiyor. Sıra no tarayıcı başına localStorage'da tutulur, elle değiştirilebilir — ortak sayaç değil.
- Seçenekler (S.opts, kullanıcı onayı 2 Aralık): müşteri Özet adımında panjur, güvenlik parmaklığı, PMR kapı+WC, iç yükseklik 240/250/260/270 seçer (yükseklik 3D'yi de yükseltir; panjur/parmaklık 3D'de görünür). İç ekip föy penceresinde yalıtım paketi (Standart: duvar 50 mm PU, tavan 40 mm PU, çatı 50 mm PU, zemin yalıtımsız / 100 mm poliüretan / 100 mm taş yünü — biri 100 olunca hepsi 100, zemin 100 mm taş yünü; Feyza Nur Şahin'in bilgisi, 3 Aralık) ve zemin taşıma (standart/güçlendirilmiş) seçer ve müşterinin seçtiklerini değiştirebilir. Hepsi şartnameye ve özete yansır.
- Zemin: UK için de Fransa föyü değerleri (16 mm fiber çimento + 2,5 mm PVC) — kullanıcı kararı.
- Teyit bekleyenler: UK şirket no/VAT (alt bilgide yok); 100 mm pakette çatı da 100 mm mi (şimdilik 50 mm PU yazılıyor); referans sayfaları (7–8) UK için eklenmedi; FR föyündeki ürün fotoğrafları kullanılmadı.

## Açık işler
- Teklif formu: `office/apps-script.gs` kullanıcı tarafından yayınlanıp URL `QUOTE_ENDPOINT`'e yazılınca form sayfa içinde açılır; şu an boş → seçimleri kopyalayıp module-t.co.uk/contact/ açar.
- Renk seçenekleri (RAL 9002 / 7035 / 7016) varsayım — teyit gerek.
- İç mekân plan konumları çizimden okunarak yaklaşık girildi. Sitede adı olmayan planların (OC-10, 11, 16, 20, 24, 25, OC-A10000.1) adlarını ben verdim. W02 OC-10'da "600/600" olabilir, 600×400 alındı. Kapı D01 845×1960 sitede (OC-A6000.3 sayfası) teyit edildi.
- Dışarıda kalanlar: 1170×240 (OC-A11700.2, OC-17/18/19), çift modül (OC-12..15, 26, 27), iki katlı bina. Kullanıcı 1170'i şimdilik istemedi.
- Sitede dış boya RAL 9002 gri yazıyor; konfigüratörde ilk renk "Gri beyaz (RAL 9002)" — teyit edilebilir.
- Çakışma yasak (kullanıcı isteği): eşya başka eşyanın veya bölmenin üstüne gelemez (plans.js itemRect/wallRect/hits). Ekleme en yakın boş yere yapılır, yer yoksa uyarı; sürüklerken eşya imleci izler, işaret yeşil (yerleşebilir) / kırmızı (çakışma veya dışarıda); kırmızıda bırakılırsa son yeşil konuma döner; döndürme ve bölme ekleme yer yoksa yapılmaz. Klima iç ünitesi yalnız bölmeler ve diğer klimalarla çakışır. Bölme–bölme çakışması kontrol edilmez (T birleşimler yüzünden).
- Açıklık boşlukları (plans.js openingZones/innerDoorZones): dış kapının önünde 60 cm, iç kapının iki yanında 45 cm geçiş; bölme pencereye denk gelemez. Eşya/bölme taşırken ve açıklıklar adımında kapı/pencere kaydırırken uygulanır. Katalog planları bu kurallara göre temizlendi (birkaç WC/lavabo konumu kaydırıldı). Engel olunca sahnenin altında kısa neden notu (#reason) çıkar, 2,6 sn'de kaybolur.
- Bölme uzunluğu: seçili bölmenin uçlarında ↔ tutamaçları (sürükle, yeşil/kırmızı önizleme) ve seçim çubuğunda Uzunluk −/+ (10 cm, dış duvara değmeyen ucu değiştirir). En az 40 cm; kısalırken iç kapı sığdığı sürece kayar.
- AR yok; mobil cihazda gerçek test yapılmadı.

## Kullanıcı tercihleri
- Türkçe, kısa ve net cevap. Değişiklikleri test edip GitHub'a yükle; kullanıcı 2 Aralık'ta main'e gönderilmesini açıkça onayladı. Yeni repo açamazsın.
- Logo (2 Aralık): `docs/office/assets/module-t-logo.png` (kullanıcının gönderdiği Global.pdf'ten, şeffaf). Görüntü kartının beyaz üst barında tam renkli; 3D sahnenin sağ alt köşesinde (mobilde sağ üst) %35 saydam filigran. Ayrıca kullanıcının açık isteğiyle zeminde %6 saydam logo var (gri zemin üstünde; marka kuralının bilinçli istisnası, yalnız iç mekân görünür/açıkken).
- Telif: tüm konfigüratör dosyalarının başında © 2026 Module-T notu; `docs/office/LICENSE.txt` ve `office/LICENSE.txt` (tüm hakları saklı, EN/TR; tüzel kişi adı genel "Module-T" yazıldı — kullanıcı isterse şirket unvanı eklenir). Görünümün altında küçük telif satırı.
- Geri al: rebuild() her yapılandırma değişikliğini kaydeder (görünüm/adım/dil hariç, 200 adım). "Geri al" (Ctrl+Z) bir adım, "Tümünü geri al" açılıştaki yapılandırmaya döner ama teslimat seçimini korur; o da geri alınabilir. "Baştan başla" da geri alınabilir.
- Logo kuralı: orijinal renkli Module-T logosu yalnızca kendisi beyaz olan zeminde; beyaz/ters logo veya renkli zemin üstüne beyaz kutu yok.
