
import { useState } from "react";

const emptyForm = {
    destination: "",
    startLocation: "",
    startDate: "",
    endDate: "",
    travelers: "",
    totalBudget: "",
    preference: "Adventure",
    description: ""
};

function getInitialFormData(initialData) {
    if (!initialData) {
        return emptyForm;
    }

    return {
        ...emptyForm,
        ...initialData,
        travelers: String(initialData.travelers ?? ""),
        totalBudget: String(initialData.totalBudget ?? ""),
        description: initialData.description ?? ""
    };
}

function TripForm({
    initialData = null,
    onSubmitTrip,
    submitLabel = "Create Trip"
}) {
    const [formData, setFormData] = useState(() =>
        getInitialFormData(initialData)
    );

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (isSubmitting) return;

        const trimmedDestination = formData.destination.trim();
        const trimmedStartLocation = formData.startLocation.trim();
        const trimmedDescription = formData.description.trim();

        const travelersCount = Number(formData.travelers);
        const budgetAmount = Number(formData.totalBudget);

        if (trimmedDestination === "" || trimmedStartLocation === "") {
            setError("Destination and start location are required");
            return;
        }

        if (!formData.startDate || !formData.endDate) {
            setError("Please select both start date and end date");
            return;
        }

        if (new Date(formData.endDate) < new Date(formData.startDate)) {
            setError("End date cannot be earlier than start date");
            return;
        }

        if (!Number.isInteger(travelersCount) || travelersCount < 1) {
            setError("Travelers must be a whole number of at least 1");
            return;
        }

        if (!Number.isFinite(budgetAmount) || budgetAmount <= 0) {
            setError("Total budget must be greater than 0");
            return;
        }

        const diffMs =
            new Date(formData.endDate) -
            new Date(formData.startDate);

        const days =
            Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1;

        const tripData = {
            ...formData,
            id: initialData ? initialData.id : undefined,
            destination: trimmedDestination,
            startLocation: trimmedStartLocation,
            description: trimmedDescription,
            travelers: travelersCount,
            totalBudget: budgetAmount,
            days
        };

        setError("");
        setIsSubmitting(true);

        try {
            await onSubmitTrip(tripData);

            if (!initialData) {
                setFormData({ ...emptyForm });
            }
        } catch (err) {
            setError(err.message || "Could not save trip. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="trip-form">
            <h2>{initialData ? "Edit Trip Details" : "Create New Trip"}</h2>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="destination">Destination</label>
                    <input
                        id="destination"
                        type="text"
                        name="destination"
                        placeholder="e.g. Goa, Manali, Jaipur"
                        value={formData.destination}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="startLocation">Starting Location</label>
                    <input
                        id="startLocation"
                        type="text"
                        name="startLocation"
                        placeholder="e.g. Delhi, Agra, Mumbai"
                        value={formData.startLocation}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="startDate">Start Date</label>
                    <input
                        id="startDate"
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="endDate">End Date</label>
                    <input
                        id="endDate"
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        min={formData.startDate}
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="travelers">Number of Travelers</label>
                    <input
                        id="travelers"
                        type="number"
                        name="travelers"
                        min="1"
                        step="1"
                        placeholder="e.g. 2"
                        value={formData.travelers}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="totalBudget">Total Budget (₹)</label>
                    <input
                        id="totalBudget"
                        type="number"
                        name="totalBudget"
                        min="1"
                        placeholder="e.g. 25000"
                        value={formData.totalBudget}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="preference">Travel Preference</label>
                <select
                    id="preference"
                    name="preference"
                    value={formData.preference}
                    onChange={handleChange}
                    disabled={isSubmitting}
                >
                    <option value="Adventure">Adventure</option>
                    <option value="Relaxed">Relaxed</option>
                    <option value="Culture">Culture</option>
                    <option value="Food">Food</option>
                    <option value="Budget-friendly">Budget-friendly</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="description">Trip Description (optional)</label>
                <textarea
                    id="description"
                    name="description"
                    placeholder="Add notes, must-visit spots, or special plans..."
                    value={formData.description}
                    onChange={handleChange}
                    disabled={isSubmitting}
                />
            </div>

            {error && <p className="error-box">{error}</p>}

            <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Saving..." : submitLabel}
            </button>
        </form>
    );
}

export default TripForm;
