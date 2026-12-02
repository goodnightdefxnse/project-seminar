import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { priceLabel } from '../../../shared/catalog.js';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';
import { ProductCard } from '../components/product-card';

@Component({
  selector: 'shop-product',
  imports: [RouterLink, CatalogStatus, ProductCard],
  templateUrl: './product.html',
})
export class ProductPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);
  readonly shop = inject(ShopStore);
  readonly priceLabel = priceLabel;
  readonly id = computed(() => this.params()?.get('id'));
  readonly item = computed(() => this.shop.products().find(product => product.id === this.id()));
  readonly picture = linkedSignal({ source: this.id, computation: () => 0 });
  readonly favorite = computed(() => this.shop.favorites().includes(this.id() ?? ''));
  readonly related = computed(() => {
    const item = this.item();
    return item ? this.shop.products()
      .filter(product => product.category === item.category && product.id !== item.id).slice(0, 4) : [];
  });
}

