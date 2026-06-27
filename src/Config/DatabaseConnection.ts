export class DatabaseConnection {
    private static instance: DatabaseConnection;

    // Almacenamientos virtuales simulando tablas/colecciones
    private users: Map<string, any> = new Map();
    private subscriptions: Map<string, any> = new Map();
    private invoices: Map<string, any> = new Map();
    private metrics: Map<string, number> = new Map([
        ["total_revenue", 0],
        ["premium_users_count", 0]
    ]);

    // Constructor privado para impedir instanciación externa directa
    private constructor() {
        console.log("[Singleton DB] Conexión única inicializada con éxito.");
    }

    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    public getUsers(): Map<string, any> { return this.users; }
    public getSubscriptions(): Map<string, any> { return this.subscriptions; }
    public getInvoices(): Map<string, any> { return this.invoices; }
    public getMetrics(): Map<string, number> { return this.metrics; }
}
