import { HttpInterceptorFn } from '@angular/common/http';
export const contentTypeInterceptor: HttpInterceptorFn = (req, next) => {
  if (!(req.body instanceof FormData)) {
    const jsonReq = req.clone({
      headers: req.headers.set('Content-Type', 'application/json')
    });
    return next(jsonReq);
  }

  return next(req);
};