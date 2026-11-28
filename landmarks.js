const landmarks = [
  {name: 'Racine Harbor', position: [-87.7749, 42.7319], offset: [57, -6], icon: 'anchor', category: 'Waterfront'},
  {name: 'Wind Point Lighthouse', position: [-87.7599, 42.781], icon: 'light', category: 'Waterfront'},
  {name: 'Frank Lloyd Wright · SC Johnson', query: 'SC Johnson Administration Building', position: [-87.79127, 42.71389], offset: [-8, 18], icon: 'building', category: 'Architecture'},
  {name: 'Racine Art Museum', position: [-87.7838, 42.7284], offset: [-42, -44], icon: 'art', category: 'Arts'},
  {name: 'Sixth Street Theatre', query: 'Sixth Street Theatre, 318 Sixth Street', position: [-87.7850, 42.7264], offset: [-64, 6], icon: 'stage', category: 'Arts'},
  {name: 'Racine Theatre Guild', position: [-87.81334, 42.74166], icon: 'stage', category: 'Arts'},
  {name: 'North Beach', position: [-87.78098, 42.74267], offset: [25, 0], icon: 'wave', category: 'Waterfront'},
  {name: 'Racine Zoo', position: [-87.78333, 42.74987], offset: [-6, -9], icon: 'paw', category: 'Outdoors'},
  {name: 'Hotel Verdant', position: [-87.78374, 42.72778], offset: [-9, 48], icon: 'bed', category: 'Stay'},
  {name: 'Festival Hall', position: [-87.78036, 42.72843], offset: [46, 31], icon: 'stage', category: 'Arts'}
];
const colors = {Waterfront: '#115777', Architecture: '#a54932', Arts: '#644575', Outdoors: '#2d6550', Stay: '#905b2d'};
const glyphs = {
  anchor: 'M12 7v14m-4-9h8M4 14c0 4.4 4 7 8 7s8-2.6 8-7M4 14l-2 2m2-2 2 2m14-2-2 2m2-2 2 2M14.5 4a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  light: 'M7.5 21h9L14 10h-4L7.5 21ZM9 10h6m-5-1V6h4v3M8 6l4-3 4 3M2 5l3 1m-3 4 3-1m17-4-3 1m3 4-3-1m-10 7 6-2',
  building: 'M3 20h18M5 20V9h14v11M3 9h18M7 9V5h10v4m-9 4h2m4 0h2m-8 4h2m4 0h2',
  art: 'M3 4h18v16H3zM4 17l5-6 4 4 3-3 4 4M16.5 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  stage: 'M3 4h18v15H3zM3 19h18M9 4c0 6-3 9-6 10m12-10c0 6 3 9 6 10M8 22h8',
  wave: 'M2 8c2.5 0 3-2.5 5-2.5S10 8 12 8s3-2.5 5-2.5S20 8 22 8M2 15c2.5 0 3-2.5 5-2.5s3 2.5 5 2.5 3-2.5 5-2.5 3 2.5 5 2.5',
  paw: 'M8 13c-2 2-4 4-3 6s4 1 7 0c3 1 6 2 7 0s-1-4-3-6c-2-2-6-2-8 0ZM5 9a1 1.6 0 1 1-2 0 1 1.6 0 1 1 2 0Zm5-4a1 1.6 0 1 1-2 0 1 1.6 0 1 1 2 0Zm6 0a1 1.6 0 1 1-2 0 1 1.6 0 1 1 2 0Zm5 4a1 1.6 0 1 1-2 0 1 1.6 0 1 1 2 0Z',
  bed: 'M3 18V6m0 9h18v3m0-3v-4a2 2 0 0 0-2-2h-7v6M5.5 9.5h3v3h-3z'
};

function icon(type) {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[type]}"/></svg>`;
}

const gPosition = ({position: [lng, lat]}) => ({lat, lng});
const queryFor = landmark => encodeURIComponent((landmark.query || landmark.name) + ', Racine, Wisconsin');
const mapsLink = landmark => 'https://www.google.com/maps/search/?api=1&query=' + queryFor(landmark);
const embedURL = landmark => 'https://maps.google.com/maps?q=' + queryFor(landmark) + '&z=15&output=embed';
const list = document.getElementById('map-stops');
const directions = document.getElementById('map-directions');
const frame = document.getElementById('google-map-frame');
const canvas = document.getElementById('landmarks-map');
const key = document.querySelector('meta[name="google-maps-key"]')?.content.trim();
let active = 0;
let mode = 'shore';
let styledMap;
let styledRequest = false;

