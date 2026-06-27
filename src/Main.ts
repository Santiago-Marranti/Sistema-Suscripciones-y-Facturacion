import { UserRepository } from "./Repositories/UserRepository";
import { SubscriptionRepository } from "./Repositories/SubscriptionRepository";
import { PaymentService } from "./Services/PaymentService";
import { EmailNotificationObserver } from "./Observers/EmailNotificationObserver";
import { MetricsServiceObserver } from "./Observers/MetricsServiceObserver";
import { AccessControlObserver } from "./Observers/AccessControlObserver";
import { UserController } from "./Controllers/UserController";
import { SubscriptionController } from "./Controllers/SubscriptionController";
import { CliView } from "./Views/CliView";
import { DatabaseConnection } from "./Config/DatabaseConnection";

function main() {
    console.log("=========================================================================");
    console.log("   BOOTSTRAP DEL CONTENEDOR IoC & PRUEBA DE CONCEPTO AUTOMÁTICA (SEEDS)  ");
    console.log("=========================================================================\n");

    // 1. Instanciación e Inyección de Dependencias Manual (Simulación de Contenedor IoC)
    const userRepository = new UserRepository();
    const subscriptionRepository = new SubscriptionRepository();
    const paymentService = new PaymentService(userRepository, subscriptionRepository);

    // Registro dinámico de observadores en el subject transaccional
    paymentService.attach(new EmailNotificationObserver());
    paymentService.attach(new MetricsServiceObserver());
    paymentService.attach(new AccessControlObserver(userRepository));

    const userController = new UserController(userRepository);
    const subscriptionController = new SubscriptionController(userRepository, subscriptionRepository, paymentService);

    // 2. Ejecución automática de las semillas (Seeds) para validación del sistema
    console.log("[SEED] Ejecutando escenario automatizado de prueba...");
    
    // Seed 1: Registro automatizado de usuario semilla
    const seedUser = userController.registerUser("Mateo Fernández (Seed)", "mateo@domain.com", "EMAIL");
    
    // Seed 2: Solicitud de membresía Premium
    const seedSub = subscriptionController.subscribeToPlan(seedUser.id, "PREMIUM");
    
    console.log(`[SEED] ¿El usuario posee accesos VIP antes del pago? R: ${seedUser.isPremium ? "SÍ" : "NO"}`);

    // Seed 3: Simulación de pago del usuario semilla (Dispara la reacción en cadena de los Observers)
    subscriptionController.paySubscription(seedUser.id);

    console.log("\n[SEED] Verificación de estado final pos-pago:");
    console.log(`[SEED] Estado de suscripción: ${seedSub.status}`);
    console.log(`[SEED] ¿Estado VIP del usuario actualizado de forma reactiva?: ${seedUser.isPremium ? "SÍ" : "NO"}`);

    const db = DatabaseConnection.getInstance();
    console.log(`[SEED] Recaudación registrada en Singleton: $${db.getMetrics().get("total_revenue")}`);
    console.log(`[SEED] Conteo global de usuarios VIP en Singleton: ${db.getMetrics().get("premium_users_count")}`);

    console.log("\n=========================================================================");
    console.log("   FINALIZADA PRUEBA AUTOMÁTICA. INICIANDO INTERFAZ DE USUARIO (CLI)     ");
    console.log("=========================================================================");

    // 3. Inicialización y arranque de la Capa Vista (MVC)
    const cliView = new CliView(userController, subscriptionController);
    cliView.start();
}

main();
