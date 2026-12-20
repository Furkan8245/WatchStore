import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, tap } from 'rxjs';
import { IWatch } from '../models/watch.model';
import { FilterService } from './filter.service';
import { FilterEngine } from './filter.engine';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private filterService = inject(FilterService);
  private readonly baseUrl = environment.apiUrl;
  private apiUrl = `${this.baseUrl}/Watches`;
  private categoryUrl = `${this.baseUrl}/Categories`;

  public watches = signal<IWatch[]>([]);
  public categories = signal<any[]>([]);
  public isLoading = signal<boolean>(false);
  public editingWatch = signal<IWatch | null>(null);

  public editingId = computed(() => this.editingWatch()?.id ?? null);

  public filteredWatches = computed(() => {
    return FilterEngine.apply(this.watches(), this.filterService.filter());
  });

  public loadInitialData(): void {
    this.isLoading.set(true);
    forkJoin({
      watches: this.http.get<IWatch[]>(this.apiUrl),
      categories: this.http.get<any[]>(this.categoryUrl)
    }).subscribe({
      next: (res) => {
        this.watches.set(res.watches);
        this.categories.set(res.categories);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  public updateStock(id: number, quantity: number) {
    return this.http.patch(`${this.apiUrl}/${id}/stock`, { quantity: quantity });
  }

  public saveWatch(data: any) {
    const id = this.editingId();
    const payload = id ? { ...data, id: id } : data;
    
    return id 
      ? this.http.put(`${this.apiUrl}/${id}`, payload, { responseType: 'text' as 'json' }) 
      : this.http.post(this.apiUrl, payload, { responseType: 'text' as 'json' });
  }

  public deleteWatch(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`).pipe(
      tap(() => this.watches.update(list => list.filter(w => w.id !== id)))
    );
  }

  public setEditing(watch: IWatch | null): void {
    this.editingWatch.set(watch);
  }
}