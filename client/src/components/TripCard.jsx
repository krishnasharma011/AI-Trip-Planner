function TripCard({ trip, onDelete }) {
    const { destination, startLocation, days, totalBudget, preference } = trip;

    return (
        <article className="trip-card">
            <h3>{destination}</h3>

            <p>{startLocation} → {destination}</p>

            <p>
                {days} Days • ₹{totalBudget} • {preference}
            </p>

            <button
                type="button"
                className="delete-btn"
                onClick={() => onDelete(trip.id)}
            >
                Delete
            </button>
        </article>
    );
}

export default TripCard;
