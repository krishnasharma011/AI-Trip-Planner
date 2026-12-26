
import { useParams, useNavigate } from "react-router-dom";
import TripForm from "../components/TripForm";

function EditTripPage({ trips, onUpdateTrip }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const trip = trips.find((t) => String(t.id) === id);

    if (!trip) {
        return <p>Trip not found!</p>;
    }

    function handleUpdate(updatedTrip) {
        onUpdateTrip(updatedTrip);
        navigate(`/trips/${id}`);
    }

    return (
        <section className="edit-trip-page">
            <h2>Edit Your Trip</h2>

            <TripForm
                initialData={trip}
                onSubmitTrip={handleUpdate}
                submitLabel="Save Changes"
            />
        </section>
    );
}

export default EditTripPage;