const toolbar = document.createElement('div');
toolbar.className = 'shore-mode';
toolbar.setAttribute('role', 'group');
toolbar.setAttribute('aria-label', 'Map view');
toolbar.innerHTML = '<button type="button" data-mode="shore">Shore guide</button><button type="button" data-mode="google">Google Maps</button>';
const viewport = document.createElement('div');
viewport.className = 'shore-viewport';
const shore = document.createElement('div');
shore.className = 'shore-chart';
shore.setAttribute('role', 'group');
shore.setAttribute('aria-label', 'Illustrated shore guide with ten selectable landmarks');
const mapLayer = document.createElement('div');
mapLayer.className = 'shore-google-layer';
mapLayer.hidden = true;
const caption = document.createElement('div');
caption.className = 'shore-caption';
caption.setAttribute('aria-live','polite');
canvas.setAttribute('aria-label','Racine landmark maps');
canvas.append(toolbar, viewport, caption);
viewport.append(shore, mapLayer);
mapLayer.append(frame);

// The chart uses a local equirectangular projection around the Racine waterfront.
// The fixed north/south extent keeps every site in view as the viewport changes.
const scale = 520 / .093;
const longitudeScale = scale * Math.cos(42.75 * Math.PI / 180);
const projected = landmarks.map(({position: [lng, lat], offset: [dx, dy] = [0, 0]}) => {
  const x = (lng + 87.778) * longitudeScale;
  const y = (42.794 - lat) * scale;
  return {x, y, px: x + dx, py: y + dy};
});
const leaders = projected.map(({x,y,px,py}) => x === px && y === py ? '' :
  `<path d="M${x} ${y} L${px} ${py}"/><circle cx="${x}" cy="${y}" r="2.5"/>`).join('');
shore.innerHTML = `<svg class="shore-geography" aria-hidden="true" viewBox="-260 0 520 520">
  <image href="assets/shore-geography.svg" x="-747.3" y="-22.4" width="1494.5" height="564.7"/>
  <g class="shore-water-label"><text x="81" y="214" transform="rotate(-69 81 214)">Lake Michigan</text></g>
  <g class="shore-place-label"><text x="-52" y="83">WIND POINT</text><text x="-104" y="196">NORTH BAY</text><text x="-116" y="348">RACINE</text></g>
  <g class="shore-leaders">${leaders}</g>
  </svg><div class="shore-north" aria-hidden="true"><i></i>N</div>`;
const geometry = shore.querySelector('.shore-geography');
const pins = [];
const stops = [];

function select(index) {
  active = index;
  const place = landmarks[index];
  for (const buttons of [pins, stops]) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }
  caption.innerHTML = `<span class="shore-caption-glyph" style="--pin:${colors[place.category]}">${icon(place.icon)}</span><div><span>${place.category}</span><strong>${place.name}</strong></div>`;
  directions.href = mapsLink(place);
  directions.setAttribute('aria-label', 'Open ' + place.name + ' in Google Maps');
  if (mode === 'google') showGooglePlace();
}

landmarks.forEach((place, index) => {
  const pin = document.createElement('button');
  pin.type = 'button';
  pin.title = place.name;
  pin.className = 'shore-pin';
  pin.setAttribute('aria-label', place.name);
  pin.style.setProperty('--pin', colors[place.category]);
  pin.innerHTML = icon(place.icon);
  if (['anchor', 'light', 'wave'].includes(place.icon)) {
    const label = document.createElement('span');
    label.className = 'shore-pin-label';
    label.textContent = place.name;
    pin.append(label);
  }
  pin.addEventListener('click', () => select(index));
  shore.append(pin);
  pins.push(pin);

  const item = document.createElement('li');
  const stop = document.createElement('button');
  stop.type = 'button';
  stop.style.setProperty('--pin', colors[place.category]);
  stop.innerHTML = `<span class="shore-stop-icon">${icon(place.icon)}</span><span>${place.name}</span>`;
  stop.addEventListener('click', () => select(index));
  item.append(stop);
  list.append(item);
  stops.push(stop);
});

