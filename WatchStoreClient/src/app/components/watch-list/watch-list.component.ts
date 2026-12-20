import { Component, inject, ChangeDetectionStrategy, effect, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { FilterService } from '../../services/filter.service';
import { WatchService } from '../../services/watch.service';
import { WatchCardComponent } from '../watch-card/watch-card.component';
import { UI_MESSAGES } from '../../shared/constants/ui-messages.constant';

@Component({
  selector: 'app-watch-list',
  standalone: true,
  imports: [CommonModule, WatchCardComponent],
  templateUrl: './watch-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchListComponent implements OnInit, OnDestroy {
  private readonly filterService = inject(FilterService);
  private readonly watchService = inject(WatchService);
  private readonly route = inject(ActivatedRoute);

  private routeSub?: Subscription;

  public readonly messages = UI_MESSAGES;
  public readonly watches = this.watchService.watches;
  public readonly isLoading = this.watchService.isLoading;
  public readonly filter = computed(() => this.filterService.appliedFilter());

  constructor() {
    effect((onCleanup) => {
      const targetFilter = this.filterService.appliedFilter();
      const sub = this.watchService.getFilteredWatches(targetFilter).subscribe();

      onCleanup(() => {
        sub.unsubscribe();
      });
    });
  }

  public ngOnInit(): void {
    this.routeSub = this.route.queryParams.subscribe((params) => {
      const rawGender = params['gender'] || null;
      const category = params['category'] || null;
      const categoryId = params['categoryId'] ? Number(params['categoryId']) : null;

      this.filterService.updateFilter({
        gender: this.formatGender(rawGender),
        category: category,
        categoryId: categoryId
      });
    });
  }

  public onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.filterService.updateFilter('search', input.value);
  }

  public selectCategory(categoryId: number | null): void {
    this.filterService.updateFilter({
      categoryId: categoryId,
      category: null,
      gender: null
    });
  }

  public ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }

  private formatGender(gender: string | null): 'Erkek' | 'Kadın' | 'Unisex' | null {
    if (!gender) return null;
    const lower = gender.toLowerCase();
    if (lower === 'erkek') return 'Erkek';
    if (lower === 'kadin' || lower === 'kadın') return 'Kadın';
    if (lower === 'unisex') return 'Unisex';
    return null;
  }
}