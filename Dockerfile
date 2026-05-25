# Stage 1: Build da aplicação React/Vite
FROM node:20-alpine AS builder

WORKDIR /app

# Instala as dependências
COPY package*.json ./
RUN npm install

# Copia os arquivos fonte e realiza o build otimizado para produção
COPY . .
RUN npm run build

# Stage 2: Servidor Web Estático (Leve e rápido)
FROM nginx:alpine

# Limpa o HTML inicial do Nginx e copia os arquivos compilados (dist) para a pasta raiz web
RUN rm -rf /usr/share/nginx/html/*
COPY --from=builder /app/dist /usr/share/nginx/html

# Ajuste automático das rotas pro React Router e melhora performance gzip simples com cabeçalhos de segurança
RUN echo "server { \
    listen 80; \
    \
    # Cabeçalhos de Segurança (Secure Web Guidelines) \
    add_header X-Frame-Options \"SAMEORIGIN\" always; \
    add_header X-Content-Type-Options \"nosniff\" always; \
    add_header Referrer-Policy \"no-referrer-when-downgrade\" always; \
    add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains; preload\" always; \
    \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files \$uri \$uri/ /index.html; \
    } \
    \
    # Cache forte para assets estáticos \
    location ~* \.(js|css|png|jpg|jpeg|gif|webp|ico|svg|woff2?|ttf|eot)$ { \
        root /usr/share/nginx/html; \
        expires 30d; \
        add_header Cache-Control \"public, no-transform\"; \
    } \
}" > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
