export const WATCH_OPTIONS = {
  genders: ['Erkek', 'Kadın', 'Unisex', 'Diğer'] as const,
  strapMaterials: ['Deri', 'Çelik', 'Silikon', 'Titanyum', 'Hasır', 'Kumaş'] as const,
  glassTypes: ['Safir', 'Mineral', 'Kristal', 'Organik Cam'] as const,
  movementTypes: ['Pilli (Quartz)', 'Otomatik', 'Kurmalı', 'Solar', 'Kinetik'] as const,
  waterResistances: ['3 ATM', '5 ATM', '10 ATM', '20 ATM', '50 ATM'] as const,
  caseColors: ['Siyah', 'Gümüş', 'Altın', 'Rose Gold', 'Gri', 'Çift Renk'] as const,
  features: [
    'Takvim',
    'Kronometre',
    'Alarmlı',
    'Gece Işığı',
    'Güç Rezervi',
    'Su Geçirmez'
  ] as const
} as const;

export type WatchGender = typeof WATCH_OPTIONS.genders[number];
export type WatchStrapMaterial = typeof WATCH_OPTIONS.strapMaterials[number];
export type WatchGlassType = typeof WATCH_OPTIONS.glassTypes[number];
export type WatchMovementType = typeof WATCH_OPTIONS.movementTypes[number];
export type WatchWaterResistance = typeof WATCH_OPTIONS.waterResistances[number];
export type WatchCaseColor = typeof WATCH_OPTIONS.caseColors[number];
export type WatchFeature = typeof WATCH_OPTIONS.features[number];