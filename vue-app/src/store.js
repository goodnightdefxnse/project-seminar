import { defineStore } from 'pinia';
import { fetchProducts, readSaved } from '../../shared/catalog.js';

const favoritesKey = 'cyber-vue-favorites';
const cartKey = 'cyber-vue-cart';

export const useShop = defineStore('shop', {
  state: () => ({
    products: [],
    status: 'idle',
    favorites: readSaved(favoritesKey, []),
    quantities: readSaved(cartKey, {}),
  }),
  getters: {
    favoriteProducts: state => state.products.filter(item => state.favorites.includes(item.id)),
    cartLines: state => state.products.filter(item => state.quantities[item.id])
      .map(item => ({ item, quantity: state.quantities[item.id] })),
    cartCount: state => Object.values(state.quantities).reduce((total, count) => total + count, 0),
    total() {
      return this.cartLines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
    },
  },
  actions: {
    async load() {
      if (this.status === 'loading' || this.status === 'ready') return;
      this.status = 'loading';
      try {
        this.products = await fetchProducts();
        this.status = 'ready';
      } catch {
        this.status = 'error';
      }
    },
    toggleFavorite(id) {
      this.favorites = this.favorites.includes(id)
        ? this.favorites.filter(item => item !== id)
        : [...this.favorites, id];
      localStorage.setItem(favoritesKey, JSON.stringify(this.favorites));
    },
    change(id, delta) {
      this.setQuantity(id, (this.quantities[id] ?? 0) + delta);
    },
    setQuantity(id, count) {
      if (count > 0) this.quantities[id] = count;
      else delete this.quantities[id];
      localStorage.setItem(cartKey, JSON.stringify(this.quantities));
    },
  },
});

