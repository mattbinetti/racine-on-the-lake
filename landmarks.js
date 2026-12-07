import {shuffled} from './shuffle.js';

const maps = {
  arts: {
    center: [-78, 356],
    height: 330,
    places: [
      {name: 'Racine Art Museum', website: 'https://www.ramart.org/', address: '441 Main St', description: 'Contemporary craft museum', position: [-87.7838, 42.7284], offset: [22, -13], icon: 'art'},
      {name: 'Sixth Street Theatre', website: 'https://overourheadplayers.org/', address: '318 Sixth St', description: 'Downtown home of Over Our Head Players', position: [-87.785, 42.7264], offset: [-17, 17], icon: 'stage'},
      {name: 'Racine Theatre Guild', website: 'https://racinetheatre.org/', address: '2519 Northwestern Ave', description: 'Community theater for plays and musicals', position: [-87.81334, 42.74166], offset: [-15, -16], icon: 'stage'},
      {name: 'Wustum Museum of Fine Arts', website: 'https://www.ramart.org/ram-wustum/', address: '2519 Northwestern Ave', description: 'Art exhibitions and hands-on classes', position: [-87.8125611, 42.7414848], offset: [15, 16], icon: 'art'},
      {name: 'Hot Shop Glass', website: 'https://hotshopglass.com/', address: '239 Wisconsin Ave', description: 'Glassblowing studio and gallery', position: [-87.784735, 42.731226], offset: [-24, -25], icon: 'art'},
      {name: 'Stitched Quilt Shop', website: 'https://www.stitchedquiltshop.com/', address: '505 Sixth St', description: 'Quilting fabrics, patterns, and classes', position: [-87.786211, 42.726451], offset: [-60, 27], icon: 'art'},
      {name: 'Spectrum School of the Arts', website: 'https://www.spectrumschoolandgallery.org/', address: '2000 Wisconsin Ave', description: 'Art classes and community gallery at The DeKoven Center', position: [-87.784037, 42.706542], icon: 'art'}
    ]
  },
  landmarks: {
    center: [-12, 260],
    height: 460,
    places: [
      {name: 'Wind Point Lighthouse', website: 'https://windpointlighthouse.org/', address: '4725 Lighthouse Dr', description: 'Historic lighthouse overlooking Lake Michigan', city: 'Wind Point', position: [-87.7599, 42.781], icon: 'light'},
      {name: 'Frank Lloyd Wright · SC Johnson', website: 'https://scjohnson.com/en/community/experience-scj', address: '1525 Howe St', description: 'Wright-designed headquarters and research tower', position: [-87.79127, 42.71389], icon: 'building'},
      {name: 'Racine Harbor · Reefpoint Marina', website: 'https://reefpointmarina.org/', address: '2 Christopher Columbus Causeway', description: 'Lakefront marina at the Root River mouth', position: [-87.7749, 42.7319], offset: [30, -13], icon: 'anchor'},
      {name: 'Festival Hall', website: 'https://cityofracinewi.gov/parksrec/host-an-event/civic-centers/', address: '5 Fifth St', description: 'Waterfront venue for festivals and events', position: [-87.78036, 42.72843], offset: [-23, -6], icon: 'stage'},
      {name: 'Racine Heritage Museum', website: 'https://www.racineheritagemuseum.org/', address: '701 Main St', description: 'Local history exhibits in a former Carnegie library', position: [-87.782511, 42.725907], offset: [13, 17], icon: 'building'},
      {name: 'Racine Zoo', website: 'https://racinezoo.org/', address: '2131 N Main St', description: 'Lakefront zoo and wildlife park', position: [-87.78333, 42.74987], offset: [-12, 0], icon: 'paw'}
    ]
  },
  outdoors: {
    center: [-232, 411],
    height: 570,
    minWidth: 640,
    regional: true,
    places: [
      {name: 'Samuel Myers Park', website: 'https://cityofracinewi.gov/parksrec/beaches/', address: '1 Eleventh St', description: 'Restored coastal wetlands, dunes, and a public beach', position: [-87.7805, 42.7183], offset: [15, 0], icon: 'park'},
      {name: 'North Beach', website: 'https://cityofracinewi.gov/parksrec/beaches/', address: '100 Kewaunee St', description: 'Sandy Lake Michigan beach with volleyball courts', position: [-87.78098, 42.74267], offset: [25, 0], icon: 'wave'},
      {name: 'River Bend Nature Center', website: 'https://riverbendracine.org/', address: '3600 N Green Bay Rd', description: 'Woodland trails and paddling on the Root River', position: [-87.821761, 42.764184], icon: 'park'},
      {name: 'Colonial Park', website: 'https://cityofracinewi.gov/parksrec/parkslisting/colonial-park/', address: '2300 W High St', description: 'Root River natural area with woods and fishing access', position: [-87.815539, 42.740096], offset: [-8, -12], icon: 'park'},
      {name: 'Root River Steelhead Facility', website: 'https://dnr.wisconsin.gov/events/location/rootriver', address: '2200 Domanik Dr', description: 'Seasonal steelhead and salmon viewing in Lincoln Park', position: [-87.813195, 42.732159], offset: [-20, 1], icon: 'fish'},
      {name: 'Island Park', website: 'https://cityofracinewi.gov/ParksRec/IslandPark/', address: '1700 Liberty St', description: 'Riverside park on the Root River Pathway', position: [-87.8039966, 42.7299913], offset: [3, -13], icon: 'park'},
      {name: 'Pike River Pathway — Old Spring Street Trailhead', website: 'https://www.mtpleasantwi.gov/2250/Pike-River-Pathway', address: '7329 Old Spring St', city: 'Mount Pleasant', description: 'Parking and access to the Pike River walking and biking path', position: [-87.872562, 42.737401], icon: 'park'},
      {name: 'Campus Park', website: 'https://www.mtpleasantwi.gov/2426/Campus-Park', address: '8500 Campus Dr', city: 'Mount Pleasant', description: 'Splash pad, playground, and walking trails', position: [-87.8893609, 42.7247243], offset: [-20, 11], icon: 'park'},
      {name: 'Root River Kayak Launch', website: 'https://cityofracinewi.gov/parksrec/on-the-water/', address: '1301 W Sixth St', description: 'Canoe and kayak access at Sixth Street Park South', position: [-87.797735, 42.725924], offset: [4, 14], icon: 'paddle'},
      {name: 'Smolenski Park', website: 'https://www.mtpleasantwi.gov/Facilities/Facility/Details/Smolenski-Park-5', address: '442 S Stuart Rd', city: 'Mount Pleasant', description: 'Walking trails through woods and wetlands, plus a playground', position: [-87.8805758, 42.7288779], offset: [18, 9], icon: 'park'},
      {name: 'Sanders Park', website: 'https://www.racinecounty.gov/departments/public-works-and-development-services/parks-department/sanders-park-campground', address: '4809 Wood Rd', description: 'Wooded hiking trails, picnic areas, and a playground', position: [-87.845524, 42.676518], icon: 'park'},
      {name: 'Pershing Skate Park', website: 'https://cityofracinewi.gov/parksrec/parkslisting/pershing-park/', address: '800 Pershing Park Dr', description: 'Ramps and a street course for skating and BMX', position: [-87.778886, 42.724486], icon: 'skate'}
    ]
  },
  campgrounds: {
    center: [-264, 211],
    height: 1020,
    minWidth: 640,
    regional: true,
    places: [
      {name: 'Sanders Campground', website: 'https://www.racinecounty.gov/departments/public-works-and-development-services/parks-department/camping/sanders-campground', address: '4809 Wood Rd', description: 'Quiet campsites for tents and small RVs', position: [-87.845524, 42.676518], icon: 'tent'},
      {name: 'Yogi Bear’s Jellystone Park', website: 'https://jellystone-caledonia.com/', address: '8425 State Road 38', city: 'Caledonia', description: 'Family camping with cabins, RV sites, and tent sites', position: [-87.9109994, 42.83599919], icon: 'tent'},
      {name: 'Cliffside Park Campground', website: 'https://www.racinecounty.gov/departments/public-works-and-development-services/parks-department/cliffside-park-campground', address: '7320 Michna Rd', city: 'Caledonia', description: 'Tent and RV sites with hookups and trails to Lake Michigan', position: [-87.819557, 42.82084], icon: 'tent'}
    ]
  },
  downtownBars: {
    center: [-23, 360],
    height: 175,
    minWidth: 155,
    places: [
      {name: 'Littleport Brewing', website: 'https://visitdowntownracine.com/explore/business-directory/littleport-brewing', address: '214 Third St', description: 'Craft brewery in a former livery stable', position: [-87.783729, 42.730675], offset: [-32, -11], icon: 'pub'},
      {name: 'Marci’s on Main', website: 'https://racinedowntown.com/venue/marcis-on-main/', address: '236 Main St', description: 'Country-western bar with moonshine cocktails', position: [-87.783875, 42.731921], offset: [5, -27], icon: 'pub'},
      {name: 'Pepi’s Pub & Grill', website: 'https://pepispubngrill.com/', address: '618 Sixth St', description: 'Sports pub with craft beer and sandwiches', position: [-87.787423, 42.726430], offset: [-12, 15], icon: 'pub'},
      {name: 'Pub on Wisconsin', website: 'https://pubonwisconsin.com/', address: '525 Wisconsin Ave', description: 'Downtown neighborhood pub with Wisconsin beer and cocktails', position: [-87.78399554, 42.72760791], offset: [-22, 54], icon: 'pub'},
      {name: 'Eave', website: 'https://www.hotelverdant.com/dine/eave', address: '500 Main St', description: 'Rooftop cocktails at Hotel Verdant', position: [-87.782829, 42.726831], offset: [6, 35], icon: 'pub'},
      {name: 'Evelyn’s Club Main', website: 'https://www.poolhalls.org/bar/evelyns-club-main-racine-wi/', address: '331 Main St', description: 'Historic dive bar with live music and comedy', position: [-87.783369, 42.730227], offset: [-4, 2], icon: 'pub'},
      {name: 'The Void', website: 'https://racinedowntown.com/thevoid/', address: '213 Sixth St', description: 'Retro dive bar with live music and arcade games', position: [-87.783307, 42.726776], offset: [45, 9], icon: 'pub'},
      {name: 'The Ivanhoe Pub & Eatery', website: 'https://www.theivanhoepub.com/', address: '231 Main St', description: 'Historic Irish pub with whiskey and pub fare', position: [-87.783680, 42.731735], offset: [40, -13], icon: 'pub'},
      {"name": "Tulip Tavern", "website": "https://www.facebook.com/p/The-Tulip-Tavern-61569140570007/", "address": "509 Sixth St", "description": "Craft cocktails, spritzes, and free skee-ball", "position": [-87.7862471, 42.7264465], "offset": [-22, 30], "icon": "pub", "photo": ["explore-tulip.jpg", "Cocktails at Tulip Tavern"]}
    ]
  },
  douglasBars: {
    center: [-71, 213],
    height: 320,
    places: [
      {name: 'The Beacon Tavern and Grill', website: 'https://www.facebook.com/beaconracine/', address: '3113 Douglas Ave', description: 'Neighborhood tavern and grill', position: [-87.800411, 42.757829], offset: [34, 3], icon: 'pub'},
      {name: 'Olde MKE Pub', website: 'https://www.restaurantji.com/wi/racine/olde-mke-pub-/', address: '2328 Douglas Ave', description: 'Neighborhood pub on Douglas Avenue', position: [-87.798351, 42.750181], icon: 'pub'},
      {name: 'Ron’s Sports Bar', website: 'https://www.discoverdouglasavenue.com/businesses/douglas-avenue-bars/', address: '3422 Douglas Ave', description: 'North Side sports bar', position: [-87.801822, 42.761613], icon: 'pub'},
      {name: 'Buca’s Bar & Grill', website: 'https://restaurantguru.com/Bucas-Bar-and-Grill-Racine', address: '4234 Douglas Ave', description: 'Local bar and grill with pub food', position: [-87.803990, 42.773487], icon: 'pub'},
      {name: 'Suds & Grub', website: 'https://www.facebook.com/sudsgrubbargrill/', address: '4507 Douglas Ave', description: 'Neighborhood bar for burgers, cheese curds, and wings', position: [-87.805688, 42.777669], offset: [-15, -9], icon: 'pub'}
    ]
  },
  regionalBars: {
    center: [-285, 274],
    height: 530,
    minWidth: 600,
    regional: true,
    places: [
      {name: 'Wildfire Social', website: 'https://www.wildfiresocialwi.com/', address: '6825 Washington Ave', city: 'Mount Pleasant', description: 'Sports bar and grill with wings, cocktails, and game-day TVs', position: [-87.8649716, 42.71923083], offset: [-28, 12], icon: 'pub'},
      {name: 'Franksville Craft Beer Garden', website: 'https://hopheadscraftbeer.com/beer-garden', address: '9614 Northwestern Ave', city: 'Franksville', description: 'Seasonal outdoor beer garden at Franksville Memorial Park', position: [-87.90489701, 42.7564401], icon: 'pub'},
      {name: 'Boiler Room', website: 'https://members.tlw.org/directory/Details/boiler-room-1935207', address: '5200 Washington Ave, Suite 106', description: 'Neighborhood bar with drinks and pool', position: [-87.84205598, 42.71883688], offset: [10, 12], icon: 'pub'},
      {name: 'Buckets Pub 2nd Round', website: 'https://bucketspub2ndround.com/', address: '2031 Lathrop Ave', description: 'Sports pub known for wings and burgers', position: [-87.82590456, 42.70556608], offset: [27, -4], icon: 'pub'},
      {name: 'Kayla’s', website: 'https://www.restaurantji.com/wi/racine/joeys-on-lathrop-/', address: '2054 Lathrop Ave', description: 'Neighborhood bar with pool tables and outdoor seating', position: [-87.82605726, 42.70507759], offset: [-27, 4], icon: 'pub'},
      {name: 'Angry Brothers Pub', website: 'https://p2bars.com/bars-near-me/angry-brothers-pub/', address: '6501 Washington Ave', city: 'Mount Pleasant', description: 'Sports pub and grill at The Lanes on 20', position: [-87.86009275, 42.71917495], offset: [14, -33], icon: 'pub'},
      {name: 'Mosquito Inn', website: 'https://members.tlw.org/directory/Details/mosquito-inn-5013855', address: '3208 4 Mile Rd', city: 'Caledonia', description: 'Neighborhood tavern with a rustic bar and pub food', position: [-87.81922785, 42.78465058], icon: 'pub'}
    ]
  },
  downtownFood: {
    center: [-24, 376],
    height: 220,
    minWidth: 198,
    places: [
      {name: 'Jimmy John’s', website: 'https://locations.jimmyjohns.com/wi/racine/sandwiches-1253.html', address: '141 N Main St', description: 'Pick up a Turkey Tom or an Italian sub on fresh-baked bread for a downtown lunch.', position: [-87.7835032, 42.7320158], offset: [61, -50], icon: 'food', photo: ['explore-jimmy-johns.jpg', 'Jimmy John’s Turkey Tom sandwich']},
      {"name": "Captain John’s Sammys & Such", "website": "https://captainjohnssammys.weebly.com/", "address": "1240 N Main St", "description": "Build a deli sub on French or Italian bread, or warm up with a hot sandwich.", "position": [-87.78497509, 42.73672557], "offset": [-39, -32], "icon": "food", "photo": ["explore-captain-johns.jpg", "The sandwich shop on North Main Street with its Captain’s Galley sign"]},
      {name: 'Chit Chaat', website: 'https://www.chitchaatracine.com/', address: '550 State St', description: 'Indian and Pakistani street food', position: [-87.786518, 42.731695], offset: [-35, -5], icon: 'food'},
      {name: 'Olde Madrid', website: 'https://oldemadrid.com/', address: '418 Sixth St', description: 'Spanish tapas, paella, and sangria', position: [-87.785268, 42.726672], offset: [-42, 9], icon: 'food'},
      {name: 'Sticky Rice', website: 'https://www.restaurantji.com/wi/racine/sticky-rice-thai-/', address: '203 Sixth St', description: 'Laotian and Thai cooking', position: [-87.783106, 42.726799], offset: [40, 6], icon: 'food'},
      {name: 'The New Cafe & Cantina', website: 'https://thenewcafeandcantina.com/', address: '600 Main St', description: 'Mexican-inspired brunch and lunch', position: [-87.782744, 42.726418], offset: [38, 35], icon: 'food'},
      {name: 'Red Onion Cafe', website: 'https://www.redonionracine.com/home', address: '555 Main St', description: 'Downtown cafe for breakfast and lunch', position: [-87.782824, 42.727573], offset: [42, -23], icon: 'food'},
      {name: 'Kewpee Sandwich Shop', website: 'https://www.travelwisconsin.com/food-drink/cafes-coffee-shops/kewpee-sandwich-shop', address: '520 Wisconsin Ave', description: 'Classic burger counter', position: [-87.784158, 42.727633], offset: [-11, 35], icon: 'food'},
      {name: 'Salute Italian Restaurant', website: 'https://www.saluteitalianracine.com/', address: '314 Main St', description: 'Italian classics on Main Street', position: [-87.783563, 42.730404], offset: [-15, -33], icon: 'food'},
      {name: 'Joey’s Yardarm', website: 'https://www.joeysyardarm.com/', address: '920 Erie St', description: 'Nautical pub known for seafood and fish fry', position: [-87.787145, 42.732128], offset: [29, -36], icon: 'food'},
      {name: 'Kouzena 220', website: 'https://www.kouzena220.com/', address: '220 Sixth St', description: 'Greek gyros, souvlaki, and saganaki', position: [-87.783396, 42.726882], offset: [14, 55], icon: 'food'},
      {"name": "The Maple Table", "website": "https://www.themapletable.com/", "address": "520 Main St", "description": "Breakfast, brunch, and mimosa flights on Monument Square", "position": [-87.7828116, 42.7267482], "offset": [22, -24], "icon": "food", "photo": ["explore-maple.jpg", "Brunch at The Maple Table"]}
    ]
  },
  regionalFood: {
    center: [-275, 349],
    height: 850,
    minWidth: 600,
    regional: true,
    places: [
      {name: 'Mrs. Rivers Bakery & Smokehouse Café', website: 'https://mrsrivers.com/', address: '9604 Durand Ave', city: 'Sturtevant', description: 'Slow-smoked pulled pork, brisket, and scratch-made pies on Durand Avenue.', position: [-87.902693, 42.698316], icon: 'food', photo: ['explore-mrs-rivers.jpg', 'Pulled pork sandwich at Mrs. Rivers Bakery & Smokehouse Café']},
      {"name": "Douglas Avenue Diner", "website": "https://douglasavenuediner.com/", "address": "5121 Douglas Ave", "description": "Retro diner with breakfast plates and a Friday fish fry", "position": [-87.809943, 42.786631], "offset": [-26, -5], "icon": "food", "photo": ["explore-douglas-avenue-diner.jpg", "Vintage memorabilia and booths at Douglas Avenue Diner"]},
      {"name": "Lee’s Deli", "website": "https://leesdeliracine.com/", "address": "2615 Washington Ave", "description": "A Racine deli serving stacked subs since 1971", "position": [-87.809859, 42.714596], "offset": [-15, 17], "icon": "food", "photo": ["explore-lees-deli.jpg", "A tray of deli sandwiches from Lee’s Deli"]},
      {"name": "HobNob", "website": "https://www.thehobnob.com/", "address": "277 S Sheridan Rd", "description": "Lakeside Wisconsin supper club for steaks and seafood", "position": [-87.809568, 42.663392], "offset": [0, 0], "icon": "food", "photo": ["explore-hobnob.jpg", "The dining room at HobNob"]},
      {"name": "Mangia Pane Market", "website": "https://www.mangiapanemarket.com/", "address": "2310 S Green Bay Rd, Suite M", "description": "Italian deli with focaccia sandwiches, baked goods, and pantry staples", "position": [-87.852331, 42.703595], "offset": [-14, 0], "icon": "food", "photo": ["explore-mangia-pane.jpg", "Shelves of Italian groceries inside Mangia Pane Market"]},
      {name: 'Wells Brothers', website: 'https://wellsbrosracine.com/', address: '2148 Mead St', description: 'Thin-crust pizza since 1921', position: [-87.792589, 42.703586], offset: [32, 12], icon: 'food'},
      {name: 'Meli Café Pancake House', website: 'https://www.melicafetogo.com/', address: '1158 Prairie Dr', city: 'Mount Pleasant', description: 'Pancakes, breakfast skillets, and chicken and waffles', position: [-87.866773, 42.720036], icon: 'food', photo: ['explore-meli-pancake-house.jpg', 'A stack of pancakes at Meli Café Pancake House']},
      {name: 'Sebastian’s', website: 'https://www.sebastiansracine.com/', address: '6025 Douglas Ave', city: 'Caledonia', description: 'Steaks, seafood, and classic cocktails', position: [-87.823148, 42.799860], icon: 'food', photo: ['explore-sebastians.jpg', 'The dining room at Sebastian’s']},
      {name: 'Kabab & Grill', website: 'https://restaurantguru.com/Kabab-And-Grill-Racine', address: '1504 Washington Ave', description: 'Grilled kebabs, rice bowls, and curries', position: [-87.797877, 42.715213], offset: [-15, 14], icon: 'food'},
      {name: 'Infusino’s Restaurant & Pizzeria', website: 'https://onebite.app/restaurant/infusinos-restaurant-and-pizzeria-racine-wisconsin-5cca2dde', address: '3225 Rapids Dr', description: 'Pizza and Southern Italian cooking', position: [-87.817, 42.750776], offset: [21, -7], icon: 'food'},
      {name: 'Oh Dennis! Saloon & Charcoal House', website: 'https://www.restaurantji.com/wi/racine/oh-dennis-saloon-and-charcoal-house-/', address: '4301 Douglas Ave', description: 'Slow-cooked ribs and steaks from an open charcoal grill', position: [-87.803870, 42.774390], icon: 'food'},
      {"name": "Blueberry Hilltop Cafe", "website": "https://blueberryhilltopcafe.getsauce.com/", "address": "3429 Spring St", "description": "Pancakes, skillets, and diner breakfasts", "position": [-87.820009, 42.7312985], "offset": [-13, 4], "icon": "food", "photo": ["explore-blueberry.jpg", "Eggs and French toast at Blueberry Hilltop Cafe"]}
    ]
  },
  tacos: {
    center: [-79, 385],
    height: 352,
    minWidth: 235,
    places: [
      {name: 'Meli’s Breakfast & Tacos', website: 'https://www.restaurantji.com/wi/racine/meli-s-breakfast-and-tacos-/', address: '3502 Rapids Dr', description: 'All-day breakfast and street tacos', position: [-87.819388, 42.751766], photo: ['explore-meli.jpg', 'Dishes from Meli’s Breakfast & Tacos']},
      {"name": "Santa Fe Taqueria", "website": "https://santaferestaurantracine.com/", "address": "516 High St", "description": "Street tacos with a choice of fillings", "position": [-87.786198, 42.742404], "offset": [0, -10], "photo": ["explore-santa-fe.jpg", "A platter of tacos at Santa Fe"]},
      {"name": "Mi Jacalito", "website": "https://mijacalitomexicanrestaurant.com/", "address": "1318 Douglas Ave", "description": "Tacos and Mexican favorites on Douglas Avenue", "position": [-87.789817, 42.736958], "offset": [24, 12], "photo": ["explore-mi-jacalito.jpg", "A plate from Mi Jacalito"]},
      {"name": "Josephine’s", "website": "https://www.restaurantji.com/wi/racine/josephines-home-of-the-lemon-pepper-taco-/", "address": "2051 Mead St", "description": "Lemon pepper chicken tacos on Mead Street", "position": [-87.792453, 42.705149], "offset": [28, 0], "photo": ["explore-josephines.jpg", "Tacos at Josephine’s"]},
      {"name": "Emma’s Tacos", "website": "https://order.online/store/emma-s-tacos-23994675", "address": "918 West Blvd", "description": "Deep-fried tacos and quesabirria", "position": [-87.816295, 42.722321], "offset": [-7, 0], "photo": ["explore-emmas-tacos.jpg", "A platter of tacos at Emma’s Tacos"]},
      {"name": "La Taquiza Guadalajara", "website": "https://www.lataquizagdl.com/", "address": "2343 Mead St", "description": "Jalisco-style birria and al pastor", "position": [-87.792223, 42.700177], "offset": [-12, 14], "photo": ["explore-la-taquiza.jpg", "Al pastor tacos from La Taquiza Guadalajara"], "city": "Mount Pleasant"},
      {name: 'La Mexicana', website: 'https://la-mexicana.goto-restaurants.com/', address: '1336 State St', description: 'Mexican grocery and restaurant serving tacos', position: [-87.796732, 42.731629], offset: [22, 22]},
      {name: 'Taqueria Arandas', website: 'https://www.restaurantji.com/wi/racine/taqueria-arandas-/', address: '1501 Prospect St', description: 'Taqueria serving pastor, asada, and more', position: [-87.798772, 42.734159], offset: [19, -10]},
      {name: 'Taqueria Gran Morelos', website: 'https://taqueriagranmorelos.com/', address: '1141 N Memorial Dr', description: 'Taqueria with soft and crunchy tacos', position: [-87.800116, 42.735052], offset: [-21, -12]},
      {name: 'La Tapatía', website: 'https://restaurantguru.com/La-Tapatia-Racine', address: '1951 Mead St', description: 'Neighborhood spot for tacos and tamales', position: [-87.792475, 42.706805], offset: [0, -21]},
      {name: 'La Esquina Cantina', website: 'https://restaurantguru.com/La-Esquina-Cantina-Racine', address: '2005 Taylor Ave', description: 'Mexican cantina with tacos and drinks', position: [-87.810080, 42.705374]}
    ]
  },
  coffee: {
    center: [-80, 370],
    height: 230,
    minWidth: 277,
    regional: true,
    places: [
      {name: 'Hye Ground Cafe', website: 'https://racinedowntown.com/hye-ground-cafe/', address: '321 Main St', description: 'Sand-brewed Armenian coffee and pastries', position: [-87.783394, 42.730348], offset: [29, -29], icon: 'coffee'},
      {name: 'Divino Gelato Cafe', website: 'https://divinogelatocafe.com/', address: '245 Main St, Suite 105', description: 'Espresso and house-made gelato', position: [-87.783619, 42.731441], offset: [-27, -29], icon: 'coffee'},
      {name: 'Arrow Smoothies & Cafe', website: 'https://o.spoton.com/BL-40F9-8B26-C1B4', address: '424 Main St', description: 'Specialty coffee, smoothies, and açaí bowls', position: [-87.783271, 42.728981], offset: [29, 21], icon: 'coffee'},
      {name: 'Js On the Go', website: 'https://jsonthegowi.life/', address: '312 Sixth St', description: 'Specialty coffee and grab-and-go bites', position: [-87.784106, 42.726803], offset: [-27, 21], icon: 'coffee'},
      {name: 'Wilson’s Coffee & Tea', website: 'https://wilsonscoffee.com/', address: '3306 Washington Ave', description: 'Locally roasted coffee and a full espresso bar', position: [-87.818684, 42.718756], icon: 'coffee'},
      {name: 'The Inclusive Bean', website: 'https://www.theinclusivebean.org/', address: '1930 Albert St', description: 'Nonprofit coffee shop offering job training for people with disabilities', position: [-87.80550388, 42.73783312], icon: 'coffee'}
    ]
  },
  coffeeRegional: {
    center: [-408, 267],
    height: 760,
    minWidth: 820,
    regional: true,
    places: [
      {name: 'Mocha Lisa Coffeehouse', website: 'https://mochalisacoffeehouse.com/', address: '2825 4 1/2 Mile Rd', description: 'Farmhouse coffeehouse with espresso, pastries, and local art', position: [-87.81370028, 42.79187604], offset: [-34, -70], icon: 'coffee'},
      {name: 'Starbucks · Douglas Avenue', website: 'https://www.starbucks.com/store-locator/store/1030884', address: '4917 Douglas Ave', description: 'Pick up a cold brew or a hot latte next door to O&H on Douglas.', position: [-87.80815, 42.78384], offset: [55, 11], icon: 'coffee', photo: ['coffee-snowcap.jpg', 'A selection of seasonal Starbucks beverages']},
      {name: 'Starbucks · South Green Bay Road', website: 'https://www.starbucks.com/store-locator/store/10690', address: '2805 S Green Bay Rd', description: 'Stop for an espresso near Regency Mall at Green Bay Road and Timber Drive.', position: [-87.85315, 42.69876], offset: [53, 48], icon: 'coffee', photo: ['coffee-pastry.jpg', 'Danish and other pastries from the Starbucks menu']},
      {name: 'Starbucks · Washington Avenue', website: 'https://www.starbucks.com/store-locator/store/14280', address: '5658 Washington Ave, Unit 3', city: 'Mount Pleasant', description: 'Lattes, cold brew, and bakery bites near Highway 20 and Green Bay Road.', position: [-87.84844, 42.71959], offset: [90, -25], icon: 'coffee', photo: ['coffee-holiday.jpg', 'Three espresso drinks from the Starbucks holiday menu']},
      {name: 'Starbucks · Highway 20 & I-94', website: 'https://www.starbucks.com/store-locator/store/1027169', address: '13330 Washington Ave', city: 'Mount Pleasant', description: 'Grab a coffee for the road just east of the interstate.', position: [-87.94992, 42.72506], icon: 'coffee', photo: ['coffee-snowcap.jpg', 'Seasonal drinks from the Starbucks menu']},
      {name: 'Barnes & Noble Café', website: 'https://stores.barnesandnoble.com/store/2037', address: '2710 S Green Bay Rd', description: 'Pick out your next read, then settle in with a drink at the Southland Center bookstore café.', position: [-87.855644, 42.69995], offset: [-70, 50], icon: 'coffee', photo: ['coffee-bn.jpg', 'Strawberry drinks on the Barnes & Noble Café menu']},
      {name: 'O&H Danish Bakery · Highway 20', website: 'https://www.ohdanishbakery.com/locations/danish-bakery/racine-wi', address: '5910 Washington Ave', city: 'Mount Pleasant', description: 'Viking-inspired bakery with Danish kringle, coffee, and made-to-order sandwiches', position: [-87.851552, 42.719118], offset: [24, 47], icon: 'coffee', photo: ['hero-bakery-wide.jpg', 'Inside the O&H Danish Bakery on Highway 20']},
      {name: 'O&H Danish Bakery · Douglas Avenue', website: 'https://www.ohdanishbakery.com/locations/danish-bakery/douglas-ave', address: '4917 Douglas Ave', description: 'North Side bakery for kringle and pastries', position: [-87.808258, 42.783048], offset: [-75, 35], icon: 'coffee'},
      {name: 'Dunkin’ · Washington Avenue', website: 'https://www.dunkindonuts.com/locations/us/wi/racine/6026-washington-ave/store-341519/', address: '6026 Washington Ave', description: 'Pair a donut with an iced coffee on Highway 20.', position: [-87.854199, 42.71965], offset: [-78, -6], icon: 'coffee', photo: ['coffee-dd.jpg', 'Seasonal espresso drinks from Dunkin’']},
      {name: 'Dunkin’ · North Green Bay Road', website: 'https://www.dunkindonuts.com/locations/us/wi/mount-pleasant/1215-n-greenbay-rd/store-355410/', address: '1215 N Green Bay Rd', city: 'Mount Pleasant', description: 'A coffee and breakfast stop on the north end of Green Bay Road.', position: [-87.837923, 42.736505], offset: [-20, -34], icon: 'coffee', photo: ['coffee-dd.jpg', 'Seasonal espresso drinks from Dunkin’']},
      {name: 'Dunkin’ · Durand Avenue', website: 'https://www.dunkindonuts.com/locations/us/wi/sturtevant/9209-durand-avenue/store-353225/', address: '9209 Durand Ave, Unit 2', city: 'Sturtevant', description: 'A Sturtevant stop for hot coffee and a box of donuts to share.', position: [-87.897535, 42.697863], icon: 'coffee', photo: ['coffee-dd.jpg', 'Seasonal espresso drinks from Dunkin’']}
    ]
  },
  kringle: {
    center: [-166, 300],
    height: 590,
    minWidth: 350,
    regional: true,
    places: [
      {name: 'Bendtsen’s Bakery', website: 'https://bendtsensbakery.myshopify.com/', address: '3200 Washington Ave', description: 'Hand-formed Danish kringle since 1934', position: [-87.817448, 42.718761], icon: 'kringle'},
      {name: 'O&H Danish Bakery · Highway 20', website: 'https://www.ohdanishbakery.com/locations/danish-bakery/racine-wi', address: '5910 Washington Ave', city: 'Mount Pleasant', description: 'Viking-inspired bakery with Danish kringle, coffee, and made-to-order sandwiches', position: [-87.851552, 42.719118], icon: 'kringle', photo: ['hero-bakery-wide.jpg', 'Inside the O&H Danish Bakery on Highway 20']},
      {name: 'O&H Danish Bakery · Douglas Avenue', website: 'https://www.ohdanishbakery.com/locations/danish-bakery/douglas-ave', address: '4917 Douglas Ave', description: 'North Side bakery for kringle and pastries', position: [-87.808258, 42.783048], icon: 'kringle'},
      {name: 'O&H Danish Bakery · Durand Avenue', website: 'https://www.ohdanishbakery.com/locations/danish-bakery/durand-ave', address: '4006 Durand Ave', description: 'South Side bakery with kringle and a café', position: [-87.827322, 42.696918], icon: 'kringle'},
      {name: 'Main Street Bakery', website: 'https://racinedowntown.com/main-street-bakery/', address: '328 Main St', description: 'Downtown bakery for pastries and sweets', position: [-87.783529, 42.730234], offset: [1, 30], icon: 'kringle'},
      {name: 'Busias XOXO', website: 'https://www.busiasxoxo.com/', address: '210 Third St', description: 'Polish bakery for paczki and kolaczki', position: [-87.783698, 42.730679], offset: [-15, -34], icon: 'kringle'},
      {name: 'Lopez Bakery', website: 'https://www.lopezbakeryracine.com/', address: '1667 Douglas Ave', description: 'Mexican bakery for conchas, bolillos, and other pan dulce', position: [-87.7942055, 42.741791], icon: 'kringle', photo: ['explore-lopez-pastries.jpg', 'Colorful conchas and Mexican sweet breads at Lopez Bakery']}
    ]
  },
  gifts: {
    center: [-211, 310],
    height: 570,
    minWidth: 730,
    regional: true,
    places: [
      {name: 'Art Metals Studio', website: 'https://artmetals.studio/', address: '332 Main St', description: 'Browse handcrafted rings and pendants, or bring the goldsmiths an idea for a custom piece.', position: [-87.783661, 42.729606], icon: 'jewel', photo: ['explore-art-metals.jpg', 'A ring set with a clear center stone and two pink stones at Art Metals Studio']},
      {name: 'Lornacopia', website: 'https://lornacopia.com/', address: '310 6th St', description: 'Look through the vintage jewelry, boots, and handbags at this Sixth Street consignment boutique.', position: [-87.784414, 42.726867], offset: [-115, 166], icon: 'gift', photo: ['explore-lornacopia.jpg', 'Black leather boots with buckled straps at Lornacopia']},
      {name: 'Milaeger’s', website: 'https://www.milaegers.com/', address: '4838 Douglas Ave', description: 'Pick out a keepsake ornament or a gift for a gardener at the Douglas Avenue store, home to the Great Lakes Farmers Market.', position: [-87.809028, 42.780166], icon: 'gift', photo: ['explore-milaegers.jpg', 'A bakery stand at Milaeger’s Great Lakes Farmers Market']},
      {name: 'Rasmussen Diamonds', website: 'https://www.rasmussendiamonds.com/pages/racine', address: '6220 Washington Ave', city: 'Mount Pleasant', description: 'Browse diamond engagement rings and fine jewelry at a family-owned jeweler dating to 1900.', position: [-87.856573, 42.719591], icon: 'jewel', photo: ['explore-rasmussen.jpg', 'Wood-framed jewelry cases in the Rasmussen Diamonds showroom']},
      {name: 'School Days Antique Mall', website: 'https://visitracinecounty.com/directory/school-days-antique-mall/', address: '9500 Durand Ave', city: 'Sturtevant', description: 'Hunt for vintage signs, glassware, and collectibles in the classrooms of a former elementary school.', position: [-87.901383, 42.698417], icon: 'gift', photo: ['explore-school-days.jpg', 'Vintage signs and collectibles in a booth at School Days Antique Mall']},
      {name: 'Busias XOXO', website: 'https://www.busiasxoxo.com/', address: '210 Third St', description: 'Polish bakery and artisan gift shop', position: [-87.783698, 42.730679], offset: [-119, -49], icon: 'gift'},
      {name: 'Von Hasle Jewelers', website: 'https://vonhasle.com/', address: '245 Main St, Suite 101', description: 'Downtown jewelry shop', position: [-87.783619, 42.731441], offset: [-5, -121], icon: 'jewel'},
      {name: 'Plumb Gold & Plumb Silver', website: 'https://www.plumbgoldjewelry.com/', address: '322 Main St', description: 'Custom gold and silver jewelry', position: [-87.783544, 42.730307], offset: [113, -62], icon: 'jewel'},
      {name: 'Northern Lights Gallery & Boutique', website: 'https://thenorthernlightsgallery.com/pages/unique-gifts-in-racine', address: '423 Main St', description: 'Handmade jewelry, art, and gifts', position: [-87.783121, 42.729022], offset: [113, 58], icon: 'gift'},
      {name: 'Racine Art Museum Store', website: 'https://racineartmuseumstore.org/', address: '441 Main St', description: 'Museum shop for artist-made gifts', position: [-87.783076, 42.728804], offset: [-119, 64], icon: 'gift'},
      {name: 'Lakeview Pharmacy', website: 'https://lakeviewpharmacy.com/', address: '516 Monument Square', description: 'Neighborhood pharmacy with Wisconsin-made gifts', position: [-87.782815, 42.726765], offset: [0, 120], icon: 'gift'}
    ]
  },
  hotels: {
    center: [-345, 415],
    height: 270,
    minWidth: 890,
    regional: true,
    places: [
      {name: 'Hotel Verdant', website: 'https://www.hotelverdant.com/', address: '500 Main St', description: 'Boutique hotel on Monument Square', position: [-87.782829, 42.726831], offset: [-35, 70], icon: 'hotel'},
      {name: 'DoubleTree Racine Harbourwalk', website: 'https://www.hilton.com/en/hotels/racgldt-doubletree-racine-harbourwalk/', address: '223 Gaslight Circle', description: 'Waterfront hotel beside the marina', position: [-87.780102, 42.731573], offset: [-35, -45], icon: 'hotel'},
      {name: 'Home2 Suites by Hilton Racine', website: 'https://www.hilton.com/en/hotels/ztvacht-home2-suites-racine/', address: '1301 West Rd', city: 'Sturtevant', description: 'Room to settle in, with in-suite kitchens, hot breakfast, and an indoor pool', position: [-87.914682, 42.720034], icon: 'hotel', photo: ['stay-home2.jpg', 'Two-queen guest suite at Home2 Suites by Hilton Racine']},
      {name: 'Holiday Inn Express & Suites Racine', website: 'https://www.ihg.com/holidayinnexpress/hotels/us/en/sturtevant/ztvst/hoteldetail', address: '13317 Hospitality Ct', city: 'Mount Pleasant', description: 'An easy I-94 base with hot breakfast, an indoor pool, and a fitness center', position: [-87.950854, 42.722557], icon: 'hotel', photo: ['stay-holiday-inn.jpg', 'Guest room at Holiday Inn Express & Suites Racine']},
      {name: 'Staybridge Suites Racine Mount Pleasant', website: 'https://www.ihg.com/staybridge/hotels/us/en/racine/racwa/hoteldetail', address: '7430 Washington Ave', city: 'Mount Pleasant', description: 'Spacious suites, breakfast, an indoor pool, and a welcoming lobby for longer stays', position: [-87.8741013, 42.7206595], offset: [-70, -65], icon: 'hotel', photo: ['stay-staybridge.jpg', 'Lobby lounge at Staybridge Suites Racine Mount Pleasant']},
      {name: 'Comfort Inn Mount Pleasant Racine', website: 'https://www.choicehotels.com/wi373', address: '1150 Oakes Rd', city: 'Mount Pleasant', description: 'A comfortable home base with hot breakfast, a fitness center, and free parking', position: [-87.870444, 42.720854], offset: [0, 65], icon: 'hotel', photo: ['stay-comfort.jpg', 'Guest room with blue feature wall at Comfort Inn Mount Pleasant Racine']},
      {name: 'Fairfield Inn & Suites Mount Pleasant', website: 'https://www.marriott.com/en-us/hotels/mkerf-fairfield-inn-and-suites-mount-pleasant-wi/overview/', address: '7111 Washington Ave', city: 'Mount Pleasant', description: 'Renovated rooms across from Case High School, with hot breakfast and an indoor pool', position: [-87.86921, 42.71796], offset: [80, -20], icon: 'hotel', photo: ['stay-fairfield.jpg', 'Renovated king guest room at Fairfield Inn & Suites Mount Pleasant']},
      {name: 'Spa Verdant', website: 'https://www.hotelverdant.com/spa-verdant', address: '512 Main St', description: 'Nordic-inspired spa with massage, facials, and thermal bathing', position: [-87.782818, 42.726781], offset: [55, 5], icon: 'spa'}
    ]
  },
  onTheGo: {
    center: [-475, 425],
    height: 340,
    minWidth: 620,
    regional: true,
    places: [
      {name: 'Kwik Trip · Spring Street', website: 'https://www.kwiktrip.com/locator/store?id=134', address: '4924 Spring St', city: 'Mount Pleasant', description: 'Fuel, coffee, bakery treats, and everyday travel essentials', position: [-87.83962, 42.73764], offset: [-20, -18], icon: 'fuel', photo: ['on-the-go-kwik-coffee.jpg', 'Iced coffee from Kwik Trip']},
      {name: 'Kwik Trip · Washington Avenue', website: 'https://www.kwiktrip.com/locator/store?id=580', address: '6801 Washington Ave', city: 'Mount Pleasant', description: 'Refuel and grab a hot bite on Highway 20', position: [-87.86418, 42.71927], offset: [15, 21], icon: 'fuel', photo: ['on-the-go-kwik-burger.jpg', 'A burger from Kwik Trip']},
      {name: 'Kwik Trip · Durand Avenue', website: 'https://www.kwiktrip.com/locator/store?id=395', address: '7155 Durand Ave', city: 'Mount Pleasant', description: 'A handy stop for fuel, snacks, and something to sip', position: [-87.86972, 42.69667], icon: 'fuel', photo: ['on-the-go-kwik-coffee.jpg', 'Iced coffee from Kwik Trip']},
      {name: 'Kwik Trip · Sturtevant', website: 'https://www.kwiktrip.com/locator/store?id=1041', address: '10500 Durand Ave', city: 'Sturtevant', description: 'Coffee, hot food, and fuel before the next leg of your trip', position: [-87.91564, 42.69888], icon: 'fuel', photo: ['on-the-go-kwik-burger.jpg', 'A burger from Kwik Trip']},
      {name: 'Kwik Trip · I-94 Frontage Road', website: 'https://www.kwiktrip.com/locator/store?id=686', address: '944 SE Frontage Rd', city: 'Mount Pleasant', description: 'An easy interstate stop for fuel, food, and road-trip supplies', position: [-87.95194, 42.72389], icon: 'fuel', photo: ['on-the-go-kwik-coffee.jpg', 'Iced coffee from Kwik Trip']},
      {name: 'Willkomm’s Mobil / Rocket Wash · Spring Street', website: 'https://www.rocketwashwi.com/locations/#racine', address: '4733 Spring St', city: 'Mount Pleasant', description: 'A Willkomm family stop for an express car wash and free vacuums', position: [-87.836626, 42.736689], offset: [22, 16], icon: 'wash', photo: ['rocket-photo.jpg', 'A car moving through a Rocket Wash tunnel']},
      {name: 'Willkomm’s Mobil / Rocket Wash · Washington Avenue', website: 'https://www.rocketwashwi.com/locations/#mountpleasant', address: '6840 Washington Ave', city: 'Mount Pleasant', description: 'Freshen up your ride at this Willkomm family car wash on Highway 20', position: [-87.86502, 42.72022], offset: [-18, -18], icon: 'wash', photo: ['rocket-photo.jpg', 'A car moving through a Rocket Wash tunnel']}
    ]
  },
  wineBeer: {
    center: [-145, 400],
    height: 430,
    minWidth: 355,
    regional: true,
    places: [
      {name: 'Carriage House Liquor Co.', website: 'https://carriagepub.com/', address: '220 State St', description: 'Browse craft beer, wine, and spirits, or pause at the tasting bar', position: [-87.784055, 42.731708], offset: [-22, 14], icon: 'bottle', photo: ['carriage-house-market.jpg', 'Carriage House Liquor Co. displaying local drinks and goods at a market']},
      {name: 'Uncorkt', website: 'https://uncorkt.com/', address: '240 Main St', description: 'Find a new favorite wine or craft beer in this downtown bottle shop', position: [-87.783873, 42.731908], offset: [24, -18], icon: 'bottle', photo: ['shop-uncorkt.jpg', 'Craft beer bottles at Uncorkt']},
      {name: 'Timer’s Beverage Center', website: 'https://timersracine.com/', address: '3800 Northwestern Ave', description: 'An independent shop for beer, wine, spirits, and party supplies', position: [-87.825531, 42.752432], icon: 'bottle', photo: ['timers-products.jpg', 'A spirits display at Timer’s Beverage Center']},
      {name: 'Woodman’s Beverage Center', website: 'https://www.woodmans-food.com/store-locations/racine/', address: '5430 Durand Ave', description: 'Explore the dedicated liquor store for beer, wine, and spirits', position: [-87.844644, 42.697211], icon: 'bottle', photo: ['shop-woodmans.jpg', 'The entrance to Woodman’s Racine store']}
    ]
  },
  rochester: {
    center: [-15, 0],
    origin: [-88.2003, 42.7357],
    zoom: 1.22,
    height: 245,
    minWidth: 355,
    illustration: "side-map-rochester.svg?v=ab4fd0f1c62b",
    idea: "Start with coffee by the Fox River, then take a country drive to Di Paolo Farm & Mercantile.",
    places: [
      {"name": "DW Coffee", "website": "https://www.dwcoffeeshop.com/", "address": "201 W Main St", "city": "Rochester", "description": "Start with an espresso and a bite at this downtown café.", "position": [-88.2253809, 42.7412109], "offset": [-25, -25], "icon": "coffee", "photo": ["side-dw.jpg", "Coffee and a pastry from DW Coffee"]},
      {"name": "Fox & Fork", "website": "https://foxandfork.com/", "address": "203 W Main St", "city": "Rochester", "description": "Browse antiques and candles, then see what’s pouring at the wine bar.", "position": [-88.2254075, 42.7412107], "offset": [29, -25], "icon": "gift", "photo": ["side-fox.jpg", "Antiques and home goods inside Fox & Fork"]},
      {"name": "Chances Food & Spirits", "website": "https://www.chancesfood.com/", "address": "205 W Main St", "city": "Rochester", "description": "Settle into a historic tavern for dinner or a Friday fish fry.", "position": [-88.2254341, 42.7412104], "offset": [-25, 29], "icon": "food", "photo": ["side-chances.jpg", "Lunch at Chances Food & Spirits"]},
      {"name": "New to You", "website": "https://localvintagestores.com/wisconsin/rochester/store/new-to-you/", "address": "200 W Main St", "city": "Rochester", "description": "Dig through the consignment racks for a one-of-a-kind find.", "position": [-88.2253831, 42.7413255], "offset": [29, 29], "icon": "gift", "photo": ["side-new.jpg", "Jewelry and accessories inside New to You"]},
      {"name": "Di Paolo Farm & Mercantile", "website": "https://www.facebook.com/people/Di-Paolo-Farm-Mercantile/61560361352816/", "address": "27229 Rowntree Rd", "city": "Burlington", "description": "Take the country road to this farm shop for candles and gifts during its seasonal open houses.", "position": [-88.17523558, 42.73078204], "icon": "gift", "photo": ["side-di-paolo.jpg", "Stone silo beside the entrance to Di Paolo Farm & Mercantile"]}
    ],
    ideaPhoto: "side-fox.jpg"
  },
  'union-grove': {
    center: [0, 0],
    origin: [-88.0519, 42.6871],
    zoom: 20,
    height: 200,
    minWidth: 180,
    illustration: "side-map-union-grove.svg",
    idea: "One block of Main Street takes you from a scratch-made cinnamon roll to a pint at Tailwinds.",
    ideaPhoto: "side-union-grove-taproom.jpg",
    places: [
      {"name": "Tailwinds Brewing Company", "website": "https://tailwindsbrewing.com/", "address": "1035 Main St", "city": "Union Grove", "description": "Pick a house ale and a specialty sandwich in this aviation-themed taproom.", "position": [-88.05165741, 42.68664055], "offset": [18, 5], "icon": "pub", "photo": ["side-union-grove-taproom.jpg", "The taproom at Tailwinds Brewing Company"]},
      {"name": "Baking Bird", "website": "https://rcedc.org/baking-bird-soars-with-rcedc-support/", "address": "1013 Main St", "city": "Union Grove", "description": "Look for the birdhouses, then head to the counter for a cinnamon roll or a cake pop for the road.", "position": [-88.05164274, 42.68733399], "offset": [28, 15], "icon": "kringle", "photo": ["side-baking-bird.jpg", "Pastries and coffee at Baking Bird"]},
      {"name": "Just Brew It", "website": "https://www.justbrewitcoffeehouse.org/", "address": "1007 Main St", "city": "Union Grove", "description": "Grab a latte and browse the local artwork while the baristas pull your shot.", "position": [-88.05162958, 42.68759542], "offset": [10, -12], "icon": "coffee", "photo": ["side-just-brew-it.jpg", "Iced coffee in front of local artwork at Just Brew It"]},
      {"name": "Mulberry’s Pancakes & Café", "website": "https://mulberryscafe.com/", "address": "1036 Main St", "city": "Union Grove", "description": "Come hungry for a stack of fruit pancakes across the street from the brewery.", "position": [-88.05213744, 42.68660174], "offset": [-17, 4], "icon": "food", "photo": ["side-mulberrys.jpg", "Banana split pancakes at Mulberry’s"]},
      {"name": "Pine Acres General Store", "website": "https://pineacrespopcorn.com/", "address": "1002 Main St", "city": "Union Grove", "description": "Browse the gifts and look for a jar of Wisconsin honey to take home.", "position": [-88.05218312, 42.68741261], "offset": [-14, 0], "icon": "gift", "photo": ["side-pine-acres.jpg", "Bags of popcorn on the shelves at Pine Acres General Store"]}
    ]
  },
  waterford: {
    center: [0, 0],
    origin: [-88.2123, 42.7635],
    zoom: 4.2,
    height: 210,
    minWidth: 175,
    illustration: "side-map-waterford.svg",
    idea: "Spend an afternoon by the Fox River, from coffee and custard to a Main Street cocktail.",
    places: [
      {"name": "Café 213", "website": "https://www.restaurantji.com/wi/waterford/cafe-213-/", "address": "213 E Main St", "city": "Waterford", "description": "Ease into the morning with coffee and a diner breakfast.", "position": [-88.2126365, 42.7628293], "offset": [-14, 36], "icon": "coffee", "photo": ["side-cafe.jpg", "Baked goods at Café 213"]},
      {"name": "Waterford Stillhouse", "website": "https://waterfordstillhouse.com/", "address": "228 E Main St", "city": "Waterford", "description": "Try a bourbon cocktail in the Main Street tasting room.", "position": [-88.2124745, 42.7629451], "offset": [-6, -24], "icon": "pub", "photo": ["side-still.jpg", "Cocktails at Waterford Stillhouse"]},
      {"name": "Doc’s on the Fox", "website": "https://waterfordwwmd.com/dock-and-eat-", "address": "232 N Milwaukee St", "city": "Waterford", "description": "Pull up a seat overlooking the Fox River for a bite and a drink.", "position": [-88.2093431, 42.7661136], "offset": [0, 0], "icon": "food", "photo": ["side-doc.jpg", "Fox River views from Doc’s patio"]},
      {"name": "Noble Brothers Creamery", "website": "https://www.noblebrotherswi.com/waterford-creamery", "address": "309 W Main St", "city": "Waterford", "description": "Make time for a swirl of frozen custard.", "position": [-88.2151388, 42.7633817], "offset": [0, 0], "icon": "kringle", "photo": ["side-noble.jpg", "Frozen custard at Noble Brothers Creamery"]},
      {"name": "Second Street Stuff", "website": "https://www.waterfordareachamberofcommerce.com/shopping-4/shopping", "address": "107 N Second St", "city": "Waterford", "description": "Hunt for vintage treasures and Wisconsin-made gifts across two floors.", "position": [-88.2116034, 42.762998], "offset": [28, 12], "icon": "gift", "photo": ["side-second.jpg", "Second Street Stuff’s blue-and-white antique shop"]},
      {"name": "Ten Club Park & Riverwalk", "website": "https://www.waterfordwi.gov/510/Ten-Club-Park", "address": "100 S First St", "city": "Waterford", "description": "Stretch your legs along the Fox River, or pause on the bank to watch the water.", "position": [-88.2131075, 42.761804], "offset": [-18, 9], "icon": "park", "photo": ["side-ten-club.jpg", "Winter skating at Ten Club Park beside the Fox River"]}
    ],
    ideaPhoto: "side-still.jpg"
  },
  burlington: {
    center: [0, 0],
    origin: [-88.2766, 42.6803],
    zoom: 5.2,
    height: 220,
    minWidth: 182,
    illustration: "side-map-burlington.svg",
    idea: "Work your way through downtown one bakery stop, burger, or small-batch beer at a time.",
    places: [
      {"name": "The Coffee House at Chestnut & Pine", "website": "https://www.burlingtoncoffeehouse.com/", "address": "492 N Pine St", "city": "Burlington", "description": "Grab a latte and a pastry at the corner of Chestnut and Pine.", "position": [-88.2763104, 42.6800292], "offset": [23, 19], "icon": "coffee", "photo": ["side-coffee.jpg", "A scone at The Coffee House at Chestnut & Pine"]},
      {"name": "Low Daily", "website": "https://www.lowdailybeer.com/", "address": "700 N Pine St", "city": "Burlington", "description": "Pick a fresh pour from this small brewery’s rotating tap list.", "position": [-88.2769766, 42.6809131], "offset": [-16, -28], "icon": "pub", "photo": ["side-low.jpg", "A flight of beers at Low Daily"]},
      {"name": "The Runaway Micropub & Nanobrewery", "website": "https://www.runawayburlington.com/", "address": "109 E Chestnut St", "city": "Burlington", "description": "Try a small-batch beer in a downtown micropub.", "position": [-88.2774151, 42.6800797], "offset": [-33, -6], "icon": "pub", "photo": ["side-run.jpg", "Beer in a Runaway Micropub glass"]},
      {"name": "Fred’s World’s Best Burgers", "website": "https://www.freds-burgers.com/", "address": "596 N Pine St", "city": "Burlington", "description": "Test the name for yourself with a burger and a side of fries.", "position": [-88.2767977, 42.6808363], "offset": [19, -27], "icon": "food", "photo": ["side-fred.jpg", "Burgers from Fred’s"]},
      {"name": "Archives Bar & Grill", "website": "https://www.archivesbarandgrill.com/", "address": "356 N Pine St", "city": "Burlington", "description": "Come for scratch-made pub food and stay for a round of shuffleboard.", "position": [-88.2760959, 42.6797047], "offset": [0, 37], "icon": "food", "photo": ["side-archive.jpg", "Burger from Archives Bar & Grill"]},
      {"name": "Blackbird Bakery", "website": "https://blackbirdbakeryburlington.com/", "address": "256 E Chestnut St, Suite A", "city": "Burlington", "description": "Go early and pick something sweet from the bakery case.", "position": [-88.2758104, 42.6803479], "offset": [35, -14], "icon": "kringle", "photo": ["side-black.jpg", "Pastry case at Blackbird Bakery"]},
      {"name": "Hansen’s Ice Cream Parlor", "website": "https://www.hansensicecreamparlor.com/", "address": "129 E Chestnut St", "city": "Burlington", "description": "Choose a scoop, then browse the popcorn and candy.", "position": [-88.2772339, 42.6799923], "offset": [-29, 29], "icon": "kringle", "photo": ["side-hansen.jpg", "Ice cream sundae at Hansen’s"]},
      {"name": "Campaign Plus", "website": "https://www.campaignplus.gg/", "address": "208 E Chestnut St", "city": "Burlington", "description": "Browse trading cards and tabletop games, or ask what’s playing.", "position": [-88.2763047, 42.6801751], "offset": [48, 20], "icon": "gift", "photo": ["side-campaign.jpg", "Trading cards in play at Campaign Plus"]}
    ],
    ideaPhoto: "side-low.jpg"
  }
};

