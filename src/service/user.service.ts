import { CreateUserDto } from "../dtos/user.dto";
import { createUserRepo ,getAllUsersRepo , findUserByIdRepo } from "../repository/user.repository";

export async function createUserService(userDto:CreateUserDto){
    const user = await createUserRepo(userDto);
    return user;
}

export async function getAllUsersService(){
    try {
        const users = await getAllUsersRepo();
        return users;
    } catch (error) {
        throw error;
    }
}

export async function findUserByIdService(id:string){
    try {
        const user = await findUserByIdRepo(id);
        return user;
    } catch (error) {
        throw error;
    }
}