import { Component, ElementRef, ViewChild, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FileService } from '../../services/file.service';
import { NotificationService } from '../../services/notification.service';
import { WatchService } from '../../services/watch.service';
import { CategoryService } from '../../services/category.service';
import { UI_MESSAGES } from '../../shared/constants/ui-messages.constant';
import { ICategory } from '../../models/category.model';

@Component({
  selector: 'app-watch-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './watch-add.component.html',
  styleUrl: './watch-add.component.scss'
})
export class WatchAddComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private readonly fb = inject(FormBuilder);
  private readonly fileService = inject(FileService);
  private readonly watchService = inject(WatchService);
  private readonly categoryService = inject(CategoryService);
  private readonly notify = inject(NotificationService);

  public readonly isUploading = signal<boolean>(false);
  public readonly isSubmitting = signal<boolean>(false);
  public readonly categories = signal<ICategory[]>([]);
  public readonly messages = UI_MESSAGES;

  public readonly availableFeatures: string[] = [
    'Kronometre',
    'Takvim',
    'Alarm',
    'Gece Işığı',
    'Pusula',
    'Çift Saat (GMT)'
  ];

  public readonly watchForm: FormGroup = this.fb.group({
    brand: ['', [Validators.required]],
    model: ['', [Validators.required]],
    price: [null, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    categoryId: [null, [Validators.required]],
    gender: [null],
    strapMaterial: [null],
    glassType: [null],
    movementType: [null],
    waterResistance: [null],
    caseDiameter: [null],
    caseColor: [null],
    description: [''],
    imageUrl: ['', [Validators.required]],
    features: this.fb.array([])
  });

  public ngOnInit(): void {
    this.loadCategories();
  }

  get featuresFormArray(): FormArray {
    return this.watchForm.get('features') as FormArray;
  }

  public onFeatureChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.checked) {
      this.featuresFormArray.push(new FormControl(input.value));
    } else {
      const index = this.featuresFormArray.controls.findIndex(x => x.value === input.value);
      if (index !== -1) {
        this.featuresFormArray.removeAt(index);
      }
    }
  }

  public onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.uploadFile(input.files[0]);
    }
  }

  public onSubmit(): void {
    if (this.watchForm.invalid) return;

    this.isSubmitting.set(true);

    this.watchService.createWatch(this.watchForm.value).subscribe({
      next: () => {
        this.notify.success('Saat başarıyla eklendi.');
        this.resetForm();
        this.isSubmitting.set(false);
      },
      error: () => {
        // Hata mesajı ErrorInterceptor tarafından NotificationService ile ekrana basılır
        this.isSubmitting.set(false);
      }
    });
  }

  private loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (data) => this.categories.set(data),
      error: () => this.notify.error('Kategoriler yüklenirken hata oluştu.')
    });
  }

  private uploadFile(file: File): void {
    this.isUploading.set(true);
    this.fileService.uploadImage(file).subscribe({
      next: (res: { url?: string; path?: string }) => {
        const path = res.url || res.path || '';
        const normalizedPath = path.startsWith('images/') || path.startsWith('/images/')
          ? path
          : `images/${path}`;

        this.watchForm.patchValue({ imageUrl: normalizedPath });
        this.notify.success(this.messages.WATCH_ADMIN.MSG_UPLOAD_SUCCESS);
        this.isUploading.set(false);
      },
      error: () => {
        this.isUploading.set(false);
      }
    });
  }

  private resetForm(): void {
    this.watchForm.reset({
      brand: '',
      model: '',
      price: null,
      stock: 0,
      categoryId: null,
      gender: null,
      strapMaterial: null,
      glassType: null,
      movementType: null,
      waterResistance: null,
      caseDiameter: null,
      caseColor: null,
      description: '',
      imageUrl: ''
    });

    this.featuresFormArray.clear();

    if (this.fileInput) {
      this.fileInput.nativeElement.value = '';
    }
  }
}