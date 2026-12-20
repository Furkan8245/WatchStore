export interface IWatchFilter {
  search?: string | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  brandId?: number | null;
  brand?: string | null;
  categoryId?: number | null;
  category?: string | null;
  gender?: 'Erkek' | 'Kadın' | 'Unisex' | 'Diğer' | null;
  caseDiameter?: number | null;
  strapMaterial?: string | null;
  glassType?: string | null;
  waterResistance?: string | null;
  movementType?: string | null;
  caseColor?: string | null;
  features?: string[] | null;
}