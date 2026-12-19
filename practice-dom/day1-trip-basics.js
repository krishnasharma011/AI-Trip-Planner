const trip = {
    destination: "Nainital",
    startLocation: "Mathura",
    days: 5,
    travelers: 6,
    totalBudget: 30000,
    preferences: ["A", "B", "C"],
    description: null
};

let perPersonPerDay = (trip.totalBudget / (trip.travelers * trip.days));
let budgetTier;
if (perPersonPerDay < 1500) {
    budgetTier = "Budget";
}
else if (perPersonPerDay <= 4000) {
    budgetTier = "Standard";
} else {
    budgetTier = "Luxury";
}
console.log(
    `trip to ${trip.destination} will cost around ${trip.totalBudget} and it will be a ${budgetTier} trip`
);