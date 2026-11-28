const places = [
  {id:'beach', name:'North Beach', category:'outdoors', label:'Lakefront', alt:'A stroll at North Beach on Lake Michigan', text:'Make a morning of the Lake Michigan shoreline. Bring a towel for the sand, or follow the lakefront path and take in the view on foot.', url:'https://cityofracinewi.gov/parksrec/beaches/northbeach/'},
  {id:'light', name:'Wind Point Lighthouse', category:'outdoors', label:'Lakefront', alt:'Aerial view of the Wind Point Lighthouse and surrounding shoreline', text:'Take the slow route to Wind Point, where the lighthouse looks out over Lake Michigan. Check the lighthouse website for grounds access and tower tour dates.', url:'https://windpointlighthouse.org/'},
  {id:'deko', name:'DeKoven Center', category:'architecture', label:'Architecture', alt:'The grounds of the historic DeKoven Center', text:'Discover the Gothic Revival buildings and quiet grounds of the former Racine College. Check with the center about visiting the campus and its historic buildings.', url:'https://www.dekovencenter.org/history'},
  {id:'wright', name:'Frank Lloyd Wright', category:'architecture', label:'Architecture', alt:'Frank Lloyd Wright’s Johnson Wax Headquarters in Racine', text:'See how Wright reimagined the workplace at SC Johnson, from the brick curves of the Administration Building to the Research Tower.', url:'https://www.scjohnson.com/en/a-family-company/architecture-and-tours'},
  {id:'town', name:'Downtown Racine', category:'shops', label:'Shops', alt:'Historic storefronts along Main Street in downtown Racine', text:'Browse the independent shops along Main and Sixth streets, Start with Plumb Gold on Main Street for jewelry, then use the downtown shop directory to find more storefronts and check their hours.', url:'https://racinedowntown.com/shops/'},
  {id:'food', name:'Kringle culture', category:'food', label:'Food & drink', alt:'Oval Racine-style Danish kringle', text:'Start with coffee and a slice of flaky Danish kringle. Visit a Racine bakery to pick a filling and take a whole ring home.', url:'https://www.ohdanishbakery.com/'}
];

const byId = id => document.getElementById(id);
const byPlace = id => places.find(place => place.id === id);
const dialog = byId('detail');

const mapQueries = {
  harbor:'Racine Harbor, Racine, Wisconsin',
  festival:'Festival Hall, 5 Fifth Street, Racine, Wisconsin',
  beach:'North Beach, Racine, Wisconsin',
  light:'Wind Point Lighthouse, Wind Point, Wisconsin',
  deko:'The DeKoven Center, Racine, Wisconsin',
  wright:'SC Johnson Administration Building, Racine, Wisconsin',
  town:'Main Street, Downtown Racine, Wisconsin',
  food:'O&H Danish Bakery, Racine, Wisconsin'
};
const mapLink = id => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQueries[id]);

function renderPlaces(filter = 'all') {
  byId('experiences').innerHTML = places.filter(place => filter === 'all' || place.category === filter ||
      (filter === 'landmarks' && ['outdoors', 'architecture'].includes(place.category)))
    .map(({id, name}) => `<button class="card" data-place="${id}">
      <img src="assets/${id}.jpg" alt="" loading="lazy"><span class="card-name"><strong>${name}</strong><span aria-hidden="true">↗</span></span>
    </button>`).join('');
}

function openPlace(id) {
  const place = byPlace(id);
  dialog.innerHTML = `
    <form method="dialog"><button class="close" aria-label="Close details" autofocus>×</button></form>
    <img data-photo="${id}" src="assets/${id}.jpg" alt="${place.alt}">
    <div class="detail-body">
      <p class="label">${place.label}</p><h2 id="detail-title">${place.name}</h2><p>${place.text}</p>
      <div class="detail-actions"><a class="pill dark" href="${mapLink(id)}">Find on map ↗</a>
      <a href="${place.url}">${id === 'town' ? 'Browse the shop directory' : 'Visitor information'} ↗</a></div>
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
  const button = event.target.closest('button[data-place]');
  if (button) openPlace(button.dataset.place);
});

const dateParts = new Intl.DateTimeFormat('en-US', {
  timeZone:'America/Chicago', year:'numeric', month:'2-digit', day:'2-digit'
}).formatToParts(new Date());
const localDate = Object.fromEntries(dateParts.map(({type, value}) => [type, value]));
const todayInRacine = [localDate.year, localDate.month, localDate.day].join('-');
document.querySelectorAll('[data-event-date]').forEach(event => {
  if (event.dataset.eventDate < todayInRacine) event.remove();
});

renderPlaces();

const guideMenu = document.querySelector('.nav-menu');
guideMenu.addEventListener('click', event => {
  if (event.target.closest('a')) guideMenu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && guideMenu.open) {
    guideMenu.open = false;
    guideMenu.querySelector('summary').focus();
  }
});
