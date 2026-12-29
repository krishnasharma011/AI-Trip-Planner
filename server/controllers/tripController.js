
import mongoose from "mongoose";
import Trip from "../models/Trip.js";

import {
    getBudgetRecommendation,
    generateBasicItinerary,
} from "../utils/tripPlanner.js";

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
export async function getAllTrips(req, res, next) {
    try {
        const { destination } = req.query;

        const filter = {};

        if (destination?.trim()) {
            filter.destination = {
                $regex: destination.trim(),
                $options: "i",
            };
        }

        const trips = await Trip.find(filter).sort({
            createdAt: -1,
        });

        return res.status(200).json(trips);
    } catch (error) {
        next(error);
    }
}

// 2. GET TRIP BY ID
export async function getTripById(req, res, next) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid trip ID",
            });
        }

        const trip = await Trip.findById(id);

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found",
            });
        }

        return res.status(200).json(trip);
    } catch (error) {
        next(error);
    }
}

// 3. CREATE TRIP
export async function createTrip(req, res, next) {
    try {
        const {
            destination,
            startLocation,
            startDate,
            endDate,
            travelers,
            totalBudget,
            preference = "Relaxed",
            description = "",
        } = req.body;

        const days = calculateDays(startDate, endDate);

        const newTrip = {
            destination: destination.trim(),
            startLocation: startLocation.trim(),
            startDate,
            endDate,
            travelers: Number(travelers),
            totalBudget: Number(totalBudget),
            preference: preference.trim(),
            description: description.trim(),
            days,
        };

        newTrip.budgetRecommendation =
            getBudgetRecommendation(newTrip);

        newTrip.itinerary =
            generateBasicItinerary(newTrip);

        const savedTrip = await Trip.create(newTrip);

        return res.status(201).json(savedTrip);
    } catch (error) {
        next(error);
    }
}

// 4. UPDATE TRIP
export async function updateTrip(req, res, next) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid trip ID",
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
            description = "",
        } = req.body;

        const days = calculateDays(startDate, endDate);

        const updatedTrip = {
            destination: destination.trim(),
            startLocation: startLocation.trim(),
            startDate,
            endDate,
            travelers: Number(travelers),
            totalBudget: Number(totalBudget),
            preference: preference.trim(),
            description: description.trim(),
            days,
        };

        updatedTrip.budgetRecommendation =
            getBudgetRecommendation(updatedTrip);

        updatedTrip.itinerary =
            generateBasicItinerary(updatedTrip);

        const trip = await Trip.findByIdAndUpdate(
            id,
            updatedTrip,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found",
            });
        }

        return res.status(200).json(trip);
    } catch (error) {
        next(error);
    }
}

// 5. DELETE TRIP
export async function deleteTrip(req, res, next) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid trip ID",
            });
        }

        const trip = await Trip.findByIdAndDelete(id);

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found",
            });
        }

        return res.status(200).json({
            message: "Trip deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}

// 6. GENERATE / REGENERATE ITINERARY
export async function generateTripItinerary(req, res, next) {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid trip ID",
            });
        }

        const trip = await Trip.findById(id);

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

        await trip.save();

        return res.status(200).json(trip);
    } catch (error) {
        next(error);
    }
}
