const trips = [
    {
        id: 1,
        destination: "paris",
        days: 4,
        travelers: 5,
        totalBudget: 20000
    },

    {
        id: 2,
        destination: "hong-kong",
        days: 7,
        travelers: 4,
        totalBudget: 200000
    },

    {
        id: 3,
        destination: "switzerland",
        days: 15,
        travelers: 2,
        totalBudget: 100000
    }
]

const getCostPerDay = (trip) => Math.round(trip.totalBudget / trip.days);

const affordableTrips = trips.filter((trip) => trip.totalBudget <= 25000);

const idtwo = trips.find((trip) => trip.id === 2);

const tripSummaries = trips.map(
    (tr) => `${tr.destination} - ${tr.days} days (₹${getCostPerDay(tr)}/day)`
);

const combinedBudget = trips.reduce((sum, n) => sum + n.totalBudget, 0);

console.log("Affordable:", affordableTrips);
console.log("ID 2 Destination:", idtwo.destination);
console.log("Summaries:", tripSummaries);
console.log("Combined Budget:", combinedBudget);