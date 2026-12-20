import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ImageFallbackDirective } from '../../directives/image-fallback.directive';
import { WatchTitlePipe } from '../../pipes/watch-title.pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, ImageFallbackDirective, WatchTitlePipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  public readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);

  public increaseQuantity(watchId: number, currentQuantity: number): void {
    this.cartService.updateQuantity(watchId, currentQuantity + 1);
  }

  public decreaseQuantity(watchId: number, currentQuantity: number): void {
    if (currentQuantity > 1) {
      this.cartService.updateQuantity(watchId, currentQuantity - 1);
    } else {
      this.removeItem(watchId);
    }
  }

  public removeItem(watchId: number): void {
    this.cartService.removeFromCart(watchId);
  }

  public clearCart(): void {
    this.cartService.clearCart();
  }

  public checkout(): void {
    this.orderService.sendCartToWhatsApp();
  }
}