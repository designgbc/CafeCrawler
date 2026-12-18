// Cafes to show on the map: name, latitude, longitude
const cafes = [
  { name: "Avenue Grid",       lat: 43.6532, lng: -79.3832 },
  { name: "Cafe Foret",        lat: 43.6629, lng: -79.3957 },
  { name: "Project Seoul",     lat: 43.6455, lng: -79.4003 },
  { name: "Black Wolf Coffee", lat: 43.6487, lng: -79.3716 },
  { name: "Dollop Coffee",     lat: 43.6577, lng: -79.4104 }
];

// Create the map, centred on downtown Toronto
const map = L.map("home-map", { scrollWheelZoom: false })
  .setView([43.6532, -79.3832], 13);

// Add the map tiles (the actual map picture)
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  maxZoom: 19,
  attribution: "Tiles &copy; Esri"
}).addTo(map);

// Add one pin per cafe, with a link to its page
cafes.forEach((cafe) => {
  L.marker([cafe.lat, cafe.lng])
    .addTo(map)
    .bindPopup(`<strong>${cafe.name}</strong><br><a href="cafe-detail.html">View cafe</a>`);
});