const maps = {
  arts: {
    center: [-78, 329],
    color: '#644575',
    places: [
      {name: 'Racine Art Museum', address: '441 Main St', position: [-87.7838, 42.7284], offset: [22, -13], icon: 'art'},
      {name: 'Sixth Street Theatre', address: '318 Sixth St', position: [-87.785, 42.7264], offset: [-17, 17], icon: 'stage'},
      {name: 'Racine Theatre Guild', address: '2519 Northwestern Ave', position: [-87.81334, 42.74166], offset: [-15, -16], icon: 'stage'},
      {name: 'Wustum Museum of Fine Arts', address: '2519 Northwestern Ave', position: [-87.8125611, 42.7414848], offset: [15, 16], icon: 'art', directions: 'https://maps.app.goo.gl/gUH1Rv5rDXP5uPW67'}
    ]
  },
  tacos: {
    center: [-78, 407],
    color: '#a24427',
    places: [
      {name: 'La Mexicana', address: '1336 State St', position: [-87.796732, 42.731629]},
      {name: 'Taqueria Arandas', address: '1501 Prospect St', position: [-87.798772, 42.734159], offset: [19, -10]},
      {name: 'Taqueria Gran Morelos', address: '1141 N Memorial Dr', position: [-87.800116, 42.735052], offset: [-21, -12]},
      {name: 'La Tapatía', address: '1951 Mead St', position: [-87.792475, 42.706805]},
      {name: 'La Esquina Cantina', address: '2005 Taylor Ave', position: [-87.810080, 42.705374]}
    ]
  }
};

const glyphs = {
  art: 'M3 4h18v16H3zM4 17l5-6 4 4 3-3 4 4M16.5 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  stage: 'M3 4h18v15H3zM9 4c0 6-3 9-6 10m12-10c0 6 3 9 6 10M8 22h8',
  taco: 'M3 17a9 9 0 0 1 18 0v2H3zM7 13h.01m5-2h.01m5 2h.01M8 16h.01m7 0h.01'
};

function icon(type) {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[type]}"/></svg>`;
}

const canvas = document.getElementById('landmarks-map');
const list = document.getElementById('map-stops');
const directions = document.getElementById('map-directions');
const toolbar = canvas.querySelector('.shore-mode');
const viewport = canvas.querySelector('.shore-viewport');
const shore = canvas.querySelector('.shore-chart');
const caption = canvas.querySelector('.shore-caption');
const selections = {arts: 0, tacos: 0};
const scale = 520 / .093;
const longitudeScale = scale * Math.cos(42.75 * Math.PI / 180);
let mode = 'arts';

function layoutChart() {
  const [centerX, centerY] = maps[mode].center;
  const {clientWidth, clientHeight} = viewport;
  if (!clientWidth || !clientHeight) return;
  const height = Math.max(285, 245 * clientHeight / clientWidth);
  const width = height * clientWidth / clientHeight;
  const left = centerX - width / 2;
  const top = centerY - height / 2;
  shore.querySelector('svg').setAttribute('viewBox', `${left} ${top} ${width} ${height}`);
  shore.querySelectorAll('.shore-pin').forEach(pin => {
    pin.style.left = (Number(pin.dataset.x) - left) / width * 100 + '%';
    pin.style.top = (Number(pin.dataset.y) - top) / height * 100 + '%';
  });
}

function select(index) {
  selections[mode] = index;
  const {places, color} = maps[mode];
  const place = places[index];
  const address = place.address + ', Racine, WI';
  for (const container of [shore, list]) {
    container.querySelectorAll('button').forEach((button, i) =>
      button.setAttribute('aria-pressed', String(i === index)));
  }
  caption.innerHTML = `<span class="shore-caption-glyph" style="--pin:${color}">${icon(place.icon || 'taco')}</span><div><strong>${place.name}</strong><span>${address}</span></div>`;
  directions.href = place.directions || 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address);
  directions.setAttribute('aria-label', 'Directions to ' + place.name);
}

function showMap(next) {
  mode = next;
  const {places, color} = maps[mode];
  toolbar.querySelectorAll('button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  const projected = places.map(({position: [lng, lat], offset: [dx, dy] = [0, 0]}) => {
    const x = (lng + 87.778) * longitudeScale;
    const y = (42.794 - lat) * scale;
    return {x, y, px: x + dx, py: y + dy};
  });
  const leaders = projected.map(({x, y, px, py}) => x === px && y === py ? '' :
    `<path d="M${x} ${y} L${px} ${py}"/><circle cx="${x}" cy="${y}" r="2"/>`).join('');
  shore.innerHTML = `<svg class="shore-geography" aria-hidden="true">
    <image href="assets/shore-geography.svg" x="-747.3" y="-22.4" width="1494.5" height="564.7"/>
    <g class="shore-water-label"><text x="72" y="420" transform="rotate(-69 72 420)">Lake Michigan</text></g>
    <g class="shore-place-label"><text x="-102" y="373">RACINE</text></g>
    <g class="shore-leaders">${leaders}</g>
  </svg><div class="shore-north" aria-hidden="true"><i></i>N</div>`;
  list.replaceChildren();
  places.forEach((place, index) => {
    const {px, py} = projected[index];
    const glyph = icon(place.icon || 'taco');
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = 'shore-pin';
    pin.setAttribute('aria-label', place.name);
    pin.title = place.name;
    pin.dataset.x = px;
    pin.dataset.y = py;
    pin.style.setProperty('--pin', color);
    pin.innerHTML = glyph;
    pin.addEventListener('click', () => select(index));
    shore.append(pin);

    const row = document.createElement('li');
    const stop = document.createElement('button');
    stop.type = 'button';
    stop.style.setProperty('--pin', color);
    stop.innerHTML = `<span class="shore-stop-icon">${glyph}</span><span>${place.name}</span>`;
    stop.addEventListener('click', () => select(index));
    row.append(stop);
    list.append(row);
  });
  layoutChart();
  select(selections[mode]);
}

toolbar.addEventListener('click', event => {
  const button = event.target.closest('button[data-mode]');
  if (button && button.dataset.mode !== mode) showMap(button.dataset.mode);
});
showMap(mode);
new ResizeObserver(layoutChart).observe(viewport);
