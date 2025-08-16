# Dockerfile do Frontend

# --- ESTÁGIO 1: Builder ---
# Similar ao backend, usamos uma imagem Node.js para construir nosso projeto React.
FROM node:20-alpine AS builder

WORKDIR /app

# Copia os arquivos de configuração de dependências.
COPY package*.json ./
COPY frontend/package*.json ./frontend/

# Instala as dependências.
RUN npm install

# Copia o código-fonte do frontend.
COPY ./frontend ./frontend

# Executa o build do Vite, que gera os arquivos estáticos na pasta /app/frontend/dist.
RUN npm run build --workspace=frontend


# --- ESTÁGIO 2: Servidor de Produção (Nginx) ---
# Usamos uma imagem oficial e super leve do Nginx para servir nossos arquivos.
FROM nginx:stable-alpine

# Copia os arquivos estáticos gerados pelo Vite (do estágio "builder")
# para a pasta padrão que o Nginx usa para servir conteúdo web.
COPY --from=builder /app/frontend/dist /usr/share/nginx/html

# Expõe a porta 80, que é a porta padrão para tráfego HTTP.
EXPOSE 80

# O comando padrão do Nginx para iniciar o servidor já está embutido na imagem,
# então não precisamos de um CMD aqui.