import { computed, Injectable, signal } from '@angular/core';
import { fetchProducts, readSaved } from '../../shared/catalog.js';
import type { Product } from '../../shared/catalog.js';

const favoritesKey = 'cyber-angular-favorites';
const cartKey = 'cyber-angular-cart';

@Injectable({ providedIn: 'root' })
export class ShopStore {
  readonly products = signal<Product[]>([]);
  readonly status = signal<'idle' | 'loading' | 'ready' | 'error'>('idle');
  readonly favorites = signal<string[]>(readSaved(favoritesKey, []));
  readonly quantities = signal<Record<string, number>>(readSaved(cartKey, {}));

  readonly favoriteProducts = computed(() => this.products().filter(item => this.favorites().includes(item.id)));
  readonly cartLines = computed(() => {
    const quantities = this.quantities();
    return this.products().filter(item => quantities[item.id])
      .map(item => ({ item, quantity: quantities[item.id] }));
  });
  readonly cartCount = computed(() => Object.values(this.quantities()).reduce((sum, count) => sum + count, 0));
  readonly total = computed(() => this.cartLines().reduce((sum, line) => sum + line.item.price * line.quantity, 0));

  async load() {
    if (this.status() === 'loading' || this.status() === 'ready') return;
    this.status.set('loading');
    try {
      this.products.set(await fetchProducts());
      this.status.set('ready');
    } catch {
      this.status.set('error');
    }
  }

  toggleFavorite(id: string) {
    this.favorites.update(items => items.includes(id)
      ? items.filter(item => item !== id)
      : [...items, id]);
    localStorage.setItem(favoritesKey, JSON.stringify(this.favorites()));
  }

  change(id: string, delta: number) {
    this.setQuantity(id, (this.quantities()[id] ?? 0) + delta);
  }

  setQuantity(id: string, count: number) {
    const quantities = { ...this.quantities() };
    if (count > 0) quantities[id] = count;
    else delete quantities[id];
    this.quantities.set(quantities);
    localStorage.setItem(cartKey, JSON.stringify(quantities));
  }
}

