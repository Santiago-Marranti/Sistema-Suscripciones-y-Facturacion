import { Plan } from "./Plan";

export class Subscription {
    constructor(
        public id: string,
        public userId: string,
        public plan: Plan,
        public status: "ACTIVE" | "PENDING_PAYMENT" | "EXPIRED",
        public createdAt: Date = new Date()
    ) {}
}