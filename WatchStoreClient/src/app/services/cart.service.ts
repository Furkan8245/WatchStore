import { Injectable, signal, effect, computed } from '@angular/core';
import { ICartItem } from '../models/cart-item.model';
import { IWatch } from '../models/watch.model';

const CART_STORAGE_KEY = 'watch_store_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly cartItemsSignal = signal<ICartItem[]>(this.loadCartFromStorage());

  readonly items = this.cartItemsSignal.asReadonly();

  readonly totalItems = computed(() =>
    this.cartItemsSignal().reduce((acc, item) => acc + item.quantity, 0)
  );

  readonly totalPrice = computed(() =>
    this.cartItemsSignal().reduce((acc, item) => acc + (item.watch.price * item.quantity), 0)
  );

  constructor() {
    effect(() => {
      this.saveCartToStorage(this.cartItemsSignal());
    });
  }

  addToCart(watch: IWatch, quantity: number = 1): void {
    const currentItems = this.cartItemsSignal();
    const existingIndex = currentItems.findIndex(i => i.watch.id == watch.id);

    if (existingIndex > -1) {
      const updated = [...currentItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity
      };
      this.cartItemsSignal.set(updated);
    } else {
      this.cartItemsSignal.set([...currentItems, { watch, quantity }]);
    }
  }

  updateQuantity(watchId: number | string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(watchId);
      return;
    }

    this.cartItemsSignal.update(items =>
      items.map(item =>
        item.watch.id == watchId ? { ...item, quantity } : item
      )
    );
  }

  removeFromCart(watchId: number | string): void {
    this.cartItemsSignal.update(items =>
      items.filter(item => item.watch.id != watchId)
    );
  }

  clearCart(): void {
    this.cartItemsSignal.set([]);
  }

  private loadCartFromStorage(): ICartItem[] {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  }

  private saveCartToStorage(items: ICartItem[]): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      return;
    }
  }
}