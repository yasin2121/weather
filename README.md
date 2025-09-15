# Hava Durumu Uygulaması (Weather App)

Modern ve kullanıcı dostu bir hava durumu uygulaması. OpenWeatherMap API'sini kullanarak gerçek zamanlı hava durumu bilgilerini gösterir.

## 🌟 Özellikler

- **Şehir Arama**: Herhangi bir şehrin hava durumunu arayabilirsiniz
- **Konum Bazlı Hava Durumu**: Mevcut konumunuzun hava durumunu otomatik olarak gösterir
- **Detaylı Bilgiler**: Sıcaklık, nem, rüzgar hızı, basınç ve görüş mesafesi
- **Türkçe Arayüz**: Tamamen Türkçe kullanıcı arayüzü
- **Responsive Tasarım**: Mobil ve masaüstü cihazlarda mükemmel çalışır
- **Mock Data Desteği**: API anahtarı olmadan da çalışır (örnek verilerle)

## 🚀 Kullanım

### 1. Projeyi İndirin
```bash
git clone <repository-url>
cd weather
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. API Anahtarı Ayarlayın (Opsiyonel)

Ücretsiz API anahtarı almak için [OpenWeatherMap](https://openweathermap.org/api) sitesine kayıt olun.

`.env` dosyasını düzenleyin:
```env
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

**Not:** API anahtarı olmadan da uygulama çalışır (örnek verilerle).

### 4. Uygulamayı Çalıştırın
```bash
npm start
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## 📁 Proje Yapısı

```
weather/
├── public/
│   └── index.html              # Ana HTML dosyası
├── src/
│   ├── components/             # React bileşenleri
│   │   ├── SearchForm.js       # Arama formu bileşeni
│   │   ├── SearchForm.css      # Arama formu stilleri
│   │   ├── WeatherCard.js      # Hava durumu kartı bileşeni
│   │   └── WeatherCard.css     # Hava durumu kartı stilleri
│   ├── services/               # API servisleri
│   │   └── weatherApi.js       # OpenWeatherMap API servisi
│   ├── App.js                  # Ana uygulama bileşeni
│   ├── App.css                 # Ana uygulama stilleri
│   ├── index.js                # Uygulama giriş noktası
│   └── index.css               # Global stiller
├── .env                        # Çevre değişkenleri
├── package.json                # NPM yapılandırması
└── README.md                   # Proje belgelendirmesi
```

## 🎨 Ekran Görüntüleri

### Ana Sayfa
![Ana Sayfa](https://github.com/user-attachments/assets/246f76dc-93a2-40f7-98d9-db74c1b82c60)

### Hava Durumu Bilgileri
![Hava Durumu](https://github.com/user-attachments/assets/d303230b-9439-4f8c-b3a0-b186657725e4)

## 🛠️ Teknolojiler

- **React 18**: Modern React hooks ile
- **OpenWeatherMap API**: Hava durumu verileri
- **CSS3**: Modern styling ve animasyonlar
- **HTML5 Geolocation**: Otomatik konum tespiti

## 📱 Kullanım Kılavuzu

1. **Otomatik Konum**: Uygulama açıldığında mevcut konumunuzun hava durumunu gösterir
2. **Şehir Arama**: Arama kutusuna şehir adı yazıp arama yapabilirsiniz
3. **Detaylı Bilgiler**: Hava durumu kartında sıcaklık, nem, rüzgar ve diğer bilgileri görürsünüz

## 🔧 Geliştirme

### Test Çalıştırma
```bash
npm test
```

### Production Build
```bash
npm run build
```

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add some amazing feature'`)
4. Branch'i push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🆘 Destek

Sorunlar için [Issues](../../issues) sayfasını kullanabilirsiniz.