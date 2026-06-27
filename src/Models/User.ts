export class User {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public isPremium: boolean = false,
        public preferredNotificationChannel: "EMAIL" | "SMS" = "EMAIL"
    ) {}
}