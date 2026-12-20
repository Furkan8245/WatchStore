import { Pipe, PipeTransform, inject } from '@angular/core';
import { ENVIRONMENT } from '../../core/tokens/environment.token';

@Pipe({
  name: 'imageUrl',
  standalone: true
})
export class ImageUrlPipe implements PipeTransform {
  private readonly env = inject(ENVIRONMENT);

  transform(imagePath: string | null | undefined): string {
    if (!imagePath || !imagePath.trim()) {
      return this.env.defaultFallbackImage;
    }

    const cleanPath = imagePath.trim();

    if (
      cleanPath.startsWith('http://') ||
      cleanPath.startsWith('https://') ||
      cleanPath.startsWith('data:') ||
      cleanPath.startsWith('assets/')
    ) {
      return cleanPath;
    }

    const apiBaseUrl = this.env.baseUrl.replace(/\/+$/, '');
    const pathWithoutSlash = cleanPath.replace(/^\/+/, '');

    if (pathWithoutSlash.startsWith('uploads/') || pathWithoutSlash.startsWith('images/')) {
      return `${apiBaseUrl}/${pathWithoutSlash}`;
    }

    return `${apiBaseUrl}/uploads/${pathWithoutSlash}`;
  }
}