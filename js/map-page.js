// Full map page: filters, cafe list and "find me" button.
// Requires js/cafes.js and js/map.js to be loaded first.

const map = createMap("full-map");
const markerLayer = L.layerGroup().addTo(map);

const listElement = document.getElementById("map-cafe-list");
const statusElement = document.getElementById("map-status");
const filterButtons = document.querySelectorAll("[data-filter]");
const locateButton = document.getElementById("locate-btn");

let activeFilter = "all";
let markers = {};
let youAreHere = null;

function setStatus(message) {
  statusElement.textContent = message;
}

function getVisibleCafes() {
  if (activeFilter === "all") return cafes;
  return cafes.filter((cafe) => cafe.amenities.includes(activeFilter));
}

// Build the list under the map
function renderList(cafeList) {
  listElement.innerHTML = "";

  cafeList.forEach((cafe) => {
    const item = document.createElement("li");

    const showButton = document.createElement("button");
    showButton.type = "button";
    showButton.className = "cafe-row cafe-row--button";
    showButton.setAttribute("aria-label", `Show ${cafe.name} on the map`);

    const thumb = document.createElement("span");
    thumb.className = "cafe-thumb";
    if (cafe.image) thumb.style.backgroundImage = `url('${cafe.image}')`;

    const text = document.createElement("span");
    text.className = "cafe-row__text";
    const name = document.createElement("span");
    name.className = "cafe-row__name";
    name.textContent = cafe.name;
    const meta = document.createElement("span");
    meta.className = "cafe-row__meta";
    meta.textContent = `★ ${cafe.rating} · ${cafe.distance}`;
    text.append(name, meta);

    const action = document.createElement("span");
    action.className = "cafe-row__action";
    action.setAttribute("aria-hidden", "true");
    action.textContent = "📍";

    showButton.append(thumb, text, action);
    showButton.addEventListener("click", () => {
      map.setView([cafe.lat, cafe.lng], 16);
      markers[cafe.name].openPopup();
      document.getElementById("full-map").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    item.appendChild(showButton);
    listElement.appendChild(item);
  });
}

// Redraw pins and list for the active filter
function render() {
  const visible = getVisibleCafes();

  markerLayer.clearLayers();
  markers = addCafeMarkers(markerLayer, visible);
  renderList(visible);

  if (visible.length === 0) {
    setStatus("No cafes match this filter. Try another one.");
    return;
  }

  setStatus(`Showing ${visible.length} ${visible.length === 1 ? "cafe" : "cafes"}.`);
  map.fitBounds(visible.map((cafe) => [cafe.lat, cafe.lng]), { padding: [30, 30], maxZoom: 15 });
}

// Filter buttons
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));
    render();
  });
});

// "Find me" button
locateButton.addEventListener("click", () => {
  if (!navigator.geolocation) {
    setStatus("Location is not supported in this browser.");
    return;
  }

  setStatus("Finding your location…");

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const here = [position.coords.latitude, position.coords.longitude];
      if (youAreHere) youAreHere.remove();
      youAreHere = L.circleMarker(here, { radius: 8, color: "#1F2D2B", fillColor: "#AFCCC5", fillOpacity: 1 })
        .addTo(map)
        .bindPopup("You are here");
      map.setView(here, 14);
      setStatus("Showing your location.");
    },
    () => setStatus("We could not find your location. Check that location access is allowed."),
    { timeout: 10000 }
  );
});

render();