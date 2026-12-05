const map = L.map("map").setView(
    [-26.2041, 28.0473],
    11
);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(map);

let currentRoute = null;
let stopMarkers = [];

function drawRoute(route) {
    if(currentRoute) {
        map.removeLayer(currentRoute);
    }

    stopMarkers.forEach(marker => {
        map.removeLayer(marker);
    });

    stopMarkers = [];

    currentRoute = L.polyline(
        route.coordinates, { color: "#2563eb", weight: 5 }
    ).addTo(map);
    
    route.coordinates.forEach((coord, index) => {
        const marker = L.marker(coord).addTo(map).bindPopup(route.stops[index]);
        stopMarkers.push(marker);
    });

    map.fitBounds(currentRoute.getBounds());
}