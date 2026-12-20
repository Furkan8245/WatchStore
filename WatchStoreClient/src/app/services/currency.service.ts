import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { API_CONFIG, ENDPOINTS } from '../constants/api-endpoints';
import { ICurrency } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class CurrencyService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.BASE_URL}${ENDPOINTS.CURRENCIES}`;

  public getLiveRates(): Observable<ICurrency[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => {
        if (Array.isArray(response)) {
          return response;
        }
        if (response && response.success && Array.isArray(response.data)) {
          return response.data;
        }
        if (response && Array.isArray(response.data)) {
          return response.data;
        }
        return [];
      }),
      catchError((error) => {
        console.error('Döviz kurları servis seviyesinde alınamadı:', error);
        return of([]);
      })
    );
  }
}