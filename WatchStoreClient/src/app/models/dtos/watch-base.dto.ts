export interface IWatchBaseDto {
  brand: string;
  model: string;
  price: number;
  originalPrice?: number | null;
  discountRate?: number | null;
  stock: number;
  categoryId?: number | null;
  watchStyleId?: number | null;
  imageUrl: string;
  description: string;
  gender?: string;
  strapMaterial?: string;
  glassType?: string;
  movementType?: string;
  waterResistance?: string;
  caseDiameter?: number | null;
  caseColor?: string;
  isBestSeller?: boolean;
  features?: string[];
}