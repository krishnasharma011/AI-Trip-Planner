import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import TripCard from "./components/TripCard";
import TripForm from "./components/TripForm";
import Loader from "./components/Loader";
import ErrorBox from "./components/ErrorBox";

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
          setTrips(JSON.parse(saved));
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

  function handleAddTrip(newTrip) {
    setTrips((prev) => [newTrip, ...prev]);
  }

  function handleDeleteTrip(id) {
    setTrips((prev) => prev.filter((trip) => trip.id !== id));
  }

  const filteredTrips = trips.filter((trip) =>
    trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <h1>Plan Your Next Adventure</h1>
          <p>Create and manage your personalized trips.</p>
        </section>

        <TripForm onAddTrip={handleAddTrip} />

        <ErrorBox message={error} />

        <section className="my-trips">
          <h2>My Trips ({trips.length})</h2>

          {isLoading ? (
            <Loader message="Loading your trips..." />
          ) : (
            <>
              <input
                type="text"
                placeholder="Search destination..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <div className="trip-list">
                {filteredTrips.length > 0 ? (
                  filteredTrips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      onDelete={handleDeleteTrip}
                    />
                  ))
                ) : (
                  <p>No trips found.</p>
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}

export default App;