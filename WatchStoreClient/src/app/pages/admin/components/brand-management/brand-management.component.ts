import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BrandService } from '../../../../services/brand.service';
import { IBrand } from '../../../../models/brand.model';
import { NotificationService } from '../../../../services/notification.service';

@Component({
  selector: 'app-brand-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './brand-management.component.html',
  styleUrl: './brand-management.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandManagementComponent implements OnInit {
  private readonly brandService = inject(BrandService);
  private readonly notify = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly brands = signal<IBrand[]>([]);
  public readonly loading = signal<boolean>(false);
  public readonly submitting = signal<boolean>(false);
  public readonly selectedLogoFile = signal<File | null>(null);
  public readonly logoPreviewUrl = signal<string | null>(null);

  public newBrandName = '';
  public newBrandLogo = '';

  public constructor() {
    this.destroyRef.onDestroy(() => this.clearPreviewUrl());
  }

  public ngOnInit(): void {
    this.loadBrands();
  }

  public loadBrands(): void {
    this.loading.set(true);

    this.brandService.getBrands()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.brands.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.notify.error('Markalar yüklenirken bir hata oluştu.');
        }
      });
  }

  public onLogoFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.clearPreviewUrl();

    if (!file) {
      this.selectedLogoFile.set(null);
      return;
    }

    this.selectedLogoFile.set(file);
    this.logoPreviewUrl.set(URL.createObjectURL(file));
  }

  public clearSelectedFile(fileInput?: HTMLInputElement): void {
    this.selectedLogoFile.set(null);
    this.clearPreviewUrl();
    if (fileInput) {
      fileInput.value = '';
    }
  }

  public createBrand(fileInput?: HTMLInputElement): void {
    const trimmedName = this.newBrandName.trim();
    const trimmedLogo = this.newBrandLogo.trim();

    if (!trimmedName) {
      this.notify.error('Marka adı boş olamaz.');
      return;
    }

    if (this.submitting()) {
      return;
    }

    this.submitting.set(true);

    this.brandService.addBrand(
      {
        name: trimmedName,
        logoUrl: trimmedLogo || undefined
      },
      this.selectedLogoFile()
    )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.newBrandName = '';
          this.newBrandLogo = '';
          this.clearSelectedFile(fileInput);
          this.notify.success('Marka başarıyla eklendi.');
          this.loadBrands();
        },
        error: (err) => {
          this.submitting.set(false);
          this.notify.error(err?.error?.message || 'Marka eklenirken hata oluştu.');
        }
      });
  }

  public deleteBrand(id: number): void {
    if (!confirm('Bu markayı silmek istediğinize emin misiniz?')) {
      return;
    }

    this.brandService.deleteBrand(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notify.success('Marka silindi.');
          this.loadBrands();
        },
        error: (err) => {
          this.notify.error(err?.error?.message || 'Marka silinirken hata oluştu.');
        }
      });
  }

  private clearPreviewUrl(): void {
    const currentUrl = this.logoPreviewUrl();
    if (currentUrl) {
      URL.revokeObjectURL(currentUrl);
      this.logoPreviewUrl.set(null);
    }
  }
}