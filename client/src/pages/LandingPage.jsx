
import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <div className="landing-page">

            {/* Hero Section */}
            <section className="hero">
                <h1>Plan Your Next Adventure</h1>

                <p>
                    Create personalized trips, manage your itinerary,
                    and explore the world with ease.
                </p>

                <div className="hero-buttons">
                    <Link to="/create" className="btn">
                        Plan a Trip
                    </Link>

                    <Link to="/dashboard" className="btn">
                        View Dashboard
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <h2>Why Choose AI Trip Planner?</h2>

                <div className="feature-cards">

                    <div className="feature-card">
                        <h3>Day-Wise Itinerary</h3>
                        <p>
                            Organize your travel plans day by day.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Smart Budget Split</h3>
                        <p>
                            Manage your trip expenses efficiently.
                        </p>
                    </div>

                    <div className="feature-card">
                        <h3>Manage Trips Anywhere</h3>
                        <p>
                            Access and manage your trips with ease.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default LandingPage;
