import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FilterService } from '../../services/filter.service';
import { CategoryService } from '../../services/category.service';
import { BrandService } from '../../services/brand.service';
import { UI_MESSAGES } from '../../shared/constants/ui-messages.constant';
import { IWatchFilter } from '../../models/watch-filter.model';
import { ICategory } from '../../models/category.model';
import { IBrand } from '../../models/brand.model';

type NumericFilterKey = 'minPrice' | 'maxPrice' | 'caseDiameter';

@Component({
  selector: 'app-watch-filter-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watch-filter-sidebar.component.html',
  styleUrl: './watch-filter-sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchFilterSidebarComponent implements OnInit {
  public readonly filterService = inject(FilterService);
  private readonly categoryService = inject(CategoryService);
  private readonly brandService = inject(BrandService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly messages = UI_MESSAGES;
  public readonly categories = signal<ICategory[]>([]);
  public readonly brands = signal<IBrand[]>([]);

  public ngOnInit(): void {
    this.loadCategories();
    this.loadBrands();
  }

  private loadCategories(): void {
    this.categoryService.getCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => this.categories.set(data),
        error: (err) => console.error('Kategoriler yüklenirken hata oluştu:', err)
      });
  }

  private loadBrands(): void {
    this.brandService.getBrands()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => this.brands.set(data),
        error: (err) => console.error('Markalar yüklenirken hata oluştu:', err)
      });
  }

  public onSearchChange(event: Event): void {
    const rawValue = (event.target as HTMLInputElement).value.trim();
    this.filterService.updateFilter('search', rawValue || null);
  }

  public onNumberChange(key: NumericFilterKey, event: Event): void {
    const rawValue = (event.target as HTMLInputElement).value;
    const numericValue = rawValue !== '' ? Number(rawValue) : null;
    const validValue = numericValue !== null && !Number.isNaN(numericValue) ? numericValue : null;
    this.filterService.updateFilter(key, validValue);
  }

  public onSelectChange<K extends keyof IWatchFilter>(key: K, event: Event): void {
    const rawValue = (event.target as HTMLSelectElement).value;
    const finalValue = rawValue ? (rawValue as IWatchFilter[K]) : null;
    this.filterService.updateFilter(key, finalValue);
  }

  public onCategoryChange(event: Event): void {
    const rawValue = (event.target as HTMLSelectElement).value;
    const categoryId = rawValue ? Number(rawValue) : null;
    this.filterService.updateFilter('categoryId', categoryId && !Number.isNaN(categoryId) ? categoryId : null);
  }

  public onBrandChange(event: Event): void {
    const rawValue = (event.target as HTMLSelectElement).value;
    if (!rawValue) {
      this.filterService.updateFilter({ brandId: null, brand: null });
      return;
    }

    const brandId = Number(rawValue);
    if (Number.isNaN(brandId) || brandId <= 0) {
      this.filterService.updateFilter({ brandId: null, brand: null });
      return;
    }

    const selectedBrand = this.brands().find((brand) => brand.id === brandId);
    this.filterService.updateFilter({
      brandId,
      brand: selectedBrand?.name ?? null
    });
  }

  public onApplyClick(): void {
    this.filterService.applyFilters();
  }
}