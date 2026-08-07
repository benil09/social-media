import { CreateUserDto } from "../dtos/user.dto.js";
import User from "../models/user.model.js";

export async function findUserByIdRepo(id: string) {
    const user = await User.findById(id);
    return user;
}

export async function getAllUsersRepo() {
    const users = await User.find();
    return users;
}

export async function createUserRepo(data: CreateUserDto) {
    const user = await User.create(data);
    return user;
}
