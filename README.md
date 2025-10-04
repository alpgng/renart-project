# RenArt - Ürün Listesi Uygulaması

Bu proje, altın fiyatına göre dinamik olarak fiyatlandırılan mücevher ürünlerini listeleyen bir web uygulamasıdır. Uygulama, bir Next.js backend API'si ve React frontend'i içerir.

## Özellikler

- **Dinamik Fiyatlandırma**: Ürün fiyatları, gerçek zamanlı altın fiyatına göre hesaplanır
- **Renk Seçimi**: Her ürün için sarı, beyaz ve rose altın seçenekleri
- **Popülerlik Puanı**: Ürünlerin popülerlik puanları 5 yıldız üzerinden gösterilir
- **Carousel**: Ürünler arasında gezinmek için kaydırılabilir carousel
- **Responsive Tasarım**: Mobil ve masaüstü cihazlar için optimize edilmişArrayüz
- **Filtreleme**: Fiyat ve popülerlik puanına göre filtreleme seçenekleri

## Teknoloji Stack'i

- **Frontend**: React, Next.js, Tailwind CSS
- **Backend**: Next.js API Routes
- **Veri Kaynağı**: JSON dosyası ve harici altın fiyatı API'si
- **Paket Yöneticisi**: npm

## Kurulum

1. Projeyi klonlayın:
   ```bash
   git clone https://github.com/yourusername/renart-project.git
   cd renart-project
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın

## Dağıtım (Deployment)

Bu proje Vercel'e kolayca dağıtılabilir:

1. [Vercel](https://vercel.com) hesabı oluşturun
2. GitHub reponuzu Vercel'e bağlayın
3. Vercel'in otomatik dağıtım sürecini takip edin

## Proje Yapısı

```
renart-project/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── products/
│   │   │       └── route.ts       # Ürün API endpoint'i
│   │   ├── page.tsx               # Ana sayfa
│   │   └── layout.tsx             # Uygulama layout'u
│   ├── components/
│   │   ├── ColorPicker.tsx        # Renk seçici bileşeni
│   │   ├── ProductCard.tsx        # Ürün kartı bileşeni
│   │   ├── ProductCarousel.tsx    # Ürün carousel bileşeni
│   │   └── StarRating.tsx         # Yıldız puanı bileşeni
│   ├── data/
│   │   └── products.json          # Ürün verileri
│   ├── styles/
│   │   └── carousel.css           # Carousel stilleri
│   ├── types/
│   │   └── product.ts             # TypeScript tipleri
│   └── utils/
│       └── priceCalculator.ts     # Fiyat hesaplama fonksiyonları
├── public/
│   └── ...                        # Statik dosyalar
├── package.json
└── README.md
```

## Fiyat Hesaplama Formülü

Ürün fiyatları aşağıdaki formüle göre hesaplanır:

```
Fiyat = (popülerlikPuanı + 1) * ağırlık * altınFiyatı
```

- `popülerlikPuanı`: 0 ile 1 arasında bir değer
- `ağırlık`: Gram cinsinden ürün ağırlığı
- `altınFiyatı`: Gram başına USD cinsinden altın fiyatı

## Lisans

MIT
