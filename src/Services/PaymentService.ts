import { IPaymentObserver } from "../Observers/IPaymentObserver";
import { IUserRepository } from "../Repositories/IUserRepository";
import { ISubscriptionRepository } from "../Repositories/ISubscriptionRepository";
import { Invoice } from "../Models/Invoice";
import { DatabaseConnection } from "../Config/DatabaseConnection";

export class PaymentService {
    private observers: IPaymentObserver[] = [];
    private db = DatabaseConnection.getInstance();

    constructor(
        private userRepo: IUserRepository,
        private subscriptionRepo: ISubscriptionRepository
    ) {}

    // Métodos del Sujeto (Subject) para manejar observadores
    public attach(observer: IPaymentObserver): void {
        this.observers.push(observer);
    }

    public detach(observer: IPaymentObserver): void {
        const index = this.observers.indexOf(observer);
        if (index > -1) {
            this.observers.splice(index, 1);
        }
    }

    // Procesa la transacción y dispara notificaciones en cadena
    public processPayment(userId: string, amount: number): void {
        const user = this.userRepo.findById(userId);
        const subscription = this.subscriptionRepo.findByUserId(userId);

        if (!user) throw new Error("Pago denegado: Usuario no existente.");
        if (!subscription) throw new Error("Pago denegado: El usuario no posee suscripciones activas/pendientes.");

        // Crear la factura
        const invoiceId = `INV-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const invoice = new Invoice(invoiceId, userId, amount);
        this.db.getInvoices().set(invoiceId, invoice);

        console.log(`\n--- [PROCESADOR DE PAGOS] Pago de $${amount} exitoso para el usuario ${user.name} ---`);
        
        // Actualizar estado de la suscripción localmente
        subscription.status = "ACTIVE";
        this.subscriptionRepo.save(subscription);

        // Notificar en cadena a todos los observadores registrados de forma desacoplada
        this.observers.forEach(observer => observer.update(user, invoice));
    }
}