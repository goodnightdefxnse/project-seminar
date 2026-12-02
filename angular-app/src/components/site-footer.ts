import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'site-footer',
  imports: [RouterLink],
  template: `
    <footer><div class="wrap foot">
      <div><a class="logo" routerLink="/">cyber</a><p>Electronics and accessories in one store.</p></div>
      <div><h2>Store</h2><a routerLink="/catalog">Catalog</a><a routerLink="/favorites">Favorites</a></div>
      <div><h2>Shopping</h2><a routerLink="/cart">Shopping Cart</a></div>
    </div></footer>
  `,
})
export class SiteFooter {}

