
/* ========================================
   1. INITIALIZE THE MAP
======================================== */

const map = L.map("mymap");

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);


/* ========================================
   2. PINNED LOCATIONS - 10 LOCATIONS
======================================== */

const locations = [

    {
        id: "1",
        name: "Northern Bukidnon State College",
        description: "Educational institution in Manolo Fortich, Bukidnon.",
        lat: 8.3601644,
        lng: 124.8683384,
        zoom: 18,
        type: "school"
    },

    {
        id: "2",
        name: "Jollibee Manolo Fortich",
        description: "Jollibee branch in Manolo Fortich, Bukidnon.",
        lat: 8.3674375,
        lng: 124.8654375,
        zoom: 18,
        type: "restaurant"
    },

    {
        id: "3",
        name: "Our Lady of Immaculate Conception Parish Church",
        description: "Parish church in Manolo Fortich, Bukidnon.",
        lat: 8.3685938884,
        lng: 124.8657909612,
        zoom: 18,
        type: "church"
    },

    {
        id: "4",
        name: "Dahilayan Adventure Park",
        description: "Tourist attraction in Dahilayan, Manolo Fortich.",
        lat: 8.205741,
        lng: 124.857369,
        zoom: 16,
        type: "tourist"
    },

    {
        id: "5",
        name: "Manolo Fortich Town Center",
        description: "Municipal center of Manolo Fortich, Bukidnon.",
        lat: 8.3675,
        lng: 124.8656,
        zoom: 16,
        type: "town"
    },

    {
        id: "6",
        name: "Barangay Dahilayan",
        description: "Mountain barangay in Manolo Fortich, Bukidnon.",
        lat: 8.2215,
        lng: 124.8490,
        zoom: 15,
        type: "barangay"
    },

    {
        id: "7",
        name: "Barangay Laturan",
        description: "Barangay in Manolo Fortich, Bukidnon.",
        lat: 8.326327,
        lng: 124.813614,
        zoom: 15,
        type: "barangay"
    },

    {
        id: "8",
        name: "Barangay Dicklum",
        description: "Barangay in Manolo Fortich, Bukidnon.",
        lat: 8.373050,
        lng: 124.850453,
        zoom: 15,
        type: "barangay"
    },

    {
        id: "9",
        name: "Barangay Maluko",
        description: "Barangay in Manolo Fortich, Bukidnon.",
        lat: 8.371603,
        lng: 124.955183,
        zoom: 15,
        type: "barangay"
    },

    {
        id: "10",
        name: "Barangay Sankanan",
        description: "Barangay in Manolo Fortich, Bukidnon.",
        lat: 8.314527,
        lng: 124.858988,
        zoom: 15,
        type: "barangay"
    }

];


/* ========================================
   3. CUSTOM MARKER ICONS
======================================== */

function createMarkerIcon(type) {

    const colors = {
        school: "#16a34a",
        restaurant: "#dc2626",
        church: "#2563eb",
        tourist: "#9333ea",
        town: "#ea580c",
        barangay: "#0d9488"
    };

    const color = colors[type] || "#64748b";

    return L.divIcon({

        className: "custom-marker-container",

        html: `<div class="custom-marker"
                    style="background-color: ${color};">
               </div>`,

        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]

    });

}


/* ========================================
   4. CREATE MAP MARKERS
======================================== */

const markers = [];

const locationDropdown =
    document.getElementById("locationDropdown");

locations.forEach(function(location) {

    const marker = L.marker(
        [location.lat, location.lng],
        {
            icon: createMarkerIcon(location.type)
        }
    ).addTo(map);

    const popupContent = `

        <div>

            <div class="popup-title">
                ${location.name}
            </div>

            <p>${location.description}</p>

            <small>
                Latitude: ${location.lat}<br>
                Longitude: ${location.lng}
            </small>

        </div>

    `;

    marker.bindPopup(popupContent);

    markers.push({
        marker: marker,
        location: location
    });

    const option = document.createElement("option");

    option.value = location.id;
    option.textContent = location.name;

    locationDropdown.appendChild(option);

});


