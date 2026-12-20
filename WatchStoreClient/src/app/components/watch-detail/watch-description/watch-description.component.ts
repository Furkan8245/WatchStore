import { Component, Input } from '@angular/core';
import { UI_MESSAGES } from '../../../shared/constants/ui-messages.constant';


@Component({
  selector: 'app-watch-description',
  standalone: true,
  templateUrl: './watch-description.component.html',
  styleUrl: './watch-description.component.scss'
})
export class WatchDescriptionComponent {
  @Input({ required: true }) description!: string;

  public readonly messages = UI_MESSAGES;
}