function updateTripCount() {
    const count = document.querySelectorAll(".trip-card").length;
    document.querySelector("#trip-count").textContent = `${count} Trips`;
}

function createTripCard(trip) {
    const article = document.createElement("article");
    article.className = "trip-card";

    article.setAttribute("data-id", trip.id);
    article.setAttribute("data-days", trip.days);
    article.setAttribute("data-budget", trip.totalBudget);
    article.setAttribute("data-pref", trip.preference);

    const h2 = document.createElement("h2");
    h2.className = "trip-dest";
    h2.textContent = trip.destination;

    const p = document.createElement("p");
    p.className = "trip-meta";
    p.textContent = `${trip.days} Days • ₹${trip.totalBudget} • ${trip.preference}`;

    const cardActions = document.createElement("div");
    cardActions.className = "card-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "edit-btn";
    editBtn.textContent = "+₹2000 Budget";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    // View Plan Button
    const planBtn = document.createElement("button");
    planBtn.type = "button";
    planBtn.className = "plan-btn";
    planBtn.textContent = "View Plan";

    cardActions.append(editBtn, deleteBtn, planBtn);
    article.append(h2, p, cardActions);

    return article;
}

// Render Itinerary
function renderItinerary(destination, days, pref) {
    const title = document.querySelector("#itinerary-title");
    const list = document.querySelector("#itinerary-list");

    title.textContent = `${destination} — ${days}-Day ${pref} Plan`;

    list.replaceChildren();

    for (let day = 1; day <= days; day++) {
        const li = document.createElement("li");

        if (day === 1) {
            li.textContent = `Day ${day}: Arrival in ${destination} & local exploration`;
        } else if (day === days) {
            li.textContent = `Day ${day}: Souvenirs & departure`;
        } else {
            li.textContent = `Day ${day}: ${pref} sightseeing & food`;
        }

        list.append(li);
    }
}

// Form Submission
const form = document.querySelector("#trip-form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const destination = document.querySelector("#dest-input").value.trim();
    const days = Number(document.querySelector("#days-input").value);
    const budget = Number(document.querySelector("#budget-input").value);
    const preference = document.querySelector("#pref-input").value;

    const error = document.querySelector("#form-error");

    if (
        destination === "" ||
        days < 1 ||
        budget <= 0 ||
        !Number.isFinite(days) ||
        !Number.isFinite(budget)
    ) {
        error.textContent = "Please enter a valid destination, days, and budget.";
        return;
    }

    error.textContent = "";

    const trip = {
        id: Date.now(),
        destination: destination,
        days: days,
        totalBudget: budget,
        preference: preference
    };

    const card = createTripCard(trip);

    document.querySelector("#trips-grid").append(card);

    updateTripCount();

    form.reset();
});

// Event Delegation
const grid = document.querySelector("#trips-grid");

grid.addEventListener("click", (e) => {

    // Delete Trip
    if (e.target.classList.contains("delete-btn")) {
        const card = e.target.closest(".trip-card");

        card.remove();

        updateTripCount();
    }

    // Edit Budget
    if (e.target.classList.contains("edit-btn")) {
        const card = e.target.closest(".trip-card");

        let budget = Number(card.dataset.budget);
        budget += 2000;

        card.dataset.budget = budget;

        const days = card.dataset.days;
        const pref = card.dataset.pref || "General";

        card.querySelector(".trip-meta").textContent =
            `${days} Days • ₹${budget} • ${pref}`;
    }

    // View Plan
    if (e.target.classList.contains("plan-btn")) {
        const card = e.target.closest(".trip-card");

        const destination = card.querySelector(".trip-dest").textContent;
        const days = Number(card.dataset.days);
        const pref = card.dataset.pref;

        renderItinerary(destination, days, pref);
    }
});

// Search Trips
const searchInput = document.querySelector("#search-input");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".trip-card");

    cards.forEach((card) => {
        const destination = card.querySelector(".trip-dest")
            .textContent.toLowerCase();

        if (destination.includes(query)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});

// Initial Count
updateTripCount();
