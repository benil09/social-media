import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
import { BadRequestError } from "../utils/appError.js";

export const validate = (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
        const errorMessages = result.error.issues.map((issue) => issue.message).join(", ");
        return next(new BadRequestError(errorMessages || "Validation failed"));
    }
    req.body = result.data;
    next();
};