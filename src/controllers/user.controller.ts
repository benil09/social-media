import { createUserService, findUserByIdService, getAllUsersService } from "../service/user.service";
import { Request, Response } from "express";

export async function createUser(req: Request, res: Response) {
    try {
        const newUser = await createUserService(req.body);
        res.status(201).json(newUser);
    } catch (error: any) {
        console.log(error);
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern || {})[0] || 'field';
            return res.status(409).json({ message: `A user with this ${field} already exists` });
        }
        res.status(500).json({ message: error.message || "Internal server error" });
    }
}

export async function getAllUsers(_req:Request,res:Response){
    try {
        const users = await getAllUsersService();
        return res.status(200).json(users);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"});
    }
}

export async function getUserById(req:Request,res:Response){
    try {
        const id = req.params.id as string;
        const user = await findUserByIdService(id);
        return res.status(200).json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"Internal server error"});
    }
}