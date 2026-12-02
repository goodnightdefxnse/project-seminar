<script setup>
import { useRoute, useRouter } from 'vue-router';
import { useShop } from '../store.js';

const route = useRoute();
const router = useRouter();
const shop = useShop();

function search(event) {
  const q = event.target.value;
  const query = route.path === '/catalog' ? route.query : {};
  const target = { path: '/catalog', query: { ...query, q: q || undefined } };
  if (route.path === '/catalog') router.replace(target);
  else router.push(target);
}
</script>

<template>
  <header><div class="wrap top">
    <RouterLink class="logo" to="/">cyber</RouterLink>
    <form class="search" role="search" @submit.prevent>
      <input :value="route.query.q || ''" type="search" aria-label="Search products" placeholder="Search" @input="search">
    </form>
    <nav aria-label="Main navigation">
      <RouterLink to="/">Home</RouterLink><RouterLink to="/catalog">Catalog</RouterLink>
      <RouterLink class="icon" to="/favorites" aria-label="Favorites">♡</RouterLink>
      <RouterLink class="icon" to="/cart" :aria-label="'Shopping cart, ' + shop.cartCount + ' items'">🛒<sup v-if="shop.cartCount">{{ shop.cartCount }}</sup></RouterLink>
    </nav>
  </div></header>
</template>

