<script setup>
import { computed, ref } from 'vue';
import { priceLabel } from '../../../shared/catalog.js';
import { demoBonusCard, orderTotals } from '../../../shared/order.js';
import { useShop } from '../store.js';
import CatalogStatus from '../components/CatalogStatus.vue';
const shop = useShop();
const bonusCard = ref('');
const bonusApplied = ref(false);
const bonusMessage = ref('');
const checkoutMessage = ref('');
const totals = computed(() => orderTotals(shop.total, bonusApplied.value));

function clearBonus() {
  bonusApplied.value = false;
  bonusMessage.value = '';
}

function applyBonus() {
  bonusApplied.value = bonusCard.value.trim() === demoBonusCard;
  bonusMessage.value = bonusApplied.value ? 'Bonus discount applied.' : 'Enter the demo card number shown above.';
}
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
        <RouterLink :to="'/product/' + item.id"><strong>{{ item.name }}</strong><small>#{{ item.id }} · {{ priceLabel.format(item.price) }} each</small></RouterLink>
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
      <form class="bonus" @submit.prevent="applyBonus">
        <label for="bonus-card">Your bonus card number</label>
        <div class="bonus-field">
          <input id="bonus-card" v-model="bonusCard" type="text" inputmode="numeric" placeholder="Enter Card Number"
            maxlength="6" autocomplete="off" aria-describedby="bonus-hint" @input="clearBonus">
          <button type="submit" class="btn outline" :disabled="!shop.cartLines.length">Apply</button>
        </div>
        <p id="bonus-hint" class="summary-note">Demo card {{ demoBonusCard }} gives 10% off.</p>
        <p class="summary-note" role="status">{{ bonusMessage }}</p>
      </form>
      <dl class="order-prices">
        <div><dt>Subtotal</dt><dd>{{ priceLabel.format(totals.subtotal) }}</dd></div>
        <div v-if="totals.discount"><dt>Bonus discount</dt><dd>−{{ priceLabel.format(totals.discount) }}</dd></div>
        <div><dt>Estimated Tax</dt><dd>{{ priceLabel.format(totals.tax) }}</dd></div>
        <div><dt>Estimated shipping &amp; Handling</dt><dd>{{ priceLabel.format(totals.shipping) }}</dd></div>
        <div class="order-total"><dt>Total</dt><dd>{{ priceLabel.format(totals.total) }}</dd></div>
      </dl>
      <button class="btn checkout" type="button" :disabled="!shop.cartLines.length"
        @click="checkoutMessage = 'Demo checkout. No order has been placed.'">Checkout</button>
      <p class="summary-note" role="status">{{ checkoutMessage }}</p>
      <RouterLink class="continue-shopping" to="/catalog">Continue Shopping</RouterLink>
    </aside>
  </section>
</template>

