import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppImageComponent } from '../../common/app-image/app-image.component';

@Component({
  selector: 'app-watch-image-viewer',
  standalone: true,
  imports: [CommonModule, AppImageComponent],
  templateUrl: './watch-image-viewer.component.html',
  styleUrl: './watch-image-viewer.component.scss'
})
export class WatchImageViewerComponent {
  @Input() imageUrl: string = '';
  @Input() brand: string = '';
}