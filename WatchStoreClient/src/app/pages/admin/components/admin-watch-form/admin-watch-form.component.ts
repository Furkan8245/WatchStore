import { Component, EventEmitter, Output, inject, input, effect, signal, untracked, DestroyRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IWatch } from '../../../../models/watch.model';
import { IBrand } from '../../../../models/brand.model';
import { WatchMapper } from '../../../../core/mappers/watch.mapper';
import { WatchFormService } from '../../../../services/watch-form.service';
import { IWatchStyle } from '../../../../models/watch-style.model';
import { FileReaderUtil } from '../../../../core/utils/file-reader.util';
import { IWatchFormControls, WatchFormPayload } from '../../../../models/watch-form.model';
import { WATCH_OPTIONS } from '../../../../features/watches/config/watch-options.config';
import { ICategory } from '../../../../models/category.model';
import { CATEGORY_CODES } from '../../../../models/category-codes.config';
import { BrandSelectorDropdownComponent } from '../../../../shared/components/brand-selector-dropdown/brand-selector-dropdown.component';
import { InlineBrandCreatorComponent } from '../../../../shared/components/inline-brand-creator/inline-brand-creator.component';

@Component({
  selector: 'app-admin-watch-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BrandSelectorDropdownComponent, InlineBrandCreatorComponent],
  providers: [WatchFormService],
  templateUrl: './admin-watch-form.component.html',
  styleUrl: './admin-watch-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminWatchFormComponent {
  private readonly formService = inject(WatchFormService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly initialData = input<IWatch | null>(null);
  public readonly brands = input<IBrand[]>([]);
  public readonly categories = input<ICategory[]>([]);
  public readonly watchStyles = input<IWatchStyle[]>([]);

  @Output() public readonly save = new EventEmitter<WatchFormPayload>();
  @Output() public readonly cancel = new EventEmitter<void>();
  @Output() public readonly brandAdded = new EventEmitter<string>();

  public readonly imageUrlPreview = signal<string | null>(null);
  public readonly showBrandCreator = signal<boolean>(false);
  private readonly selectedFile = signal<File | null>(null);
  private pendingBrandName: string | null = null;

  public readonly watchOptions = WATCH_OPTIONS;
  public readonly watchForm: FormGroup<IWatchFormControls> = this.formService.buildForm();

  constructor() {
    effect(() => {
      const data = this.initialData();
      untracked(() => {
        if (data && data.id) {
          this.formService.populateForm(this.watchForm, data);
          this.syncBrandSelectionFromWatch(data);
          this.imageUrlPreview.set(data.imageUrl || null);
        } else {
          this.resetForm();
        }
      });
    });

    effect(() => {
      const currentBrands = this.brands();
      if (!this.pendingBrandName) return;

      const matched = currentBrands.find(
        (b) => b.name.trim().toLowerCase() === this.pendingBrandName!.trim().toLowerCase()
      );
      if (matched) {
        this.applyBrandSelection(matched);
        this.pendingBrandName = null;
      }
    });

    this.watchForm.controls.categoryId.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((categoryId) => {
        if (this.isOtherCategorySelected(Number(categoryId))) {
          this.watchForm.controls.watchStyleId.setValue(null);
        }
      });
  }

  public get editingId(): number | null {
    return this.initialData()?.id ?? null;
  }

  public onBrandSelected(brand: IBrand): void {
    this.applyBrandSelection(brand);
  }

  public openBrandCreator(): void {
    this.showBrandCreator.set(true);
  }

  public onInlineBrandCreated(createdBrandName: string): void {
    this.pendingBrandName = createdBrandName;
    this.showBrandCreator.set(false);
    this.brandAdded.emit(createdBrandName);
  }

  public isOtherCategorySelected(categoryId?: number | null): boolean {
    const selectedCatId = categoryId ?? Number(this.watchForm.controls.categoryId.value);
    const selectedCategory = this.categories().find((c) => c.id === selectedCatId);
    if (!selectedCategory) return false;

    return selectedCategory.code === CATEGORY_CODES.OTHER ||
      selectedCategory.code === CATEGORY_CODES.ACCESSORY ||
      selectedCategory.name.toLowerCase().includes('diğer');
  }

  public isFieldInvalid(controlName: keyof IWatchFormControls): boolean {
    const control = this.watchForm.controls[controlName];
    return control ? control.touched && control.invalid : false;
  }

  public isFeatureSelected(feature: string): boolean {
    return this.watchForm.controls.features.controls.some((control) => control.value === feature);
  }

  public toggleFeature(feature: string, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.formService.toggleFeature(this.watchForm, feature, checkbox.checked);
  }

  public adjustStock(amount: number): void {
    this.formService.adjustStock(this.watchForm, amount);
  }

  public async onFileSelected(event: Event): Promise<void> {
    const element = event.target as HTMLInputElement;
    const file = element.files?.[0];

    if (!file) return;

    this.selectedFile.set(file);

    try {
      const previewUrl = await FileReaderUtil.readFileAsDataUrl(file);
      this.imageUrlPreview.set(previewUrl);
      this.watchForm.controls.imageUrl.setValue(file.name);
      this.watchForm.controls.imageUrl.markAsDirty();
    } catch {
      this.imageUrlPreview.set(null);
    }
  }

  public onCancel(): void {
    this.resetForm();
    this.cancel.emit();
  }

  public onSubmit(): void {
    if (this.watchForm.invalid) {
      this.watchForm.markAllAsTouched();
      return;
    }

    const payload = WatchMapper.toDto(this.watchForm.getRawValue() as Partial<IWatch>);

    this.save.emit({
      formValue: payload,
      rawFile: this.selectedFile()
    });
  }

  public resetForm(): void {
    this.formService.resetForm(this.watchForm);
    this.imageUrlPreview.set(null);
    this.selectedFile.set(null);
    this.showBrandCreator.set(false);
  }

  private applyBrandSelection(brand: IBrand): void {
    const brandIdControl = this.watchForm.get('brandId');
    brandIdControl?.setValue(brand.id);
    brandIdControl?.markAsTouched();

    this.watchForm.controls.brand.setValue(brand.name);
    this.watchForm.controls.brand.markAsTouched();
  }

  private syncBrandSelectionFromWatch(watch: IWatch): void {
    const brandIdControl = this.watchForm.get('brandId');
    if (!brandIdControl) return;

    if (watch.brandId) {
      brandIdControl.setValue(watch.brandId);
      return;
    }

    const matchedByName = this.brands().find(
      (b) => b.name.trim().toLowerCase() === (watch.brand || '').trim().toLowerCase()
    );
    brandIdControl.setValue(matchedByName ? matchedByName.id : null);
  }
}