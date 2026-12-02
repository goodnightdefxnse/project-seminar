<script setup>
import { priceLabel } from '../../../shared/catalog.js';
import { useShop } from '../store.js';
import CatalogStatus from '../components/CatalogStatus.vue';
const shop = useShop();
</script>

<template>
  <section class="wrap block cart">
    <div>
      <h1 class="heading">Shopping Cart</h1>
      <CatalogStatus />
      <p v-if="shop.status === 'ready' && !shop.cartLines.length" class="status">Your cart is empty.</p>
      <div v-for="{ item, quantity } in shop.cartLines" :key="item.id" class="line">
        <img v-if="item.pictures[0]" :src="item.pictures[0]" :alt="item.name">
        <span v-else class="missing">—</span>
        <RouterLink :to="'/product/' + item.id"><strong>{{ item.name }}</strong><small>{{ priceLabel.format(item.price) }}</small></RouterLink>
        <div class="count">
          <button type="button" :aria-label="'Decrease quantity: ' + item.name" @click="shop.change(item.id, -1)">−</button>
          <output>{{ quantity }}</output>
          <button type="button" :aria-label="'Increase quantity: ' + item.name" @click="shop.change(item.id, 1)">+</button>
        </div>
        <button type="button" class="plain" :aria-label="'Remove from cart: ' + item.name" @click="shop.setQuantity(item.id, 0)">×</button>
      </div>
    </div>
    <aside class="summary">
      <h2>Order Summary</h2>
      <p class="total"><span>Items</span><strong>{{ shop.cartCount }}</strong></p>
      <p class="total"><span>Total</span><strong>{{ priceLabel.format(shop.total) }}</strong></p>
      <RouterLink class="btn outline" to="/catalog">Continue Shopping</RouterLink>
    </aside>
  </section>
</template>

