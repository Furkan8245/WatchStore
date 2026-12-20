import { IWatchStyle } from './watch-style.model';

export interface IWatch {
  id: number;
  brandId?: number | null;
  brand: string;
  model: string;
  price: number;
  title?: string;
  originalPrice?: number | null;
  discountRate?: number | null;
  stock: number;
  categoryId?: number | null;
  watchStyleId?: number | null;
  watchStyle?: IWatchStyle | null;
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