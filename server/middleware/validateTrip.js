
export function validateTrip(req, res, next) {
    const {
        destination,
        startLocation,
        startDate,
        endDate,
        travelers,
        totalBudget,
    } = req.body;

    // Validate destination
    if (
        typeof destination !== "string" ||
        destination.trim() === ""
    ) {
        return res.status(400).json({
            message: "Destination is required",
        });
    }

    // Validate starting location
    if (
        typeof startLocation !== "string" ||
        startLocation.trim() === ""
    ) {
        return res.status(400).json({
            message: "Start location is required",
        });
    }

    // Validate dates
    if (!startDate || !endDate) {
        return res.status(400).json({
            message: "Start date and end date are required",
        });
    }

    if (
        Number.isNaN(Date.parse(startDate)) ||
        Number.isNaN(Date.parse(endDate))
    ) {
        return res.status(400).json({
            message: "Invalid date format",
        });
    }

    if (new Date(endDate) < new Date(startDate)) {
        return res.status(400).json({
            message: "End date cannot be before start date",
        });
    }

    // Validate travelers
    if (
        !Number.isInteger(Number(travelers)) ||
        Number(travelers) < 1
    ) {
        return res.status(400).json({
            message: "Travelers must be at least 1",
        });
    }

    // Validate budget
    if (
        !Number.isFinite(Number(totalBudget)) ||
        Number(totalBudget) <= 0
    ) {
        return res.status(400).json({
            message: "Total budget must be greater than 0",
        });
    }

    next();
}
