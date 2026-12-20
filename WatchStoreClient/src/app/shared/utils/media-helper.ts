export class MediaHelper {

  public static isVideo(mediaUrl: string | null | undefined, mediaType?: string): boolean {
    if (!mediaUrl) return false;

    const hasVideoExtension = mediaUrl.toLowerCase().endsWith('.mp4');
    const hasVideoType = mediaType?.toLowerCase() === 'video';

    return hasVideoExtension || hasVideoType;
  }
}