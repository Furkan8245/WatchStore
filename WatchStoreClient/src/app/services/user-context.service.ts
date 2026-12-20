import { Injectable, inject } from '@angular/core';
import { TokenService } from './token.service';
import { JwtHelper } from './jwt-helper.service';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserContextService {
  private readonly ROLE_CLAIM = 'role';
  
  private readonly tokenService = inject(TokenService);
  private readonly jwtHelper = inject(JwtHelper);

  public getCurrentUser(): User | null {
    const token = this.tokenService.getToken();
    if (!token) return null;

    const payload = this.jwtHelper.decode(token);
    if (!payload) return null;

    const rawRoles = payload[this.ROLE_CLAIM];
    const roles = Array.isArray(rawRoles) ? rawRoles : (rawRoles ? [rawRoles] : []);

    return {
      ...payload,
      roles
    };
  }
  public getUserRoles(): string[] {
    const user = this.getCurrentUser();
    return user?.roles.map(role => role.toLowerCase()) ?? [];
  }

  public hasRole(role: string): boolean {
    return this.getUserRoles().includes(role.toLowerCase());
  }
  public isAdmin(): boolean {
    return this.hasRole('Admin');
  }
}