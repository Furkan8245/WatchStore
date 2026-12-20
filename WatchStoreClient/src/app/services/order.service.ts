import { Injectable, inject } from '@angular/core';
import { CartService } from './cart.service';
import { WhatsappService } from './whatsapp.service';
import { IWatch } from '../models/watch.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly cartService = inject(CartService);
  private readonly whatsappService = inject(WhatsappService);

  public sendCartToWhatsApp(note?: string): void {
    const items = this.cartService.items();
    if (items.length === 0) return;

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    let message = `*Sipariş Talebi*\n`;
    message += `─────────────────────────\n\n`;

    items.forEach((item, index) => {
      const itemTotal = item.watch.price * item.quantity;
      const productUrl = `${origin}/watches/${item.watch.id}`;
      const title = item.watch.title || `${item.watch.brand} ${item.watch.model}`;

      message += `*${index + 1}. ${title}*\n`;
      message += `• *Adet:* ${item.quantity}\n`;
      message += `• *Birim Fiyat:* ${item.watch.price.toLocaleString('tr-TR')} TL\n`;
      message += `• *Ara Toplam:* ${itemTotal.toLocaleString('tr-TR')} TL\n`;
      message += `• *Ürün Linki:* ${productUrl}\n\n`;
    });

    message += `─────────────────────────\n`;
    message += `*Genel Toplam:* ${this.cartService.totalPrice().toLocaleString('tr-TR')} TL\n`;

    if (note && note.trim()) {
      message += `\n*Müşteri Notu:* ${note.trim()}\n`;
    }

    this.whatsappService.openChatWithMessage(message);
  }

  public sendSingleWatchOrder(watch: IWatch, quantity: number = 1): void {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const productUrl = `${origin}/watches/${watch.id}`;
    const total = watch.price * quantity;
    const title = watch.title || `${watch.brand} ${watch.model}`;

    let message = `*Ürün Bilgi / Sipariş Talebi*\n`;
    message += `─────────────────────────\n`;
    message += `*Ürün:* ${title}\n`;
    message += `*Adet:* ${quantity}\n`;
    message += `*Tutar:* ${total.toLocaleString('tr-TR')} TL\n`;
    message += `*Ürün Linki:* ${productUrl}\n`;

    this.whatsappService.openChatWithMessage(message);
  }

  public sendSingleProductToWhatsApp(watch: IWatch, quantity: number = 1): void {
    this.sendSingleWatchOrder(watch, quantity);
  }
}