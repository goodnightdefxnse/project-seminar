import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';

@Component({
  selector: 'shop-favorites',
  imports: [RouterLink, CatalogStatus],
  template: `
    <section class="wrap block favorites">
      <h1 class="heading">Favorites</h1>
      <catalog-status />
      @if (shop.status() === 'ready' && !shop.favoriteProducts().length) {<p class="status">Your favorites list is empty.</p>}
      @for (item of shop.favoriteProducts(); track item.id) {
        <div class="line">
          @if (item.pictures[0]; as image) {<img [src]="image" [alt]="item.name">}
          @else {<span class="missing">—</span>}
          <a [routerLink]="['/product', item.id]"><strong>{{ item.name }}</strong><small>#{{ item.id }}</small></a>
          <button type="button" class="plain" [attr.aria-label]="'Remove favorite: ' + item.name" (click)="shop.toggleFavorite(item.id)">×</button>
        </div>
      }
    </section>
  `,
})
export class FavoritesPage {
  readonly shop = inject(ShopStore);
}

