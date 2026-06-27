export interface Plan {
    name: string;
    price: number;
    getFeatures(): string[];
}

// Cumplimiento de Liskov Substitution (LSP): Todos los planes heredan de forma segura
export class FreePlan implements Plan {
    public name = "Free Plan";
    public price = 0;
    public getFeatures(): string[] {
        return ["Acceso limitado a contenido", "Anuncios estándar"];
    }
}

export class PremiumPlan implements Plan {
    public name = "Premium Plan";
    public price = 15.99;
    public getFeatures(): string[] {
        return ["Sin anuncios", "Acceso ilimitado", "Soporte prioritario"];
    }
}