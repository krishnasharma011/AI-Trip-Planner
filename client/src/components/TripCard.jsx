
function TripCard({ destination, startLocation, days, totalBudget, preference }) {
    return (
        <article className="trip-card">
            <h3>{destination}</h3>

            <p>{startLocation} → {destination}</p>

            <p>
                {days} Days • ₹{totalBudget} • {preference}
            </p>
        </article>
    );
}

export default TripCard;
