
import { Link, useParams, useNavigate } from "react-router-dom";

import { getBudgetRecommendation, generateBasicItinerary } from "../utils/tripPlanner";
import ItineraryList from "../components/ItineraryList";

function TripDetailsPage({ trips, onDeleteTrip }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const trip = trips.find((t) => String(t.id) === id);

    if (!trip) {
        return (
            <section>
                <h2>Trip not found</h2>
                <Link to="/dashboard">Back to Dashboard</Link>
            </section>
        );
    }

    const budgetInfo = getBudgetRecommendation(trip);
    const itinerary = generateBasicItinerary(trip);

    function handleDelete() {
        onDeleteTrip(trip.id);
        navigate("/dashboard");
    }

    return (
        <section className="trip-details-page">
            <div className="trip-details-header">
                <h1>{trip.destination} Trip</h1>

                <p>
                    {trip.startLocation} → {trip.destination}
                </p>

                <p>
                    {trip.startDate} to {trip.endDate}
                </p>

                <p>Travelers: {trip.travelers}</p>

                <p>Duration: {trip.days} days</p>

                <p>Total Budget: ₹{trip.totalBudget}</p>

                <p>Preference: {trip.preference}</p>

                <p>{trip.description}</p>
            </div>

            <div className="budget-card">
                <h2>Budget Breakdown</h2>

                <div className="budget-tier">
                    <span>Recommended Budget Tier:</span>
                    <strong>{budgetInfo.tier}</strong>
                </div>

                <p>
                    Per Person / Per Day: ₹
                    {budgetInfo.perPersonPerDay}
                </p>

                <div className="budget-breakdown">
                    {Object.entries(budgetInfo.breakdown).map(
                        ([category, amount]) => (
                            <div
                                key={category}
                                className="budget-item"
                            >
                                <span>{category}</span>
                                <strong>₹{amount}</strong>
                            </div>
                        )
                    )}
                </div>

                <p className="budget-tip">
                    Tip: {budgetInfo.tip}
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

                <Link to="/dashboard">
                    Back to Dashboard
                </Link>
            </div>
        </section>
    );
}

export default TripDetailsPage;