/* ========================================
   5. DISPLAY ALL LOCATIONS
======================================== */

const locationBounds = L.latLngBounds(
    locations.map(function(location) {

        return [location.lat, location.lng];

    })
);

map.fitBounds(locationBounds, {
    padding: [40, 40],
    maxZoom: 13
});


/* ========================================
   6. FIND A LOCATION
======================================== */

function findLocation(locationId) {

    const selected = markers.find(function(item) {

        return item.location.id === locationId;

    });

    if (!selected) {
        return;
    }

    const lat = selected.location.lat;
    const lng = selected.location.lng;
    const zoom = selected.location.zoom;

    map.flyTo(
        [lat, lng],
        zoom,
        {
            animate: true,
            duration: 1.5
        }
    );

    selected.marker.openPopup();

}


/* ========================================
   7. LOCATION DROPDOWN
======================================== */

locationDropdown.addEventListener("change", function() {

    const locationId = this.value;

    if (locationId !== "") {

        findLocation(locationId);

    }

});


/* ========================================
   8. SEARCH PINNED LOCATIONS
======================================== */

const searchInput =
    document.getElementById("locationSearch");

const searchResults =
    document.getElementById("searchResults");

const clearSearch =
    document.getElementById("clearSearch");


searchInput.addEventListener("input", function() {

    const searchText = this.value.toLowerCase().trim();

    searchResults.innerHTML = "";

    if (searchText === "") {

        searchResults.style.display = "none";
        return;

    }

    const filteredLocations = markers.filter(function(item) {

        const name = item.location.name.toLowerCase();

        const description =
            item.location.description.toLowerCase();

        return (
            name.includes(searchText) ||
            description.includes(searchText)
        );

    });


    if (filteredLocations.length === 0) {

        const noResult = document.createElement("div");

        noResult.className = "no-results";
        noResult.textContent = "No pinned location found.";

        searchResults.appendChild(noResult);

        searchResults.style.display = "block";

        return;

    }


    filteredLocations.forEach(function(item) {

        const result = document.createElement("div");

        result.className = "search-result-item";

        result.textContent = item.location.name;

        result.addEventListener("click", function() {

            findLocation(item.location.id);

            locationDropdown.value = item.location.id;

            searchInput.value = item.location.name;

            searchResults.style.display = "none";

        });

        searchResults.appendChild(result);

    });

    searchResults.style.display = "block";

});


/* ========================================
   9. CLEAR SEARCH
======================================== */

clearSearch.addEventListener("click", function() {

    searchInput.value = "";

    searchResults.style.display = "none";

    searchResults.innerHTML = "";

    searchInput.focus();

});


/* ========================================
   10. HIDE SEARCH RESULTS
======================================== */

document.addEventListener("click", function(event) {

    if (!event.target.closest(".search-container")) {

        searchResults.style.display = "none";

    }

});


/* ========================================
   11. ZOOM OUT BUTTON
======================================== */

const zoomOutBtn =
    document.getElementById("zoomOutBtn");

zoomOutBtn.addEventListener("click", function() {

    map.zoomOut();

});


/* ========================================
   12. SHOW ALL LOCATIONS BUTTON
======================================== */

const showAllBtn =
    document.getElementById("showAllBtn");

showAllBtn.addEventListener("click", function() {

    map.fitBounds(locationBounds, {
        padding: [40, 40],
        maxZoom: 13
    });

    locationDropdown.value = "";

    searchInput.value = "";

    searchResults.innerHTML = "";

    searchResults.style.display = "none";

});


/* ========================================
   13. RESPONSIVE MAP
======================================== */

window.addEventListener("load", function() {

    map.invalidateSize();

});

window.addEventListener("resize", function() {

    map.invalidateSize();

});