const glyphs = {
  fuel: 'M4 21V4h10v17M3 21h12M6 7h6v5H6zM14 10h2l3 3v5a2 2 0 0 0 4 0v-7l-4-4M20 8v4h3',
  wash: 'M4 18h16v-6l-2-4H6l-2 4v6Zm0-6h16M6 18v3m12-3v3M7 15h1m8 0h1M4 3v2m8-4v3m8-1v2',
  bottle: 'M9 2h6v4l3 4v11H6V10l3-4V2Zm0 4h6M6 12h12M9 15h6v3H9z',
  art: 'M3 4h18v16H3zM4 17l5-6 4 4 3-3 4 4M16.5 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  stage: 'M3 4h18v15H3zM9 4c0 6-3 9-6 10m12-10c0 6 3 9 6 10M8 22h8',
  light: 'M7 21h10l-3-12h-4L7 21Zm3-12V5h4v4m-5-4 3-3 3 3M3 5l3 2m12 0 3-2',
  building: 'M3 20h18M5 20V9h14v11M3 9h18M7 9V5h10v4m-9 4h2m4 0h2m-8 4h2m4 0h2',
  anchor: 'M12 7v14m-4-9h8M4 14c0 4 4 7 8 7s8-3 8-7M14 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  fish: 'M15 12c-3-4-7-4-11 0 4 4 8 4 11 0l5-4v8l-5-4ZM8 12h.01',
  tent: 'M2 20h20M4 20 12 4l8 16M9 20l3-7 3 7M10.5 7l4-3',
  park: 'M12 21v-5m-6 0 6-13 6 13Z',
  paw: 'M8 13c-2 2-4 4-3 6s4 1 7 0c3 1 6 2 7 0s-1-4-3-6c-2-2-6-2-8 0ZM4 8h.01m5-3h.01m6 0h.01m5 3h.01',
  wave: 'M2 9c3 0 3-3 5-3s3 3 5 3 3-3 5-3 3 3 5 3M2 16c3 0 3-3 5-3s3 3 5 3 3-3 5-3 3 3 5 3',
  pub: 'M5 4h14l-7 9-7-9Zm7 9v7m-4 0h8M7 7h10',
  spa: 'M12 20c-5 0-8-3-9-7 4 0 6 1 9 5 3-4 5-5 9-5-1 4-4 7-9 7Zm0-2c-3-3-4-6 0-11 4 5 3 8 0 11Z',
  hotel: 'M3 19V6m0 9h18m0 4v-7a2 2 0 0 0-2-2h-7v5M5 10h5v5H5z',
  food: 'M5 3v5a3 3 0 0 0 6 0V3M8 3v18M18 21V3c-3 2-4 6-4 9h4',
  gift: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13m0-13H8a2.5 2.5 0 1 1 2.4-3.2L12 8Zm0 0h4a2.5 2.5 0 1 0-2.4-3.2L12 8Z',
  jewel: 'M3 9l4-5h10l4 5-9 11L3 9Zm0 0h18m-13 0 4 11 4-11',
  paddle: 'M4 20 20 4M4 20l-2-2 4-4 2 2-4 4Zm16-16 2 2-4 4-2-2 4-4Z',
  skate: 'M3 11c1 3 3 4 6 4h6c3 0 5-1 6-4M8 18h.01m8 0h.01',
  coffee: 'M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 1h2a2 2 0 0 1 0 4h-2M3 21h16M8 3v2m5-2v2',
  kringle: 'M12 5c6 0 10 3 10 7s-4 7-10 7S2 16 2 12s4-7 10-7Zm0 4c-3 0-6 1-6 3s3 3 6 3 6-1 6-3-3-3-6-3Z',
  taco: 'M3 17a9 9 0 0 1 18 0v2H3zM7 13h.01m5-2h.01m5 2h.01M8 16h.01m7 0h.01'
};

