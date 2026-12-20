import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { AboutUs } from '../../../../../models/about-us.model';
import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';
import { MediaService } from '../../../../../shared/services/media.service';
import { MediaHelper } from '../../../../../shared/utils/media-helper'; 

@Component({
  selector: 'app-about-us-admin-table',
  standalone: true,
  imports: [NgIf, NgFor, EmptyStateComponent],
  templateUrl: './about-us-admin-table.component.html',
  styleUrl: './about-us-admin-table.component.scss' 
})
export class AboutUsAdminTableComponent {
  public readonly mediaService = inject(MediaService);
  protected readonly MediaHelper = MediaHelper; 

  @Input() items: AboutUs[] = [];
  @Input() isLoading: boolean = false;

  @Output() edit = new EventEmitter<AboutUs>();
  @Output() delete = new EventEmitter<number>();

  public onEditClick(item: AboutUs): void {
    this.edit.emit(item);
  }

  public onDeleteClick(id: number | undefined): void {
    if (id !== undefined) {
      this.delete.emit(id);
    }
  }
}