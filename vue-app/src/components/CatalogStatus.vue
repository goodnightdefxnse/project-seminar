<script setup>
import { useShop } from '../store.js';
const shop = useShop();
</script>

<template>
  <p v-if="['loading', 'idle'].includes(shop.status)" class="status" role="status">Loading products…</p>
  <div v-if="shop.status === 'error'" class="status" role="alert">
    <p>The product server is unavailable.</p>
    <button class="btn outline" type="button" @click="shop.load()">Try again</button>
  </div>
</template>