function icon(type) {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[type]}"/></svg>`;
}

const canvas = document.getElementById('landmarks-map');
const list = document.getElementById('map-stops');
const directions = document.getElementById('map-directions');
const mapCategory = document.getElementById('map-category');
const [previousMap, nextMap] = document.querySelectorAll('#map-controls button');
const viewport = canvas.querySelector('.shore-viewport');
const shore = canvas.querySelector('.shore-chart');
const caption = canvas.querySelector('.shore-caption');
const selections = {};
const scale = 520 / .093;
const longitudeScale = scale * Math.cos(42.75 * Math.PI / 180);
let mode;

function layoutChart() {
  const {center: [centerX, centerY], height: minHeight = 285, minWidth = 245} = maps[mode];
  const {clientWidth, clientHeight} = viewport;
  if (!clientWidth || !clientHeight) return;
  const height = Math.max(minHeight, minWidth * clientHeight / clientWidth);
  const width = height * clientWidth / clientHeight;
  const left = centerX - width / 2;
  let top = centerY - height / 2;
  if (maps[mode].regional) {
    const mapImage = shore.querySelector('.shore-geography image');
    const north = mapImage.y.baseVal.value;
    const south = north + mapImage.height.baseVal.value;
    // Tall phone layouts can otherwise show empty space beyond the shoreline artwork.
    top = Math.max(north, Math.min(top, south - height));
  }
  shore.querySelector('svg').setAttribute('viewBox', `${left} ${top} ${width} ${height}`);
  shore.querySelectorAll('.shore-pin').forEach(pin => {
    pin.style.left = (Number(pin.dataset.x) - left) / width * 100 + '%';
    pin.style.top = (Number(pin.dataset.y) - top) / height * 100 + '%';
  });
}

