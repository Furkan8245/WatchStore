import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BrandService } from '../../services/brand.service';
import { IBrand } from '../../models/brand.model';

@Component({
  selector: 'app-brands-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './brands-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandsPageComponent implements OnInit {
  private readonly brandService = inject(BrandService);
  private readonly destroyRef = inject(DestroyRef);

  public readonly brands = signal<IBrand[]>([]);
  public readonly isLoading = signal<boolean>(false);
  public readonly hasError = signal<boolean>(false);

  public ngOnInit(): void {
    this.loadBrands();
  }

  public loadBrands(): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.brandService.getBrands()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (items) => {
          this.brands.set(items);
          this.isLoading.set(false);
        },
        error: () => {
          this.hasError.set(true);
          this.isLoading.set(false);
        }
      });
  }
}