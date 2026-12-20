import { Injectable, inject } from '@angular/core';
import { AboutUsService } from '../../../../services/about-us.service';
import { NotificationService } from '../../../../services/notification.service';
import { AboutUsFormDataMapper } from '../mappers/about-us-form-data.mapper';
import { AboutUs } from '../../../../models/about-us.model';

@Injectable()
export class AboutUsAdminFacade {
  private readonly service = inject(AboutUsService);
  private readonly notifier = inject(NotificationService);
  private readonly mapper = inject(AboutUsFormDataMapper);

  public aboutUsList: AboutUs[] = [];
  public selectedItemForEdit: AboutUs | null = null;
  public isLoading: boolean = false;

  public loadAboutData(): void {
    this.isLoading = true;
    this.service.getAll().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.aboutUsList = res.data;
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  public save(formValue: any, file: File | null, onSuccess: () => void): void {
    this.isLoading = true;
    const formData = this.mapper.toFormData(formValue, file);
    const isUpdate = formValue.id > 0;
    const request$ = isUpdate ? this.service.update(formData) : this.service.add(formData);

    request$.subscribe({
      next: (res) => {
        this.notifier.success(res.message);
        this.loadAboutData();
        this.selectedItemForEdit = null;
        onSuccess();
      },
      error: (err) => {
        this.notifier.error(err.error?.message || 'İşlem başarısız oldu');
        this.isLoading = false;
      }
    });
  }

  public edit(item: AboutUs): void {
    this.selectedItemForEdit = { ...item };
  }

  public delete(id: number, onSuccess: () => void): void {
    this.isLoading = true;
    this.service.delete(id).subscribe({
      next: (res) => {
        this.notifier.success(res.message);
        this.loadAboutData();
        this.selectedItemForEdit = null;
        onSuccess();
      },
      error: (err) => {
        this.notifier.error(err.error?.message || 'Silme işlemi başarısız');
        this.isLoading = false;
      }
    });
  }
}