function layoutChart() {
  const {width, height} = viewport.getBoundingClientRect();
  if (!height || !width) return;
  const viewWidth = 520 * width / height;
  geometry.setAttribute('viewBox', `${-viewWidth / 2} 0 ${viewWidth} 520`);
  projected.forEach(({px,py}, index) => {
    pins[index].style.left = (50 + px / viewWidth * 100) + '%';
    pins[index].style.top = (py / 520 * 100) + '%';
  });
}
new ResizeObserver(layoutChart).observe(viewport);

function showGooglePlace() {
  const place = landmarks[active];
  if (styledMap) {
    styledMap.panTo(gPosition(place));
    styledMap.setZoom(15);
  } else {
    frame.title = 'Google Maps · ' + place.name;
    const url = embedURL(place);
    if (frame.getAttribute('src') !== url) frame.src = url;
  }
}

function setMode(next) {
  mode = next;
  toolbar.querySelectorAll('button').forEach(button =>
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  shore.hidden = mode !== 'shore';
  mapLayer.hidden = mode !== 'google';
  if (mode === 'shore') layoutChart();
  else {
    if (styledMap) google.maps.event.trigger(styledMap, 'resize');
    showGooglePlace();
  }
}

toolbar.addEventListener('click', event => {
  const button = event.target.closest('button[data-mode]');
  if (button && button.dataset.mode !== mode) setMode(button.dataset.mode);
});
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-map-stop]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const index = landmarks.findIndex(place => place.name === link.dataset.mapStop);
  if (index !== -1) select(index);
});
select(0);
setMode(key ? 'google' : 'shore');

// These declarations use the Google Maps Platform Styling Wizard JSON format.
const mapStyles = [
  {elementType:'geometry',stylers:[{color:'#e6e7cf'}]},
  {elementType:'labels.text.fill',stylers:[{color:'#35464b'}]},
  {elementType:'labels.text.stroke',stylers:[{color:'#f8f7e8'}]},
  {featureType:'water',elementType:'geometry',stylers:[{color:'#9bcdd8'}]},
  {featureType:'water',elementType:'labels.text.fill',stylers:[{color:'#205469'}]},
  {featureType:'landscape.natural',elementType:'geometry',stylers:[{color:'#d2dfc6'}]},
  {featureType:'poi',elementType:'labels',stylers:[{visibility:'off'}]},
  {featureType:'poi.park',elementType:'geometry',stylers:[{color:'#bed7be'}]},
  {featureType:'transit',stylers:[{visibility:'off'}]},
  {featureType:'road',elementType:'geometry',stylers:[{color:'#faf9eb'}]},
  {featureType:'road.highway',elementType:'geometry',stylers:[{color:'#f7e9b5'}]}
];

function loadStyledMap() {
  if (styledRequest) return;
  styledRequest = true;
  const styledLayer = document.createElement('div');
  styledLayer.className = 'styled-google-map';
  styledLayer.setAttribute('aria-label', 'Styled Google Maps with Racine landmark icons');
  mapLayer.append(styledLayer);
  function restoreEmbed() {
    styledMap = null;
    styledLayer.remove();
    frame.hidden = false;
    if (mode === 'google') showGooglePlace();
  }
  window.gm_authFailure = restoreEmbed;
  window.initRacineMap = () => {
    if (!styledLayer.isConnected) return;
    try {
      styledMap = new google.maps.Map(styledLayer, {
        center:gPosition(landmarks[active]), zoom:13, styles:mapStyles,
        renderingType:'RASTER', mapTypeControl:false, streetViewControl:false,
        clickableIcons:false, gestureHandling:'cooperative'
      });
      const bounds = new google.maps.LatLngBounds();
      landmarks.forEach((place, index) => {
        const position = gPosition(place);
        bounds.extend(position);
        const markerImage = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="${colors[place.category]}" stroke="#fff" stroke-width="2"/><g transform="translate(7 7) scale(.91)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[place.icon]}"/></g></svg>`;
        const marker = new google.maps.Marker({
          position, map:styledMap, title:place.name,
          icon:{url:'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(markerImage),
            scaledSize:new google.maps.Size(36,36), anchor:new google.maps.Point(18,18)}
        });
        marker.addListener('click', () => select(index));
      });
      if (active === 0) styledMap.fitBounds(bounds, 30);
      else showGooglePlace();
      frame.hidden = true;
    } catch { restoreEmbed(); }
  };
  const script = document.createElement('script');
  script.async = true;
  script.onerror = restoreEmbed;
  script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=initRacineMap`;
  document.head.append(script);
}
if (key) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    loadStyledMap();
  }, {rootMargin:'240px'});
  observer.observe(canvas);
}
