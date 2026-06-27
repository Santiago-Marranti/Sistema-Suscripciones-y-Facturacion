import { IUserRepository } from "../Repositories/IUserRepository";
import { User } from "../Models/User";


export class UserController {
    constructor(private userRepo: IUserRepository) {}

    public registerUser(name: string, email: string, channel: "EMAIL" | "SMS"): User {
        const userId = `USR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const newUser = new User(userId, name, email, false, channel);
        
        this.userRepo.save(newUser);
        console.log(`[UserController] Usuario creado con éxito: ${newUser.name} (ID: ${newUser.id})`);
        return newUser;
    }
}