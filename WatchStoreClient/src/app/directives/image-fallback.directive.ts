import { Directive, HostListener, ElementRef, Input, inject } from '@angular/core';
import { ENVIRONMENT } from '../core/tokens/environment.token';

@Directive({
  selector: 'img[appImageFallback]',
  standalone: true
})
export class ImageFallbackDirective {
  @Input() appImageFallback?: string;

  private readonly el = inject(ElementRef<HTMLImageElement>);
  private readonly env = inject(ENVIRONMENT);

  @HostListener('error')
  onError(): void {
    const element = this.el.nativeElement;
    const fallback = this.appImageFallback || this.env.defaultFallbackImage;

    if (element.src !== fallback && !element.src.endsWith(fallback)) {
      element.src = fallback;
    }
  }
}