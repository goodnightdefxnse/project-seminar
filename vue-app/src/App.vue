<script setup>
import { onMounted } from 'vue';
import { useShop } from './store.js';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';

const shop = useShop();
onMounted(() => shop.load());
</script>

<template>
  <SiteHeader />
  <main><RouterView /></main>
  <SiteFooter />
</template>

