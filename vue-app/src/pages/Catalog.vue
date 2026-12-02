<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { categoryLabels, filterProducts, optionsFor } from '../../../shared/catalog.js';
import { useShop } from '../store.js';
import ProductCard from '../components/ProductCard.vue';
import CatalogStatus from '../components/CatalogStatus.vue';

const shop = useShop();
const route = useRoute();
const router = useRouter();
const brand = ref('');
const order = ref('');
const color = ref('');
const filtersOpen = ref(false);
const filterToggle = ref(null);
const page = ref(1);
const pageSize = 9;
const query = computed(() => String(route.query.q ?? ''));
const category = computed(() => String(route.query.category ?? ''));
const searchResults = computed(() => filterProducts(shop.products, {
  query: query.value, category: category.value,
}));
const brands = computed(() => optionsFor(searchResults.value, 'brand'));
const colors = computed(() => optionsFor(searchResults.value, 'color'));
const products = computed(() => filterProducts(searchResults.value, {
  brand: brand.value, color: color.value, order: order.value,
}));
const pages = computed(() => Math.max(1, Math.ceil(products.value.length / pageSize)));
const items = computed(() => products.value.slice((page.value - 1) * pageSize, page.value * pageSize));
watch(brands, options => {
  if (!options.includes(brand.value)) brand.value = '';
});
watch(colors, options => {
  if (!options.includes(color.value)) color.value = '';
});
watch([query, category, brand, color, order], () => page.value = 1);

function setCategory(value) {
  router.replace({ path: '/catalog', query: { ...route.query, category: value || undefined } });
}
</script>

<template>
  <div class="wrap">
    <p class="breadcrumb"><RouterLink to="/">Home</RouterLink> / Catalog</p>
    <div class="catalog">
      <button ref="filterToggle" class="btn outline filters-toggle" type="button" aria-controls="catalog-filters"
        :aria-expanded="filtersOpen" @click="filtersOpen = !filtersOpen">{{ filtersOpen ? 'Hide filters' : 'Filters' }}</button>
      <aside id="catalog-filters" class="filter" :class="{ 'filters-open': filtersOpen }">
        <h2>Filters</h2>
        <label>Category<select :value="category" @change="setCategory($event.target.value)">
          <option value="">All categories</option><option v-for="(label, key) in categoryLabels" :key="key" :value="key">{{ label }}</option>
        </select></label>
        <label>Brand<select v-model="brand"><option value="">All brands</option><option v-for="value in brands" :key="value" :value="value">{{ value }}</option></select></label>
        <label>Color<select v-model="color"><option value="">All colors</option><option v-for="value in colors" :key="value" :value="value">{{ value }}</option></select></label>
        <button class="btn filters-toggle" type="button" @click="filtersOpen = false; filterToggle.focus()">Show products</button>
      </aside>
      <section>
        <div class="tools">
          <h1>{{ shop.status === 'ready' ? 'Products: ' + products.length : 'Products' }}</h1>
          <select v-model="order" aria-label="Sort products">
            <option value="">Default order</option><option value="asc">Price: Low to High</option><option value="desc">Price: High to Low</option><option value="name">Name</option>
          </select>
        </div>
        <CatalogStatus />
        <p v-if="shop.status === 'ready' && !products.length" class="status">No products match these filters.</p>
        <div class="grid catalog-grid"><ProductCard v-for="item in items" :key="item.id" :item="item" /></div>
        <div v-if="pages > 1" class="pagination" aria-label="Pagination">
          <button type="button" class="plain" :disabled="page === 1" aria-label="Previous page" @click="page--">‹</button>
          <span>{{ page }} / {{ pages }}</span>
          <button type="button" class="plain" :disabled="page === pages" aria-label="Next page" @click="page++">›</button>
        </div>
      </section>
    </div>
  </div>
</template>

