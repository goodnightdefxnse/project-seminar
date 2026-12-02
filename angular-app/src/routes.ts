import { Routes } from '@angular/router';
import { HomePage } from './pages/home';
import { CatalogPage } from './pages/catalog';
import { ProductPage } from './pages/product';
import { CartPage } from './pages/cart';
import { FavoritesPage } from './pages/favorites';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomePage },
  { path: 'catalog', component: CatalogPage },
  { path: 'product/:id', component: ProductPage },
  { path: 'favorites', component: FavoritesPage },
  { path: 'cart', component: CartPage },
  { path: '**', redirectTo: '' },
];

