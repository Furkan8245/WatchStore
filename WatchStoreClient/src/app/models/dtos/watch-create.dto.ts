import { IWatchBaseDto } from "./watch-base.dto";

export interface IWatchCreateDto extends IWatchBaseDto {
  brandId?: number | null;
  brand: string;
  model: string;
  price: number;
  originalPrice?: number | null;
  discountRate?: number | null;
  stock: number;
  categoryId?: number | null;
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