
import { connectDB } from "./config/db.js";
import "dotenv/config";

import express from "express";
import cors from "cors";

import tripRoutes from "./routes/tripRoutes.js";

import {
    notFound,
    errorHandler,
} from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
    res.status(200).json({
        message: "AI Trip Planner API is running",
    });
});

// Health endpoint
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        timestamp: new Date().toISOString(),
    });
});

// Trip routes
app.use("/api/trips", tripRoutes);

// Error handling middleware (must be last)
app.use(notFound);
app.use(errorHandler);

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

startServer();
