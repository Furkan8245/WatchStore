import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TokenService } from './token.service';
import { JwtHelper } from './jwt-helper.service';
import { UserContextService } from './user-context.service';
import { tap, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly jwtHelper = inject(JwtHelper);
  private readonly userContextService = inject(UserContextService);

  private readonly apiUrl = 'https://localhost:44368/api/Auth';

  public readonly currentUser = signal<User | null>(this.userContextService.getCurrentUser());

  public readonly isLoggedIn = computed<boolean>(() => {
    const token = this.tokenService.getToken();
    return !!token && !this.jwtHelper.isExpired(token) && !!this.currentUser();
  });

  public readonly isAdmin = computed<boolean>(() => {
    const user = this.currentUser();
    return !!user && this.userContextService.isAdmin();
  });

  public readonly userRoles = computed<string[]>(() => {
    return this.currentUser() ? this.userContextService.getUserRoles() : [];
  });

  public login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        const token = res?.token || res?.data?.token || res;
        if (typeof token === 'string') {
          this.tokenService.saveToken(token);
          
          // User Context'i anında güncelleyip Signal'e basıyoruz ki Guard takılmasın
          const user = this.userContextService.getCurrentUser();
          this.currentUser.set(user);
        }
      })
    );
  }

  public logout(): void {
    this.tokenService.removeToken();
    this.currentUser.set(null);
  }

  public getToken(): string | null {
    return this.tokenService.getToken();
  }

  public hasRole(role: string): boolean {
    return this.userRoles().includes(role);
  }
}