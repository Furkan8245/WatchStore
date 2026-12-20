import { Component, inject, OnInit, OnDestroy, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toObservable, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WatchFilterSidebarComponent } from '../../components/watch-filter-sidebar/watch-filter-sidebar.component';
import { WatchCardComponent } from '../../components/watch-card/watch-card.component';
import { SliderComponent } from '../../components/slider/slider.component'; 
import { WatchService } from '../../services/watch.service';
import { FilterService } from '../../services/filter.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    WatchFilterSidebarComponent, 
    WatchCardComponent, 
    SliderComponent 
  ], 
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  public readonly watchService = inject(WatchService);
  private readonly filterService = inject(FilterService);
  private readonly destroyRef = inject(DestroyRef);

  // Injection Context içinde tanımlıyoruz (ngOnInit içinde değil!)
  private readonly filter$ = toObservable(this.filterService.filter);

  public ngOnInit(): void {
    this.filter$
      .pipe(
        switchMap((currentFilter) => this.watchService.getFilteredWatches(currentFilter)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe();
  }
}