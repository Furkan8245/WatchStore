import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, throwError } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      let msg = 'Bir hata oluştu';
      if (error.status === 401) {
        msg = 'Bu işlem için giriş yapmalısınız!';
        authService.logout(); // Token geçersizse çıkış yap
      }
      return throwError(() => new Error(msg));
    })
  );
};