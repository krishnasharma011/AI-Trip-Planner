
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

    return (
        <article className="trip-card">
            <h3>{destination}</h3>

            <p>
                {startLocation} → {destination}
            </p>

            <p>
                {days} Days • {travelers} Travelers • ₹{totalBudget} • {preference}
            </p>

            <p>
                {startDate} → {endDate}
            </p>

            {description && <p>{description}</p>}

            <Link
                to={`/trips/${id}`}
                className="details-link"
            >
                View Details
            </Link>

            <button onClick={() => onDelete(id)}>
                Delete Trip
            </button>
        </article>
    );
}

export default TripCard;
