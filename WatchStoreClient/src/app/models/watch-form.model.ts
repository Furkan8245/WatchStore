import { FormArray, FormControl } from '@angular/forms';
import { IWatchCreateDto } from './dtos/watch-create.dto';
import { IWatchUpdateDto } from './dtos/watch-update.dto';

export interface IWatchFormControls {
  brandId: FormControl<number | null>;
  brand: FormControl<string>;
  model: FormControl<string>;
  price: FormControl<number>;
  originalPrice: FormControl<number | null>;
  discountRate: FormControl<number | null>;
  imageUrl: FormControl<string>;
  description: FormControl<string>;
  stock: FormControl<number>;
  categoryId: FormControl<number | null>;
  watchStyleId: FormControl<number | null>;
  gender: FormControl<string>;
  strapMaterial: FormControl<string>;
  glassType: FormControl<string>;
  movementType: FormControl<string>;
  waterResistance: FormControl<string>;
  caseDiameter: FormControl<number | null>;
  caseColor: FormControl<string>;
  isBestSeller: FormControl<boolean>;
  features: FormArray<FormControl<string>>;
}

export type WatchFormPayload = {
  formValue: IWatchCreateDto | IWatchUpdateDto;
  rawFile: File | null;
};