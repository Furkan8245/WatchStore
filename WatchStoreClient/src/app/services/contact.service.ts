import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, throwError } from 'rxjs';
import { API_CONFIG, ENDPOINTS } from '../constants/api-endpoints';
import { IContactInfo } from '../models/contact-info.model';
import { IUpdateContactInfoDto } from '../models/update-contact-info.dto';
import { Result } from '../models/result';
import { IContactResponse } from '../models/contact-response.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_CONFIG.BASE_URL}${ENDPOINTS.CONTACT_INFO}`;

  public getContactInfo(): Observable<IContactInfo> {
    return this.http.get<IContactResponse | IContactInfo>(this.apiUrl).pipe(
      map(response => {
        if (!response) {
          throw new Error('İletişim verisi boş döndü.');
        }

      
        if ('success' in response) {
          if (response.success && response.data) {
            return response.data;
          }
          throw new Error(response.message || 'İletişim bilgileri getirilemedi.');
        }

        return response;
      }),
      catchError(error => {
        const errorMessage = error?.error?.message || error?.message || 'Sunucu ile iletişim kurulurken bir hata oluştu.';
        return throwError(() => new Error(errorMessage));
      })
    );
  }

  public updateContactInfo(dto: IUpdateContactInfoDto): Observable<Result> {
    return this.http.put<Result>(this.apiUrl, dto);
  }
}