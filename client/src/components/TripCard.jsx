
import { Link } from "react-router-dom";

function TripCard({ trip, onDelete }) {
    const {
        id,
        destination,
        startLocation,
        days,
        travelers,
        totalBudget,
        preference,
        startDate,
        endDate,
        description
    } = trip;

    function handleDeleteClick() {
        const confirmed = window.confirm(
            `Are you sure you want to delete your ${destination} trip?`
        );

        if (confirmed) {
            onDelete(id);
        }
    }

    return (
        <article className="trip-card">
            <div className="trip-card-top">
                <h3>{destination}</h3>
                <span className="trip-badge">{preference}</span>
            </div>

            <p className="trip-route">
                {startLocation} → {destination}
            </p>

            <p className="trip-stats">
                {days} {days === 1 ? "Day" : "Days"} • {travelers}{" "}
                {travelers === 1 ? "Traveler" : "Travelers"} • ₹
                {Number(totalBudget).toLocaleString("en-IN")}
            </p>

            <p className="trip-dates">
                {startDate} → {endDate}
            </p>

            {description && (
                <p className="trip-description">{description}</p>
            )}

            <div className="trip-card-actions">
                <Link
                    to={`/trips/${id}`}
                    className="details-link"
                >
                    View Details
                </Link>

                <button
                    type="button"
                    onClick={handleDeleteClick}
                    className="delete-trip-btn"
                >
                    Delete Trip
                </button>
            </div>
        </article>
    );
}

export default TripCard;
