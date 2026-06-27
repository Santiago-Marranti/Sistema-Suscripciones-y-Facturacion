import { ISubscriptionRepository } from "./ISubscriptionRepository";
import { Subscription } from "../Models/Subscription";
import { DatabaseConnection } from "../Config/DatabaseConnection";

export class SubscriptionRepository implements ISubscriptionRepository {
    private db = DatabaseConnection.getInstance();

    public save(subscription: Subscription): void {
        this.db.getSubscriptions().set(subscription.id, subscription);
    }

    public findById(id: string): Subscription | undefined {
        return this.db.getSubscriptions().get(id);
    }

    public findByUserId(userId: string): Subscription | undefined {
        const subscriptions = Array.from(this.db.getSubscriptions().values());
        return subscriptions.find(sub => sub.userId === userId);
    }
}