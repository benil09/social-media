import { Response } from "express";

export interface SuccessResponseBody<T = any> {
    success: true;
    message: string;
    data: T;
}

export interface ErrorResponseBody {
    success: false;
    message: string;
    error: any;
}

export function formatSuccessResponse<T>(data: T, message: string = "Success"): SuccessResponseBody<T> {
    return {
        success: true,
        message,
        data,
    };
}

export function formatErrorResponse(message: string, error: any = {}): ErrorResponseBody {
    return {
        success: false,
        message,
        error,
    };
}

export function sendSuccessResponse<T>(res: Response, data: T, message: string = "Success", statusCode: number = 200) {
    return res.status(statusCode).json(formatSuccessResponse(data, message));
}

export function sendErrorResponse(res: Response, message: string, statusCode: number = 500, error: any = {}) {
    return res.status(statusCode).json(formatErrorResponse(message, error));
}