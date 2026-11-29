const featuredViews = {
  harbor: {
    image: 'hero-lookout', lines: ['Harbor Park', 'Lookout'], location: 'Racine Harbor, Wisconsin',
    alt: 'Panoramic view across Reefpoint Marina from Harbor Park',
    position: '52%', mobilePosition: '46%'
  },
  wind: {
    image: 'light', lines: ['Wind Point', 'Lighthouse'], location: 'Wind Point, Wisconsin',
    alt: 'The white lighthouse rises above the trees on Wind Point, with Lake Michigan behind it',
    position: '54%', mobilePosition: '57%'
  },
  wright: {
    image: 'hero-workroom', lines: ['Johnson Wax', 'Headquarters'], location: 'Racine, Wisconsin',
    alt: 'Frank Lloyd Wright’s Great Workroom with its lily-pad columns',
    position: '50%', mobilePosition: '54%'
  },
  bakery: {
    image: 'hero-bakery-wide', lines: ['O&H Danish', 'Bakery'], location: 'Highway 20 · Mount Pleasant',
    alt: 'Wide view of the bakery displays and café inside O&H Danish Bakery’s Washington Avenue store',
    position: '50%', mobilePosition: '46%'
  },
  heritage: {
    image: 'hero-museum-gallery', mobileImage: 'hero-museum-gallery-portrait', lines: ['Racine Heritage', 'Museum'], location: 'Main Street · Downtown Racine',
    alt: 'Entrance to the Racine County Sports Hall of Fame gallery inside Racine Heritage Museum',
    position: '50%', mobilePosition: '50%'
  }
};

const viewSelector = document.querySelector('.views');
const heroPhoto = document.querySelector('#hero-photo');
const heroPortrait = document.querySelector('#hero-portrait');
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

  if (view.mobileImage) heroPortrait.srcset = 'assets/' + view.mobileImage + '.jpg';
  else heroPortrait.removeAttribute('srcset');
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

viewSelector.hidden = false;
