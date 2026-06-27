# 🗂️ Sistema de Gestión de Suscripciones y Facturación Premium

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)

Backend de una plataforma de suscripciones y facturación automatizada usando **TypeScript, Node.js y Docker**. Demuestra la aplicación práctica de patrones de diseño clásicos (Gang of Four) y principios **SOLID** bajo una arquitectura limpia y desacoplada.

---

## 🏗️ Arquitectura del Sistema

Diseño por capas basado en MVC adaptado, con responsabilidades completamente segregadas.

```
src/
├── Config/         # Singleton — conexión virtual a Base de Datos
├── Models/         # Clases puras de dominio
├── Factories/      # Factory Method para planes y notificaciones
├── Repositories/   # Interfaces e implementaciones de persistencia
├── Observers/      # Observadores post-pago
├── Services/       # Lógica de negocio transaccional
├── Controllers/    # Controladores HTTP / respuestas JSON
└── Main.ts         # Entry point / Express / Contenedor IoC manual
```

---

## 🛡️ Patrones de Diseño Implementados

### 1. Singleton — `DatabaseConnection`
Garantiza una única instancia en memoria global para simular la persistencia de datos (usuarios, suscripciones, facturas y métricas), proporcionando un punto de acceso centralizado sin colisiones de estado.

### 2. Factory Method — `NotificationFactory` y `PlanFactory`
- **NotificationFactory:** instancia dinámicamente el canal de envío (`EmailNotifier` o `SMSNotifier`) según las preferencias del usuario.
- **PlanFactory:** centraliza la creación de planes de negocio (`FreePlan`, `PremiumPlan`), encapsulando su lógica de instanciación.

### 3. Repository Pattern — `IUserRepository` e `ISubscriptionRepository`
Desacopla por completo la capa de servicios del almacenamiento. Si a futuro se migra a PostgreSQL o MongoDB, solo se necesita una nueva implementación que respete el contrato de la interfaz, sin tocar la lógica de negocio.

### 4. Observer — Eventos post-pago
`PaymentService` actúa como **Subject**. Al completarse un pago exitoso, notifica reactivamente a:

| Observador | Responsabilidad |
|---|---|
| `EmailNotificationObserver` | Despacha el comprobante via `NotificationFactory` |
| `MetricsServiceObserver` | Actualiza el MRR (Monthly Recurring Revenue) |
| `AccessControlObserver` | Activa los flags y accesos Premium del usuario |

### 5. MVC

| Capa | Implementación |
|---|---|
| **Model** | Clases puras: `User`, `Subscription`, `Invoice` |
| **Controller** | `UserController`, `SubscriptionController` — manejan HTTP y retornan JSON |
| **View** | API REST consumible desde Postman o cualquier cliente HTTP |

---

## ⚖️ Principios SOLID

| Principio | Aplicación |
|---|---|
| **S** — Single Responsibility | Cada clase tiene una única razón para cambiar: controllers manejan red, repositories persisten, services ejecutan transacciones, observers atienden tareas secundarias |
| **O** — Open/Closed | Agregar un canal nuevo (WhatsApp) o plan nuevo (Enterprise) se hace creando clases nuevas bajo interfaces existentes, sin modificar el código core |
| **L** — Liskov Substitution | `FreePlan` y `PremiumPlan` son intercambiables transparentemente en `Subscription` sin romper el comportamiento |
| **I** — Interface Segregation | Interfaces cohesivas y granulares: `INotifier`, `IUserRepository`, `IPaymentObserver` — ninguna clase implementa métodos que no necesita |
| **D** — Dependency Inversion | Controllers y services dependen de abstracciones (interfaces) inyectadas por constructor en `Main.ts` |

---

## 📊 Diagrama de Clases UML

![Diagrama UML](https://github.com/user-attachments/assets/bbc81f07-29c3-4db7-a94c-8adfb8ad8146)

---

## 🚀 Instalación y Uso

### Requisitos
- Node.js v20+
- Docker y Docker Compose

### Opción A — Ejecución local

```bash
# Instalar dependencias
npm install

# Modo desarrollo (ts-node)
npm run start:dev

# Build de producción
npm run build
npm start
```

### Opción B — Docker (recomendado)

```bash
# Construir la imagen
docker build -t suscripciones-backend .

# Levantar el contenedor en el puerto 3000
docker run -p 3000:3000 suscripciones-backend
```
