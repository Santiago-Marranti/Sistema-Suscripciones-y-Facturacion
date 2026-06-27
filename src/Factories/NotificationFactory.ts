// Factory Method para Canales de Notificación
export interface INotifier {
    send(to: string, message: string): void;
}

export class EmailNotifier implements INotifier {
    public send(to: string, message: string): void {
        console.log(`[Email Transmisor] Enviando correo a <${to}>: "${message}"`);
    }
}

export class SMSNotifier implements INotifier {
    public send(to: string, message: string): void {
        console.log(`[SMS Gateway] Enviando SMS a <${to}>: "${message}"`);
    }
}

export class NotificationFactory {
    public static getNotifier(channel: "EMAIL" | "SMS"): INotifier {
        switch (channel) {
            case "EMAIL":
                return new EmailNotifier();
            case "SMS":
                return new SMSNotifier();
            default:
                throw new Error("Canal de notificación no soportado.");
        }
    }
}