import { User } from "../Models/User";

// Interfaces segregadas (ISP / DIP)
export interface IUserRepository {
    save(user: User): void;
    findById(id: string): User | undefined;
}