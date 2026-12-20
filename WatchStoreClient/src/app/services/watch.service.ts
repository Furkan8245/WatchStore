import { Injectable, inject, signal, computed } from '@angular/core';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { IWatch } from '../models/watch.model';
import { IWatchFilter } from '../models/watch-filter.model';
import { WatchApiService } from './watch-api.service';

@Injectable({ providedIn: 'root' })
export class WatchService {
  private readonly watchApi = inject(WatchApiService);
  
  private readonly watchesState = signal<IWatch[]>([]);
  public readonly selectedWatch = signal<IWatch | null>(null);
  public readonly isLoading = signal<boolean>(false);

  public readonly watches = computed(() => this.watchesState());

  public getWatches(): Observable<IWatch[]> {
    this.isLoading.set(true);
    return this.watchApi.getWatches().pipe(
      tap((data) => {
        this.watchesState.set(data);
        this.isLoading.set(false);
      }),
      catchError((err) => {
        this.isLoading.set(false);
        return throwError(() => err);
      })
    );
  }

  public getFilteredWatches(filter: IWatchFilter): Observable<IWatch[]> {
    this.isLoading.set(true);
    return this.watchApi.getFilteredWatches(filter).pipe(
      tap((data) => {
        this.watchesState.set(data);
        this.isLoading.set(false);
      }),
      catchError((err) => {
        this.isLoading.set(false);
        return throwError(() => err);
      })
    );
  }

  public getWatchById(id: string | number): Observable<IWatch> {
    return this.watchApi.getWatchById(id).pipe(
      tap(watch => this.selectedWatch.set(watch))
    );
  }

  public createWatch(watch: IWatch): Observable<IWatch> {
    return this.watchApi.createWatch(watch).pipe(
      tap((newWatch) => this.watchesState.update((list) => [...list, newWatch]))
    );
  }

  public updateWatch(id: string | number, watch: IWatch): Observable<void> {
    return this.watchApi.updateWatch(id, watch).pipe(
      tap(() => {
        this.watchesState.update((list) => 
          list.map((w) => w.id === id ? { ...w, ...watch } : w)
        );
        const currentSelected = this.selectedWatch();
        if (currentSelected && currentSelected.id === id) {
          this.selectedWatch.set({ ...currentSelected, ...watch });
        }
      })
    );
  }

  public deleteWatch(id: string | number): Observable<void> {
    return this.watchApi.deleteWatch(id).pipe(
      tap(() => {
        this.watchesState.update((list) => list.filter((w) => w.id !== id));
        const currentSelected = this.selectedWatch();
        if (currentSelected && currentSelected.id === id) {
          this.clearSelectedWatch();
        }
      })
    );
  }

  public clearSelectedWatch(): void {
    this.selectedWatch.set(null);
  }

  public getCategories(): Observable<any[]> {
    return this.watchApi.getCategories();
  }
}