import { createRouter, createWebHashHistory } from 'vue-router';
import Home from './pages/Home.vue';
import Catalog from './pages/Catalog.vue';
import Product from './pages/Product.vue';
import Cart from './pages/Cart.vue';
import Favorites from './pages/Favorites.vue';

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/catalog', component: Catalog },
    { path: '/product/:id', component: Product },
    { path: '/cart', component: Cart },
    { path: '/favorites', component: Favorites },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to, from) => to.path !== from.path ? { top: 0 } : undefined,
});

