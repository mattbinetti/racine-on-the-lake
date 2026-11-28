const places = [
  {id:'town', name:'Downtown Racine', category:'shops', label:'Shops', alt:'Historic storefronts along Main Street in downtown Racine', text:'Browse the independent shops along Main and Sixth streets, Start with Plumb Gold on Main Street for jewelry, then use the downtown shop directory to find more storefronts and check their hours.', url:'https://racinedowntown.com/shops/'},
  {id:'beach', name:'North Beach', category:'outdoors', label:'Lakefront', alt:'A stroll at North Beach on Lake Michigan', text:'Make a morning of the Lake Michigan shoreline. Bring a towel for the sand, or follow the lakefront path and take in the view on foot.', url:'https://cityofracinewi.gov/parksrec/beaches/northbeach/'},
  {id:'light', name:'Wind Point Lighthouse', category:'outdoors', label:'Lakefront', alt:'Aerial view of the Wind Point Lighthouse and surrounding shoreline', text:'Take the slow route to Wind Point, where the lighthouse looks out over Lake Michigan. Check the lighthouse website for grounds access and tower tour dates.', url:'https://windpointlighthouse.org/'},
  {id:'deko', name:'DeKoven Center', category:'architecture', label:'Architecture', alt:'The grounds of the historic DeKoven Center', text:'Discover the Gothic Revival buildings and quiet grounds of the former Racine College. Check with the center about visiting the campus and its historic buildings.', url:'https://www.dekovencenter.org/history'},
  {id:'wright', name:'Frank Lloyd Wright', category:'architecture', label:'Architecture', alt:'Frank Lloyd Wright’s Johnson Wax Headquarters in Racine', text:'See how Wright reimagined the workplace at SC Johnson, from the brick curves of the Administration Building to the Research Tower.', url:'https://www.scjohnson.com/en/a-family-company/architecture-and-tours'},
  {id:'food', name:'Kringle culture', category:'food', label:'Food & drink', alt:'Oval Racine-style Danish kringle', text:'Start with coffee and a slice of flaky Danish kringle. Visit a Racine bakery to pick a filling and take a whole ring home.', url:'https://www.ohdanishbakery.com/'}
];

const spotlight = document.getElementById('spotlight');
const index = document.getElementById('experience-index');
const filters = document.querySelector('.filters');
const mapQueries = {
  beach:'North Beach', light:'Wind Point Lighthouse', deko:'The DeKoven Center',
  wright:'SC Johnson Administration Building', town:'Main Street, Downtown Racine', food:'O&H Danish Bakery'
};

function selectPlace(place) {
  index.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.place === place.id));
  });
  const query = encodeURIComponent(mapQueries[place.id] + ', Racine, Wisconsin');
  spotlight.innerHTML = `
    <img data-photo="${place.id}" src="assets/${place.id}.jpg" alt="${place.alt}" fetchpriority="low">
    <div class="spotlight-body">
      <div><h3>${place.name}</h3><p>${place.text}</p></div>
      <div class="spotlight-links"><a class="arrow-link" href="${place.url}">${place.id === 'town' ? 'Shop directory' : 'Visitor information'} <span aria-hidden="true">↗</span></a>
      <a class="arrow-link" href="https://www.google.com/maps/search/?api=1&query=${query}">Directions <span aria-hidden="true">↗</span></a></div>
    </div>`;
}

function renderPlaces(category) {
  const visible = places.filter(place => category === 'all' || category === place.category ||
    (category === 'landmarks' && ['outdoors','architecture'].includes(place.category)));
  index.innerHTML = visible.map(place => `
    <button type="button" data-place="${place.id}" aria-pressed="false">
      <span><small>${place.label}</small>${place.name}</span><span aria-hidden="true">↗</span>
    </button>`).join('');
  selectPlace(visible[0]);
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  renderPlaces(button.dataset.filter);
});
index.addEventListener('click', event => {
  const button = event.target.closest('[data-place]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  selectPlace(places.find(place => place.id === button.dataset.place));
});

const today = new Intl.DateTimeFormat('en-US', {
  timeZone:'America/Chicago', year:'numeric', month:'2-digit', day:'2-digit'
}).formatToParts(new Date());
const date = Object.fromEntries(today.map(({type,value}) => [type,value]));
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

renderPlaces('all');
