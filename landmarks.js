const landmarks = [
  {name:'Racine Harbor', location:[-87.7749,42.7319], icon:'anchor'},
  {name:'Wind Point Lighthouse', location:[-87.7599,42.781], icon:'light'},
  {name:'Frank Lloyd Wright · SC Johnson', query:'SC Johnson Administration Building', location:[-87.79127,42.71389], icon:'building'},
  {name:'Racine Art Museum', location:[-87.7838,42.7284], icon:'art'},
  {name:'Sixth Street Theatre', query:'Sixth Street Theatre, 318 Sixth Street', location:[-87.7850,42.7264], icon:'stage'},
  {name:'Racine Theatre Guild', location:[-87.81334,42.74166], icon:'stage'},
  {name:'North Beach', location:[-87.78098,42.74267], icon:'wave'},
  {name:'Racine Zoo', location:[-87.78333,42.74987], icon:'paw'},
  {name:'Hotel Verdant', location:[-87.78374,42.72778], icon:'bed'},
  {name:'Festival Hall', location:[-87.78036,42.72843], icon:'stage'}
];

const icons = {
  anchor:'M12 6v15m-4-9h8M4 15c0 4 4 6 8 6s8-2 8-6M4 15l-2 2m2-2 2 2m14-2-2 2m2-2 2 2M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  light:'M8 21h8l-2-11h-4l-2 11Zm2-11V6h4v4M9 6l3-3 3 3M3 5l3 2m-3 4 3-1m15-5-3 2m3 4-3-1',
  building:'M4 21V9l8-5 8 5v12M2 21h20M9 12v2m6-2v2m-6 3v4m6-4v4',
  art:'M3 5h18v14H3zM4 16l5-5 4 4 3-3 4 4m-4-8h.01',
  stage:'M3 4h18v15H3zM3 19h18M8 4c0 6-2 8-5 10m13-10c0 6 2 8 5 10M8 21h8',
  wave:'M2 9c3 0 3-3 5-3s3 3 5 3 3-3 5-3 3 3 5 3M2 16c3 0 3-3 5-3s3 3 5 3 3-3 5-3 3 3 5 3',
  paw:'M8 12c-2 2-4 4-3 6s4 2 7 0c3 2 6 2 7 0s-1-4-3-6c-2-2-6-2-8 0ZM5 8h.01M9 5h.01m6 0h.01M19 8h.01',
  bed:'M3 18V7m0 7h18v4m0-4v-3a2 2 0 0 0-2-2h-7v5M7 12h1'
};
const icon = type => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[type]}"/></svg>`;
const directions = landmark => 'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent((landmark.query || landmark.name) + ', Racine, Wisconsin');

const mapElement = document.getElementById('landmarks-map');
const list = document.getElementById('map-stops');
const directionsLink = document.getElementById('map-directions');
const bounds = [[-87.824,42.708],[-87.751,42.787]];
const library = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.12.0/dist/maplibre-gl';
let map;
const markers = [];

landmarks.forEach((landmark, index) => {
  const link = document.createElement('a');
  link.href = directions(landmark);
  link.innerHTML = icon(landmark.icon);
  link.append(landmark.name);
  link.addEventListener('click', event => {
    if (!map?.isStyleLoaded() || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(index);
  });
  const item = document.createElement('li');
  item.append(link);
  list.append(item);
});

function select(index) {
  const landmark = landmarks[index];
  list.querySelectorAll('a').forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  markers.forEach((marker, i) => marker.getElement().classList.toggle('selected', i === index));
  directionsLink.href = directions(landmark);
  directionsLink.textContent = `Google Maps · ${landmark.name} ↗`;
  map.easeTo({center:landmark.location, zoom:Math.max(map.getZoom(),14.6),
    duration:matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500});
}

function layer(id, type, sourceLayer, paint, filter) {
  return {id, type, source:'streets', 'source-layer':sourceLayer, paint, ...(filter ? {filter} : {})};
}

function startMap() {
  const style = {
    version:8,
    sources:{streets:{type:'vector',url:'https://tiles.openfreemap.org/backup_planet'}},
    layers:[
      {id:'land',type:'background',paint:{'background-color':'#f2efe5'}},
      layer('parks','fill','park',{'fill-color':'#dce8d4'}),
      layer('water','fill','water',{'fill-color':['match',['get','class'],'river','#80afbb','#a8ccd9']}),
      layer('river','line','waterway',{'line-color':'#80afbb','line-width':['interpolate',['linear'],['zoom'],10,1,15,3]}),
      layer('streets','line','transportation',{'line-color':'#fffdf5','line-width':['interpolate',['linear'],['zoom'],10,.4,15,2]},
        ['match',['get','class'],['minor','primary','secondary','tertiary','trunk','motorway'],true,false]),
      layer('main-roads','line','transportation',{'line-color':'#d8ba91','line-width':['interpolate',['linear'],['zoom'],10,.55,15,2]},
        ['match',['get','class'],['trunk','motorway'],true,false])
    ]
  };
  try {
    map = new maplibregl.Map({container:mapElement,style,bounds,fitBoundsOptions:{padding:36},
      maxZoom:17,minZoom:10,scrollZoom:false,dragRotate:false,touchPitch:false,
      attributionControl:{compact:true,customAttribution:'<a href="https://openfreemap.org/">OpenFreeMap</a>'}});
  } catch { return; }
  map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
  map.on('load', () => {
    mapElement.querySelector('.map-fallback')?.remove();
    landmarks.forEach((landmark, index) => {
      const marker = document.createElement('button');
      marker.className = 'landmark-marker';
      marker.innerHTML = icon(landmark.icon);
      marker.setAttribute('aria-label',landmark.name);
      marker.title = landmark.name;
      marker.addEventListener('click', () => select(index));
      markers.push(new maplibregl.Marker({element:marker}).setLngLat(landmark.location).addTo(map));
    });
  });
}

const observer = new IntersectionObserver(entries => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  observer.disconnect();
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = library + '.css';
  document.head.append(css);
  const script = document.createElement('script');
  script.src = library + '.js';
  script.addEventListener('load', startMap, {once:true});
  document.head.append(script);
}, {rootMargin:'400px'});
observer.observe(mapElement);
