import { Directive, ElementRef, HostListener, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[appImageZoom]',
  standalone: true
})
export class ImageZoomDirective implements OnInit {
  
  private readonly DEFAULT_SCALE = 'scale-150';
  private readonly TRANSITION_CLASSES = ['transition-transform', 'duration-300', 'ease-in-out'];

  constructor(
    private readonly _elementRef: ElementRef<HTMLImageElement>,
    private readonly _renderer: Renderer2
  ) {}

  ngOnInit(): void {
    this.applyBaseStyles();
  }

  @HostListener('mouseenter')
  public onMouseEnter(): void {
    this._renderer.addClass(this._elementRef.nativeElement, this.DEFAULT_SCALE);
    this._renderer.setStyle(this._elementRef.nativeElement, 'z-index', '50');
    this._renderer.setStyle(this._elementRef.nativeElement, 'position', 'relative');
  }

  @HostListener('mouseleave')
  public onMouseLeave(): void {
    this._renderer.removeClass(this._elementRef.nativeElement, this.DEFAULT_SCALE);
    this._renderer.removeStyle(this._elementRef.nativeElement, 'z-index');
    this._renderer.removeStyle(this._elementRef.nativeElement, 'position');
  }

  private applyBaseStyles(): void {
    this.TRANSITION_CLASSES.forEach(className => {
      this._renderer.addClass(this._elementRef.nativeElement, className);
    });
    this._renderer.setStyle(this._elementRef.nativeElement, 'cursor', 'zoom-in');
  }
}