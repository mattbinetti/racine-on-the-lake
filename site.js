const rail = document.getElementById('place-rail');
const exploreCategory = document.getElementById('explore-category');

function scrollCards(direction) {
  const card = rail.querySelector('.place-card:not([hidden])');
  if (!card) return;
  const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  rail.scrollBy({left: distance * direction, behavior: reducedMotion ? 'instant' : 'smooth'});
}

function filterPlaces() {
  const cards = [...rail.querySelectorAll('.place-card')];
  cards.forEach(card => { card.hidden = card.dataset.category !== exploreCategory.value; });
  rail.classList.toggle('single-place', cards.filter(card => !card.hidden).length === 1);
  rail.scrollLeft = 0;
}

exploreCategory.addEventListener('change', filterPlaces);
rail.addEventListener('explore-ready', () => {
  filterPlaces();
  exploreCategory.hidden = false;
});

rail.addEventListener('keydown', event => {
  if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollCards(event.key === 'ArrowRight' ? 1 : -1);
});

const stayRail = document.getElementById('stay-rail');
const stayControls = document.querySelector('.stay-controls');
const [stayPrevious, stayNext] = stayControls.querySelectorAll('button');
function updateStayControls() {
  stayPrevious.disabled = stayRail.scrollLeft <= 2;
  stayNext.disabled = stayRail.scrollWidth - stayRail.clientWidth - stayRail.scrollLeft <= 2;
}
stayControls.addEventListener('click', event => {
  const button = event.target.closest('[data-stay-step]');
  if (!button) return;
  const card = stayRail.querySelector('article');
  const distance = card.offsetWidth + parseFloat(getComputedStyle(stayRail).columnGap);
  stayRail.scrollBy({left: Number(button.dataset.stayStep) * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
stayRail.addEventListener('scroll', updateStayControls, {passive: true});
new ResizeObserver(updateStayControls).observe(stayRail);
stayControls.hidden = false;
updateStayControls();
