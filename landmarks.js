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
const icon = type => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[type]}"/></svg>`;
const queryFor = landmark => encodeURIComponent((landmark.query || landmark.name) + ', Racine, Wisconsin');
const list = document.getElementById('map-stops');
const directions = document.getElementById('map-directions');
const frame = document.getElementById('google-map-frame');
const canvas = document.getElementById('landmarks-map');
let active = 0;
let styledMap;

function select(index) {
  if (index === active) return;
  active = index;
  const landmark = landmarks[index];
  list.querySelectorAll('button').forEach((button, i) =>
    button.setAttribute('aria-pressed', String(index === i)));
  const query = queryFor(landmark);
  directions.href = 'https://www.google.com/maps/search/?api=1&query=' + query;
  if (styledMap) {
    styledMap.panTo(gPosition(landmark));
    styledMap.setZoom(15);
  } else {
    frame.title = 'Google Maps · ' + landmark.name;
    frame.src = 'https://maps.google.com/maps?q=' + query + '&z=15&output=embed';
  }
}

landmarks.forEach((landmark, index) => {
  const row = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-pressed', String(index === active));
  button.innerHTML = icon(landmark.icon);
  button.append(landmark.name);
  button.addEventListener('click', () => select(index));
  row.append(button);
  list.append(row);
});

const mapStyles = [
  {elementType:'geometry',stylers:[{color:'#ece9db'}]},
  {elementType:'labels.text.fill',stylers:[{color:'#304d4d'}]},
  {elementType:'labels.text.stroke',stylers:[{color:'#f6f4ea'}]},
  {featureType:'water',elementType:'geometry',stylers:[{color:'#8dbbc8'}]},
  {featureType:'water',elementType:'labels.text.fill',stylers:[{color:'#204c61'}]},
  {featureType:'landscape.natural',elementType:'geometry',stylers:[{color:'#e0e8d7'}]},
  {featureType:'poi.park',elementType:'geometry',stylers:[{color:'#cbdcc1'}]},
  {featureType:'poi',elementType:'labels',stylers:[{visibility:'off'}]},
  {featureType:'transit',stylers:[{visibility:'off'}]},
  {featureType:'road',elementType:'geometry',stylers:[{color:'#fffdf4'}]},
  {featureType:'road.highway',elementType:'geometry',stylers:[{color:'#d7b58a'}]}
];

const gPosition = ({location:[lng,lat]}) => ({lat,lng});
const key = document.querySelector('meta[name="google-maps-key"]').content.trim();
if (key) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=initRacineMap`;
    const layer = document.createElement('div');
    layer.className = 'styled-google-map';
    layer.setAttribute('aria-label','Google Maps with Racine’s landmark icons');
    layer.hidden = true;
    canvas.append(layer);
    window.gm_authFailure = () => {
      layer.remove();
      styledMap = null;
      frame.hidden = false;
    };
    window.initRacineMap = () => {
      if (!layer.isConnected) return;
      try {
        layer.hidden = false;
        styledMap = new google.maps.Map(layer, {
          center:gPosition(landmarks[active]), zoom:active === 0 ? 13 : 15,
          styles:mapStyles, mapTypeControl:false, streetViewControl:false, clickableIcons:false,
          gestureHandling:'cooperative'
        });
        landmarks.forEach((landmark, index) => {
          const marker = new google.maps.Marker({
            position:gPosition(landmark),map:styledMap,title:landmark.name,
            icon:{
              url:'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
                `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#17383c" stroke="#f6f4ea"/>${icon(landmark.icon).replace('<svg ', '<svg x="6" y="6" width="20" height="20" ').replace('currentColor','#f6f4ea')}</svg>`
              ),
              scaledSize:new google.maps.Size(32,32)
            }
          });
          marker.addListener('click', () => select(index));
        });
        frame.hidden = true;
      } catch {
        window.gm_authFailure();
      }
    };
    document.head.append(script);
  }, {rootMargin:'200px'});
  observer.observe(canvas);
}
