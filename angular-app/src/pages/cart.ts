import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { priceLabel } from '../../../shared/catalog.js';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';

@Component({
  selector: 'shop-cart',
  imports: [RouterLink, CatalogStatus],
  template: `
    <section class="wrap block cart">
      <div>
        <h1 class="heading">Shopping Cart</h1>
        <catalog-status />
        @if (shop.status() === 'ready' && !shop.cartLines().length) {<p class="status">Your cart is empty.</p>}
        @for (line of shop.cartLines(); track line.item.id) {
          <div class="line">
            @if (line.item.pictures[0]; as image) {<img [src]="image" [alt]="line.item.name">}
            @else {<span class="missing">—</span>}
            <a [routerLink]="['/product', line.item.id]"><strong>{{ line.item.name }}</strong><small>{{ priceLabel.format(line.item.price) }}</small></a>
            <div class="count">
              <button type="button" [attr.aria-label]="'Decrease quantity: ' + line.item.name" (click)="shop.change(line.item.id, -1)">−</button>
              <output>{{ line.quantity }}</output>
              <button type="button" [attr.aria-label]="'Increase quantity: ' + line.item.name" (click)="shop.change(line.item.id, 1)">+</button>
            </div>
            <button type="button" class="plain" [attr.aria-label]="'Remove from cart: ' + line.item.name" (click)="shop.setQuantity(line.item.id, 0)">×</button>
          </div>
        }
      </div>
      <aside class="summary">
        <h2>Order Summary</h2>
        <p class="total"><span>Items</span><strong>{{ shop.cartCount() }}</strong></p>
        <p class="total"><span>Total</span><strong>{{ priceLabel.format(shop.total()) }}</strong></p>
        <a class="btn outline" routerLink="/catalog">Continue Shopping</a>
      </aside>
    </section>
  `,
})
export class CartPage {
  readonly shop = inject(ShopStore);
  readonly priceLabel = priceLabel;
}

