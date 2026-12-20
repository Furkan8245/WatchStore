import { Component, OnInit, OnDestroy, inject, DestroyRef, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SliderListDto } from '../../models/dtos/sliderListDto';
import { SliderService } from '../../services/slider.service';
import { AppImageComponent } from '../common/app-image/app-image.component';

@Component({
  selector: 'app-slider',
  standalone: true, 
  imports: [CommonModule, AppImageComponent], 
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SliderComponent implements OnInit, OnDestroy {
  private readonly sliderService = inject(SliderService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly SLIDE_INTERVAL_MS = 4000;
  
  public readonly sliders = signal<SliderListDto[]>([]);
  public readonly dataLoaded = signal<boolean>(false);
  public readonly currentIndex = signal<number>(0);
  
  private autoPlayTimer: ReturnType<typeof setInterval> | null = null;

  public ngOnInit(): void {
    this.fetchActiveSliders();
  }

  public ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  private fetchActiveSliders(): void {
    this.sliderService.getAllActive()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          const list = data || [];
          this.sliders.set(list);
          this.dataLoaded.set(true);
          
          if (list.length > 1) {
            this.startAutoPlay();
          }
        },
        error: (err) => {
          console.error(err);
          this.dataLoaded.set(true);
        }
      });
  }

  public nextSlide(): void {
    const total = this.sliders().length;
    if (total > 0) {
      this.currentIndex.update((index) => (index + 1) % total);
    }
  }

  public prevSlide(): void {
    const total = this.sliders().length;
    if (total > 0) {
      this.currentIndex.update((index) => (index - 1 + total) % total);
    }
  }

  public goToSlide(index: number): void {
    this.currentIndex.set(index);
    this.resetAutoPlay();
  }

  public startAutoPlay(): void {
    if (this.sliders().length <= 1) return;
    this.stopAutoPlay();
    this.autoPlayTimer = setInterval(() => {
      this.nextSlide();
    }, this.SLIDE_INTERVAL_MS);
  }

  public stopAutoPlay(): void {
    if (this.autoPlayTimer) {
      clearInterval(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }
  }

  private resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}