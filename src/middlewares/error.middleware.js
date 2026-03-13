import { ApiError } from "../utils/api-error.js";

export const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal server error",
    errors: err.error || [],
    ...(process.env.NODE_ENV !== "production"
      ? { stack: String(err.stack || err) }
      : {}),
  });
};
