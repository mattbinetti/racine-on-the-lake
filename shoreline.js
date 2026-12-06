import {shuffled} from './shuffle.js';

const featuredViews = {
  harbor: {
    image: 'hero-lookout-hd.webp', lines: ['Harbor Park', 'Lookout'], location: 'Racine Harbor, Wisconsin',
    alt: 'Panoramic view across Reefpoint Marina from Harbor Park',
    position: '52%', mobilePosition: '46%'
  },
  wind: {
    image: 'light.jpg', lines: ['Wind Point', 'Lighthouse'], location: 'Wind Point, Wisconsin',
    alt: 'The white lighthouse rises above the trees on Wind Point, with Lake Michigan behind it',
    position: '54%', mobilePosition: '57%'
  },
  wright: {
    image: 'hero-wright-hd.webp', lines: ['Johnson Wax', 'Headquarters'], location: 'Racine, Wisconsin',
    alt: 'Frank Lloyd Wright’s brick administration building and banded research tower at SC Johnson',
    position: '50%', mobilePosition: '13%'
  },
  bakery: {
    image: 'hero-bakery-exterior.webp', lines: ['O&H Danish', 'Bakery'], location: 'Highway 20 · Mount Pleasant',
    alt: 'Viking ship sign outside O&H Danish Bakery’s Washington Avenue store',
    position: '50%', mobilePosition: '87%'
  },
  heritage: {
    image: 'hero-heritage-exterior.webp', lines: ['Racine Heritage', 'Museum'], location: 'Main Street · Downtown Racine',
    alt: 'Stone facade and red doors of Racine Heritage Museum',
    position: '50%', mobilePosition: '50%'
  }
};

const viewSelector = document.querySelector('.views');
const heroPhoto = document.querySelector('#hero-photo');
const heroTitle = document.querySelector('#hero-title');
let lastSelection = 0;

viewSelector.addEventListener('click', async event => {
  const button = event.target.closest('button[data-view]');
  if (!button) return;
  const selection = ++lastSelection;
  if (button.getAttribute('aria-pressed') === 'true') return;
  const view = featuredViews[button.dataset.view];
  const source = 'assets/' + view.image;
  const image = new Image();
  image.src = source;
  try { await image.decode(); } catch { return; }
  if (selection !== lastSelection) return;

  heroPhoto.src = source;
  heroPhoto.alt = view.alt;
  heroPhoto.style.setProperty('--hero-x', view.position);
  heroPhoto.style.setProperty('--hero-mobile-x', view.mobilePosition);
  heroTitle.replaceChildren(view.lines[0], document.createElement('br'), view.lines[1]);
  document.querySelector('#hero-location').textContent = view.location;
  viewSelector.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroPhoto.animate([{ opacity: .72 }, { opacity: 1 }], { duration: 280 });
  }
});

viewSelector.replaceChildren(...shuffled(viewSelector.children));
viewSelector.firstElementChild.click();
viewSelector.hidden = false;
