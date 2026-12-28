import {shuffled} from './shuffle.js';

const rail = document.getElementById('place-rail');
const controls = document.getElementById('rail-controls');
const previous = controls.querySelector('[data-step="-1"]');
const next = controls.querySelector('[data-step="1"]');

const exploreCategory = document.getElementById('explore-category');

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

function filterPlaces() {
  const cards = [...rail.querySelectorAll('.place-card')];
  cards.forEach(card => { card.hidden = card.dataset.category !== exploreCategory.value; });
  rail.classList.toggle('single-place', cards.filter(card => !card.hidden).length === 1);
  rail.scrollLeft = 0;
  updateControls();
}

exploreCategory.addEventListener('change', filterPlaces);
rail.addEventListener('explore-ready', () => {
  filterPlaces();
  exploreCategory.hidden = false;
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
stayRail.replaceChildren(...shuffled(stayRail.children));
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

const storyPlayer = document.getElementById('story-player');
const storyWatch = document.getElementById('story-watch');
const videoPicker = document.getElementById('video-picker');

function updateVideo() {
  const id = videoPicker.value;
  storyPlayer.title = videoPicker.selectedOptions[0].textContent;
  storyPlayer.src = 'https://www.youtube-nocookie.com/embed/' + id;
  storyWatch.href = 'https://www.youtube.com/watch?v=' + id;
}

videoPicker.addEventListener('change', updateVideo);
videoPicker.selectedIndex = Math.floor(Math.random() * videoPicker.options.length);
updateVideo();

const topMenu = document.getElementById('top-menu');
document.addEventListener('click', event => {
  if (!topMenu.open) return;
  if (!topMenu.contains(event.target) || event.target.closest('.nav-menu-links a')) {
    topMenu.open = false;
  }
});
topMenu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !topMenu.open) return;
  topMenu.open = false;
  topMenu.querySelector('summary').focus();
});

const calendarPicker = document.getElementById('calendar-picker');
const calendarRanges = document.querySelectorAll('[data-calendar-range]');
const calendarMore = document.getElementById('calendar-more');

const ongoingEvents = document.getElementById('ongoing-events').content.children;
for (const range of calendarRanges) {
  const rangeNumber = Number(range.id.replace('calendar-range-', ''));
  for (const event of ongoingEvents) {
    if (rangeNumber <= Number(event.dataset.lastRange)) range.append(event.cloneNode(true));
  }
}


function showCalendarRange(expanded = false) {
  let hasMore = false;
  for (const range of calendarRanges) {
    range.hidden = range.id !== calendarPicker.value;
    if (range.hidden) continue;
    hasMore = range.children.length > 3;
    [...range.children].forEach((event, index) => {
      event.hidden = !expanded && index >= 3;
    });
  }
  calendarMore.hidden = !hasMore;
  calendarMore.textContent = expanded ? 'Show less' : 'Show more';
  calendarMore.setAttribute('aria-controls', calendarPicker.value);
  calendarMore.setAttribute('aria-expanded', String(expanded));
}

const racineDate = new Intl.DateTimeFormat('sv-SE', {timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit'}).format(new Date());
const weeks = Array.from(calendarPicker.options);
calendarPicker.value = (weeks.find(week => week.dataset.ending >= racineDate) || weeks[weeks.length - 1]).value;

calendarPicker.addEventListener('change', () => showCalendarRange());
calendarMore.addEventListener('click', () => {
  showCalendarRange(calendarMore.getAttribute('aria-expanded') !== 'true');
});
showCalendarRange();

const ideaRail = document.getElementById('idea-rail');
const ideaLists = document.getElementsByClassName('idea-list');
const [ideaBack, ideaForward] = document.querySelectorAll('[data-idea-step]');
let ideaIndex = 0;

function updateIdea() {
  const index = Math.round(ideaRail.scrollLeft / ideaRail.clientWidth);
  if (!Number.isFinite(index) || index === ideaIndex) return;
  ideaIndex = index;
  ideaBack.disabled = ideaIndex === 0;
  ideaForward.disabled = ideaIndex === ideaLists.length - 1;
  [...ideaLists].forEach((list, i) => { list.hidden = i !== ideaIndex; });
}

function scrollIdea(step) {
  const target = Math.max(0, Math.min(ideaLists.length - 1, ideaIndex + step));
  ideaRail.scrollTo({
    left: ideaRail.clientWidth * target,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}

ideaBack.addEventListener('click', () => scrollIdea(-1));
ideaForward.addEventListener('click', () => scrollIdea(1));
ideaRail.addEventListener('scroll', updateIdea, {passive: true});
ideaRail.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  scrollIdea(event.key === 'ArrowLeft' ? -1 : 1);
});

const datedIdeas = [...document.querySelectorAll('.idea-list [data-through]')];
datedIdeas.forEach(item => { item.hidden = item.dataset.through < racineDate; });
document.querySelector('.idea-events-fallback').hidden = datedIdeas.some(item => !item.hidden);
