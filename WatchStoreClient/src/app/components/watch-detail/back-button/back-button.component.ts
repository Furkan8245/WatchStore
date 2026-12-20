import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UI_MESSAGES } from '../../../shared/constants/ui-messages.constant';


@Component({
  selector: 'app-back-button',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './back-button.component.html',
  styleUrl: './back-button.component.scss'
})
export class BackButtonComponent {
  public readonly messages = UI_MESSAGES;
}