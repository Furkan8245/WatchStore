import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ENDPOINTS, API_CONFIG } from '../constants/api-endpoints';
import { ListResponseModel } from '../models/listResponseModel';
import { SingleResponseModel } from '../models/singleResponseModel';
import { AboutUs } from '../models/about-us.model';
import { ResponseModel } from '../models/responseModels';

@Injectable({
  providedIn: 'root'
})
export class AboutUsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_CONFIG.BASE_URL}${ENDPOINTS.ABOUT_US}`;

  public getAll(): Observable<ListResponseModel<AboutUs>> {
    return this.http.get<ListResponseModel<AboutUs>>(`${this.baseUrl}/getall`);
  }

  public getById(id: number): Observable<SingleResponseModel<AboutUs>> {
    return this.http.get<SingleResponseModel<AboutUs>>(`${this.baseUrl}/getbyid?id=${id}`);
  }

  public add(formData: FormData): Observable<ResponseModel> {
    return this.http.post<ResponseModel>(`${this.baseUrl}/add`, formData);
  }

  public update(formData: FormData): Observable<ResponseModel> {
    return this.http.post<ResponseModel>(`${this.baseUrl}/update`, formData);
  }

  public delete(id: number): Observable<ResponseModel> {
    return this.http.post<ResponseModel>(`${this.baseUrl}/delete?id=${id}`, {});
  }
}