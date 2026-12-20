import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notify = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Bir hata oluştu. Lütfen tekrar deneyiniz.';

      if (error.error) {
        if (typeof error.error === 'string') {
          errorMessage = error.error;
        } else if (error.error.message) {
          errorMessage = error.error.message;
        } else if (error.error.Message) {
          errorMessage = error.error.Message;
        }
      }

      if (error.status === 400 || error.status === 409) {
        notify.error(errorMessage);
      } else if (error.status === 500) {
        notify.error('Sunucu hatası oluştu. Lütfen sistem yöneticisi ile iletişime geçin.');
      } else if (error.status === 0) {
        notify.error('Sunucuya erişilemiyor. İnternet bağlantınızı kontrol edin.');
      }

      return throwError(() => error);
    })
  );
};