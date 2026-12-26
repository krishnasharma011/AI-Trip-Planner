
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <span className="hero-badge">Smart Travel Planning</span>
                <h1>Plan Your Next Adventure</h1>

                <p>
                    Create personalized trips, generate structured day-wise
                    itineraries, track your budget breakdown, and organize every
                    journey in one place.
                </p>

                <div className="hero-buttons">
                    <Link to="/create" className="btn btn-primary">
                        + Plan a Trip
                    </Link>

                    <Link to="/dashboard" className="btn btn-outline">
                        View Dashboard
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2>Why Choose AI Trip Planner?</h2>

                <div className="feature-cards">
                    <div className="feature-card">
                        <span className="feature-icon" aria-hidden="true">01</span>
                        <h3>Day-Wise Itinerary</h3>
                        <p>
                            Generate structured daily activity schedules tailored
                            to your trip length and travel style.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon" aria-hidden="true">02</span>
                        <h3>Smart Budget Split</h3>
                        <p>
                            View per-person daily spending, tier classification,
                            and category-wise budget allocation instantly.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span className="feature-icon" aria-hidden="true">03</span>
                        <h3>Manage Trips Anywhere</h3>
                        <p>
                            Create, search, update, and persist your saved travel
                            plans smoothly across sessions.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default LandingPage;
