import { Component, inject } from '@angular/core';
import { ShopStore } from '../store';

@Component({
  selector: 'catalog-status',
  template: `
    @if (shop.status() === 'loading' || shop.status() === 'idle') {
      <p class="status" role="status">Loading products…</p>
    } @else if (shop.status() === 'error') {
      <div class="status" role="alert">
        <p>The product server is unavailable.</p>
        <button class="btn outline" type="button" (click)="shop.load()">Try again</button>
      </div>
    }
  `,
})
export class CatalogStatus {
  readonly shop = inject(ShopStore);
}

