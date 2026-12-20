import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutUsService } from '../../services/about-us.service';
import { MediaService } from '../../shared/services/media.service';
import { HttpErrorResponse } from '@angular/common/http';
import { AboutUs } from '../../models/about-us.model';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { MediaHelper } from '../../shared/utils/media-helper'; // 1. Yeni Helper Sınıfı Eklendi

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule, EmptyStateComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent implements OnInit {
  private readonly service = inject(AboutUsService);
  public readonly mediaService = inject(MediaService);
  protected readonly MediaHelper = MediaHelper;

  public aboutUsList: AboutUs[] = [];
  public isLoading: boolean = true;

  public ngOnInit(): void {
    this.loadAboutUsData();
  }

  private loadAboutUsData(): void {
    this.service.getAll().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.aboutUsList = response.data;
        }
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}