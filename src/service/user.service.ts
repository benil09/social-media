import { CreateUserDto } from "../dtos/user.dto.js";
import { createUserRepo, getAllUsersRepo, findUserByIdRepo } from "../repository/user.repository.js";

export async function createUserService(userDto: CreateUserDto) {
    const user = await createUserRepo(userDto);
    return user;
}

export async function getAllUsersService() {
    const users = await getAllUsersRepo();
    return users;
}

export async function findUserByIdService(id: string) {
    const user = await findUserByIdRepo(id);
    return user;
}