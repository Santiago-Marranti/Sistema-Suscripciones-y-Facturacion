import { User } from "../Models/User";
import { Invoice } from "../Models/Invoice";

export interface IPaymentObserver {
    update(user: User, invoice: Invoice): void;
}