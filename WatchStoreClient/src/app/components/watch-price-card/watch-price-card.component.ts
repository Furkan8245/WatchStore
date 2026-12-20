import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UI_MESSAGES } from '../../shared/constants/ui-messages.constant';

@Component({
  selector: 'app-watch-price-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watch-price-card.component.html',
  styleUrl: './watch-price-card.component.scss'
})
export class WatchPriceCardComponent {
  @Input({ required: true }) price!: number;
  @Input({ required: true }) stock!: number;

  public readonly messages = UI_MESSAGES;
}