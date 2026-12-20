import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ENDPOINTS, API_CONFIG } from '../constants/api-endpoints';
import { IWatch } from '../models/watch.model';
import { IWatchCreateDto } from '../models/dtos/watch-create.dto';
import { IWatchUpdateDto } from '../models/dtos/watch-update.dto';
import { IStockUpdateDto } from '../models/dtos/stock-update.dto';
import { IApiResponse } from '../models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class AdminWatchService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = API_CONFIG?.BASE_URL ?? '';

public getWatches(): Observable<IWatch[] | IApiResponse<IWatch[]>> {
    return this.http.get<IWatch[] | IApiResponse<IWatch[]>>(`${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}`);
  }

  public addWatch(watch: IWatchCreateDto | IWatch): Observable<IWatch> {
    return this.http.post<IWatch>(`${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}`, watch);
  }

  public updateWatch(id: number | string, watch: IWatchUpdateDto | IWatch): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}/${id}`, watch);
  }

  public updateStock(id: number | string, stockDto: IStockUpdateDto): Observable<{ message: string, currentStock: number }> {
  return this.http.patch<{ message: string, currentStock: number }>(
    `${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}/${id}/stock`, 
    stockDto
  );
}

  public deleteWatch(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}/${id}`);
  }

  public uploadImage(formData: FormData): Observable<{ url: string }> {
    return this.http.post<{ url: string }>(`${this.baseUrl}${ENDPOINTS.ADMIN.WATCHES}/upload-image`, formData);
  }

  public getDashboardStats(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}${ENDPOINTS.ADMIN.DASHBOARD}`);
  }
}