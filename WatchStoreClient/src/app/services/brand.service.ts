import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IApiMessageResponse, IBrand, IBrandCreate, IBrandUpdate } from '../models/brand.model';
import { API_CONFIG } from '../constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class BrandService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.BASE_URL}/brands`;

  public getBrands(): Observable<IBrand[]> {
    return this.http.get<IBrand[]>(this.apiUrl);
  }

  public getBrandById(id: number): Observable<IBrand> {
    return this.http.get<IBrand>(`${this.apiUrl}/${id}`);
  }

  public addBrand(brand: IBrandCreate, logoFile?: File | null): Observable<IApiMessageResponse> {
    if (logoFile) {
      return this.http.post<IApiMessageResponse>(this.apiUrl, this.toFormData(brand, logoFile));
    }
    return this.http.post<IApiMessageResponse>(this.apiUrl, brand);
  }

  public updateBrand(brand: IBrandUpdate, logoFile?: File | null): Observable<IApiMessageResponse> {
    if (logoFile) {
      return this.http.put<IApiMessageResponse>(this.apiUrl, this.toFormData(brand, logoFile));
    }
    return this.http.put<IApiMessageResponse>(this.apiUrl, brand);
  }

  public deleteBrand(id: number): Observable<IApiMessageResponse> {
    return this.http.delete<IApiMessageResponse>(`${this.apiUrl}/${id}`);
  }

  private toFormData<T extends { name: string; logoUrl?: string | null; id?: number }>(
    payload: T,
    logoFile: File
  ): FormData {
    const formData = new FormData();

    if (payload.id !== undefined) {
      formData.append('Id', String(payload.id));
    }

    formData.append('Name', payload.name);

    if (payload.logoUrl) {
      formData.append('LogoUrl', payload.logoUrl);
    }

    formData.append('LogoFile', logoFile, logoFile.name);
    return formData;
  }
}