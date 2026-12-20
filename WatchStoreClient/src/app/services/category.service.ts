import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ENDPOINTS, API_CONFIG } from '../constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly http = inject(HttpClient);
  
  public getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${API_CONFIG.BASE_URL}${ENDPOINTS.PUBLIC.CATEGORIES}`);
  }
}