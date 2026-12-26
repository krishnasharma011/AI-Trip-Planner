
import { useState, useEffect } from "react";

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

function TripForm({
    initialData = null,
    onSubmitTrip,
    submitLabel = "Create Trip"
}) {
    const [formData, setFormData] = useState(emptyForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...emptyForm,
                ...initialData,
                travelers: String(initialData.travelers),
                totalBudget: String(initialData.totalBudget)
            });
        } else {
            setFormData(emptyForm);
        }

        setError("");
    }, [initialData]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (
            formData.destination.trim() === "" ||
            formData.startLocation.trim() === ""
        ) {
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

        if (Number(formData.travelers) < 1) {
            setError("Travelers must be at least 1");
            return;
        }

        if (Number(formData.totalBudget) <= 0) {
            setError("Total budget must be greater than 0");
            return;
        }

        const diffMs =
            new Date(formData.endDate) -
            new Date(formData.startDate);

        const days =
            Math.round(diffMs / (1000 * 60 * 60 * 24)) + 1;

        onSubmitTrip({
            ...formData,
            id: initialData ? initialData.id : Date.now(),
            travelers: Number(formData.travelers),
            totalBudget: Number(formData.totalBudget),
            days
        });

        setError("");

        if (!initialData) {
            setFormData(emptyForm);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="trip-form">
            <h2>{initialData ? "Edit Trip" : "Create New Trip"}</h2>

            <input
                type="text"
                name="destination"
                placeholder="Destination"
                value={formData.destination}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="startLocation"
                placeholder="Starting Location"
                value={formData.startLocation}
                onChange={handleChange}
                required
            />

            <label>Start Date</label>
            <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
            />

            <label>End Date</label>
            <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate}
                required
            />

            <input
                type="number"
                name="travelers"
                min="1"
                placeholder="Number of Travelers"
                value={formData.travelers}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="totalBudget"
                min="1"
                placeholder="Total Budget"
                value={formData.totalBudget}
                onChange={handleChange}
                required
            />

            <select
                name="preference"
                value={formData.preference}
                onChange={handleChange}
            >
                <option value="Adventure">Adventure</option>
                <option value="Relaxed">Relaxed</option>
                <option value="Culture">Culture</option>
                <option value="Food">Food</option>
                <option value="Budget-friendly">Budget-friendly</option>
            </select>

            <textarea
                name="description"
                placeholder="Trip Description (optional)"
                value={formData.description}
                onChange={handleChange}
            />

            {error && <p className="error-box">{error}</p>}

            <button type="submit">{submitLabel}</button>
        </form>
    );
}

export default TripForm;

