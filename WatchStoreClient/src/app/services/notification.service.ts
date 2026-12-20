import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  public success(message: string): void {
    alert(`Başarılı: ${message}`);
  }

  public error(message: string): void {
    alert(`Hata: ${message}`);
  }

  public info(message: string): void {
    alert(`Bilgi: ${message}`);
  }
}