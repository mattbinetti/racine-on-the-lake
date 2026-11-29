const featuredViews = {
  harbor: {
    image: 'hero', lines: ['North', 'Breakwater Light'], location: 'Racine Harbor, Wisconsin',
    alt: 'The red North Breakwater Light stands on a stone pier in Lake Michigan',
    stop: 'Racine Harbor', position: '52%', mobilePosition: '46%'
  },
  wind: {
    image: 'light', lines: ['Wind Point', 'Lighthouse'], location: 'Wind Point, Wisconsin',
    alt: 'The white lighthouse rises above the trees on Wind Point, with Lake Michigan behind it',
    stop: 'Wind Point Lighthouse', position: '54%', mobilePosition: '57%'
  },
  wright: {
    image: 'wright', lines: ['Johnson Wax', 'Headquarters'], location: 'Racine, Wisconsin',
    alt: 'Frank Lloyd Wright’s brick administration building and banded research tower at SC Johnson',
    stop: 'Frank Lloyd Wright · SC Johnson', position: '50%', mobilePosition: '13%'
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
  const source = 'assets/' + view.image + '.jpg';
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
  document.querySelector('#hero-map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(view.stop + ', Racine, WI');
  viewSelector.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroPhoto.animate([{ opacity: .72 }, { opacity: 1 }], { duration: 280 });
  }
});

viewSelector.hidden = false;
