import { Component, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss'
})
export class WhatsappButtonComponent {
  public clicked = output<void>();
  public status: 'idle' | 'loading' | 'success' = 'idle';

  public processClick(): void {
    if (this.status !== 'idle') return;

    this.status = 'loading';
    this.clicked.emit();

    setTimeout(() => {
      this.status = 'success';

      setTimeout(() => {
        this.status = 'idle';
      }, 1250);
    }, 2250);
  }
}