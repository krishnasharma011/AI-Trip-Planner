
const API_BASE = `${import.meta.env.VITE_API_URL || "http://localhost:5000"
    }/api/trips`;

// Normalize MongoDB's _id into frontend's id
function normalizeTrip(trip) {
    if (!trip || typeof trip !== "object") {
        return trip;
    }

    return {
        ...trip,
        id: trip._id || trip.id,
    };
}

// Common function for all API requests
async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed with status ${response.status}`
        );
    }

    return data;
}

// 1. GET ALL TRIPS
export async function getTrips(destination = "") {
    const query = destination.trim()
        ? `?destination=${encodeURIComponent(destination.trim())}`
        : "";

    const data = await request(`${API_BASE}${query}`);

    return data.map(normalizeTrip);
}

// 2. GET TRIP BY ID
export async function getTripById(id) {
    const data = await request(`${API_BASE}/${id}`);

    return normalizeTrip(data);
}

// 3. CREATE TRIP
export async function createTrip(tripData) {
    const data = await request(API_BASE, {
        method: "POST",
        body: JSON.stringify(tripData),
    });

    return normalizeTrip(data);
}

// 4. UPDATE TRIP
export async function updateTrip(id, tripData) {
    const data = await request(`${API_BASE}/${id}`, {
        method: "PUT",
        body: JSON.stringify(tripData),
    });

    return normalizeTrip(data);
}

// 5. DELETE TRIP
export async function deleteTrip(id) {
    return request(`${API_BASE}/${id}`, {
        method: "DELETE",
    });
}

// 6. REGENERATE ITINERARY
export async function regenerateItinerary(id, preference) {
    const data = await request(`${API_BASE}/${id}/itinerary`, {
        method: "POST",
        body: JSON.stringify({ preference }),
    });

    return normalizeTrip(data);
}
