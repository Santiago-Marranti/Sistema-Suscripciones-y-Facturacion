import { IPaymentObserver } from "./IPaymentObserver";
import { User } from "../Models/User";
import { Invoice } from "../Models/Invoice";
import { NotificationFactory } from "../Factories/NotificationFactory";

// Observador 1: Envío de factura notificando dinámicamente vía Factory
export class EmailNotificationObserver implements IPaymentObserver {
    public update(user: User, invoice: Invoice): void {
        const notifier = NotificationFactory.getNotifier(user.preferredNotificationChannel);
        const mensaje = `Hola ${user.name}, tu pago de $${invoice.amount} ha sido aprobado con éxito. ID Factura: ${invoice.id}`;
        notifier.send(user.email, mensaje);
    }
}