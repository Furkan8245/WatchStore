import { Injectable, inject, signal, computed } from '@angular/core'; 
import { AdminWatchService } from './admin-watch.service';
import { IWatch } from '../models/watch.model';
import { IApiResponse } from '../models/api-response.model';

export interface IWatchState {
  watches: IWatch[];
  editingWatch: IWatch | null;
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class WatchStateService {
  private readonly adminWatchService = inject(AdminWatchService);

  private readonly state = signal<IWatchState>({
    watches: [],
    editingWatch: null,
    loading: false,
    error: null
  });


  public readonly watches = computed(() => this.state().watches);
  public readonly editingWatch = computed(() => this.state().editingWatch);
  public readonly loading = computed(() => this.state().loading);
  public readonly error = computed(() => this.state().error);

  public loadAll(): void {
    this.state.update(s => ({ ...s, loading: true, error: null }));

    this.adminWatchService.getWatches().subscribe({
      next: (res: IWatch[] | IApiResponse<IWatch[]>) => {
        const watchList = Array.isArray(res) ? res : (res?.data || []);
        this.state.update(s => ({ ...s, watches: watchList, loading: false }));
      },
      error: (err: any) => {
        const errorMessage = err?.error?.message || err?.message || 'Saatler yüklenirken bir hata oluştu.';
        this.state.update(s => ({ ...s, error: errorMessage, loading: false }));
      }
    });
  }

  public setEditing(watch: IWatch | null): void {
    this.state.update(s => ({ ...s, editingWatch: watch }));
  }

  public handleSaveSuccess(savedWatch: IWatch, isEditing: boolean): void {
    this.state.update(s => {
      const updatedWatches = isEditing
        ? s.watches.map(w => w.id === savedWatch.id ? { ...w, ...savedWatch } : w)
        : [...s.watches, savedWatch];

      return {
        ...s,
        watches: updatedWatches,
        editingWatch: null
      };
    });
  }

  public handleDeleteSuccess(id: number): void {
    this.state.update(s => ({
      ...s,
      watches: s.watches.filter(w => w.id !== id)
    }));
  }

  public updateOptimisticStock(id: number, newStock: number): void {
    this.state.update(s => ({
      ...s,
      watches: s.watches.map(w => w.id === id ? { ...w, stock: newStock } : w)
    }));
  }
}