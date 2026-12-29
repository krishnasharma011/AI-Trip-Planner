
export function notFound(req, res, next) {
    const error = new Error(
        `Route not found: ${req.originalUrl}`
    );

    error.statusCode = 404;

    next(error);
}

export function errorHandler(err, req, res, next) {
    const status = err.statusCode || 500;

    res.status(status).json({
        message: err.message || "Internal Server Error",
    });
}
