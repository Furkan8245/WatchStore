import { Component, OnInit, inject, DestroyRef, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SliderFormHandler } from './slider-form-handler';
import { SliderService } from '../../../services/slider.service';
import { SliderListDto } from '../../../models/dtos/sliderListDto';
import { NotificationService } from '../../../services/notification.service';
import { ImageZoomDirective } from '../../../shared/directives/image-zoom.directive';

@Component({
  selector: 'app-slider-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ImageZoomDirective],
  templateUrl: './slider-management.component.html',
  styleUrls: ['./slider-management.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SliderManagementComponent implements OnInit {
  private readonly sliderService = inject(SliderService);
  private readonly notificationService = inject(NotificationService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  public readonly sliders = signal<SliderListDto[]>([]);
  public readonly dataLoaded = signal<boolean>(false);
  public readonly isEditing = signal<boolean>(false);
  public readonly imagePreview = signal<string | null>(null);
  public readonly selectedFile = signal<File | null>(null);
  
  private readonly selectedSliderId = signal<number | null>(null);

  public formHandler!: SliderFormHandler;

  public ngOnInit(): void {
    this.formHandler = new SliderFormHandler(this.formBuilder);
    this.loadSliders();
  }

  public loadSliders(): void {
    this.dataLoaded.set(false);
    this.sliderService.getAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.sliders.set(data || []);
          this.dataLoaded.set(true);
        },
        error: (error: unknown) => {
          this.handleError(error, "Sistemde bir hata oluştu, veriler getirilemedi.");
          this.dataLoaded.set(true);
        }
      });
  }

  public onFileSelected(event: Event): void {
    const element = event.target as HTMLInputElement;
    const file = element.files?.[0];

    if (file) {
      this.selectedFile.set(file);
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview.set(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  public save(): void {
    if (this.formHandler.isInvalid) {
      this.notificationService.info("Lütfen formdaki zorunlu alanları doldurun!");
      return;
    }

    const { displayOrder, isActive } = this.formHandler.rawValue;
    const currentSliderId = this.selectedSliderId();
    const currentFile = this.selectedFile();

    if (this.isEditing() && currentSliderId !== null) {
      this.updateSlider(currentSliderId, displayOrder, isActive, currentFile);
    } else {
      if (!currentFile) {
        this.notificationService.info("Lütfen bilgisayarınızdan bir slider resmi seçin!");
        return;
      }
      this.addSlider(currentFile, displayOrder, isActive);
    }
  }

  public edit(slider: SliderListDto): void {
    this.isEditing.set(true);
    this.selectedSliderId.set(slider.id);
    this.formHandler.setFormValues(slider.displayOrder, slider.isActive);
    this.imagePreview.set(slider.imageUrl);
    this.selectedFile.set(null);
  }

  public delete(id: number): void {
    if (!confirm("Bu slider görselini silmek istediğinize emin misiniz?")) return;

    this.sliderService.delete(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notificationService.success("Silme işlemi başarılı.");
          this.loadSliders();
        },
        error: (error: unknown) => {
          this.handleError(error, "Silme işlemi sırasında bir hata oluştu.");
        }
      });
  }

  public cancelEdit(): void {
    this.formHandler.reset();
    this.isEditing.set(false);
    this.selectedSliderId.set(null);
    this.selectedFile.set(null);
    this.imagePreview.set(null);
  }

  public resolveImageUrl(imageUrl: string): string {
    return this.sliderService.getSliderImageUrl(imageUrl);
  }

  private addSlider(file: File, displayOrder: number, isActive: boolean): void {
    this.sliderService.add(file, displayOrder, isActive)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.handleOperationSuccess("Ekleme işlemi başarılı.");
        },
        error: (error: unknown) => {
          this.handleError(error, "Ekleme işlemi sırasında bir hata oluştu.");
        }
      });
  }

  private updateSlider(id: number, displayOrder: number, isActive: boolean, file: File | null): void {
    this.sliderService.update(id, displayOrder, isActive, file || undefined)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.handleOperationSuccess("Güncelleme işlemi başarılı.");
        },
        error: (error: unknown) => {
          this.handleError(error, "Güncelleme işlemi sırasında bir hata oluştu.");
        }
      });
  }

  private handleOperationSuccess(message: string): void {
    this.notificationService.success(message);
    this.cancelEdit();
    this.loadSliders();
  }

  private handleError(error: unknown, uiMessage: string): void {
    console.error(error);
    this.notificationService.error(uiMessage);
  }
}