import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { WatchService } from '../../services/watch.service';
import { OrderService } from '../../services/order.service';
import { CartService } from '../../services/cart.service';
import { IWatch } from '../../models/watch.model';
import { AppImageComponent } from '../../components/common/app-image/app-image.component';

export interface ISpecification {
  label: string;
  value: string | number;
}

@Component({
  selector: 'app-watch-detail',
  standalone: true,
  imports: [CommonModule, AppImageComponent, RouterLink, CurrencyPipe],
  templateUrl: './watch-detail.component.html',
  styleUrl: './watch-detail.component.scss'
})
export class WatchDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly watchService = inject(WatchService);
  private readonly orderService = inject(OrderService);
  private readonly cartService = inject(CartService);
  private readonly titleService = inject(Title);

  public watch = signal<IWatch | null>(null);
  public loading = signal(true);

 public readonly specifications = computed<ISpecification[]>(() => {
    const item = this.watch();
    if (!item) return [];

    const rawSpecs: { label: string; value: string | number | null | undefined }[] = [
      { label: 'Cinsiyet', value: item.gender },
      { label: 'Kordon Malzemesi', value: item.strapMaterial },
      { label: 'Cam Tipi', value: item.glassType },
      { label: 'Mekanizma', value: item.movementType },
      { label: 'Su Geçirmezlik', value: item.waterResistance },
      { label: 'Kasa Çapı', value: item.caseDiameter ? `${item.caseDiameter} mm` : null },
      { label: 'Kasa Rengi', value: item.caseColor }
    ];

    return rawSpecs
      .filter((s): s is { label: string; value: string | number } => 
        s.value !== null && s.value !== undefined && String(s.value).trim() !== ''
      )
      .map(s => ({ label: s.label, value: s.value }));
  });

  public ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadWatchDetail(id);
  }

  private loadWatchDetail(id: string): void {
    this.watchService.getWatchById(id).subscribe({
      next: (data) => {
        this.watch.set(data);
        this.titleService.setTitle(`${data.brand} ${data.model} | WatchStore`);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  public buyOnWhatsApp(): void {
    const item = this.watch();
    if (item) {
      this.orderService.sendSingleWatchOrder(item);
    }
  }

  public addToCart(): void {
    const item = this.watch();
    if (item) {
      this.cartService.addToCart(item);
    }
  }
}