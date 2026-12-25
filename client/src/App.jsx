
import { useState } from "react";
import Navbar from "./components/Navbar";
import TripCard from "./components/TripCard";

const initialTrips = [
  {
    id: 1,
    destination: "Goa",
    startLocation: "Delhi",
    days: 5,
    totalBudget: 20000,
    preference: "Beach"
  },
  {
    id: 2,
    destination: "Manali",
    startLocation: "Agra",
    days: 4,
    totalBudget: 15000,
    preference: "Mountains"
  },
  {
    id: 3,
    destination: "Jaipur",
    startLocation: "Agra",
    days: 3,
    totalBudget: 10000,
    preference: "Culture"
  }
];

function App() {
  const [trips, setTrips] = useState(initialTrips);
  const [searchQuery, setSearchQuery] = useState("");

  function handleDeleteTrip(id) {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  }

  const filteredTrips = trips.filter((trip) =>
    trip.destination
      .toLowerCase()
      .includes(searchQuery.toLowerCase().trim())
  );

  return (
    <>
      <Navbar />

      <main className="container">
        <input
          type="text"
          placeholder="Search destination..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <h2>My Trips ({filteredTrips.length})</h2>

        {filteredTrips.length === 0 ? (
          <p>No trips found.</p>
        ) : (
          filteredTrips.map((trip) => (
            <TripCard
              key={trip.id}
              trip={trip}
              onDelete={handleDeleteTrip}
            />
          ))
        )}
      </main>
    </>
  );
}

export default App;
