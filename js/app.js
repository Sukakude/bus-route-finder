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

    results.forEach(route => {
        html += `
            <div class="border rounded-lg p-4 mb-4">
                <h3 class="font-bold text-xl">${route.name}</h3>
                <p class="text-green-600 font-medium">Fare: R${route.fare}</p>
                <p class="text-slate-600 mt-2 mb-3">${route.stops.join(" -> ")}</p>
                <button class="bg-blue-600 text-white px-4 py-2 rounded" onclick="drawRoute(routes.find(r => r.id === ${route.id}))">View route</button>
            </div>
        `;
    });
    container.innerHTML = html;
}