function select(index) {
  selections[mode] = index;
  const {places} = maps[mode];
  const place = places[index];
  const address = place.address + ', ' + (place.city ?? 'Racine') + ', WI';
  for (const container of [shore, list]) {
    container.querySelectorAll('button').forEach((button, i) =>
      button.setAttribute('aria-pressed', String(i === index)));
  }
  caption.innerHTML = `<span class="shore-caption-glyph">${icon(place.icon || 'taco')}</span><div><strong>${place.name}</strong><span>${address}</span><p>${place.description}</p></div>`;
  const route = new URL('https://www.google.com/maps/dir/');
  route.searchParams.set('api', '1');
  route.searchParams.set('destination', place.name + ', ' + address);
  route.searchParams.set('dir_action', 'navigate');
  directions.href = route.href;
  directions.setAttribute('aria-label', 'Directions to ' + place.name);
}

function showMap(next) {
  mode = next;
  const {places, origin = [-87.778, 42.794], zoom = 1, illustration} = maps[mode];
  const [originLng, originLat] = origin;
  mapCategory.value = mode;
  previousMap.disabled = mapCategory.selectedIndex === 0;
  nextMap.disabled = mapCategory.selectedIndex === mapCategory.options.length - 1;
  const projected = places.map(({position: [lng, lat], offset: [dx, dy] = [0, 0]}) => {
    const x = (lng - originLng) * longitudeScale * zoom;
    const y = (originLat - lat) * scale * zoom;
    return {x, y, px: x + dx, py: y + dy};
  });
  const leaders = projected.map(({x, y, px, py}) => x === px && y === py ? '' :
    `<path d="M${x} ${y} L${px} ${py}"/><circle cx="${x}" cy="${y}" r="2"/>`).join('');
  const geography = illustration
    ? `<image href="assets/${illustration}" x="-430" y="-230" width="860" height="460"/>`
    : maps[mode].regional
      ? '<image href="assets/shore-geography-regional.svg" x="-1240" y="-452.9" width="2299.3" height="1297.2"/>'
      : '<image href="assets/shore-geography.svg" x="-747.3" y="-22.4" width="1494.5" height="564.7"/>';
  const labels = illustration ? '' : `
    <g class="shore-water-label"><text x="72" y="420" transform="rotate(-69 72 420)">Lake Michigan</text></g>
    <g class="shore-place-label"><text x="-102" y="373">RACINE</text></g>`;
  shore.innerHTML = `<svg class="shore-geography" aria-hidden="true">
    ${geography}${labels}
    <g class="shore-leaders">${leaders}</g>
  </svg><div class="shore-north" aria-hidden="true"><i></i>N</div>`;
  document.getElementById('side-map-credit').hidden = !illustration;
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
    pin.innerHTML = glyph;
    pin.addEventListener('click', () => select(index));
    shore.append(pin);

    const row = document.createElement('li');
    const stop = document.createElement('button');
    stop.type = 'button';
    stop.innerHTML = `<span class="shore-stop-icon">${glyph}</span><span>${place.name}</span>`;
    stop.addEventListener('click', () => select(index));
    row.append(stop);
    list.append(row);
  });
  layoutChart();
  select(selections[mode] ?? 0);
  if (exploreCategory.value !== mode) {
    exploreCategory.value = mode;
    exploreCategory.dispatchEvent(new Event('change'));
  }
}

