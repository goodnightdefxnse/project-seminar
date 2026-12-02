<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { priceLabel } from '../../../shared/catalog.js';
import { useShop } from '../store.js';
import ProductCard from '../components/ProductCard.vue';
import CatalogStatus from '../components/CatalogStatus.vue';

const route = useRoute();
const shop = useShop();
const item = computed(() => shop.products.find(product => product.id === route.params.id));
const related = computed(() => item.value ? shop.products
  .filter(product => product.category === item.value.category && product.id !== item.value.id).slice(0, 4) : []);
const picture = ref(0);
watch(() => route.params.id, () => picture.value = 0);
</script>

<template>
  <div class="wrap">
    <p class="breadcrumb"><RouterLink to="/">Home</RouterLink> / <RouterLink to="/catalog">Catalog</RouterLink> / {{ item?.name || 'Product' }}</p>
    <CatalogStatus />
    <p v-if="shop.status === 'ready' && !item" class="status">Product not found.</p>
    <section v-if="item" class="detail block">
      <div class="gallery">
        <div class="thumbs">
          <button v-for="(image, index) in item.pictures" :key="image" type="button" :aria-label="'Image ' + (index + 1)" :aria-pressed="picture === index" @click="picture = index"><img :src="image" alt=""></button>
        </div>
        <img v-if="item.pictures[picture]" class="detail-image" :src="item.pictures[picture]" :alt="item.name">
        <span v-else class="detail-image missing">No image</span>
      </div>
      <div>
        <h1>{{ item.name }}</h1><p class="heading">{{ priceLabel.format(item.price) }}</p>
        <p v-if="item.color">Color: {{ item.color }}</p>
        <p v-if="item.description">{{ item.description }}</p>
        <div class="actions">
          <button class="btn outline" type="button" :aria-pressed="shop.favorites.includes(item.id)" @click="shop.toggleFavorite(item.id)">{{ shop.favorites.includes(item.id) ? 'Remove from Favorites' : 'Add to Favorites' }}</button>
          <button class="btn" type="button" @click="shop.change(item.id, 1)">Add to Cart</button>
        </div>
        <p v-if="shop.quantities[item.id]" role="status">In your cart: {{ shop.quantities[item.id] }}</p>
      </div>
    </section>
  </div>
  <section v-if="item" class="band"><div class="wrap block"><div class="specs">
    <h2 class="heading">Details</h2>
    <dl>
      <div><dt>Brand</dt><dd>{{ item.brand }}</dd></div><div v-if="item.color"><dt>Color</dt><dd>{{ item.color }}</dd></div>
      <div v-for="(spec, index) in item.specs" :key="index"><dt>{{ spec.name }}</dt><dd>{{ spec.value }}</dd></div>
    </dl>
  </div></div></section>
  <section v-if="item?.rating" class="wrap block">
    <h2 class="heading">Reviews</h2>
    <p><strong>{{ item.rating }} / 5</strong> · {{ item.reviews }} reviews</p>
  </section>
  <section v-if="related.length" class="wrap block">
    <h2 class="heading">Related Products</h2>
    <div class="grid"><ProductCard v-for="product in related" :key="product.id" :item="product" /></div>
  </section>
</template>

