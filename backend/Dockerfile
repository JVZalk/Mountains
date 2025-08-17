# Dockerfile do Backend

# --- ESTÁGIO 1: Builder ---
# Usamos uma imagem Node.js para instalar todas as dependências e compilar nosso código.
# O apelido "builder" nos permite referenciar este estágio mais tarde.
FROM node:20-alpine AS builder

# Define o diretório de trabalho dentro do contêiner.
WORKDIR /app

# Copia os arquivos package.json da raiz e do backend para o contêiner.
# Isso otimiza o cache do Docker. A instalação só será refeita se esses arquivos mudarem.
COPY package*.json ./
COPY backend/package*.json ./backend/

# Instala TODAS as dependências (incluindo devDependencies) usando a configuração de workspaces.
RUN npm install

COPY ./backend/prisma ./backend/prisma
RUN npx prisma generate --schema=./backend/prisma/schema.prisma

# Copia o restante do código-fonte do backend para o contêiner.
COPY ./backend ./backend

# Compila o código TypeScript para JavaScript.
# O resultado irá para a pasta /app/backend/dist.
RUN npm run build --workspace=backend


# --- ESTÁGIO 2: Produção ---
# Começamos de uma nova imagem limpa para manter a imagem final leve.
FROM node:20-alpine

WORKDIR /app

# Copia apenas as dependências de PRODUÇÃO da imagem do "builder".
# Isso evita que pacotes de desenvolvimento (como typescript, vitest) vão para a imagem final.
COPY --from=builder /app/node_modules ./node_modules
#COPY --from=builder /app/node_modules ./backend/node_modules

# Copia o código JavaScript compilado do "builder".
COPY --from=builder /app/backend/dist ./backend/dist

# Expõe a porta em que nossa aplicação vai rodar.
EXPOSE 3000

# O comando para iniciar a aplicação em produção.
CMD ["node", "backend/dist/server.js"]