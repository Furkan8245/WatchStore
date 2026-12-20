import { Pipe, PipeTransform } from '@angular/core';
import { API_CONFIG } from '../constants/api-endpoints';


@Pipe({
  name: 'imageUrl',
  standalone: true
})
export class ImageUrlPipe implements PipeTransform {
  private readonly fallbackImage = 'assets/enessaatlogo.jpeg';

  transform(imagePath: string | null | undefined): string {
    if (!imagePath || imagePath.trim() === '') {
      return this.fallbackImage;
    }

    if (
      imagePath.startsWith('http://') ||
      imagePath.startsWith('https://') ||
      imagePath.startsWith('data:') ||
      imagePath.startsWith('assets/')
    ) {
      return imagePath;
    }

    const cleanPath = imagePath.replace(/^\/+/, '');
    const domainUrl = (API_CONFIG.RESOURCE_URL || API_CONFIG.BASE_URL || 'https://localhost:44368')
      .replace(/\/api\/?$/, '')
      .replace(/\/+$/, '');

    if (!cleanPath.startsWith('uploads/') && !cleanPath.startsWith('images/')) {
      return `${domainUrl}/uploads/${cleanPath}`;
    }

    return `${domainUrl}/${cleanPath}`;
  }
}