const searchBtn = document.querySelector("#search-btn");

searchBtn.addEventListener("click", searchRoutes);

function searchRoutes() {
    const from = document.querySelector("#from").value.trim().toLowerCase(); 
    const to = document.querySelector("#to").value.trim().toLowerCase(); 
    const matches = routes.filter(route => {
            return (
                route.from.toLowerCase().includes(from) && route.to.toLowerCase().includes(to)
            );
    });
    displaySearchResults(matches);
}

function displaySearchResults(results) {
    const container = document.querySelector("#results");

    if(results.length === 0) {
        container.innerHTML = `
            <h2 class="text-xl font-semibold mb-4">Avaible routes</h2>
            <p class="text-red-500">No routes found.</p>
        `;
        return;
    }

    let html = `
        <h2 class="text-xl font-semibold mb-4">Available routes</h2>
    `;

    const fastestTime = Math.min(
        ...results.map(route => {
            const distance = calculateDistance(route.coordinates);
            return calculateTravelTime(distance);
        })
    );

    results.forEach(route => {
        const distance = Number(calculateDistance(route.coordinates));
        const travelTime = calculateTravelTime(distance);
        
        let badge = "";

        if(travelTime === fastestTime) {
            badge += `
                <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Fastest
                </span>
            `;
        }
        
        html += `
            <div class="border rounded-lg p-4 mb-4">
                <div class="flex justify-between items-center mb-2">
                    <h3 class="font-bold text-lg">${route.name}</h3>
                    ${badge}
                </div>
                <p class="text-green-600 font-medium">Fare: R${route.fare}</p>
                <div class="flex gap-4 text-sm text-slate-600 mt-2 mb-4">
                    <span class="text-slate-600">${distance} km</span>
                    <span class="text-slate-600">${travelTime} min</span>
                    <span class="text-slate-600">${route.stops.length} stops</span>
                </div>
                <button class="bg-blue-600 text-white px-4 py-2 rounded" onclick="drawRoute(routes.find(r => r.id === ${route.id}))">View route</button>
            </div>
        `;
    });
    container.innerHTML = html;
}