const explorePhotos = {
  'Hye Ground Cafe': ['explore-hye.jpg', 'Inside Hye Ground Cafe in downtown Racine'],
  'Divino Gelato Cafe': ['explore-divino.jpg', 'Gelato case at Divino Gelato Cafe'],
  'Wilson’s Coffee & Tea': ['explore-wilson.jpg', 'Inside Wilson’s Coffee & Tea'],
  'Racine Heritage Museum': ['hero-heritage-exterior.webp', 'Racine Heritage Museum entrance'],
  'Racine Art Museum': ['explore-ram.jpg', 'Racine Art Museum downtown'],
  'Wustum Museum of Fine Arts': ['explore-wustum.jpg', 'Racine Art Museum’s Wustum campus'],
  'Racine Theatre Guild': ['explore-theatre-guild.jpg', 'Racine Theatre Guild exterior'],
  'Sixth Street Theatre': ['explore-sixth-street.jpg', 'Seating inside Sixth Street Theatre'],
  'Stitched Quilt Shop': ['explore-stitched.jpg', 'Quilting fabric from Stitched Quilt Shop'],
  'Busias XOXO': ["shop-busias-pastries.jpg", "Jam-filled pączki from Busias XOXO"],
  'Plumb Gold & Plumb Silver': ["explore-plumb-feature.jpg", "Blue Dream drop earrings from Plumb Gold and Plumb Silver"],
  'Hot Shop Glass': ['shop-glass.jpg', 'Hand-blown glass at Hot Shop Glass'],
  'Spectrum School of the Arts': ['deko.jpg', 'Historic buildings at The DeKoven Center'],
  'Spa Verdant': ['explore-spa-verdant.jpg', 'Massage table featured by Spa Verdant'],
  'Hotel Verdant': ['stay-verdant.jpg', 'Lobby at Hotel Verdant'],
  'DoubleTree Racine Harbourwalk': ['stay-hilton.jpg', 'DoubleTree Racine Harbourwalk behind boats in the marina'],
  'Racine Harbor · Reefpoint Marina': ['hero-lookout-hd.webp', 'Reefpoint Marina from Harbor Park'],
  'Frank Lloyd Wright · SC Johnson': ['hero-wright-hd.webp', 'Frank Lloyd Wright’s Johnson Wax Headquarters'],
  'North Beach': ['beach.jpg', 'A stroll along North Beach'],
  'Wind Point Lighthouse': ['light.jpg', 'Aerial view of Wind Point Lighthouse'],
  "Festival Hall": ["explore-festival.jpg", "Festival Hall exterior"],
  "Racine Zoo": ["explore-zoo.jpg", "Entrance to the Racine Zoo"],
  "Samuel Myers Park": ["explore-myers.jpg", "Coastal boardwalk at Samuel Myers Park"],
  "River Bend Nature Center": ["explore-riverbend.jpg", "Woodland boardwalk at River Bend Nature Center"],
  "Colonial Park": ["explore-colonial.jpg", "Root River Pathway entrance at Colonial Park"],
  "Root River Steelhead Facility": ["explore-steelhead.jpg", "Fish viewing at the Root River Steelhead Facility"],
  "Island Park": ["explore-island.jpg", "Picnic pavilion at Island Park"],
  "Pike River Pathway — Old Spring Street Trailhead": ["explore-pike-select.jpg", "Bridge and trail on the Pike River Pathway"],
  "Campus Park": ["explore-campus.jpg", "Splash pad at Campus Park"],
  "Root River Kayak Launch": ["explore-kayak.jpg", "Root River REC sign by the public launch on Sixth Street"],
  "Smolenski Park": ["explore-smolenski.jpg", "Woodland trail at Smolenski Park"],
  "Sanders Park": ["explore-sanders.jpg", "Campground at Sanders Park"],
  "Pershing Skate Park": ["explore-skate.jpg", "Ramps at Pershing Skate Park"],
  "Sanders Campground": ["explore-sanders.jpg", "Campsite at Sanders Campground"],
  "Yogi Bear’s Jellystone Park": ["explore-jellystone.jpg", "Cabins at Jellystone Park in Caledonia"],
  "Cliffside Park Campground": ["explore-cliffside.jpg", "Campsite at Cliffside Park Campground"],
  "Arrow Smoothies & Cafe": ["explore-arrow.jpg", "Bowls from Arrow Smoothies & Cafe"],
  "Js On the Go": ["explore-js.jpg", "Inside J’s On the Go"],
  "The Inclusive Bean": ["explore-inclusive-counter.jpg", "Pastry case and espresso counter at The Inclusive Bean"],
  "Mocha Lisa Coffeehouse": ["explore-mocha-latte.jpg", "Heart-shaped latte art at Mocha Lisa Coffeehouse"],
  "Bendtsen’s Bakery": ["explore-bendtsen-pastries.jpg", "Powdered kringles at Bendtsen’s Bakery"],
  "O&H Danish Bakery · Douglas Avenue": ["explore-oh-douglas-pastries.jpg", "Sliced pecan kringle from O&H Danish Bakery"],
  "O&H Danish Bakery · Durand Avenue": ["explore-oh-durand-pastries.jpg", "Raspberry kringle from O&H Danish Bakery"],
  "Main Street Bakery": ["explore-main-bakery-pastries.jpg", "Berry pastries at Main Street Bakery"],
  "Von Hasle Jewelers": ["explore-von-hasle-feature.jpg", "Circular pendant on display at Von Hasle Jewelers"],
  "Northern Lights Gallery & Boutique": ["explore-northern-lights-feature.jpg", "Artwork, lamps, and display shelves inside Northern Lights Gallery"],
  "Racine Art Museum Store": ["explore-ram-store.jpg", "Inside the Racine Art Museum Store"],
  "Lakeview Pharmacy": ["explore-lakeview.jpg", "Lakeview Pharmacy storefront on Monument Square"],
  'Littleport Brewing': ["explore-littleport-select.jpg", "A flight of beers at Littleport Brewing"],
  'Marci’s on Main': ['explore-marcis.jpg', 'A cocktail at Marci’s on Main'],
  'Pepi’s Pub & Grill': ["explore-pepis-select.jpg", "Italian beef bomber at Pepi’s Pub & Grill"],
  'Eave': ['explore-eave.jpg', 'Outdoor seating at Eave’s rooftop lounge'],
  'Evelyn’s Club Main': ["explore-evelyns-cocktail.jpg", "Loaded Bloody Mary in a skull glass at Evelyn’s Club Main"],
  'Wildfire Social': ["explore-wildfire-dish.jpg", "Tomahawk pork shank at Wildfire Social"],
  'Franksville Craft Beer Garden': ['explore-franksville-beer.jpg', 'Outdoor seating at Franksville Craft Beer Garden'],
  'Boiler Room': ['explore-boiler-room.jpg', 'Beer at the Boiler Room with a pool table behind it'],
  'Buckets Pub 2nd Round': ['explore-buckets-pub.jpg', 'Burger from Buckets Pub 2nd Round'],
  'Kayla’s': ['explore-kaylas-bloody-mary.jpg', 'Loaded Bloody Mary at Kayla’s'],
  'Suds & Grub': ['explore-suds-grub.jpg', 'Burger and fries at Suds & Grub'],
  'Oh Dennis! Saloon & Charcoal House': ['explore-oh-dennis-ribs.jpg', 'Barbecue ribs and grilled toast at Oh Dennis!'],
  'Angry Brothers Pub': ["explore-angry-brothers-select.jpg", "Cheesesteak and fries at Angry Brothers Pub"],
  'Mosquito Inn': ['explore-mosquito-inn.jpg', 'Inside Mosquito Inn'],
  'Pub on Wisconsin': ['explore-pub-on-wisconsin.jpg', 'Bloody Mary and beer chaser at Pub on Wisconsin'],
  'The Void': ['explore-void-interior.jpg', 'Bar and seating inside The Void'],
  'The Ivanhoe Pub & Eatery': ['explore-ivanhoe-interior.jpg', 'Bar and pool table inside The Ivanhoe'],
  'The Beacon Tavern and Grill': ["explore-beacon-select.jpg", "Sandwich and fries at The Beacon Tavern and Grill"],
  'Olde MKE Pub': ["explore-olde-mke-select.jpg", "Patio at Olde MKE Pub"],
  'Ron’s Sports Bar': ["explore-rons-select.jpg", "Beer taps at Ron’s Sports Bar"],
  'Buca’s Bar & Grill': ["explore-bucas-select.jpg", "Burger and fries at Buca’s Bar & Grill"],
  'Chit Chaat': ["explore-chit-chaat-select.jpg", "Grilled chicken and rice at Chit Chaat"],
  'Olde Madrid': ["explore-olde-madrid-select.jpg", "Paella at Olde Madrid"],
  'Sticky Rice': ["explore-sticky-rice-select.jpg", "A plated Thai entrée at Sticky Rice"],
  'The New Cafe & Cantina': ['explore-new-cafe-food.jpg', 'Carnitas bowl at The New Cafe & Cantina'],
  'Red Onion Cafe': ['explore-red-onion.jpg', 'Inside Red Onion Cafe'],
  'Kewpee Sandwich Shop': ['explore-kewpee-dish.jpg', 'Cheeseburger, crinkle-cut fries, and root beer at Kewpee'],
  'Salute Italian Restaurant': ['explore-salute-dish.jpg', 'Pasta with red sauce and grated cheese at Salute'],
  'Joey’s Yardarm': ['explore-yardarm.jpg', 'Calamari at Joey’s Yardarm'],
  'Kouzena 220': ['explore-kouzena-dish.jpg', 'Gyro plate with cucumbers and olives at Kouzena 220'],
  'Wells Brothers': ['explore-wells-dish.jpg', 'Thin-crust pizza at Wells Brothers'],
  'Kabab & Grill': ['explore-kabab-dish.jpg', 'Grilled food with rice and vegetables at Kabab & Grill'],
  'Infusino’s Restaurant & Pizzeria': ['explore-infusinos.jpg', 'Pizza from Infusino’s Restaurant & Pizzeria'],
  'La Mexicana': ['explore-la-mexicana-food.jpg', 'Tacos at La Mexicana'],
  'Taqueria Arandas': ['explore-arandas-food.jpg', 'Tacos at Taqueria Arandas'],
  'Taqueria Gran Morelos': ['explore-gran-morelos.jpg', 'Food at Taqueria Gran Morelos'],
  'La Tapatía': ['explore-la-tapatia-food.jpg', 'Tacos with avocado at La Tapatía'],
  'La Esquina Cantina': ['explore-la-esquina-food.jpg', 'Tacos at La Esquina Cantina']
};
const exploreRail = document.getElementById('place-rail');
const exploreCategory = document.getElementById('explore-category');

