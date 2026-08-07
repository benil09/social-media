import { Request, Response, NextFunction } from "express";
import { AppError, NotFoundError } from "../utils/appError.js";
import { formatErrorResponse } from "../utils/responseBody.js";

export function globalErrorHandler(
    err: any,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    console.error("[Error]:", err);

    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal server error";
    let errorDetails: any = {};

    // 1. Handle Mongoose Duplicate Key Error (Code 11000)
    if (err.code === 11000) {
        statusCode = 409;
        const field = Object.keys(err.keyPattern || err.keyValue || {})[0] || "field";
        message = `A record with this ${field} already exists`;
    }

    // 2. Handle Mongoose Invalid ObjectId (CastError)
    else if (err.name === "CastError") {
        statusCode = 400;
        message = `Invalid ${err.path}: ${err.value}`;
    }

    // 3. Handle Mongoose Validation Error
    else if (err.name === "ValidationError") {
        statusCode = 400;
        const validationErrors = Object.values(err.errors).map((e: any) => e.message);
        message = validationErrors.join(", ");
        errorDetails = err.errors;
    }

    // 4. Handle Zod Validation Error (if passed as an error)
    else if (err.name === "ZodError" || err.issues) {
        statusCode = 400;
        message = err.issues?.map((i: any) => i.message).join(", ") || "Validation failed";
        errorDetails = err.issues;
    }

    // 5. Handle Custom Operational AppErrors
    else if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }

    // 6. Generic Unhandled Server Errors (500)
    else if (!err.statusCode) {
        statusCode = 500;
        message = process.env.NODE_ENV === "production" ? "Internal server error" : err.message || "Internal server error";
    }

    if (process.env.NODE_ENV !== "production") {
        errorDetails = Object.keys(errorDetails).length > 0 ? errorDetails : err;
    }

    return res.status(statusCode).json(formatErrorResponse(message, errorDetails));
}

export function notFoundHandler(req: Request, _res: Response, next: NextFunction) {
    next(new NotFoundError(`Cannot find ${req.method} ${req.originalUrl} on this server`));
}
