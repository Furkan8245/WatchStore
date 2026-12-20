import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FileService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/Files/upload`;

  public uploadImage(file: File, oldPath?: string): Observable<{ path: string }> {
    const formData = new FormData();
    formData.append('file', file);
    
    let url = this.baseUrl;
    if (oldPath) {
      url += `?oldPath=${encodeURIComponent(oldPath)}`;
    }

    return this.http.post<{ path: string }>(url, formData);
  }
}
