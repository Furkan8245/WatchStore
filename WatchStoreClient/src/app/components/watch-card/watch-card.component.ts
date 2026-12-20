import { Component, input, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IWatch } from '../../models/watch.model';
import { AppImageComponent } from '../common/app-image/app-image.component';
import { OrderService } from '../../services/order.service';
import { UI_MESSAGES } from '../../shared/constants/ui-messages.constant';
import { ImageUrlPipe } from '../../shared/pipes/image-url.pipe';  

@Component({
  selector: 'app-watch-card',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    AppImageComponent, 
    CurrencyPipe,
    ImageUrlPipe
  ],
  templateUrl: './watch-card.component.html',
  styleUrl: './watch-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WatchCardComponent {
  public readonly watch = input.required<IWatch>();
  public readonly priority = input<boolean>(false);

  private readonly orderService = inject(OrderService);
  public readonly messages = UI_MESSAGES;

  public buyOnWhatsApp(): void {
    this.orderService.sendSingleWatchOrder(this.watch());
  }
}