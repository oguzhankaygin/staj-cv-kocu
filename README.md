# Staj ve CV Başvuru Koçu

Staj ve ilk iş ilanlarını CV’nizle karşılaştırın, eksik becerileri görün ve mülakat pratiği yapın.

[Tarayıcıda kullan](https://oguzhankaygin.github.io/staj-cv-kocu/)

Telefonda tarayıcı menüsündeki **Ana ekrana ekle** (iPhone’da Paylaş → Ana Ekrana Ekle) seçeneğiyle uygulama gibi açabilirsiniz; bir kez açıldıktan sonra internetsiz de çalışır.

## Nasıl çalışır?

1. **Çevrimdışı eşleştirme.** İlanı ve CV’yi düz metin olarak yapıştırıp **CV’yi karşılaştır** düğmesine basın. Araç, becerileri ve CV biçimini tarayıcınızda inceler. Kurgusal bir yazılım stajıyla denemek için **Örnek yükle** düğmesini kullanın.
2. **Claude’da aç.** Araç, Türkçe istemi panoya kopyalar ve Claude’u yeni sekmede açar. Otomatik kopyalama kullanılamazsa hazır istemi elle kopyalayın. İstemi kendi Claude hesabınızdaki yeni sohbete yapıştırıp gönderin.
3. **Claude’un yanıtını yapıştır.** JSON yanıtının tamamını yapıştırıp **Yanıtı incele** düğmesine basın. Eksik becerileri, CV madde önerilerini, mülakat sorularını ve ön yazı açılışını sekmelerde inceleyin. İlana özel çevrimdışı soru seti ve STAR denetimi için eşleştirme sonucundaki **Mülakata hazırlan** düğmesini kullanın.

## İlan takibi

**İlan takibi** bölümüne ilan metnini yapıştırıp bilgileri çıkarın. Kurum ve pozisyon başlığını, konumu, çalışma şeklini ve son tarihi kontrol edip kaydedin. Tarih eksikse elle ekleyebilirsiniz. Yıl yazılmamışsa bugün veya sonrasındaki ilk geçerli tarih kullanılır.

En fazla 100 ilanı son tarihe veya CV uyumuna göre sıralayın. CV’nizi **İlan ve CV** bölümüne bir kez ekleyerek her ilanın kapsama oranını ve eksik zorunlu becerilerini görün. Durum ve notları tablodan güncelleyin. Tüm listeyi CSV olarak, seçili ilanların son tarihlerini ise 1 ve 3 gün öncesine hatırlatma içeren gün boyu etkinlikler olarak (.ics) indirin.

Toplu önceliklendirme için ilanları seçip **Seçili ilanları Claude’da aç** düğmesine basın. İstem, maskelenmiş başlıkları, tanınan gereksinim bölümlerini ve CV’yi en fazla 30.000 karaktere sığdırır. Claude’un JSON yanıtını sıralama alanına yapıştırarak öncelikleri, gerekçeleri ve başvuru stratejilerini inceleyin. Geçersiz öğelerin sayısı sonuçta gösterilir.

## İlan güvenlik kontrolü

1. Bir ilan metnini **İlan güvenlik kontrolü** bölümüne yapıştırıp **Kontrol et** düğmesine basın. Takip ettiğiniz ilanlarda risk rozetini görebilir ve **Güvenlik kontrolü** düğmesiyle ayrıntıları açabilirsiniz.
2. Kısa ilan alıntılarını ve her işaretin doğrulama adımını inceleyin. Bir yüksek işaret **Yüksek risk**, en az iki orta işaret **Dikkat** sonucunu verir. Diğer durumlarda **Belirgin işaret yok** gösterilir. Doğrulama listesini Markdown olarak kopyalayabilirsiniz.
3. İsterseniz **Claude’da aç** ile maskeli ilanı ve kural sonucunu içeren istemi hazırlayın. İstemi kontrol edip Claude’a yapıştırın ve dönen JSON’u inceleme alanına ekleyin. Maskeli ilanda bulunamayan alıntılar çıkarılır ve çıkarılan öğe sayısı gösterilir. Claude daha düşük bir düzey bildirirse kural düzeyi korunur.

Kurallar Türkçe ve İngilizcede yaygın işaretleri arar. Alıntılar ve eksik bilgi tahminleri ilan metnine dayanır. **Belirgin işaret yok**, ilanın güvenli olduğu anlamına gelmez. Kurallar işverenin kimliğini veya ilanın doğruluğunu kendiliğinden doğrulamaz. Bağımsız kontrol alanına girilen metin tarayıcı deposuna yazılmaz.

Dolandırıcılık sonrası başvuru bilgileri için [Adalet Bakanlığının mağdur rehberine](https://magdurbilgi.adalet.gov.tr/311/Dolandiricilik) ve [e-Devlet UYAP Vatandaş Portalı’na](https://www.turkiye.gov.tr/uyap-portali-vatandas-girisi) bakabilirsiniz.

## Ön yazı

1. **İlan ve CV** bölümüne CV’nizi ekleyin. Takip ettiğiniz ilanın **Ön yazı** düğmesine basın. Kurum ve pozisyon adını kontrol edin, ilanı nereden duyduğunuzu ve staj için uygun olduğunuz tarihleri yazın. Kuruma neden başvurduğunuzu kendi sözlerinizle bir veya iki cümlede anlatın.
2. Türkçe veya İngilizceyi ve resmî veya samimi-profesyonel tonu seçip **Çevrimdışı taslak oluştur** düğmesine basın. Taslak, CV’de kanıt satırı bulunan en fazla üç eşleşen beceriyi içerir. Kuruma özel neden boşsa metinde bir yer tutucu çıkar.
3. Taslağı düzenleyin veya kendi ön yazınızı yapıştırın. Sözcük sayacında önerilen 250–400 sözcük aralığını, CV’de karşılığı bulunmayan becerilerin geçtiği cümleleri ve ilanın hangi beceri anahtar kelimelerinin yazıda yer aldığını kontrol edin.
4. Claude kullanmak isterseniz **Claude’da aç** ile maskeli istemi hazırlayın. İstemi Claude’a gönderip JSON yanıtını **Claude yanıtını içe aktar** alanına yapıştırın. Araç, CV’de bulunamayan alıntılara sahip kanıtları tek tek çıkarıp sayar. Aktarılan ön yazıyı düzenleyebilirsiniz.
5. Metni kopyalayın, .txt olarak indirin veya yazdırın. **Ön yazı hazırlandı olarak işaretle** düğmesi ilanın takip durumunu günceller. Takip notunu tablodan ekleyebilirsiniz. Ön yazı taslakları açık sayfada ilan bazında tutulur. Sayfa kapanınca taslaklar silinir.

Denetim, yerel sözlükteki beceri adlarının geçişini arar. Bir beceriyi öğrenmek istediğinizi belirten cümleler de işaretlenebilir. Alıntı doğrulaması, alıntının CV’de bulunduğunu kontrol eder. Alıntının Claude’un iddiasını destekleyip desteklemediğini okuyarak değerlendirin.

## Mülakat hazırlığı

1. CV karşılaştırmasından sonra **Mülakata hazırlan** düğmesine basın. İlan takibinde de durumunu **Mülakat** yaptığınız ilanda aynı düğmeyi kullanabilirsiniz.
2. Türkçe veya İngilizceyi seçin. İlan ve CV’den çıkarılan kısa kanıtlarla birlikte 10 soru sunulur. Teknik, davranışsal ve motivasyon sorularının yanında, CV’deki proje veya deneyimi açan sorular ve eksik beceriyi dürüstçe ele alma önerileri yer alır. Veri azsa set genel sorularla tamamlanır.
3. Cevap taslağınızı yazıp **Denetle** düğmesine basın. Kontrol listesi Durum, Görev, Eylem ve Sonuç izlerini, ölçülebilir sonucu, kişisel katkıyı, klişeleri ve yaklaşık konuşma süresini inceler. Önerilen süre 1–2,5 dakikadır. Cevaplar ilan ve dil bazında bu tarayıcıda kaydedilir. Çalışma kâğıdını Markdown olarak indirebilir veya yazdırabilirsiniz.
4. Daha ayrıntılı geri bildirim için **Claude’da prova et** veya **İstemi kopyala** ile hazırlanan istemi kendi Claude hesabınızda yeni bir sohbete yapıştırın. İlk JSON yanıtını karta aktararak her taslak için STAR geri bildirimini ve ilk prova sorusunu görün. Sözlü provayı aynı Claude sohbetinde her seferinde bir soruya cevap vererek sürdürün.

Soru üretimi ve yerel denetim çevrimdışı çalışır. Sözlük ve ifade kalıpları her deneyimi ya da farklı anlatım biçimini yakalayamayabilir. STAR puanı, cevap kalitesi veya işveren değerlendirmesi yerine gözden geçirilecek ipuçlarını gösterir. Claude akışı internet ve öğrencinin kendi hesabını kullanır.

## Gizlilik

Sayfa girdi ve yanıtları tarayıcıda işler. **Temizle** CV karşılaştırması alanındaki metinleri ve sonuçları siler. İlanlar, notlar ve CV yalnızca takip bölümündeki saklama kutusunu işaretlediğinizde localStorage’a yazılır. İşareti kaldırmak saklanan kopyayı siler. Mülakat cevapları, takipteki saklama kutusundan bağımsız olarak tarayıcıya yazılır. **Verilerimi sil** takip verilerini, CV’yi ve mülakat cevaplarını hem sayfadan hem tarayıcı kaydından kaldırır. İşletim sistemi panosuna kopyalanan istemi pano geçmişinizden ayrıca kaldırabilirsiniz.

Tek ilan ve mülakat istemlerinde maskeleme varsayılan olarak açıktır. Mülakat istemi cevap taslaklarını da maskeler. Toplu ilan, güvenlik kontrolü ve ön yazı istemlerinde maskeleme her zaman uygulanır. İlan ve CV’deki yaygın e-posta, telefon, 11 haneli kimlik numarası ve adres satırı biçimlerini `[GİZLİ]` ile değiştirir. Maskeleme adları ve tüm adres biçimlerini yakalayamaz. Paylaşmadan önce hazır istemi okuyun. İstemi Claude’a yapıştırıp gönderirseniz paylaştığınız metin Claude’a aktarılır.

## Sınırlamalar

Beceri kapsaması yerel sözlüğe ve dil sezgisellerine dayanır. Bölüm başlıkları, eşanlamlılar ve Türkçe ekler her yazımda yakalanmayabilir. Beceri geçişleri yetkinliğin düzeyini göstermez. CV uzunluğu için kullanılan 100–650 kelime aralığı ve madde ölçümleri genel göstergelerdir. Kapsama oranı bir işverenin ATS puanını veya başvuru sonucunu tahmin etmez. Alıntıları CV’de birebir geçmeyen öneriler, maskeli alıntılar da dahil olmak üzere, sonuçtan çıkarılır. Claude’un önerilerini kullanmadan önce doğrulayın. İlan bilgileri metindeki anahtar kelimelerden çıkarılır. Kaydetmeden önce özellikle son başvuru tarihini ve konumu kontrol edin. Takvim uygulamanızın içe aktarılan hatırlatmaları desteklediğini doğrulayın.

## Yerel çalıştırma ve test

```sh
python3 -m http.server -d docs
npm test
```

Tarayıcıda `http://localhost:8000` adresini açın. Testleri Node.js 22 ile çalıştırın.

## Katkı

Beceri ve eşanlamlılar `docs/lib/beceriler.js` dosyasında yer alır. Değişiklikleri `node --test tests/` ile doğrulayın. Site dosyaları `docs/` dizininden GitHub Pages üzerinde yayınlanabilir. Uygulama derleme ve bağımlılık kurulumu gerektirmez.

Lisans MIT.

## Gerekli bilgiler

Yok.
