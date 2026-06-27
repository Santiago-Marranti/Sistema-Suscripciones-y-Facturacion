# Stage 1: Construcción y compilación
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json tsconfig.json ./
RUN npm install
COPY src ./src
RUN npm run build

# Stage 2: Entorno de ejecución ligero
FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist

# Ejecuta la prueba de concepto al levantar el contenedor
CMD ["node", "dist/Main.js"]