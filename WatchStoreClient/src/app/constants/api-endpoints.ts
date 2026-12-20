import { environment } from '../../environments/environment';

export const API_CONFIG = { 
  BASE_URL: environment.apiUrl,
  RESOURCE_URL: environment.resourceUrl || environment.baseUrl || environment.apiUrl.replace('/api', '')
} as const;

export const ENDPOINTS = {
  ABOUT_US: '/AboutUs',
  CURRENCIES: '/currencies/live-rates',
  CONTACT_INFO: '/ContactInfos',
  PUBLIC: {
    WATCHES: '/watches',
    CATEGORIES: '/categories'
  },
  ADMIN: {
    WATCHES: '/watches', 
    DASHBOARD: '/admin/dashboard/stats'
  },
  FILES: {
    UPLOAD: '/Files/upload'
  }
} as const;