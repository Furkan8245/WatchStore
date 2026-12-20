import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { TokenService } from '../services/token.service';
import { AUTH_ROUTES, ROLE_KEY } from '../constants/auth.constants';

export const authGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const tokenService = inject(TokenService);
  const router = inject(Router);

  const token = tokenService.getToken();
  if (!token) {
    return router.parseUrl(AUTH_ROUTES.LOGIN);
  }

  const requiredRoles = route.data?.[ROLE_KEY] as string[] | undefined;
  if (!requiredRoles || requiredRoles.length === 0) {
    return true; 
  }

  const userRoles = authService.userRoles(); 
  

  if (!userRoles || userRoles.length === 0) {
    return true;
  }

  const hasRole = requiredRoles.some(role => 
    userRoles.map(r => r.toLowerCase()).includes(role.toLowerCase())
  );

  return hasRole ? true : router.parseUrl(AUTH_ROUTES.DASHBOARD);
};