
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
    const trimmedQuery = searchQuery.trim().toLowerCase();

    const filteredTrips = trips.filter((trip) =>
        trip.destination.toLowerCase().includes(trimmedQuery)
    );

    const totalPlannedBudget = trips.reduce(
        (sum, trip) => sum + Number(trip.totalBudget || 0),
        0
    );

    const totalTravelDays = trips.reduce(
        (sum, trip) => sum + Number(trip.days || 0),
        0
    );

    return (
        <section className="my-trips">
            <ErrorBox message={error} />

            <div className="dashboard-header">
                <div>
                    <h2>My Trips ({trips.length})</h2>
                    <p className="page-subtitle">
                        Search, inspect, edit, or manage your saved travel plans.
                    </p>
                </div>

                <Link to="/create" className="btn btn-primary">
                    + New Trip
                </Link>
            </div>

            {isLoading ? (
                <Loader message="Loading your trips..." />
            ) : (
                <>
                    {trips.length > 0 && (
                        <div className="dashboard-stats">
                            <div className="stat-card">
                                <span>Saved Trips</span>
                                <strong>{trips.length}</strong>
                            </div>
                            <div className="stat-card">
                                <span>Total Planned Days</span>
                                <strong>{totalTravelDays} Days</strong>
                            </div>
                            <div className="stat-card">
                                <span>Combined Budget</span>
                                <strong>
                                    ₹{totalPlannedBudget.toLocaleString("en-IN")}
                                </strong>
                            </div>
                        </div>
                    )}

                    <div className="search-bar-row">
                        <input
                            type="text"
                            placeholder="Search destination (e.g. Goa, Manali)..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            aria-label="Search trips by destination"
                        />

                        {searchQuery && (
                            <button
                                type="button"
                                className="clear-search-btn"
                                onClick={() => setSearchQuery("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    {filteredTrips.length > 0 ? (
                        <div className="trip-list">
                            {filteredTrips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onDelete={onDeleteTrip}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>
                                {trips.length === 0
                                    ? "You haven't planned any trips yet."
                                    : `No trips match "${searchQuery.trim()}".`}
                            </p>

                            {trips.length === 0 ? (
                                <Link to="/create" className="btn btn-primary">
                                    Plan Your First Trip
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-outline-dark"
                                    onClick={() => setSearchQuery("")}
                                >
                                    Show All Trips
                                </button>
                            )}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default DashboardPage;
