import * as readline from 'readline';
import { UserController } from "../Controllers/UserController";
import { SubscriptionController } from "../Controllers/SubscriptionController";
import { DatabaseConnection } from "../Config/DatabaseConnection";

export class CliView {
    private rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    constructor(
        private userController: UserController,
        private subscriptionController: SubscriptionController
    ) {}

    public start(): void {
        this.showMenu();
    }

    private showMenu(): void {
        console.log("\n==================================================");
        console.log("   SISTEMA DE GESTIÓN DE SUSCRIPCIONES PREMIUM   ");
        console.log("==================================================");
        console.log("1. Registrar un Usuario");
        console.log("2. Suscribirse a un Plan");
        console.log("3. Procesar Pago de Suscripción");
        console.log("4. Ver Métricas de Negocio (Persistencia Singleton)");
        console.log("5. Salir");
        console.log("==================================================");
        
        this.rl.question("Seleccione una opción: ", (answer) => {
            switch (answer.trim()) {
                case "1":
                    this.handleRegister();
                    break;
                case "2":
                    this.handleSubscribe();
                    break;
                case "3":
                    this.handlePay();
                    break;
                case "4":
                    this.showMetrics();
                    break;
                case "5":
                    console.log("\n¡Gracias por utilizar el sistema! Cerrando...");
                    this.rl.close();
                    break;
                default:
                    console.log("\n[Error] Opción no válida. Intente nuevamente.");
                    this.showMenu();
                    break;
            }
        });
    }

    private handleRegister(): void {
        console.log("\n--- Registro de Usuario ---");
        this.rl.question("Nombre Completo: ", (name) => {
            this.rl.question("Correo Electrónico: ", (email) => {
                this.rl.question("Canal de Notificaciones Preferido (EMAIL / SMS): ", (channel) => {
                    const formattedChannel = channel.toUpperCase().trim() === "SMS" ? "SMS" : "EMAIL";
                    try {
                        const user = this.userController.registerUser(name, email, formattedChannel);
                        console.log(`\n[Éxito] Copia el ID del usuario para los siguientes pasos: ${user.id}`);
                    } catch (error: any) {
                        console.log(`[Error] ${error.message}`);
                    }
                    this.showMenu();
                });
            });
        });
    }

    private handleSubscribe(): void {
        console.log("\n--- Suscripción a Plan ---");
        this.rl.question("Ingrese el ID del Usuario: ", (userId) => {
            this.rl.question("Seleccione el plan (FREE / PREMIUM): ", (plan) => {
                const formattedPlan = plan.toUpperCase().trim() === "FREE" ? "FREE" : "PREMIUM";
                try {
                    this.subscriptionController.subscribeToPlan(userId.trim(), formattedPlan);
                } catch (error: any) {
                    console.log(`[Error] ${error.message}`);
                }
                this.showMenu();
            });
        });
    }

    private handlePay(): void {
        console.log("\n--- Procesar Pago ---");
        this.rl.question("Ingrese el ID del Usuario: ", (userId) => {
            try {
                this.subscriptionController.paySubscription(userId.trim());
            } catch (error: any) {
                console.log(`[Error] ${error.message}`);
            }
            this.showMenu();
        });
    }

    private showMetrics(): void {
        const db = DatabaseConnection.getInstance();
        console.log("\n--- Métricas del Servidor en Tiempo Real (Singleton) ---");
        console.log(`Ingresos Totales: $${db.getMetrics().get("total_revenue")}`);
        console.log(`Usuarios Premium Activos: ${db.getMetrics().get("premium_users_count")}`);
        console.log(`Usuarios Registrados en Memoria: ${db.getUsers().size}`);
        this.showMenu();
    }
}