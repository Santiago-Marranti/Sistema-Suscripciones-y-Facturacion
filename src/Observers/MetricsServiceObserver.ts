import { IPaymentObserver } from "./IPaymentObserver";
import { User } from "../Models/User";
import { Invoice } from "../Models/Invoice";
import { DatabaseConnection } from "../Config/DatabaseConnection";


// Observador 2: Actualización de Métricas de Negocio en Base de Datos (Singleton)
export class MetricsServiceObserver implements IPaymentObserver {
    private db = DatabaseConnection.getInstance();

    public update(user: User, invoice: Invoice): void {
        const currentRevenue = this.db.getMetrics().get("total_revenue") || 0;
        this.db.getMetrics().set("total_revenue", currentRevenue + invoice.amount);
        console.log(`[Métricas de Negocio] Ingreso registrado: +$${invoice.amount}. Total histórico: $${this.db.getMetrics().get("total_revenue")}`);
    }
}