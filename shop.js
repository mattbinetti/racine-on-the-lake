import {shuffled} from './shuffle.js';

const shop = 'https://shop.racineonthelake.com';
const rail = document.getElementById('shop-rail');
const controls = document.getElementById('shop-controls');
const [back, forward] = controls.querySelectorAll('button');
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2
});

function productCard(product) {
  const card = document.createElement('a');
  card.className = 'shop-card';
  card.href = product.link;
  if (product.image) {
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    card.append(image);
  }
  const title = document.createElement('h3');
  title.textContent = product.name;
  card.append(title);

  const prices = product.prices;
  const detail = [];
  if (prices.length) {
    const min = Math.min(...prices);
    detail.push((min < Math.max(...prices) ? 'From ' : '') + dollars.format(min));
  }
  if (!product.available) detail.push('Sold out');
  if (detail.length) {
    const line = document.createElement('p');
    line.textContent = detail.join(' · ');
    card.append(line);
  }
  return card;
}

function updateControls() {
  back.disabled = rail.scrollLeft <= 2;
  forward.disabled = rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 2;
  controls.hidden = rail.scrollWidth <= rail.clientWidth + 2;
}
function move(direction) {
  const distance = rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
  rail.scrollBy({left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}
back.addEventListener('click', () => move(-1));
forward.addEventListener('click', () => move(1));
rail.addEventListener('keydown', event => {
  if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  move(event.key === 'ArrowRight' ? 1 : -1);
});
rail.addEventListener('scroll', updateControls, {passive: true});
new ResizeObserver(updateControls).observe(rail);

async function loadCatalog() {
  const response = await fetch(shop + '/.well-known/merchant-center/rss.xml', {credentials: 'omit'});
  if (!response.ok) throw new Error('Shop catalog unavailable');
  const feed = new DOMParser().parseFromString(await response.text(), 'application/xml');
  const products = new Map();
  for (const item of feed.querySelectorAll('item')) {
    const field = name => item.getElementsByTagNameNS('http://base.google.com/ns/1.0', name)[0]?.textContent.trim();
    const link = field('link');
    if (!link?.startsWith(shop + '/products/')) continue;
    const id = field('item_group_id') || link;
    if (!products.has(id)) {
      products.set(id, {link, name: field('title'), image: field('image_link'), prices: [], available: false});
    }
    const product = products.get(id);
    const price = parseFloat(field('sale_price') || field('price'));
    if (Number.isFinite(price)) product.prices.push(price);
    if (field('availability') !== 'out of stock') product.available = true;
  }
  rail.replaceChildren(...shuffled(products.values()).map(productCard));
  rail.hidden = products.size === 0;
  updateControls();
}

const observer = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  observer.disconnect();
  // The direct shop link also works if Fourthwall cannot return its catalog.
  loadCatalog().catch(() => { rail.hidden = true; });
}, {rootMargin: '800px'});
observer.observe(document.getElementById('shop'));
