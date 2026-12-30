
import { Link, useParams, useNavigate } from "react-router-dom";
import TripForm from "../components/TripForm";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";

function EditTripPage({ trips, onUpdateTrip, isLoading, error }) {
    const { id } = useParams();
    const navigate = useNavigate();

    if (isLoading) {
        return <Loader message="Loading trip for editing..." />;
    }

    if (error) {
        return <ErrorBox message={error} />;
    }

    const trip = trips.find((t) => String(t.id) === id);

    if (!trip) {
        return (
            <section className="not-found-card">
                <h2>Trip not found</h2>
                <p>This trip may have been deleted or the URL is invalid.</p>
                <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>
            </section>
        );
    }

    async function handleUpdate(updatedTrip) {
        await onUpdateTrip(updatedTrip);
        navigate(`/trips/${id}`);
    }

    return (
        <section className="edit-trip-page">
            <div className="page-header">
                <div>
                    <h2>Edit Your Trip</h2>
                    <p className="page-subtitle">
                        Update details for {trip.destination} and recalculate your
                        plan.
                    </p>
                </div>

                <Link to={`/trips/${id}`} className="back-link">
                    ← Cancel Editing
                </Link>
            </div>

            <TripForm
                key={trip.id}
                initialData={trip}
                onSubmitTrip={handleUpdate}
                submitLabel="Save Changes"
            />
        </section>
    );
}

export default EditTripPage;
