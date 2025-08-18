# 🏔️ Executando Seed de Montanhas no Docker

Este guia explica como executar o seed de montanhas no ambiente Docker.

## 🐳 Contexto Docker

A aplicação está configurada para rodar no Docker com:
- **Backend**: Container Node.js na porta 3000
- **Database**: Container PostgreSQL na porta 5432
- **Frontend**: Container React/Vite na porta 5173

## 📊 Como Executar o Seed

### Método 1: Via docker-compose (Recomendado)

```bash
# Certifique-se que os containers estão rodando
docker-compose up -d

# Execute o seed de montanhas
docker-compose exec backend npm run seed:mountains
```

### Método 2: Via workspace (da raiz do projeto)

```bash
# Da raiz do projeto (onde está o docker-compose.yml)
npm run seed:mountains
```

### Método 3: Entrando no container

```bash
# Entre no container do backend
docker-compose exec backend bash

# Execute o seed
npm run seed:mountains

# Saia do container
exit
```

### Método 4: Via docker exec (se souber o nome do container)

```bash
# Liste os containers para encontrar o nome
docker ps

# Execute o seed (substitua pelo nome real do container)
docker exec -it <nome_do_container_backend> npm run seed:mountains
```

## 📂 Importação de Dados Personalizados

### Preparar arquivo de dados

1. Crie um arquivo JSON na pasta `backend/data/`:

```json
[
  {
    "name": "Pico do Jaraguá",
    "altitude": 1135,
    "country": "Brasil",
    "state": "São Paulo",
    "difficulty": "Iniciante"
  }
]
```

### Executar importação no Docker

```bash
# Via docker-compose
docker-compose exec backend npm run import:mountains ./data/meu-arquivo.json

# Ou via workspace da raiz
npm run import:mountains ./data/meu-arquivo.json
```

## 🔧 Configurações Importantes

### Variáveis de Ambiente

O arquivo `.env` no backend está configurado para Docker:

```env
DATABASE_URL="postgresql://myuser:mypassword@db:5432/mydb"
JWT_SECRET="COLOQUE-UMA-CHAVE-SECRETA-LONGA-E-ALEATORIA-AQUI"
```

- `@db` resolve para o container PostgreSQL
- As credenciais devem coincidir com o `docker-compose.yml`

### Volume Mounts

O `docker-compose.yml` monta o código local:

```yaml
volumes:
  - ./backend:/app/backend
  - /app/backend/node_modules
```

Isso significa que:
- ✅ Arquivos TypeScript são compilados em tempo real
- ✅ Scripts de seed funcionam normalmente
- ✅ Dados persistem no volume do PostgreSQL

## 🚀 Comandos Úteis

```bash
# Iniciar todo o ambiente
docker-compose up -d

# Ver logs do backend
docker-compose logs -f backend

# Ver logs do banco
docker-compose logs -f db

# Parar tudo
docker-compose down

# Parar e remover volumes (⚠️ Remove dados do banco!)
docker-compose down -v

# Executar migrações Prisma
docker-compose exec backend npx prisma migrate dev

# Abrir Prisma Studio
docker-compose exec backend npx prisma studio
```

## 🔍 Verificação

Após executar o seed, você pode verificar se funcionou:

### Via Prisma Studio

```bash
docker-compose exec backend npx prisma studio
```

Acesse: http://localhost:5555

### Via API (se o servidor estiver rodando)

```bash
# Listar montanhas
curl http://localhost:3000/api/mountains

# Filtrar montanhas do Brasil
curl "http://localhost:3000/api/mountains?country=Brasil"
```

### Via SQL direto no banco

```bash
# Entre no container do PostgreSQL
docker-compose exec db psql -U myuser -d mydb

# Execute query SQL
SELECT COUNT(*) FROM "Mountain";
SELECT name, altitude, country FROM "Mountain" LIMIT 5;

# Saia
\q
```

## ⚠️ Troubleshooting

### Container não está rodando
```bash
docker-compose ps
docker-compose up -d backend
```

### Erro de conexão com banco
```bash
# Verifique se o banco está rodando
docker-compose ps db

# Verifique os logs
docker-compose logs db
```

### Prisma não encontrado
```bash
# Reinstale dependências no container
docker-compose exec backend npm install
```

### Seed já executado
O script verifica se as montanhas já existem e pula duplicatas:
```
⏭️  Montanha já existe: Monte Everest
✅ Montanha criada: Nova Montanha
```

## 📝 Exemplo Completo

```bash
# 1. Iniciar ambiente
docker-compose up -d

# 2. Aguardar containers iniciarem (30-60 segundos)
docker-compose logs -f backend

# 3. Executar migrações (se necessário)
docker-compose exec backend npx prisma migrate dev

# 4. Executar seed
docker-compose exec backend npm run seed:mountains

# 5. Verificar no Prisma Studio
docker-compose exec backend npx prisma studio

# 6. Testar API
curl http://localhost:3000/api/mountains
```
