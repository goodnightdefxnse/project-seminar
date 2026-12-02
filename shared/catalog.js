const development = ['localhost', '127.0.0.1'].includes(location.hostname);
const apiBase = development ? 'http://localhost:1452/' : 'https://apple-store-backend.onrender.com/';

export const categoryLabels = {
  phones: 'Phones',
  watches: 'Smart Watches',
  cameras: 'Cameras',
  headphones: 'Headphones',
  computers: 'Computers',
  gaming: 'Gaming',
};

export const promos = [
  ['Playstation 5', 'gaming'], ['AirPods Max', 'headphones'],
  ['Apple Vision Pro', 'computers'], ['MacBook Air', 'computers'],
];

/** @param {Product[]} products @param {string} title */
export function promoPicture(products, title) {
  return products.find(product => product.name.startsWith(title) && product.pictures.length)?.pictures[0];
}

const categories = [
  ['phones', /phone|smartphone|iphone|телефон/i],
  ['watches', /watch|часы/i],
  ['cameras', /camera|canon|sony alpha|камера/i],
  ['headphones', /headphone|airpod|buds|наушник/i],
  ['computers', /computer|macbook|imac|laptop|ноутбук/i],
  ['gaming', /gaming|playstation|xbox|console|пристав/i],
];

function normalize(item, assetsBase) {
  const name = String(item.name ?? '');
  const price = item.discount_price ?? item.price;
  const categoryName = String(item.category ?? '');
  const pictures = /** @type {string[]} */ ((item.images ?? []).map(path => new URL(path, assetsBase).href));
  const specs = /** @type {{name: string, value: string}[]} */ ((item.characteristics ?? []).map(spec => {
    const unit = spec.unit_type && spec.unit_type !== 'значение' ? ' ' + spec.unit_type : '';
    return { name: String(spec.characteristic), value: String(spec.value) + unit };
  }));
  return {
    id: String(item.id ?? ''),
    name,
    price: price == null || price === '' ? NaN : Number(price),
    category: String(categories.find(([, match]) => match.test(categoryName + ' ' + name))?.[0] ?? categoryName),
    brand: String(item.brand ?? ''),
    color: String(item.color ?? ''),
    rating: Number(item.rating) || 0,
    reviews: Number(item.count_review) || 0,
    description: String(item.description ?? ''),
    specs,
    pictures: [...new Set(pictures)],
  };
}

/** @typedef {ReturnType<typeof normalize>} Product */

/** @returns {Promise<Product[]>} */
async function getCatalog(url, assetsBase, timeout) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const items = await response.json();
  if (!Array.isArray(items)) throw new Error('Invalid catalog response');
  const products = items.map(item => normalize(item, assetsBase))
    .filter(product => product.id && product.name && Number.isFinite(product.price));
  if (items.length && !products.length) throw new Error('Unsupported product fields');
  return products;
}

export async function fetchProducts() {
  try {
    return await getCatalog(new URL('api/products/', apiBase), apiBase, development ? 10000 : 5000);
  } catch (error) {
    if (development) throw error;
    const copy = new URL('../catalog-data/', document.baseURI);
    return getCatalog(new URL('products.json', copy), copy, 10000);
  }
}

export const priceLabel = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 2, minimumFractionDigits: 0,
});

/** @param {Product[]} products */
export function filterProducts(products, { query = '', category = '', brand = '', order = '', color = '' }) {
  const search = query.trim().toLowerCase();
  const visible = products.filter(product =>
    (product.name + ' ' + product.brand + ' ' + product.color).toLowerCase().includes(search)
    && (!category || product.category === category)
    && (!brand || product.brand === brand)
    && (!color || product.color === color));
  if (order === 'asc') visible.sort((a, b) => a.price - b.price);
  if (order === 'desc') visible.sort((a, b) => b.price - a.price);
  if (order === 'name') visible.sort((a, b) => a.name.localeCompare(b.name));
  return visible;
}

/** @param {Product[]} products @param {'brand'|'color'} key */
export function optionsFor(products, key) {
  return [...new Set(products.map(product => product[key]).filter(Boolean))].sort();
}

/** @param {Product[]} products @param {string} tab */
export function selectShowcase(products, tab) {
  const items = [...products];
  if (tab === 'New Arrival') items.reverse();
  if (tab === 'Bestseller') items.sort((a, b) => b.reviews - a.reviews);
  return items.slice(0, 8);
}

export function readSaved(key, defaultValue) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? defaultValue;
  } catch {
    return defaultValue;
  }
}

