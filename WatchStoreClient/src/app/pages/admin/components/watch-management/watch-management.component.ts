import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { Subject, of, Observable } from 'rxjs';
import { debounceTime, switchMap, catchError, takeUntil } from 'rxjs/operators';

import { AdminWatchService } from '../../../../services/admin-watch.service';
import { NotificationService } from '../../../../services/notification.service';
import { CategoryService } from '../../../../services/category.service';
import { BrandService } from '../../../../services/brand.service';
import { WatchStateService } from '../../../../services/watch-state.service';

import { AdminWatchFormComponent } from '../admin-watch-form/admin-watch-form.component';
import { AdminWatchTableComponent } from '../admin-watch-table/admin-watch-table.component';

import { IWatch } from '../../../../models/watch.model';
import { ICategory } from '../../../../models/category.model';
import { IBrand } from '../../../../models/brand.model';
import { IWatchCreateDto } from '../../../../models/dtos/watch-create.dto';
import { IWatchUpdateDto } from '../../../../models/dtos/watch-update.dto';
import { IStockUpdateDto } from '../../../../models/dtos/stock-update.dto';

import { IWatchFormSaveEvent, IStockChangeEvent } from './watch-management.events';

interface IStockMutationRequest {
  id: number;
  quantity: number;
}

@Component({
  selector: 'app-watch-management',
  standalone: true,
  imports: [AdminWatchFormComponent, AdminWatchTableComponent],
  templateUrl: './watch-management.component.html',
  styleUrl: './watch-management.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchManagementComponent implements OnInit, OnDestroy {
  private readonly adminWatchService = inject(AdminWatchService);
  private readonly categoryService = inject(CategoryService);
  private readonly brandService = inject(BrandService);
  private readonly watchStateService = inject(WatchStateService);
  private readonly notifier = inject(NotificationService);
  private readonly scroller = inject(ViewportScroller);

  private readonly stockUpdateSubject = new Subject<IStockMutationRequest>();
  private readonly destroy$ = new Subject<void>();

  public readonly editingWatch = this.watchStateService.editingWatch;
  public readonly watches = this.watchStateService.watches;
  public readonly categories = signal<ICategory[]>([]);
  public readonly brands = signal<IBrand[]>([]);
  public readonly isFormOpen = signal<boolean>(false);

  public ngOnInit(): void {
    this.loadCategories();
    this.loadBrands();
    this.watchStateService.loadAll();
    this.subscribeToStockUpdates();
  }

  public ngOnDestroy(): void {
    this.stockUpdateSubject.complete();
    this.destroy$.next();
    this.destroy$.complete();
  }

  public openNewWatchForm(): void {
    this.watchStateService.setEditing(null);
    this.isFormOpen.set(true);
    this.scroller.scrollToPosition([0, 0]);
  }

  public onCancelForm(): void {
    this.watchStateService.setEditing(null);
    this.isFormOpen.set(false);
  }

  public onSave(event: IWatchFormSaveEvent): void {
    if (event.rawFile) {
      this.uploadAndSave(event.formValue, event.rawFile);
      return;
    }

    this.persistWatchData(event.formValue);
  }

  public onDelete(id: number): void {
    this.adminWatchService.deleteWatch(id).pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: () => this.handleDeleteSuccess(id),
      error: (err: unknown) => this.handleError(err, 'Silme başarısız')
    });
  }

  public onEdit(watch: IWatch): void {
    this.watchStateService.setEditing(watch);
    this.isFormOpen.set(true);
    this.scroller.scrollToPosition([0, 0]);
  }

  public onStockChange(event: IStockChangeEvent): void {
    const nextStock = event.currentStock + event.change;
    if (nextStock < 0) {
      return;
    }

    this.watchStateService.updateOptimisticStock(event.id, nextStock);
    this.stockUpdateSubject.next({ id: event.id, quantity: nextStock });
  }

  public onBrandAdded(): void {
    this.loadBrands();
  }

  private loadCategories(): void {
    this.categoryService.getCategories().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (data: ICategory[]) => this.categories.set(data),
      error: (err: unknown) => this.handleError(err, 'Kategoriler yüklenemedi!')
    });
  }

  private loadBrands(): void {
    this.brandService.getBrands().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (data: IBrand[]) => this.brands.set(data),
      error: (err: unknown) => this.handleError(err, 'Markalar yüklenemedi!')
    });
  }

  private uploadAndSave(formValue: IWatchCreateDto | IWatchUpdateDto, file: File): void {
    const formData = new FormData();
    formData.append('file', file);

    this.adminWatchService.uploadImage(formData).pipe(
      switchMap((res: { url: string }) => {
        const payload = { ...formValue, imageUrl: res?.url || '' };
        return this.executeSaveRequest(payload);
      }),
      catchError((err: unknown) => {
        this.handleError(err, 'Resim yükleme başarısız oldu!');
        return of(null);
      }),
      takeUntil(this.destroy$)
    ).subscribe();
  }

  private persistWatchData(formValue: IWatchCreateDto | IWatchUpdateDto): void {
    this.executeSaveRequest(formValue).pipe(
      takeUntil(this.destroy$)
    ).subscribe();
  }

  private executeSaveRequest(dto: IWatchCreateDto | IWatchUpdateDto): Observable<any> {
    const activeEditSession = this.editingWatch();

    const operation$: Observable<any> = activeEditSession
      ? this.adminWatchService.updateWatch(activeEditSession.id, dto as IWatchUpdateDto)
      : this.adminWatchService.addWatch(dto as IWatchCreateDto);

    return operation$.pipe(
      switchMap((res: any) => {
        const fallBackData = activeEditSession ? { ...activeEditSession, ...dto } : dto;
        this.handleSaveSuccess(res || fallBackData, !!activeEditSession);
        return of(res);
      }),
      catchError((err: unknown) => {
        this.handleError(err, 'İşlem başarısız');
        return of(null);
      })
    );
  }

  private handleSaveSuccess(watchData: any, isEditMode: boolean): void {
    const textMessage = isEditMode ? 'Ürün başarıyla güncellendi' : 'Ürün başarıyla eklendi';
    this.notifier.success(textMessage);
    this.watchStateService.handleSaveSuccess(watchData, isEditMode);
    this.isFormOpen.set(false);
  }

  private handleDeleteSuccess(id: number): void {
    this.notifier.success('Ürün silindi');
    this.watchStateService.handleDeleteSuccess(id);
  }

  private subscribeToStockUpdates(): void {
    this.stockUpdateSubject.pipe(
      debounceTime(800),
      switchMap((payload) => {
        const body: IStockUpdateDto = { quantity: payload.quantity };
        return this.adminWatchService.updateStock(payload.id, body).pipe(
          catchError((err: unknown) => {
            this.handleError(err, 'Sunucuyla senkronizasyon başarısız!');
            return of(null);
          })
        );
      }),
      takeUntil(this.destroy$)
    ).subscribe();
  }

  private handleError(error: any, fallbackMessage: string): void {
    console.error(error);
    const serverMessage = error?.error?.message || error?.message || fallbackMessage;
    this.notifier.error(serverMessage);
  }
}