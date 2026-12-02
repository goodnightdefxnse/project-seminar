import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ShopStore } from '../store';

@Component({
  selector: 'site-header',
  imports: [RouterLink],
  template: `
    <header><div class="wrap top">
      <a class="logo" routerLink="/">cyber</a>
      <form class="search" role="search" (submit)="$event.preventDefault()">
        <input #searchBox [value]="query()" type="search" aria-label="Search products" placeholder="Search" (input)="search(searchBox.value)">
      </form>
      <nav aria-label="Main navigation">
        <a routerLink="/">Home</a><a routerLink="/catalog">Catalog</a>
        <a class="icon" routerLink="/favorites" aria-label="Favorites">♡</a>
        <a class="icon" routerLink="/cart" [attr.aria-label]="'Shopping cart, ' + shop.cartCount() + ' items'">🛒@if (shop.cartCount()) {<sup>{{ shop.cartCount() }}</sup>}</a>
      </nav>
    </div></header>
  `,
})
export class SiteHeader {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly params = toSignal(this.route.queryParamMap);
  readonly shop = inject(ShopStore);
  readonly query = computed(() => this.params()?.get('q') ?? '');

  search(q: string) {
    const catalogOpen = this.router.url.split('?')[0] === '/catalog';
    void this.router.navigate(['/catalog'], {
      queryParams: { q: q || null },
      queryParamsHandling: catalogOpen ? 'merge' : '',
      replaceUrl: catalogOpen,
    });
  }
}

