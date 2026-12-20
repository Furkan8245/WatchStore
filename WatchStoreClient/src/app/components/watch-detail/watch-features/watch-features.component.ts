import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UI_MESSAGES } from '../../../shared/constants/ui-messages.constant';


@Component({
  selector: 'app-watch-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watch-features.component.html',
  styleUrl: './watch-features.component.scss'
})
export class WatchFeaturesComponent {
  @Input() features: string[] = [];

  public readonly messages = UI_MESSAGES;
}