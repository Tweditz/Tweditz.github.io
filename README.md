# Kayra Oral • BGT 105 kişisel portfolyo

Ağ izleme, yazılım ve güvenlik çalışmalarını dokuz proje üzerinden anlatan iki dilli, statik bir site. Terminalde `projects` yazarak proje dizinini, `labs` ile eğitim adımlarını görebilirsin.

## Yerel kullanım

ZIP'i bir klasöre çıkar. Klasör yapısını koruyarak index.html dosyasını güncel bir tarayıcıda aç. Kurulum, paket yöneticisi ve yerel sunucu gerekmez. Dış profil bağlantıları internet gerektirir. Bazı tarayıcılar yerel dosyalarda pano veya kalıcı depolama izinlerini sınırlayabilir.

## Yapı

- index.html semantik sayfa iskeletini içerir.
- css/style.css değişkenler, Grid, Flexbox ve medya sorgularıyla düzeni yönetir.
- js/data.js iki dilin metinlerini, proje bilgilerini ve iletişim değerlerini tutar.
- js/main.js tarayıcı olaylarını ve arayüz güncellemelerini yönetir.
- assets klasöründe simge, Türkçe karakterleri içeren yerel WOFF dosyaları ve OFL lisansları bulunur. JetBrains Mono sistemde varsa kullanılır. Aksi halde DM Mono devreye girer.
- Terminal yalnızca önceden belirlenmiş komutları yorumlar. Form deneme amaçlıdır. Sunucuya veri göndermez.

## Yayın ve teslim

1. js/data.js içindeki contact nesnesi CV'deki e-posta, GitHub ve LinkedIn bilgileriyle dolduruldu. Proje, deneyim, sertifika ve araç bilgileri de CV'ye göre güncellendi. İki dildeki proje notlarını (özellikle kazanım cümlelerini) kendi deneyimine göre gözden geçir. assets/Kayra_Oral_CV.pdf dosyası ana sayfadaki CV butonuna bağlıdır ve telefon numaranı içerir. İstemiyorsan dosyayı değiştir veya butonu kaldır.
2. GitHub'da herkese açık bir depo oluştur. index.html, css, js ve assets öğelerini depo köküne yükle. Öğrenci numarası taşıyan ZIP'i herkese açık depoya koyma.
3. Depoda Settings → Pages → Deploy from a branch üzerinden main ve /(root) seçip kaydet. Yayın işlemi bitince verilen adresi gizli pencerede aç. Proje filtrelerini ve dosya yollarını kontrol et.
4. yayin_linki.txt içinde kullanıcı adı yazıldı. DEPO-ADI kısmını gerçek depo adınla değiştir. Aynı iki satırı Cluss LMS teslim notuna ekle. Değerlendirme bitene kadar erişimi koru.
5. Klasörün içeriğini aynı arşiv adıyla tekrar sıkıştır. ZIP açıldığında index.html ve yayin_linki.txt ilk seviyede görünmeli. Boyut 5 MB altında olmalı. Son teslim 15 Ocak 2027 Cuma 23.59.

## Tarayıcı kontrolü

- F12 ile Console'u aç. Sayfayı yenile ve hem yerel dosyada hem canlı sitede hata ve uyarıları kontrol et.
- 360, 390, 768, 960, 1024, 1440 ve 1920 piksel genişliklerde iki dili ve iki temayı dene. Alt yatay kaydırma çubuğu oluşmadığını doğrula.
- Menüyü klavyeyle açıp Escape ile kapat. Proje kartını Enter ile aç ve kapandıktan sonra odağın karta döndüğünü kontrol et.
- Terminalde help, whoami, projects, labs, skills, contact, bilinmeyen bir komut ve clear dene.
- E-postayı kopyala, boş ve geçerli formu dene. Tema seçiminin yenileme sonrasında korunduğunu kontrol et.

Sözlü doğrulama için Sozlu_Savunma_Rehberi.md dosyasına bak.
