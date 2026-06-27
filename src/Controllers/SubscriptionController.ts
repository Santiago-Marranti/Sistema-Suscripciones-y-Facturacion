import { IUserRepository } from "../Repositories/IUserRepository";
import { ISubscriptionRepository } from "../Repositories/ISubscriptionRepository";
import { PaymentService } from "../Services/PaymentService";
import { Subscription } from "../Models/Subscription";
import { PlanFactory } from "../Factories/PlanFactory";


export class SubscriptionController {
    constructor(
        private userRepo: IUserRepository,
        private subscriptionRepo: ISubscriptionRepository,
        private paymentService: PaymentService
    ) {}

    public subscribeToPlan(userId: string, planType: "FREE" | "PREMIUM"): Subscription {
        const user = this.userRepo.findById(userId);
        if (!user) throw new Error("Suscripción denegada: Usuario inválido.");

        // Creación del objeto de valor Plan utilizando la Factory Method
        const plan = PlanFactory.createPlan(planType);
        
        const subId = `SUB-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const initialStatus = plan.price > 0 ? "PENDING_PAYMENT" : "ACTIVE";
        
        const newSubscription = new Subscription(subId, userId, plan, initialStatus);
        this.subscriptionRepo.save(newSubscription);

        console.log(`[SubscriptionController] Usuario suscrito a ${plan.name}. Estado inicial: ${newSubscription.status}`);
        return newSubscription;
    }

    public paySubscription(userId: string): void {
        const subscription = this.subscriptionRepo.findByUserId(userId);
        if (!subscription) throw new Error("No hay suscripciones para pagar.");

        if (subscription.status === "ACTIVE") {
            console.log(`[SubscriptionController] El usuario ya cuenta con su membresía activa.`);
            return;
        }

        // Ejecuta el flujo transaccional en el Service
        this.paymentService.processPayment(userId, subscription.plan.price);
    }
}