function addIdea(category, title, intro, image, places) {
  const headingId = `idea-title-${category}`;
  document.getElementById('idea-rail').insertAdjacentHTML('beforeend', `
    <article class="idea-slide" aria-labelledby="${headingId}"${maps[category]?.idea ? " data-side-quest" : ""}>
      <img src="assets/${image}" alt="" loading="lazy">
      <div class="idea-overlay"><h3 id="${headingId}">${title}</h3><p>${intro}</p></div>
    </article>`);
  const recommendations = document.createElement('ul');
  recommendations.className = 'idea-list';
  recommendations.hidden = true;
  recommendations.setAttribute('aria-label', `${title} recommendations`);
  for (const place of places) {
    const mapLink = new URL('https://www.google.com/maps/search/');
    mapLink.searchParams.set('api', '1');
    mapLink.searchParams.set('query', `${place.name}, ${place.address}, ${place.city ?? 'Racine'}, WI`);
    recommendations.insertAdjacentHTML('beforeend', `
      <li><div><h4>${place.name}</h4><p class="idea-meta">${place.address}${maps[category]?.idea && place.city ? ` · ${place.city}` : ''}</p><p>${place.description}</p></div>
      <a class="arrow-link external" href="${mapLink.href}" aria-label="Map it: ${place.name}">Map it</a></li>`);
  }
  document.querySelector('.idea-recommendations').append(recommendations);
}

