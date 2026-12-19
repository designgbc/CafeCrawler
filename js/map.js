// Shared map helpers (used by the home page and the full map page).
// Requires js/cafes.js to be loaded first.

const TORONTO_CENTRE = [43.6532, -79.3832];

// Create a map inside the element with the given id
function createMap(elementId, options = {}) {
  const map = L.map(elementId, options).setView(TORONTO_CENTRE, 13);

  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: "Tiles &copy; Esri"
  }).addTo(map);

  return map;
}

// Add one pin per cafe to a layer. Returns the pins by cafe name.
function addCafeMarkers(layer, cafeList) {
  const markers = {};
  cafeList.forEach((cafe) => {
    markers[cafe.name] = L.marker([cafe.lat, cafe.lng])
      .addTo(layer)
      .bindPopup(
        `<strong>${cafe.name}</strong><br>${cafe.rating} · ${cafe.distance}<br>` +
        `<a href="cafe-detail.html">View cafe</a>`
      );
  });
  return markers;
}

// Home page map (only runs if the page has #home-map)
const homeMapElement = document.getElementById("home-map");
if (homeMapElement) {
  const homeMap = createMap("home-map", { scrollWheelZoom: false });
  addCafeMarkers(L.layerGroup().addTo(homeMap), cafes);
}
