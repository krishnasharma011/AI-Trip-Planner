
import { Link } from "react-router-dom";
import TripCard from "../components/TripCard";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";

function DashboardPage({
    trips,
    searchQuery,
    setSearchQuery,
    onDeleteTrip,
    isLoading,
    error,
}) {
    const filteredTrips = trips.filter((trip) =>
        trip.destination.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <section className="my-trips">
            <ErrorBox message={error} />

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
                                    onDelete={onDeleteTrip}
                                />
                            ))
                        ) : (
                            <p>
                                No trips found.{" "}
                                <Link to="/create">Plan your first trip</Link>
                            </p>
                        )}
                    </div>
                </>
            )}
        </section>
    );
}

export default DashboardPage;
