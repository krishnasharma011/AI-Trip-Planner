
export function getBudgetRecommendation(trip) {
    const budget = Number(trip.totalBudget);

    let category;

    if (budget < 1500) {
        category = "Budget";
    } else if (budget <= 4000) {
        category = "Standard";
    } else {
        category = "Luxury";
    }

    return {
        category,
        totalBudget: budget,
        breakdown: {
            accommodation: budget * 0.4,
            food: budget * 0.25,
            transport: budget * 0.2,
            activities: budget * 0.15,
        },
    };
}

export function generateBasicItinerary(trip) {
    const days = Number(trip.days);
    const preference = trip.preference || "Relaxed";
    const destination = trip.destination;

    const itinerary = [];

    for (let day = 1; day <= days; day++) {
        itinerary.push({
            day,
            title: `Day ${day} in ${destination}`,
            morning: `Explore ${destination}`,
            afternoon: `Enjoy ${preference} activities`,
            evening: `Relax and explore local places`,
        });
    }

    return itinerary;
}
