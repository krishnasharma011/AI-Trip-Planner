
function ItineraryList({ itinerary }) {
    return (
        <section className="itinerary-section">
            <h2>Day-Wise Itinerary</h2>

            <div className="itinerary-list">
                {itinerary.map((item) => (
                    <div
                        key={item.day}
                        className="itinerary-day"
                    >
                        <h3>
                            Day {item.day}: {item.title}
                        </h3>

                        <ul>
                            {item.activities.map((activity, index) => (
                                <li key={index}>
                                    {activity}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ItineraryList;
