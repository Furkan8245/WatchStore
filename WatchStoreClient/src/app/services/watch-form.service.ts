import { inject, Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { IWatch } from '../models/watch.model';
import { WatchMapper } from '../core/mappers/watch.mapper';
import { IWatchFormControls } from '../models/watch-form.model';

@Injectable()
export class WatchFormService {
  private readonly fb = inject(FormBuilder);

  public buildForm(): FormGroup<IWatchFormControls> {
    return this.fb.group({
      brandId: this.fb.control<number | null>(null, [Validators.required]),
      brand: this.fb.nonNullable.control('', [Validators.required]),
      model: this.fb.nonNullable.control('', [Validators.required]),
      price: this.fb.nonNullable.control(0, [Validators.required, Validators.min(1)]),
      originalPrice: this.fb.control<number | null>(null),
      discountRate: this.fb.control<number | null>(null),
      imageUrl: this.fb.nonNullable.control(''),
      description: this.fb.nonNullable.control('', [Validators.required]),
      stock: this.fb.nonNullable.control(0, [Validators.required, Validators.min(0)]),
      categoryId: this.fb.control<number | null>(null, [Validators.required]),
      watchStyleId: this.fb.control<number | null>(null),
      gender: this.fb.nonNullable.control(''),
      strapMaterial: this.fb.nonNullable.control(''),
      glassType: this.fb.nonNullable.control(''),
      movementType: this.fb.nonNullable.control(''),
      waterResistance: this.fb.nonNullable.control(''),
      caseDiameter: this.fb.control<number | null>(null),
      caseColor: this.fb.nonNullable.control(''),
      isBestSeller: this.fb.nonNullable.control(false),
      features: this.fb.array<FormControl<string>>([])
    });
  }

  public populateForm(form: FormGroup<IWatchFormControls>, data: Partial<IWatch>): void {
    const formData = WatchMapper.toFormValue(data);
    form.patchValue(formData);

    const featuresArray = form.controls.features;
    featuresArray.clear();
    if (Array.isArray(formData.features)) {
      formData.features.forEach((feature: string) => {
        featuresArray.push(this.fb.nonNullable.control(feature));
      });
    }
  }

  public toggleFeature(form: FormGroup<IWatchFormControls>, feature: string, isChecked: boolean): void {
    const featuresArray = form.controls.features;
    if (isChecked) {
      featuresArray.push(this.fb.nonNullable.control(feature));
    } else {
      const index = featuresArray.controls.findIndex(ctrl => ctrl.value === feature);
      if (index !== -1) {
        featuresArray.removeAt(index);
      }
    }
    featuresArray.markAsDirty();
  }

  public adjustStock(form: FormGroup<IWatchFormControls>, amount: number): void {
    const stockControl = form.controls.stock;
    const newStock = stockControl.value + amount;
    if (newStock >= 0) {
      stockControl.setValue(newStock);
      stockControl.markAsDirty();
    }
  }

  public resetForm(form: FormGroup<IWatchFormControls>): void {
    form.reset({
      brandId: null,
      brand: '',
      model: '',
      price: 0,
      originalPrice: null,
      discountRate: null,
      imageUrl: '',
      description: '',
      stock: 0,
      categoryId: null,
      watchStyleId: null,
      gender: '',
      strapMaterial: '',
      glassType: '',
      movementType: '',
      waterResistance: '',
      caseDiameter: null,
      caseColor: '',
      isBestSeller: false
    });
    form.controls.features.clear();
  }
}