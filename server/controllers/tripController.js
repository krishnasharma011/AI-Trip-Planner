
import {
    getBudgetRecommendation,
    generateBasicItinerary,
} from "../utils/tripPlanner.js";

// Temporary in-memory storage.
// Step 9 will replace this with MongoDB + Mongoose.
let trips = [];

function calculateDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const startUTC = Date.UTC(
        start.getUTCFullYear(),
        start.getUTCMonth(),
        start.getUTCDate()
    );

    const endUTC = Date.UTC(
        end.getUTCFullYear(),
        end.getUTCMonth(),
        end.getUTCDate()
    );

    return Math.floor(
        (endUTC - startUTC) / (1000 * 60 * 60 * 24)
    ) + 1;
}

// 1. GET ALL TRIPS
export async function getAllTrips(req, res) {
    const { destination } = req.query;

    let result = trips;

    if (destination) {
        result = trips.filter((trip) =>
            trip.destination
                .toLowerCase()
                .includes(destination.toLowerCase())
        );
    }

    return res.status(200).json(result);
}

// 2. GET TRIP BY ID
export async function getTripById(req, res) {
    const trip = trips.find(
        (trip) => trip.id === req.params.id
    );

    if (!trip) {
        return res.status(404).json({
            message: "Trip not found",
        });
    }

    return res.status(200).json(trip);
}

// 3. CREATE TRIP
export async function createTrip(req, res) {
    const {
        destination,
        startLocation,
        startDate,
        endDate,
        travelers,
        totalBudget,
        preference = "Relaxed",
    } = req.body;

    const days = calculateDays(startDate, endDate);

    const newTrip = {
        id: String(Date.now()),
        destination: destination.trim(),
        startLocation: startLocation.trim(),
        startDate,
        endDate,
        travelers: Number(travelers),
        totalBudget: Number(totalBudget),
        preference: preference.trim(),
        days,
    };

    newTrip.budgetRecommendation =
        getBudgetRecommendation(newTrip);

    newTrip.itinerary =
        generateBasicItinerary(newTrip);

    trips.unshift(newTrip);

    return res.status(201).json(newTrip);
}

// 4. UPDATE TRIP
export async function updateTrip(req, res) {
    const index = trips.findIndex(
        (trip) => trip.id === req.params.id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Trip not found",
        });
    }

    const {
        destination,
        startLocation,
        startDate,
        endDate,
        travelers,
        totalBudget,
        preference = "Relaxed",
    } = req.body;

    const days = calculateDays(startDate, endDate);

    const updatedTrip = {
        id: trips[index].id,
        destination: destination.trim(),
        startLocation: startLocation.trim(),
        startDate,
        endDate,
        travelers: Number(travelers),
        totalBudget: Number(totalBudget),
        preference: preference.trim(),
        days,
    };

    updatedTrip.budgetRecommendation =
        getBudgetRecommendation(updatedTrip);

    updatedTrip.itinerary =
        generateBasicItinerary(updatedTrip);

    trips[index] = updatedTrip;

    return res.status(200).json(updatedTrip);
}

// 5. DELETE TRIP
export async function deleteTrip(req, res) {
    const trip = trips.find(
        (trip) => trip.id === req.params.id
    );

    if (!trip) {
        return res.status(404).json({
            message: "Trip not found",
        });
    }

    trips = trips.filter(
        (trip) => trip.id !== req.params.id
    );

    return res.status(200).json({
        message: "Trip deleted successfully",
    });
}

// 6. GENERATE / REGENERATE ITINERARY
export async function generateTripItinerary(req, res) {
    const trip = trips.find(
        (trip) => trip.id === req.params.id
    );

    if (!trip) {
        return res.status(404).json({
            message: "Trip not found",
        });
    }

    if (req.body.preference !== undefined) {
        if (
            typeof req.body.preference !== "string" ||
            req.body.preference.trim() === ""
        ) {
            return res.status(400).json({
                message: "Preference must be a non-empty string",
            });
        }

        trip.preference = req.body.preference.trim();
    }

    trip.budgetRecommendation =
        getBudgetRecommendation(trip);

    trip.itinerary =
        generateBasicItinerary(trip);

    return res.status(200).json(trip);
}
