import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service'; 
import { UI_MESSAGES } from '../../../shared/constants/ui-messages.constant';
import { PATHS } from '../../../shared/constants/paths.constant';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-navbar.component.html'
})
export class AdminNavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public readonly messages = UI_MESSAGES;
  public readonly paths = PATHS;

  public readonly username = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return null;
    return user['username'] ?? user['email'] ?? 'Yönetici';
  });

  public onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}