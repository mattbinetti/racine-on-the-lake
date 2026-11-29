const rail = document.getElementById('place-rail');
const controls = document.getElementById('rail-controls');
const filters = document.querySelector('.filters');
const previous = controls.querySelector('[data-step="-1"]');
const next = controls.querySelector('[data-step="1"]');

function updateControls() {
  const remaining = rail.scrollWidth - rail.clientWidth - rail.scrollLeft;
  previous.disabled = rail.scrollLeft <= 2;
  next.disabled = remaining <= 2;
  controls.hidden = rail.scrollWidth <= rail.clientWidth + 2;
}

function scrollCards(direction) {
  const card = rail.querySelector('.place-card:not([hidden])');
  if (!card) return;
  const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  rail.scrollBy({left: distance * direction, behavior: reducedMotion ? 'instant' : 'smooth'});
}

function filterPlaces(button) {
  const cards = [...rail.querySelectorAll('.place-card')];
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const active = button.dataset.filter;
  cards.forEach(card => { card.hidden = card.dataset.category !== active; });
  rail.classList.toggle('single-place', cards.filter(card => !card.hidden).length === 1);
  rail.scrollLeft = 0;
  updateControls();
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) filterPlaces(button);
});
rail.addEventListener('explore-ready', () => {
  filterPlaces(filters.querySelector('[aria-pressed="true"]'));
  filters.hidden = false;
});

controls.addEventListener('click', event => {
  const button = event.target.closest('[data-step]');
  if (button) scrollCards(Number(button.dataset.step));
});
rail.addEventListener('keydown', event => {
  if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollCards(event.key === 'ArrowRight' ? 1 : -1);
});
rail.addEventListener('scroll', updateControls, {passive: true});
new ResizeObserver(updateControls).observe(rail);
updateControls();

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
