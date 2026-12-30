
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

import {
  getTrips,
  createTrip,
  updateTrip,
  deleteTrip,
  regenerateItinerary,
} from "./services/tripService";

function App() {
  const [trips, setTrips] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Effect 1: Load all trips from MongoDB once
  useEffect(() => {
    let isActive = true;

    async function loadTrips() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getTrips();

        if (isActive) {
          setTrips(data);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Could not load trips.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadTrips();

    return () => {
      isActive = false;
    };
  }, []);


  // Effect 2: Update browser title
  useEffect(() => {
    if (!isLoading) {
      document.title = `WanderPlan (${trips.length} Trips)`;
    }
  }, [trips, isLoading]);

  // Add a new trip through backend API
  async function handleAddTrip(newTrip) {
    try {
      setError("");

      const createdTrip = await createTrip(newTrip);

      setTrips((prevTrips) => [createdTrip, ...prevTrips]);

      return createdTrip;
    } catch (err) {
      setError(err.message || "Could not create trip.");
      throw err;
    }
  }

  // Delete a trip through backend API
  async function handleDeleteTrip(id) {
    try {
      setError("");

      await deleteTrip(id);

      setTrips((prevTrips) =>
        prevTrips.filter(
          (trip) => String(trip.id) !== String(id)
        )
      );
    } catch (err) {
      setError(err.message || "Could not delete trip.");
      throw err;
    }
  }

  // Update a trip through backend API
  async function handleUpdateTrip(updatedTrip) {
    try {
      setError("");

      const savedTrip = await updateTrip(
        updatedTrip.id,
        updatedTrip
      );

      setTrips((prevTrips) =>
        prevTrips.map((trip) =>
          String(trip.id) === String(savedTrip.id)
            ? savedTrip
            : trip
        )
      );

      return savedTrip;
    } catch (err) {
      setError(err.message || "Could not update trip.");
      throw err;
    }
  }

  // Regenerate itinerary through backend API
  async function handleRegenerateItinerary(id, preference) {
    try {
      setError("");

      const updatedTrip = await regenerateItinerary(
        id,
        preference
      );

      setTrips((prevTrips) =>
        prevTrips.map((trip) =>
          String(trip.id) === String(updatedTrip.id)
            ? updatedTrip
            : trip
        )
      );

      return updatedTrip;
    } catch (err) {
      setError(err.message || "Could not regenerate itinerary.");
      throw err;
    }
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <AppRoutes
          trips={trips}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onDeleteTrip={handleDeleteTrip}
          onAddTrip={handleAddTrip}
          onUpdateTrip={handleUpdateTrip}
          onRegenerateItinerary={handleRegenerateItinerary}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </>
  );
}

export default App;
