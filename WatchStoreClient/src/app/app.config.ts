import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeTr from '@angular/common/locales/tr';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';
import { contentTypeInterceptor } from './interceptors/content-type.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { provideNotificationConfig } from './app.config.providers';
import { ENVIRONMENT } from './core/tokens/environment.token';
import { environment } from '../environments/environment';

registerLocaleData(localeTr, 'tr-TR');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(
      withInterceptors([
        authInterceptor,
        contentTypeInterceptor,
        errorInterceptor
      ])
    ),
    { provide: LOCALE_ID, useValue: 'tr-TR' },
    { provide: ENVIRONMENT, useValue: environment },
    ...provideNotificationConfig()
  ]
};