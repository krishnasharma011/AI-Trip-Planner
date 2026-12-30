
import { Link, useNavigate } from "react-router-dom";
import TripForm from "../components/TripForm";

function CreateTripPage({ onAddTrip }) {
    const navigate = useNavigate();

    async function handleCreate(newTrip) {
        await onAddTrip(newTrip);
        navigate("/dashboard");
    }

    return (
        <section className="create-trip-page">
            <div className="page-header">
                <div>
                    <h2>Create a New Trip</h2>
                    <p className="page-subtitle">
                        Enter your destination, dates, and budget to generate a
                        day-wise plan.
                    </p>
                </div>

                <Link to="/dashboard" className="back-link">
                    ← Back to Dashboard
                </Link>
            </div>

            <TripForm
                key="create-trip-form"
                onSubmitTrip={handleCreate}
                submitLabel="Create Trip"
            />
        </section>
    );
}

export default CreateTripPage;
