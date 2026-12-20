export const AVAILABLE_WATCH_FEATURES: readonly string[] = [
  'Kronometre',
  'Takvim',
  'Alarm',
  'Gece Aydınlatması',
  'Takimetre',
  'Güç Rezerv Göstergesi',
  'Şeffaf Arka Kapak'
];

export const WATCH_FORM_LABELS = {
  TITLE_ADD: 'Yeni Ürün Ekle',
  TITLE_EDIT: 'Ürünü Düzenle',
  BRAND: 'Marka',
  MODEL: 'Model',
  PRICE: 'Satış Fiyatı (TL)',
  ORIGINAL_PRICE: 'Orijinal Fiyat',
  DISCOUNT_RATE: 'İndirim Oranı (%)',
  STOCK: 'Stok Adedi',
  CATEGORY: 'Kategori',
  GENDER: 'Cinsiyet',
  STRAP_MATERIAL: 'Kordon Malzemesi',
  GLASS_TYPE: 'Cam Tipi',
  MOVEMENT_TYPE: 'Mekanizma',
  WATER_RESISTANCE: 'Su Geçirmezlik',
  CASE_DIAMETER: 'Kasa Çapı (mm)',
  CASE_COLOR: 'Kasa Rengi',
  IS_BEST_SELLER: 'Çok Satan Ürün Olarak İşaretle',
  FEATURES: 'Öne Çıkan Ek Özellikler',
  IMAGE: 'Ürün Görseli',
  CHOOSE_IMAGE: 'Görsel Seç',
  DESCRIPTION: 'Açıklama',
  BTN_SAVE: 'Değişiklikleri Kaydet',
  BTN_CREATE: 'Ürünü Oluştur',
  BTN_CANCEL: 'İptal',
  PLACEHOLDER_OPTIONAL: 'Opsiyonel',
  PLACEHOLDER_SELECT: 'Seçiniz',
  PLACEHOLDER_CATEGORY: 'Kategori Seçin',
  ERRORS: {
    BRAND_REQUIRED: 'Marka alanı zorunludur.',
    MODEL_REQUIRED: 'Model alanı zorunludur.',
    PRICE_INVALID: 'Geçerli fiyat girin.',
    STOCK_INVALID: 'Stok sıfırdan küçük olamaz.',
    CATEGORY_REQUIRED: 'Lütfen bir kategori seçin.',
    DESCRIPTION_REQUIRED: 'Açıklama alanı zorunludur.'
  }
} as const;