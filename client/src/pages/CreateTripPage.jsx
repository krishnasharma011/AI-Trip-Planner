
import { useNavigate } from "react-router-dom";
import TripForm from "../components/TripForm";

function CreateTripPage({ onAddTrip }) {
    const navigate = useNavigate();

    function handleCreate(newTrip) {
        onAddTrip(newTrip);
        navigate("/dashboard");
    }

    return (
        <section className="create-trip-page">
            <h2>Create a New Trip</h2>

            <TripForm
                onSubmitTrip={handleCreate}
                submitLabel="Create Trip"
            />
        </section>
    );
}

export default CreateTripPage;
