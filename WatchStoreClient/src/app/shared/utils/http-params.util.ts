import { HttpParams } from '@angular/common/http';

export function createHttpParams<T extends object>(data: T): HttpParams {
  let params = new HttpParams();

  if (!data) return params;

  Object.entries(data).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== null && item !== undefined && item !== '') {
          params = params.append(key, item.toString());
        }
      });
    } else if (typeof value === 'number') {
      if (!Number.isNaN(value)) {
        params = params.set(key, value.toString());
      }
    } else {
      params = params.set(key, value.toString());
    }
  });

  return params;
}