const downtownBars = maps.downtownBars.places;
const downtownFood = maps.downtownFood.places;
const regionalFood = maps.regionalFood.places;

addIdea('tacos', 'Tacos, Tacos, Tacos', 'Pick a favorite filling or order one of each.', 'explore-la-tapatia-food.jpg', [
  ...['Emma’s Tacos', 'La Taquiza Guadalajara', 'La Tapatía', 'Santa Fe Taqueria']
    .map(name => maps.tacos.places.find(place => place.name === name))
]);
addIdea('cocktails', 'Sip & Savor', 'Make an evening of it with a rooftop drink, a spritz, or a classic Old Fashioned.', 'explore-eave-cocktails.jpg', [
  {...regionalFood.find(place => place.name === 'Sebastian’s'), description: 'Try the single-barrel Old Fashioned with a Traverse City cherry.'},
  downtownBars.find(place => place.name === 'Eave'),
  downtownBars.find(place => place.name === 'Tulip Tavern')
]);
addIdea('breakfast', 'Rise and Shine', 'Make breakfast the plan, from chicken and waffles to pancakes and mimosa flights.', 'explore-maple.jpg', [
  {...regionalFood.find(place => place.name === 'Meli Café Pancake House'), description: 'Go sweet and savory with chicken and waffles.'},
  downtownFood.find(place => place.name === 'The Maple Table'),
  regionalFood.find(place => place.name === 'Blueberry Hilltop Cafe'),
  regionalFood.find(place => place.name === 'Douglas Avenue Diner'),
  {...regionalFood.find(place => place.name === 'Mrs. Rivers Bakery & Smokehouse Café'), description: 'Start your morning with smoked brisket, egg, and cheese tucked into a bagel.'}
]);

