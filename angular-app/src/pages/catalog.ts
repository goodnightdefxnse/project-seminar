import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { categoryLabels, filterProducts, optionsFor } from '../../../shared/catalog.js';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';
import { ProductCard } from '../components/product-card';

@Component({
  selector: 'shop-catalog',
  imports: [RouterLink, CatalogStatus, ProductCard],
  templateUrl: './catalog.html',
})
export class CatalogPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap);
  readonly shop = inject(ShopStore);
  readonly categories = Object.entries(categoryLabels);
  readonly order = signal('');
  readonly filtersOpen = signal(false);
  readonly query = computed(() => this.params()?.get('q') ?? '');
  readonly category = computed(() => this.params()?.get('category') ?? '');
  private readonly searchResults = computed(() => filterProducts(this.shop.products(), {
    query: this.query(), category: this.category(),
  }));
  readonly brands = computed(() => optionsFor(this.searchResults(), 'brand'));
  readonly colors = computed(() => optionsFor(this.searchResults(), 'color'));
  readonly brand = linkedSignal<string[], string>({
    source: this.brands,
    computation: (options, previous) => previous && options.includes(previous.value) ? previous.value : '',
  });
  readonly color = linkedSignal<string[], string>({
    source: this.colors,
    computation: (options, previous) => previous && options.includes(previous.value) ? previous.value : '',
  });
  readonly matches = computed(() => filterProducts(this.searchResults(), {
    brand: this.brand(), color: this.color(), order: this.order(),
  }));
  readonly page = linkedSignal({ source: this.matches, computation: () => 1 });
  readonly pages = computed(() => Math.max(1, Math.ceil(this.matches().length / 9)));
  readonly items = computed(() => this.matches().slice((this.page() - 1) * 9, this.page() * 9));

  setCategory(category: string) {
    void this.router.navigate([], {
      relativeTo: this.route, queryParamsHandling: 'merge',
      queryParams: { category: category || null }, replaceUrl: true,
    });
  }
}

