const rail = document.getElementById('place-rail');
const controls = document.getElementById('rail-controls');
const filters = document.querySelector('.filters');
const cards = [...rail.querySelectorAll('.place-card')];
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

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const active = button.dataset.filter;
  cards.forEach(card => { card.hidden = active !== 'all' && card.dataset.category !== active; });
  rail.classList.toggle('single-place', cards.filter(card => !card.hidden).length === 1);
  rail.scrollLeft = 0;
  updateControls();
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

const today = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit'
}).formatToParts(new Date());
const date = Object.fromEntries(today.map(({type, value}) => [type, value]));
document.querySelectorAll('[data-event-date]').forEach(event => {
  if (event.dataset.eventDate < `${date.year}-${date.month}-${date.day}`) event.remove();
});

const menu = document.querySelector('.nav-menu');
document.addEventListener('click', event => {
  if (menu.open && (!menu.contains(event.target) || event.target.closest('.nav-menu a'))) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
