import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { PATHS } from '../../shared/constants/paths.constant';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public readonly credentials = { username: '', password: '' };
  public readonly isLoading = signal<boolean>(false);

  public onLogin(): void {
    if (this.isLoading()) return;

    this.isLoading.set(true);

    const payload = {
      username: this.credentials.username.trim(),
      password: this.credentials.password.trim()
    };

    this.authService.login(payload).subscribe({
      next: () => {
        this.isLoading.set(false);
        Swal.fire({
          title: 'Başarılı',
          text: 'Giriş işlemi başarıyla tamamlandı.',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false
        });
        
        if (this.authService.isAdmin()) {
          this.router.navigate([`/${PATHS.adminRoot}/${PATHS.admin}`]);
        } else {
          this.router.navigate([`/${PATHS.adminRoot}/${PATHS.dashboard}`]);
        }
      },
      error: (err) => {
        this.isLoading.set(false);
        let errorMessage = 'Giriş yapılırken bir hata oluştu.';
        
        if (typeof err.error === 'string') {
          errorMessage = err.error;
        } else if (err.error?.Message) {
          errorMessage = err.error.Message;
        } else if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.status === 401) {
          errorMessage = 'Kullanıcı adı/e-posta veya şifre hatalı!';
        }

        Swal.fire('Giriş Başarısız', errorMessage, 'error');
      }
    });
  }
}