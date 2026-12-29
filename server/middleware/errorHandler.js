
export function notFound(req, res, next) {
    const error = new Error(
        `Route not found: ${req.originalUrl}`
    );

    error.statusCode = 404;

    next(error);
}

export function errorHandler(err, req, res, next) {
    let status = err.statusCode || 500;

    // Mongoose validation errors
    if (
        err.name === "ValidationError" ||
        err.name === "CastError"
    ) {
        status = 400;
    }

    res.status(status).json({
        message: err.message || "Internal Server Error",
    });
}
