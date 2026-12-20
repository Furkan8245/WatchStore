import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageUrlPipe } from '../../../shared/pipes/image-url.pipe';
import { ImageFallbackDirective } from '../../../directives/image-fallback.directive';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [CommonModule, ImageUrlPipe, ImageFallbackDirective],
  templateUrl: './app-image.component.html',
  styleUrl: './app-image.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppImageComponent {
  @Input({ required: true }) src: string | null | undefined = '';
  @Input() alt: string = 'Saat Görseli';
  @Input() priority: boolean = false;
  @Input() customClass: string = '';
}