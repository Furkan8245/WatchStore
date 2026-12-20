export const WATCH_FORM_CONFIG = {
  labels: {
    brand: 'Marka',
    model: 'Model',
    price: 'Satış Fiyatı (TL)',
    originalPrice: 'Orijinal Fiyat',
    discountRate: 'İndirim Oranı (%)',
    stock: 'Stok Adedi',
    category: 'Kategori',
    watchStyle: 'Saatin Cinsi',
    gender: 'Cinsiyet',
    strapMaterial: 'Kordon Malzemesi',
    glassType: 'Cam Tipi',
    movementType: 'Mekanizma',
    waterResistance: 'Su Geçirmezlik',
    caseDiameter: 'Kasa Çapı (mm)',
    caseColor: 'Kasa Rengi',
    isBestSeller: 'Çok Satan Ürün Olarak İşaretle',
    features: 'Öne Çıkan Ek Özellikler',
    image: 'Ürün Görseli',
    description: 'Açıklama'
  },
  validationMessages: {
    brandRequired: 'Marka alanı zorunludur.',
    modelRequired: 'Model alanı zorunludur.',
    priceRequired: 'Geçerli bir satış fiyatı giriniz.',
    stockMin: 'Stok sıfırdan küçük olamaz.',
    categoryRequired: 'Kategori zorunludur.',
    descriptionRequired: 'Açıklama alanı zorunludur.'
  }
} as const;