import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UI_MESSAGES } from '../../../shared/constants/ui-messages.constant';


@Component({
  selector: 'app-watch-info-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './watch-info-header.component.html',
  styleUrl: './watch-info-header.component.scss'
})
export class WatchInfoHeaderComponent {
  @Input() brand: string = '';
  @Input() model: string = '';

  public readonly messages = UI_MESSAGES;
}