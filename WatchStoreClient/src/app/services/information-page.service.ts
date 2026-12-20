import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { IInformationPage } from '../shared/models/information-page.model';

@Injectable({
  providedIn: 'root'
})
export class InformationPageService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/information-pages`;

  public getBySlug(slug: string): Observable<IInformationPage> {
    return this.http.get<IInformationPage>(`${this.apiUrl}/${slug}`);
  }
}