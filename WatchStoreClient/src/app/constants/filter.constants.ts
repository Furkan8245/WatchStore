import { IWatchFilter } from '../models/watch-filter.model';

export const INITIAL_WATCH_FILTER: Readonly<IWatchFilter> = {
  search: null,
  minPrice: null,
  maxPrice: null,
  categoryId: null,
  gender: null,
  caseDiameter: null,
  strapMaterial: null,
  glassType: null,
  waterResistance: null,
  movementType: null,
  caseColor: null,
  features: null
} as const;