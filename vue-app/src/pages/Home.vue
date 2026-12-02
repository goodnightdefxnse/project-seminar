<script setup>
import { computed, ref } from 'vue';
import { categoryLabels, promoPicture, promos, selectShowcase } from '../../../shared/catalog.js';
import { useShop } from '../store.js';
import ProductCard from '../components/ProductCard.vue';
import CatalogStatus from '../components/CatalogStatus.vue';

const shop = useShop();
const tab = ref('New Arrival');
const tabs = ['New Arrival', 'Bestseller', 'Featured Products'];
const symbols = ['♧', '◉', '◫', '♫', '▱', '✥'];
const promotions = computed(() => promos.map(([title, category]) => ({
  title, category, picture: promoPicture(shop.products, title),
})));
const items = computed(() => selectShowcase(shop.products, tab.value));
const deals = computed(() => [...shop.products].sort((a, b) => a.price - b.price).slice(0, 4));
</script>

<template>
  <section class="hero"><div class="wrap hero-inner">
    <div><p class="kicker">Pro. Beyond.</p><h1>iPhone 14 <strong>Pro</strong></h1>
      <p>Created to change everything for the better. For everyone.</p>
      <RouterLink class="btn outline" :to="{ path: '/catalog', query: { category: 'phones' } }">Shop Now</RouterLink>
    </div>
    <div class="hero-phones" aria-hidden="true">
      <div class="phone-back"><span></span><span></span><span></span></div>
      <div class="phone"></div>
    </div>
  </div></section>
  <div class="promos">
    <RouterLink v-for="promo in promotions" :key="promo.title" :to="{ path: '/catalog', query: { category: promo.category } }">
      <img v-if="promo.picture" :src="promo.picture" alt="" loading="lazy">
      <span>{{ promo.title }}</span>
    </RouterLink>
  </div>
  <section class="band"><div class="wrap block">
    <h2 class="heading">Browse By Category</h2>
    <div class="cats">
      <RouterLink v-for="([key, label], index) in Object.entries(categoryLabels)" :key="key" :to="{ path: '/catalog', query: { category: key } }">
        <span aria-hidden="true">{{ symbols[index] }}</span>{{ label }}
      </RouterLink>
    </div>
  </div></section>
  <section class="wrap block" aria-label="Products">
    <div class="tabs">
      <button v-for="name in tabs" :key="name" type="button" :class="{ active: tab === name }" :aria-pressed="tab === name" @click="tab = name">{{ name }}</button>
    </div>
    <CatalogStatus />
    <div class="grid"><ProductCard v-for="item in items" :key="item.id" :item="item" /></div>
  </section>
  <section v-if="deals.length" class="band"><div class="wrap block">
    <h2 class="heading">More to Explore</h2>
    <div class="grid"><ProductCard v-for="item in deals" :key="item.id" :item="item" /></div>
  </div></section>
  <section class="sale">
    <h2>Explore the Store</h2><p>Find your next device in the catalog.</p>
    <RouterLink class="btn outline" to="/catalog">Shop Now</RouterLink>
  </section>
</template>

