
import { Plan, FreePlan, PremiumPlan } from "../Models/Plan";

// Factory Method para Creación de Planes
export class PlanFactory {
    public static createPlan(type: "FREE" | "PREMIUM"): Plan {
        if (type === "FREE") return new FreePlan();
        if (type === "PREMIUM") return new PremiumPlan();
        throw new Error("Tipo de plan no identificado.");
    }
}