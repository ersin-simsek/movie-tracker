[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

[Canlı uygulamayı aç](https://ersin-simsek.github.io/movie-tracker/)

## Projenin çıkış noktası

MovieTracker, Polonya'daki Erasmus+ eğitimim sırasında web uygulamaları programlama dersi kapsamında geliştirdiğim bir projedir.

Kullanıcıların filmleri inceleyebildiği, kişisel izleme listeleri oluşturabildiği, filmleri puanlayabildiği ve izleme geçmişlerini düzenleyebildiği responsive bir web uygulamasıdır.

Proje, JavaScript ve tarayıcı tabanlı yerel veri depolama kullanılarak geliştirilmiş bir ön yüz uygulamasıdır.

## Özellikler

- Hazır film kataloğunu inceleyin. Film adı, yönetmen veya konuya göre arayın, türe göre filtreleyin ve puan, yıl veya ada göre sıralayın.
- İzleme listesi oluşturun, filmleri izlendi olarak işaretleyin, favorilerinizi kaydedin ve beş yıldız üzerinden puan verin. Son görüntülenen filmlere ve izleme istatistiklerine bakın.
- Film önerilerini inceleyin, kendi film kayıtlarınızı ekleyip düzenleyin ve açık veya koyu temaya geçin.
- Misafir modunu, demo profili veya yerel profili kullanın. Profil verilerini dışa aktarın, içe aktarın veya sıfırlayın.

## Teknoloji ve veriler

HTML, CSS ve yalın JavaScript. GitHub Pages statik uygulamayı sunar. Film kataloğu istemciyle birlikte gelir. Profiller, listeler ve puanlar mevcut tarayıcının Local Storage alanında saklanır. Profiller yerel tanımlayıcılardır. Uygulamada arka uç, sunucu tarafında kimlik doğrulama ve parola toplama yoktur.

## Yerel çalıştırma

Tarayıcıda `index.html` dosyasını açın veya depo dizininde Python 3 ile statik bir sunucu başlatın.

```bash
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Testler

JavaScript sözdizimi kontrolünü ve altı veri içe aktarma ve görüntüleme regresyon testini Node.js 24 ile çalıştırabilirsiniz. Ek paket gerekmez.

```bash
node --check app.js
node --test tests/import-and-render.test.cjs
```

[GitHub Actions CI](https://github.com/ersin-simsek/movie-tracker/actions/workflows/ci.yml), `main` dalına yapılan push ve pull request işlemlerinde bu kontrolleri çalıştırır.

## Görsel kaynakları

Film afişleri TMDB üzerinden sunulur. Fragman bağlantıları bir YouTube araması açar. Proje, eğitim amaçlı ve ticari olmayan bir ders çalışmasıdır.
