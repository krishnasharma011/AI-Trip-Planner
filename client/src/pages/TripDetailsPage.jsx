
import { Link, useParams, useNavigate } from "react-router-dom";

import { getBudgetRecommendation, generateBasicItinerary } from "../utils/tripPlanner";
import ItineraryList from "../components/ItineraryList";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";

function TripDetailsPage({ trips, onDeleteTrip, isLoading, error }) {
    const { id } = useParams();
    const navigate = useNavigate();

    if (isLoading) {
        return <Loader message="Loading trip details..." />;
    }

    if (error) {
        return <ErrorBox message={error} />;
    }

    const trip = trips.find((t) => String(t.id) === id);

    if (!trip) {
        return (
            <section className="not-found-card">
                <h2>Trip not found</h2>
                <p>This trip may have been deleted or the link is invalid.</p>
                <Link to="/dashboard" className="btn btn-primary">
                    Back to Dashboard
                </Link>
            </section>
        );
    }

    const budgetInfo = getBudgetRecommendation(trip);
    const itinerary = generateBasicItinerary(trip);

    function handleDelete() {
        const confirmed = window.confirm(
            `Are you sure you want to delete your ${trip.destination} trip?`
        );

        if (confirmed) {
            onDeleteTrip(trip.id);
            navigate("/dashboard");
        }
    }

    return (
        <section className="trip-details-page">
            <div className="trip-details-header">
                <div className="details-title-row">
                    <div>
                        <span className="trip-badge">{trip.preference}</span>
                        <h1>{trip.destination} Trip</h1>
                        <p className="trip-route">
                            {trip.startLocation} → {trip.destination}
                        </p>
                    </div>

                    <Link to="/dashboard" className="back-link">
                        ← Back to Dashboard
                    </Link>
                </div>

                <div className="details-meta-grid">
                    <div className="meta-pill">
                        <span>Dates</span>
                        <strong>{trip.startDate} → {trip.endDate}</strong>
                    </div>
                    <div className="meta-pill">
                        <span>Duration</span>
                        <strong>{trip.days} {trip.days === 1 ? "Day" : "Days"}</strong>
                    </div>
                    <div className="meta-pill">
                        <span>Travelers</span>
                        <strong>{trip.travelers}</strong>
                    </div>
                    <div className="meta-pill">
                        <span>Total Budget</span>
                        <strong>₹{Number(trip.totalBudget).toLocaleString("en-IN")}</strong>
                    </div>
                </div>

                {trip.description && (
                    <p className="trip-description">{trip.description}</p>
                )}
            </div>

            <div className="budget-card">
                <h2>Budget Breakdown</h2>

                <div className="budget-tier">
                    <span>Recommended Budget Tier:</span>
                    <strong>{budgetInfo.tier}</strong>
                </div>

                <p className="per-person-cost">
                    Per Person / Per Day:{" "}
                    <strong>₹{budgetInfo.perPersonPerDay.toLocaleString("en-IN")}</strong>
                </p>

                <div className="budget-breakdown">
                    {Object.entries(budgetInfo.breakdown).map(
                        ([category, amount]) => (
                            <div
                                key={category}
                                className="budget-item"
                            >
                                <span>{category}</span>
                                <strong>₹{Number(amount).toLocaleString("en-IN")}</strong>
                            </div>
                        )
                    )}
                </div>

                <p className="budget-tip">
                    <strong>Recommendation:</strong> {budgetInfo.tip}
                </p>
            </div>

            <ItineraryList itinerary={itinerary} />

            <div className="trip-actions">
                <Link
                    to={`/trips/${trip.id}/edit`}
                    className="edit-trip-link"
                >
                    Edit Trip
                </Link>

                <button
                    type="button"
                    onClick={handleDelete}
                    className="delete-trip-btn"
                >
                    Delete Trip
                </button>

                <Link to="/dashboard" className="back-link">
                    Back to Dashboard
                </Link>
            </div>
        </section>
    );
}

export default TripDetailsPage;
