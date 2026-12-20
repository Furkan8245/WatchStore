import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IWatch } from '../models/watch.model';
import { IWatchFilter } from '../models/watch-filter.model';
import { ENDPOINTS, API_CONFIG } from '../constants/api-endpoints';
import { createHttpParams } from '../shared/utils/http-params.util';

@Injectable({ providedIn: 'root' })
export class WatchApiService {
  private readonly http = inject(HttpClient);

  public getWatches(): Observable<IWatch[]> {
    return this.http.get<IWatch[]>(`${API_CONFIG.BASE_URL}${ENDPOINTS.PUBLIC.WATCHES}`);
  }

  public getFilteredWatches(filter: IWatchFilter): Observable<IWatch[]> {
    const params = createHttpParams(filter);
    return this.http.get<IWatch[]>(`${API_CONFIG.BASE_URL}${ENDPOINTS.PUBLIC.WATCHES}/filter`, { params });
  }

  public getWatchById(id: string | number): Observable<IWatch> {
    return this.http.get<IWatch>(`${API_CONFIG.BASE_URL}${ENDPOINTS.PUBLIC.WATCHES}/${id}`);
  }

  public createWatch(watch: IWatch): Observable<IWatch> {
    return this.http.post<IWatch>(`${API_CONFIG.BASE_URL}${ENDPOINTS.ADMIN.WATCHES}`, watch);
  }

  public updateWatch(id: string | number, watch: IWatch): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${ENDPOINTS.ADMIN.WATCHES}/${id}`, watch);
  }

  public deleteWatch(id: string | number): Observable<void> {
    return this.http.delete<void>(`${API_CONFIG.BASE_URL}${ENDPOINTS.ADMIN.WATCHES}/${id}`);
  }

  public getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${API_CONFIG.BASE_URL}${ENDPOINTS.PUBLIC.CATEGORIES}`);
  }
}