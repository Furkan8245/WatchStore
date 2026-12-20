import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminWatchService } from '../../services/admin-watch.service';
import { PATHS } from '../../shared/constants/paths.constant';

export interface IDashboardStats {
  readonly totalWatches: number;
  readonly totalStock: number;
  readonly totalValue: number;
  readonly categoryCount: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private readonly adminWatchService = inject(AdminWatchService);

  public readonly stats = signal<IDashboardStats | null>(null);
  public readonly loading = signal<boolean>(true);
  public readonly errorMessage = signal<string | null>(null);

  public readonly watchManagementRoute = `/${PATHS.adminRoot}/${PATHS.admin}/${PATHS.watches}`;
  public readonly aboutManagementRoute = `/${PATHS.adminRoot}/${PATHS.admin}/${PATHS.aboutUsAdmin}`;

  public ngOnInit(): void {
    this.loadDashboardData();
  }

  public reload(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.adminWatchService.getDashboardStats().subscribe({
      next: (data: IDashboardStats) => {
        this.stats.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('İstatistik verileri alınırken bir hata oluştu.');
        this.loading.set(false);
      }
    });
  }
}