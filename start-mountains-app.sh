#!/bin/bash

# Script para testar a aplicação de montanhas
# Este script inicia o backend, popula dados e abre o frontend

echo "🏔️  Iniciando aplicação de montanhas..."

# Verificar se está na raiz do projeto
if [ ! -f "docker-compose.yml" ]; then
    echo "❌ Execute este script da raiz do projeto (onde está o docker-compose.yml)"
    exit 1
fi

# Iniciar containers
echo "🐳 Iniciando containers Docker..."
docker-compose up -d

# Aguardar containers iniciarem
echo "⏳ Aguardando containers iniciarem (30 segundos)..."
sleep 30

# Verificar se backend está rodando
echo "🔍 Verificando backend..."
if ! curl -s http://localhost:3000/api/mountains > /dev/null; then
    echo "⚠️  Backend ainda não está pronto. Aguardando mais 30 segundos..."
    sleep 30
fi

# Executar seed das montanhas
echo "🌱 Populando banco com montanhas..."
docker-compose exec -T backend npm run seed:mountains

# Verificar se dados foram inseridos
echo "📊 Verificando dados inseridos..."
MOUNTAIN_COUNT=$(curl -s http://localhost:3000/api/mountains | jq length 2>/dev/null || echo "0")
echo "✅ $MOUNTAIN_COUNT montanhas encontradas no banco"

# Mostrar status dos containers
echo "📋 Status dos containers:"
docker-compose ps

echo ""
echo "🎉 Aplicação pronta!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "🔧 Backend: http://localhost:3000"
echo "💾 Prisma Studio: http://localhost:5555 (execute: docker-compose exec backend npx prisma studio)"
echo ""
echo "🔧 Comandos úteis:"
echo "  Ver logs: docker-compose logs -f [backend|frontend|db]"
echo "  Parar: docker-compose down"
echo "  Reiniciar: docker-compose restart"
echo ""

# Tentar abrir o browser (opcional)
if command -v xdg-open > /dev/null; then
    echo "🌐 Abrindo browser..."
    xdg-open http://localhost:5173
elif command -v open > /dev/null; then
    echo "🌐 Abrindo browser..."
    open http://localhost:5173
fi
