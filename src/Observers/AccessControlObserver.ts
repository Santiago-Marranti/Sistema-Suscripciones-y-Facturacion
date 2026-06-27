import { IPaymentObserver } from "./IPaymentObserver";
import { User } from "../Models/User";
import { Invoice } from "../Models/Invoice";
import { IUserRepository } from "../Repositories/IUserRepository";
import { DatabaseConnection } from "../Config/DatabaseConnection";

// Observador 3: Activación de Accesos Premium del Usuario
export class AccessControlObserver implements IPaymentObserver {
    constructor(private userRepo: IUserRepository) {}

    public update(user: User, invoice: Invoice): void {
        user.isPremium = true;
        this.userRepo.save(user); // Guarda los cambios de estado en persistencia

        const db = DatabaseConnection.getInstance();
        const premiumCount = db.getMetrics().get("premium_users_count") || 0;
        db.getMetrics().set("premium_users_count", premiumCount + 1);

        console.log(`[Control de Acceso] Usuario <${user.name}> promovido a estado PREMIUM.`);
    }
}