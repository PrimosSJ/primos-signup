# Etapa 1: Compilación (Build)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
#RUN npm ci
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

# Etapa 2: Producción (Solo archivos estáticos con Nginx)
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]