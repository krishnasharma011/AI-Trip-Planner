
import express from "express";

import {
    getAllTrips,
    getTripById,
    createTrip,
    updateTrip,
    deleteTrip,
    generateTripItinerary,
} from "../controllers/tripController.js";

import { validateTrip } from "../middleware/validateTrip.js";

const router = express.Router();

// GET /api/trips
router.get("/", getAllTrips);

// POST /api/trips
router.post("/", validateTrip, createTrip);

// GET /api/trips/:id
router.get("/:id", getTripById);

// PUT /api/trips/:id
router.put("/:id", validateTrip, updateTrip);

// DELETE /api/trips/:id
router.delete("/:id", deleteTrip);

// POST /api/trips/:id/itinerary
router.post("/:id/itinerary", generateTripItinerary);

export default router;
