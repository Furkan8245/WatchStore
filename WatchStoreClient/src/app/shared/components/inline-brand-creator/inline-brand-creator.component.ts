import { ChangeDetectionStrategy, Component, DestroyRef, EventEmitter, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BrandService } from '../../../services/brand.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-inline-brand-creator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inline-brand-creator.component.html',
  styleUrl: './inline-brand-creator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InlineBrandCreatorComponent {
  private readonly brandService = inject(BrandService);
  private readonly notify = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  @Output() public readonly brandCreated = new EventEmitter<string>();
  @Output() public readonly cancelled = new EventEmitter<void>();

  public brandName = '';
  public readonly saving = signal<boolean>(false);
  public readonly selectedFile = signal<File | null>(null);
  public readonly previewUrl = signal<string | null>(null);

  public constructor() {
    this.destroyRef.onDestroy(() => this.revokePreview());
  }

  public onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.revokePreview();

    if (!file) {
      this.selectedFile.set(null);
      return;
    }

    this.selectedFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
  }

  public clearFile(input?: HTMLInputElement): void {
    this.selectedFile.set(null);
    this.revokePreview();
    if (input) {
      input.value = '';
    }
  }

  public save(input?: HTMLInputElement): void {
    const trimmed = this.brandName.trim();
    if (!trimmed) {
      this.notify.error('Marka adı boş olamaz.');
      return;
    }

    if (this.saving()) {
      return;
    }

    this.saving.set(true);

    this.brandService.addBrand({ name: trimmed }, this.selectedFile())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.brandName = '';
          this.clearFile(input);
          this.notify.success('Marka eklendi.');
          this.brandCreated.emit(trimmed);
        },
        error: (err) => {
          this.saving.set(false);
          this.notify.error(err?.error?.message || 'Marka eklenirken hata oluştu.');
        }
      });
  }

  private revokePreview(): void {
    const url = this.previewUrl();
    if (url) {
      URL.revokeObjectURL(url);
      this.previewUrl.set(null);
    }
  }
}