addIdea('bakeries', 'Somthin’ in the oven', 'Follow the smell of fresh bread and fill a box with conchas, Polish pastries, and Danish kringle.', 'explore-lopez-pastries.jpg', [
  ...['Lopez Bakery', 'Busias XOXO', 'Main Street Bakery', 'Bendtsen’s Bakery']
    .map(name => maps.kringle.places.find(place => place.name === name))
]);

for (const option of mapCategory.options) {
  const category = option.value;
  exploreCategory.add(option.cloneNode(true));

  const group = maps[category];
  group.places = shuffled(group.places);
  const {places, idea, ideaPhoto} = group;
  if (idea) addIdea(category, option.text, idea, ideaPhoto, places);
  for (const place of places) {
    const card = document.createElement('article');
    card.className = 'place-card explore-map-card';
    card.dataset.category = category;
    const photo = place.photo ?? explorePhotos[place.name];
    const heading = document.createElement('h3');
    heading.textContent = place.name;
    const feature = document.createElement('div');
    feature.className = 'shop-photo';
    const image = document.createElement('img');
    image.src = 'assets/' + photo[0];
    image.alt = photo[1];
    image.loading = 'lazy';
    feature.append(image, heading);
    card.append(feature);

    const address = document.createElement('p');
    address.className = 'place-type';
    address.textContent = place.address;
    const summary = document.createElement('p');
    summary.className = 'place-description';
    summary.textContent = place.description;
    const link = document.createElement('a');
    link.className = 'arrow-link external';
    link.href = place.website;
    link.textContent = 'Visit website';
    link.setAttribute('aria-label', 'Visit website for ' + place.name);
    const links = document.createElement('div');
    links.className = 'place-links';
    links.append(link);
    card.append(address, summary, links);
    exploreRail.append(card);
  }
}
exploreCategory.addEventListener('change', () => {
  if (exploreCategory.value !== mode) showMap(exploreCategory.value);
});
mapCategory.addEventListener('change', () => showMap(mapCategory.value));
previousMap.addEventListener('click', () => showMap(mapCategory.options[mapCategory.selectedIndex - 1].value));
nextMap.addEventListener('click', () => showMap(mapCategory.options[mapCategory.selectedIndex + 1].value));

const ideasRail = document.getElementById('idea-rail');
const ideasLists = document.querySelector('.idea-recommendations');
const orderedLists = [...ideasLists.children];
for (const list of orderedLists) {
  list.replaceChildren(...shuffled(list.children));
}
const ideas = shuffled([...ideasRail.children].map((slide, index) => ({
  slide,
  list: orderedLists[index]
})));

const isSideQuest = ({slide}) => slide.hasAttribute('data-side-quest');
const sideQuests = ideas.filter(isSideQuest);
const otherIdeas = ideas.filter(idea => !isSideQuest(idea));
const gaps = Array.from({length: otherIdeas.length + 1}, (_, index) => index);
const questsByGap = new Map();
for (const quest of sideQuests) {
  // One quest per gap keeps them apart while letting any idea lead.
  const gapIndex = Math.floor(Math.random() * gaps.length);
  const [gap] = gaps.splice(gapIndex, 1);
  questsByGap.set(gap, quest);
}

const orderedIdeas = otherIdeas.flatMap((idea, index) =>
  questsByGap.has(index) ? [questsByGap.get(index), idea] : [idea]);
if (questsByGap.has(otherIdeas.length)) orderedIdeas.push(questsByGap.get(otherIdeas.length));

orderedIdeas.forEach(({list}, index) => { list.hidden = index !== 0; });
ideasRail.replaceChildren(...orderedIdeas.map(({slide}) => slide));
ideasLists.replaceChildren(...orderedIdeas.map(({list}) => list));
ideasRail.scrollTo({left: 0, behavior: 'instant'});

new ResizeObserver(layoutChart).observe(viewport);
const startingCategories = ['downtownBars', 'downtownFood', 'coffee', 'gifts'];
const startingIndex = Math.floor(Math.random() * startingCategories.length);
showMap(startingCategories[startingIndex]);
exploreRail.dispatchEvent(new Event('explore-ready'));
