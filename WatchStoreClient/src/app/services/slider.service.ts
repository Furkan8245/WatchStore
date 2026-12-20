import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SliderListDto } from '../models/dtos/sliderListDto';
import { SliderDetailDto } from '../models/dtos/sliderDetailDto';

@Injectable({
  providedIn: 'root'
})
export class SliderService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/Sliders`;

  public getAll(): Observable<SliderListDto[]> {
    return this.httpClient.get<SliderListDto[]>(this.apiUrl);
  }

  public getAllActive(): Observable<SliderListDto[]> {
    return this.httpClient.get<SliderListDto[]>(`${this.apiUrl}/active`);
  }

  public getById(id: number): Observable<SliderDetailDto> {
    return this.httpClient.get<SliderDetailDto>(`${this.apiUrl}/${id}`);
  }

  public add(file: File, displayOrder: number, isActive: boolean): Observable<SliderDetailDto> {
    const formData = new FormData();
    formData.append('File', file);
    formData.append('DisplayOrder', displayOrder.toString());
    formData.append('IsActive', isActive.toString());

    return this.httpClient.post<SliderDetailDto>(this.apiUrl, formData);
  }

  public update(id: number, displayOrder: number, isActive: boolean, file?: File): Observable<SliderDetailDto> {
    const formData = new FormData();
    formData.append('Id', id.toString());
    formData.append('DisplayOrder', displayOrder.toString());
    formData.append('IsActive', isActive.toString());

    if (file) {
      formData.append('File', file);
    }

    return this.httpClient.put<SliderDetailDto>(`${this.apiUrl}/${id}`, formData);
  }

  public delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.apiUrl}/${id}`);
  }

  public getSliderImageUrl(imageUrl: string): string {
    if (!imageUrl) {
      return 'assets/images/no-image.png';
    }

    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://') || imageUrl.startsWith('assets/') || imageUrl.startsWith('blob:') || imageUrl.startsWith('data:')) {
      return imageUrl;
    }

    const cleanPath = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;
    const baseUrl = environment.apiUrl.replace(/\/api\/?$/, '');

    return `${baseUrl}${cleanPath}`;
  }
}