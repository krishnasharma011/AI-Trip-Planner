
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

const initialTrips = [
  {
    id: 1,
    destination: "Goa",
    startLocation: "Agra",
    startDate: "2027-01-10",
    endDate: "2027-01-14",
    travelers: 2,
    totalBudget: 20000,
    preference: "Relaxed",
    description: "Beach vacation",
    days: 5
  },
  {
    id: 2,
    destination: "Manali",
    startLocation: "Delhi",
    startDate: "2027-02-10",
    endDate: "2027-02-14",
    travelers: 2,
    totalBudget: 30000,
    preference: "Adventure",
    description: "Mountain adventure",
    days: 5
  },
  {
    id: 3,
    destination: "Jaipur",
    startLocation: "Agra",
    startDate: "2027-03-01",
    endDate: "2027-03-03",
    travelers: 3,
    totalBudget: 15000,
    preference: "Culture",
    description: "Explore historical places",
    days: 3
  }
];

function App() {
  const [trips, setTrips] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Effect 1: Load trips from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem("wanderplan_trips");

        if (saved) {
          const parsedTrips = JSON.parse(saved);

          if (Array.isArray(parsedTrips)) {
            setTrips(parsedTrips);
          } else {
            setTrips(initialTrips);
          }
        } else {
          setTrips(initialTrips);
        }
      } catch {
        setError("Could not load saved trips.");
      } finally {
        setIsLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // Effect 2: Save trips and update browser title
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(
        "wanderplan_trips",
        JSON.stringify(trips)
      );

      document.title = `WanderPlan (${trips.length} Trips)`;
    }
  }, [trips, isLoading]);

  // Add a new trip
  function handleAddTrip(newTrip) {
    setTrips((prev) => [newTrip, ...prev]);
  }

  // Delete an existing trip
  function handleDeleteTrip(id) {
    setTrips((prev) =>
      prev.filter((trip) => String(trip.id) !== String(id))
    );
  }

  // Update an existing trip
  function handleUpdateTrip(updatedTrip) {
    setTrips((prevTrips) =>
      prevTrips.map((trip) =>
        String(trip.id) === String(updatedTrip.id)
          ? updatedTrip
          : trip
      )
    );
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
          isLoading={isLoading}
          error={error}
        />
      </main>
    </>
  );
}

export default App;
