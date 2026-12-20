import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  public getMediaUrl(mediaUrl: string | undefined): string {
    if (!mediaUrl) {
      return 'assets/images/no-image.png';
    }

    if (mediaUrl.startsWith('http://') || mediaUrl.startsWith('https://') || mediaUrl.startsWith('data:')) {
      return mediaUrl;
    }

    const baseUrl = environment.apiUrl.replace('/api', '');

    if (mediaUrl.includes('/')) {
      const cleanUrl = mediaUrl.startsWith('/') ? mediaUrl : '/' + mediaUrl;
      return `${baseUrl}${cleanUrl}`;
    }

    return `${baseUrl}/images/${mediaUrl}`;
  }
}