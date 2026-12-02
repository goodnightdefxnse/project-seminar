import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryLabels, promoPicture, promos, selectShowcase } from '../../../shared/catalog.js';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';
import { ProductCard } from '../components/product-card';

@Component({
  selector: 'shop-home',
  imports: [RouterLink, CatalogStatus, ProductCard],
  templateUrl: './home.html',
})
export class HomePage {
  private readonly shop = inject(ShopStore);
  readonly categories = Object.entries(categoryLabels);
  readonly promos = computed(() => promos.map(([title, category]) => ({
    title, category, picture: promoPicture(this.shop.products(), title),
  })));
  readonly tabs = ['New Arrival', 'Bestseller', 'Featured Products'];
  readonly tab = signal(this.tabs[0]);
  readonly symbols = ['♧', '◉', '◫', '♫', '▱', '✥'];
  readonly items = computed(() => selectShowcase(this.shop.products(), this.tab()));
  readonly deals = computed(() => [...this.shop.products()].sort((a, b) => a.price - b.price).slice(0, 4));
}

