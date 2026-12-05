function calculateDistance(coordinates) {
    let totalDistance = 0;

    for(let i = 0; i < coordinates.length - 1; i++) {
        const start = L.latLng(coordinates[i]);
        const end = L.latLng(coordinates[i + 1]);

        totalDistance += start.distanceTo(end);
    }

    return (totalDistance / 1000).toFixed(1);
}

function calculateTravelTime(distance) {
    // asumming the average speed for a bus is 35km/h
    const avgSpeed = 35;
    const timeInHours = distance / avgSpeed;
    const timeInMinutes = Math.round(timeInHours * 60);
    return timeInMinutes;
}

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