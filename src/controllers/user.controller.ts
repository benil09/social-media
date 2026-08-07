import { Request, Response, NextFunction } from "express";
import { createUserService, findUserByIdService, getAllUsersService } from "../service/user.service.js";
import { sendSuccessResponse } from "../utils/responseBody.js";
import { NotFoundError } from "../utils/appError.js";

export async function createUser(req: Request, res: Response, next: NextFunction) {
    try {
        const newUser = await createUserService(req.body);
        return sendSuccessResponse(res, newUser, "User created successfully", 201);
    } catch (error) {
        next(error);
    }
}

export async function getAllUsers(_req: Request, res: Response, next: NextFunction) {
    try {
        const users = await getAllUsersService();
        return sendSuccessResponse(res, users, "Users fetched successfully", 200);
    } catch (error) {
        next(error);
    }
}

export async function getUserById(req: Request, res: Response, next: NextFunction) {
    try {
        const id = req.params.id as string;
        const user = await findUserByIdService(id);
        if (!user) {
            throw new NotFoundError(`User with id ${id} not found`);
        }
        return sendSuccessResponse(res, user, "User fetched successfully", 200);
    } catch (error) {
        next(error);
    }
}