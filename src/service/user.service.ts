import { CreateUserDto } from "../dtos/user.dto";
import { createUserRepo ,getAllUsers , findUserByIdRepo } from "../repository/user.repository";

export async function createUserService(userDto:CreateUserDto){
    try {
        const user = await createUserRepo(userDto);
        return user;        
    } catch (error) {
        throw error;
    }
}

export async function getAllUsersService(){
    try {
        const users = await getAllUsers();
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