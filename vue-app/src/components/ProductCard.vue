<script setup>
import { priceLabel } from '../../../shared/catalog.js';
import { useShop } from '../store.js';
defineProps({ item: { type: Object, required: true } });
const shop = useShop();
</script>

<template>
  <article class="card">
    <button class="plain" type="button" :aria-label="'Favorite: ' + item.name" :aria-pressed="shop.favorites.includes(item.id)" @click="shop.toggleFavorite(item.id)">{{ shop.favorites.includes(item.id) ? '♥' : '♡' }}</button>
    <RouterLink :to="'/product/' + item.id">
      <img v-if="item.pictures[0]" class="picture" :src="item.pictures[0]" :alt="item.name" loading="lazy">
      <span v-else class="picture missing">No image</span>
    </RouterLink>
    <h3><RouterLink :to="'/product/' + item.id">{{ item.name }}</RouterLink></h3>
    <strong>{{ priceLabel.format(item.price) }}</strong>
    <RouterLink class="btn" :to="'/product/' + item.id">Buy Now</RouterLink>
  </article>
</template>

