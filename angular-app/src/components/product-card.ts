import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { priceLabel } from '../../../shared/catalog.js';
import type { Product } from '../../../shared/catalog.js';
import { ShopStore } from '../store';

@Component({
  selector: 'product-card',
  imports: [RouterLink],
  template: `
    <article class="card">
      <button class="plain" type="button" [attr.aria-label]="'Favorite: ' + item().name" [attr.aria-pressed]="favorite()" (click)="shop.toggleFavorite(item().id)">{{ favorite() ? '♥' : '♡' }}</button>
      <a [routerLink]="['/product', item().id]">
        @if (item().pictures[0]; as image) { <img class="picture" [src]="image" [alt]="item().name" loading="lazy"> }
        @else { <span class="picture missing">No image</span> }
      </a>
      <h3><a [routerLink]="['/product', item().id]">{{ item().name }}</a></h3>
      <strong>{{ priceLabel.format(item().price) }}</strong>
      <a class="btn" [routerLink]="['/product', item().id]">Buy Now</a>
    </article>
  `,
  styles: ':host{display:grid}',
})
export class ProductCard {
  readonly item = input.required<Product>();
  readonly shop = inject(ShopStore);
  readonly favorite = computed(() => this.shop.favorites().includes(this.item().id));
  readonly priceLabel = priceLabel;
}

