
export function getBudgetRecommendation(trip) {
    if (
        !trip ||
        trip.travelers <= 0 ||
        trip.days <= 0 ||
        trip.totalBudget <= 0
    ) {
        return {
            tier: "N/A",
            perPersonPerDay: 0,
            breakdown: {
                Stay: 0,
                Food: 0,
                Transport: 0,
                Activities: 0
            },
            tip: "Please enter valid trip details."
        };
    }
    const perPersonPerDay = Math.round(
        trip.totalBudget / (trip.travelers * trip.days)
    );

    let tier;
    let tip;

    if (perPersonPerDay < 1500) {
        tier = "Budget";
        tip = "Choose affordable stays, local transport, and local food to save money.";
    } else if (perPersonPerDay <= 4000) {
        tier = "Standard";
        tip = "Balance comfortable accommodation with local experiences.";
    } else {
        tier = "Luxury";
        tip = "Enjoy premium stays and experiences while keeping some budget for unexpected expenses.";
    }

    const breakdown = {
        Stay: Math.round(trip.totalBudget * 0.40),
        Food: Math.round(trip.totalBudget * 0.25),
        Transport: Math.round(trip.totalBudget * 0.20),
        Activities: Math.round(trip.totalBudget * 0.15),
    };

    return {
        tier,
        perPersonPerDay,
        breakdown,
        tip,
    };
}

export function generateBasicItinerary(trip) {
    const itinerary = [];

    const activitiesByPreference = {
        Adventure: [
            "Explore adventure activities and outdoor attractions",
            "Enjoy trekking or a nature activity",
            "Visit a scenic viewpoint"
        ],

        Relaxed: [
            "Visit a peaceful local attraction",
            "Enjoy leisure time at a scenic place",
            "Relax and explore nearby cafes"
        ],

        Culture: [
            "Visit historical monuments",
            "Explore local museums and cultural sites",
            "Experience local traditions"
        ],

        Food: [
            "Explore famous local food spots",
            "Try regional cuisine",
            "Visit popular restaurants and street-food markets"
        ],

        "Budget-friendly": [
            "Explore free local attractions",
            "Use affordable local transport",
            "Visit local markets and budget-friendly places"
        ],
    };

    for (let day = 1; day <= trip.days; day++) {
        let title;
        let activities;

        if (trip.days === 1) {
            title = "One-Day Trip";

            activities = [
                `Travel from ${trip.startLocation} to ${trip.destination}`,
                "Explore local attractions",
                "Enjoy local food and sightseeing",
                "Shop for souvenirs",
                `Return to ${trip.startLocation}`
            ];
        } else if (day === 1) {
            title = "Arrival & Exploration";

            activities = [
                `Travel from ${trip.startLocation} to ${trip.destination}`,
                "Check in to your accommodation",
                "Enjoy an evening walk"
            ];
        } else if (day === trip.days) {
            title = "Departure & Wrap-up";

            activities = [
                "Enjoy a relaxed morning",
                "Shop for souvenirs",
                `Return to ${trip.startLocation}`
            ];
        } else {
            title = `Explore ${trip.destination}`;

            activities =
                activitiesByPreference[trip.preference] ||
                activitiesByPreference.Relaxed;
        }

        itinerary.push({
            day,
            title,
            activities
        });
    }

    return itinerary;
}
