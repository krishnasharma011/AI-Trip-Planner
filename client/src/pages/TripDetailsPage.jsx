
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

import {
    getBudgetRecommendation,
    generateBasicItinerary,
} from "../utils/tripPlanner";

import ItineraryList from "../components/ItineraryList";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";

function TripDetailsPage({
    trips,
    onDeleteTrip,
    onRegenerateItinerary,
    isLoading,
    error,
}) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [isRegenerating, setIsRegenerating] = useState(false);
    const [regenerationError, setRegenerationError] = useState("");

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

    const budgetInfo =
        trip.budgetRecommendation || getBudgetRecommendation(trip);

    const itinerary =
        trip.itinerary || generateBasicItinerary(trip);

    async function handleDelete() {
        const confirmed = window.confirm(
            `Are you sure you want to delete your ${trip.destination} trip?`
        );

        if (confirmed) {
            try {
                await onDeleteTrip(trip.id);
                navigate("/dashboard");
            } catch {
                // Error is handled in App.jsx
            }
        }
    }

    async function handleRegenerateItinerary() {
        try {
            setIsRegenerating(true);
            setRegenerationError("");

            await onRegenerateItinerary(trip.id, trip.preference);
        } catch (err) {
            setRegenerationError(
                err.message || "Could not regenerate itinerary."
            );
        } finally {
            setIsRegenerating(false);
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
                        <strong>
                            {trip.startDate} → {trip.endDate}
                        </strong>
                    </div>

                    <div className="meta-pill">
                        <span>Duration</span>
                        <strong>
                            {trip.days} {trip.days === 1 ? "Day" : "Days"}
                        </strong>
                    </div>

                    <div className="meta-pill">
                        <span>Travelers</span>
                        <strong>{trip.travelers}</strong>
                    </div>

                    <div className="meta-pill">
                        <span>Total Budget</span>
                        <strong>
                            ₹{Number(trip.totalBudget).toLocaleString("en-IN")}
                        </strong>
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
                    <strong>
                        ₹{budgetInfo.perPersonPerDay.toLocaleString("en-IN")}
                    </strong>
                </p>

                <div className="budget-breakdown">
                    {Object.entries(budgetInfo.breakdown).map(
                        ([category, amount]) => (
                            <div key={category} className="budget-item">
                                <span>{category}</span>

                                <strong>
                                    ₹{Number(amount).toLocaleString("en-IN")}
                                </strong>
                            </div>
                        )
                    )}
                </div>

                <p className="budget-tip">
                    <strong>Recommendation:</strong> {budgetInfo.tip}
                </p>
            </div>

            <div className="itinerary-actions">
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleRegenerateItinerary}
                    disabled={isRegenerating}
                >
                    {isRegenerating
                        ? "Regenerating..."
                        : "Regenerate Itinerary"}
                </button>
            </div>

            {regenerationError && (
                <ErrorBox message={regenerationError} />
            )}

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
