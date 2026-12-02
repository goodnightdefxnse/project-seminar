<script setup>
import { useShop } from '../store.js';
import CatalogStatus from '../components/CatalogStatus.vue';
const shop = useShop();
</script>

<template>
  <section class="wrap block favorites">
    <h1 class="heading">Favorites</h1>
    <CatalogStatus />
    <p v-if="shop.status === 'ready' && !shop.favoriteProducts.length" class="status">Your favorites list is empty.</p>
    <div v-for="item in shop.favoriteProducts" :key="item.id" class="line">
      <img v-if="item.pictures[0]" :src="item.pictures[0]" :alt="item.name">
      <span v-else class="missing">—</span>
      <RouterLink :to="'/product/' + item.id"><strong>{{ item.name }}</strong><small>#{{ item.id }}</small></RouterLink>
      <button type="button" class="plain" :aria-label="'Remove favorite: ' + item.name" @click="shop.toggleFavorite(item.id)">×</button>
    </div>
  </section>
</template>

