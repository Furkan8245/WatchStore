import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CurrencyService } from '../../services/currency.service';
import { ICurrency } from '../../models/currency.model';

@Component({
  selector: 'app-currency-ticker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './currency-ticker.component.html',
  styleUrl: './currency-ticker.component.scss'
})
export class CurrencyTickerComponent implements OnInit {
  private readonly currencyService = inject(CurrencyService);
  
  private readonly rawCurrencies = signal<ICurrency[]>([]);

  // HTML'deki spread hatasını çözmek için birleştirilmiş listeyi TypeScript'te computed (hesaplanmış) signal olarak hazırlıyoruz kanka
  public repeatedCurrencies = computed(() => {
    const list = this.rawCurrencies();
    return [...list, ...list];
  });

  ngOnInit(): void {
    this.loadCurrencies();
  }

  private loadCurrencies(): void {
    this.currencyService.getLiveRates().subscribe({
      next: (data) => this.rawCurrencies.set(data || []),
      error: (err) => console.error('Döviz bilgisi yüklenemedi kanka:', err)
    });
  }
}