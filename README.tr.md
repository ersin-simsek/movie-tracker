[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

MovieTracker'ı Polonya'daki Erasmus+ eğitimim sırasında aldığım web uygulamaları programlama dersi kapsamında geliştirdim.

Amacım, kullanıcıların filmleri inceleyebileceği, izlemek istedikleri filmleri bir listeye ekleyebileceği ve izledikleri filmleri puanlayabileceği bir web uygulaması oluşturmaktı. Projeyi HTML, CSS ve JavaScript kullanarak hazırladım. Kullanıcıların listeleri ve tercihleri tarayıcıda saklanıyor. Uygulama farklı ekran boyutlarına uyum sağlıyor.

**[Canlı demoyu aç](https://ersin-simsek.github.io/movie-tracker/)** · HTML · CSS · JavaScript

## Uygulama ne yapıyor?

- Hazır film kataloğunu inceleme; ada, yönetmene veya konuya göre arama, türe göre filtreleme ve puan, yıl ya da ada göre sıralama.
- İzleme listesi oluşturma, filmleri izlendi olarak işaretleme, favorileri kaydetme ve beş yıldız üzerinden puanlama; son görüntülenen filmleri ve basit izleme istatistiklerini görme.
- Önerileri görme, kendi film kayıtlarınızı ekleyip düzenleme ve açık/koyu tema arasında geçiş.
- Misafir modunu, demo profilini veya yerel bir profili kullanma; yerel profil verilerini dışa aktarma, içe aktarma veya sıfırlama.

Profiller yalnızca bu tarayıcıdaki yerel adlardır. Arka uç, sunucu hesabı veya parola toplama yoktur; listeler ve puanlar tarayıcının yerel depolama alanında kalır.

## Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açın veya depo dizininde Python 3 ile statik bir sunucu başlatın:

```bash
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Testler

Node.js 24 ile, ek paket gerekmeden:

```bash
node --check app.js
node --test tests/import-and-render.test.cjs
```

Bu kontroller sözdizimini ve altı içe aktarma/görüntüleme regresyon testini kapsar. İçe aktarılan veriler kullanılmadan önce doğrulanır ve film metinleri HTML dizgileri yerine DOM özellikleri üzerinden görüntülenir. [GitHub Actions CI](https://github.com/ersin-simsek/movie-tracker/actions/workflows/ci.yml) aynı kontrolleri `main` dalına yapılan push ve pull request işlemlerinde çalıştırır.

## Görsel kaynakları

Film afişleri TMDB üzerinden sunulur; fragman bağlantıları bir YouTube araması açar. Bu, eğitim amaçlı ve ticari olmayan bir ders projesidir.
