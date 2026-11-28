const places = [
  {id:'beach', name:'North Beach', category:'outdoors', label:'Lakefront', alt:'A stroll at North Beach on Lake Michigan', text:'Make a morning of the Lake Michigan shoreline. Bring a towel for the sand, or follow the lakefront path and take in the view on foot.', url:'https://cityofracinewi.gov/parksrec/beaches/northbeach/'},
  {id:'light', name:'Wind Point Lighthouse', category:'outdoors', label:'Lakefront', alt:'Aerial view of the Wind Point Lighthouse and surrounding shoreline', text:'Take the slow route to Wind Point, where the lighthouse looks out over Lake Michigan. Check the lighthouse website for grounds access and tower tour dates.', url:'https://windpointlighthouse.org/'},
  {id:'deko', name:'DeKoven Center', category:'architecture', label:'Architecture', alt:'The grounds of the historic DeKoven Center', text:'Discover the Gothic Revival buildings and quiet grounds of the former Racine College. Check with the center about visiting the campus and its historic buildings.', url:'https://www.dekovencenter.org/history'},
  {id:'wright', name:'Frank Lloyd Wright', category:'architecture', label:'Architecture', alt:'Frank Lloyd Wright’s Johnson Wax Headquarters in Racine', text:'See how Wright reimagined the workplace at SC Johnson, from the brick curves of the Administration Building to the Research Tower.', url:'https://www.scjohnson.com/en/a-family-company/architecture-and-tours'},
  {id:'town', name:'Downtown Racine', category:'local', label:'Downtown', alt:'Historic storefronts along Main Street in downtown Racine', text:'Walk Main Street for independent shops, galleries and places to eat. Leave time to wander back toward the harbor.', url:'https://racinedowntown.com/'},
  {id:'food', name:'Kringle culture', category:'local', label:'Food & drink', alt:'Oval Racine-style Danish kringle', text:'Start with coffee and a slice of flaky Danish kringle. Visit a Racine bakery to pick a filling and take a whole ring home.', url:'https://www.ohdanishbakery.com/'}
];

const byId = id => document.getElementById(id);
const byPlace = id => places.find(place => place.id === id);
const dialog = byId('detail');
const status = byId('status');
const suggested = [['food','beach','town'],['light','wright','deko']];
const storageKey = 'racine-weekend-v1';

function loadTrip() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length === 2 && saved.every(Array.isArray)) {
      return saved.map(day => day.filter(byPlace));
    }
  } catch {}
  return [[], []];
}

let trip = loadTrip();

function renderPlaces(filter = 'all') {
  byId('experiences').innerHTML = places
    .filter(place => filter === 'all' || place.category === filter)
    .map(({id, name, label}) => `<button class="card" data-place="${id}">
      <img src="assets/${id}.jpg" alt="" loading="lazy"><span class="label">${label}</span>
      <strong>${name}</strong><span class="arrow" aria-hidden="true">↗</span>
    </button>`).join('');
}

function renderTrip() {
  byId('days').innerHTML = trip.map((placesForDay, index) => `
    <section class="day"><h3>${index ? 'Sunday' : 'Saturday'}</h3>
    ${placesForDay.length ? `<ul>${placesForDay.map(id => `
      <li>${byPlace(id).name}<button class="remove" data-remove="${id}" aria-label="Remove ${byPlace(id).name}">×</button></li>`).join('')}</ul>`
      : '<p>No stops saved yet.</p>'}</section>`).join('');
}

function updateTrip(message) {
  try { localStorage.setItem(storageKey, JSON.stringify(trip)); } catch {}
  renderTrip();
  status.textContent = message;
}

function openPlace(id) {
  const place = byPlace(id);
  dialog.innerHTML = `
    <form method="dialog"><button class="close" aria-label="Close details" autofocus>×</button></form>
    <img data-photo="${id}" src="assets/${id}.jpg" alt="${place.alt}">
    <div class="detail-body">
      <p class="label">${place.label}</p><h2 id="detail-title">${place.name}</h2><p>${place.text}</p>
      <div class="detail-actions"><button class="pill dark" data-add="${id}" ${trip.flat().includes(id) ? 'disabled' : ''}>
        ${trip.flat().includes(id) ? '✓ Saved' : '+ Save to my weekend'}</button>
        <a href="${place.url}">Visitor information ↗</a>
      </div>
    </div>`;
  dialog.showModal();
}

document.querySelector('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', item === button));
  renderPlaces(button.dataset.filter);
});

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const {place, add, remove} = button.dataset;
  if (place) openPlace(place);
  if (add && !trip.flat().includes(add)) {
    trip[trip[0].length <= trip[1].length ? 0 : 1].push(add);
    button.textContent = '✓ Saved';
    button.disabled = true;
    updateTrip(`${byPlace(add).name} saved.`);
  }
  if (remove) {
    trip = trip.map(day => day.filter(id => id !== remove));
    updateTrip(`${byPlace(remove).name} removed.`);
    (byId('days').querySelector('[data-remove]') || byId('suggest')).focus();
  }
});

byId('suggest').addEventListener('click', () => {
  trip = suggested.map((day, index) => [...new Set([...trip[index].filter(id => !suggested.flat().includes(id)), ...day])]);
  updateTrip('Your suggested weekend is ready.');
});

byId('copy').addEventListener('click', async () => {
  if (!trip.flat().length) {
    status.textContent = 'Save an experience first.';
    return;
  }
  const itinerary = trip.map((day, index) => [index ? 'Sunday' : 'Saturday', ...day.map(id => byPlace(id).name)].join('\n')).join('\n\n');
  try {
    await navigator.clipboard.writeText(itinerary);
    status.textContent = 'Itinerary copied.';
  } catch {
    status.textContent = 'Select and copy your itinerary.';
    const field = document.createElement('textarea');
    field.setAttribute('aria-label', 'Weekend itinerary');
    field.rows = 8;
    field.value = itinerary;
    field.readOnly = true;
    status.append(field);
    field.select();
  }
});

renderPlaces();
renderTrip();
