
import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
    {
        destination: {
            type: String,
            required: true,
            trim: true,
        },

        startLocation: {
            type: String,
            required: true,
            trim: true,
        },

        startDate: {
            type: String,
            required: true,
        },

        endDate: {
            type: String,
            required: true,
        },

        days: {
            type: Number,
            required: true,
            min: 1,
        },

        travelers: {
            type: Number,
            required: true,
            min: 1,
        },

        totalBudget: {
            type: Number,
            required: true,
            min: 1,
        },

        preference: {
            type: String,
            enum: ["Adventure", "Relaxed", "Culture", "Food", "Budget-friendly"],
            default: "Relaxed",
        },

        description: {
            type: String,
            trim: true,
            default: "",
        },

        budgetRecommendation: {
            tier: String,
            perPersonPerDay: Number,

            breakdown: {
                Stay: Number,
                Food: Number,
                Transport: Number,
                Activities: Number,
            },

            tip: String,
        },

        itinerary: [
            {
                day: Number,
                title: String,
                activities: [String],
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;
