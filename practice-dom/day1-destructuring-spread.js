const trip = {
    id: 1,
    destination: "Leh",
    days: 6,
    totalBudget: 25000
};

const { destination, totalBudget } = trip;

console.log(`${destination} costs ₹${totalBudget}`);

const updatedTrip = {
    ...trip,
    totalBudget: 32000,
    tier: "Standard"
};

const trips = [trip];

const allTrips = [...trips, updatedTrip];

console.log("Original Trip:", trip);
console.log("Updated Trip:", updatedTrip);
console.log("All Trips:", allTrips);