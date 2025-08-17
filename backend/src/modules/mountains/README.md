# 🏔️ Módulo de Montanhas

Este módulo gerencia informações sobre montanhas na aplicação.

## 📁 Estrutura

```
src/modules/mountains/
├── mountain.service.ts      # Lógica de negócio
├── mountain.controller.ts   # Controladores das rotas
└── mountain.routes.ts       # Definição das rotas
```

## 🔗 Rotas Disponíveis

### Listar Montanhas
```
GET /api/mountains
```

**Parâmetros de Query (opcionais):**
- `country`: Filtrar por país
- `difficulty`: Filtrar por dificuldade

**Exemplos:**
```
GET /api/mountains                           # Todas as montanhas
GET /api/mountains?country=Brasil            # Montanhas do Brasil
GET /api/mountains?difficulty=Intermediária  # Montanhas de nível intermediário
```

### Visualizar Montanha
```
GET /api/mountains/:id
```

### Criar Montanha
```
POST /api/mountains
```

**Body:**
```json
{
  "name": "Nome da Montanha",
  "altitude": 1000,
  "country": "País",
  "state": "Estado/Região",
  "difficulty": "Iniciante|Intermediária|Avançada|Extrema"
}
```

### Atualizar Montanha
```
PUT /api/mountains/:id
```

**Body (todos os campos são opcionais):**
```json
{
  "name": "Novo Nome",
  "altitude": 1500,
  "country": "Novo País",
  "state": "Novo Estado",
  "difficulty": "Nova Dificuldade"
}
```

### Deletar Montanha
```
DELETE /api/mountains/:id
```

## 🗃️ Modelo de Dados

```typescript
interface Mountain {
  id: string;          // UUID gerado automaticamente
  name: string;        // Nome único da montanha
  altitude: number;    // Altitude em metros
  country: string;     // País onde está localizada
  state: string;       // Estado/região
  difficulty: string;  // Nível de dificuldade
}
```

## 📊 Importação de Dados

### 1. Seed com Dados Pré-definidos

Execute o script de seed para adicionar montanhas famosas:

```bash
npm run seed:mountains
```

### 2. Importação de Arquivo JSON

Crie um arquivo JSON com o formato:

```json
[
  {
    "name": "Nome da Montanha",
    "altitude": 1000,
    "country": "País",
    "state": "Estado",
    "difficulty": "Dificuldade"
  }
]
```

Execute a importação:

```bash
npm run import:mountains caminho/para/arquivo.json
```

### 3. Importação de Arquivo CSV

Crie um arquivo CSV com colunas:
- `name` (obrigatório)
- `altitude` (obrigatório)
- `country` (opcional)
- `state` (opcional)
- `difficulty` (opcional)

Execute a importação:

```bash
npm run import:mountains caminho/para/arquivo.csv
```

## 🎯 Níveis de Dificuldade

- **Iniciante**: Montanhas acessíveis para iniciantes
- **Intermediária**: Requer experiência básica em montanhismo
- **Avançada**: Para montanhistas experientes
- **Extrema**: Apenas para especialistas (ex: picos acima de 8000m)

## 📚 Fontes de Dados Recomendadas

Para importar dados de montanhas, você pode usar:

1. **PeakBagger**: https://peakbagger.com/
2. **Peakware**: https://peakware.com/
3. **Wikipedia Lists**: Listas de montanhas por país
4. **Geographic Databases**: USGS, OpenStreetMap
5. **Mountaineering Websites**: 14ers.com, Summitpost.org

## 🔧 Comandos Úteis

```bash
# Rodar seed com montanhas famosas
npm run seed:mountains

# Importar montanhas de arquivo JSON
npm run import:mountains ./data/mountains.json

# Importar montanhas de arquivo CSV
npm run import:mountains ./data/mountains.csv

# Ver ajuda do script de importação
npm run import:mountains
```

## 📝 Exemplo de Uso da API

```bash
# Listar todas as montanhas
curl -X GET http://localhost:3000/api/mountains

# Buscar montanhas do Brasil
curl -X GET "http://localhost:3000/api/mountains?country=Brasil"

# Buscar montanhas de nível iniciante
curl -X GET "http://localhost:3000/api/mountains?difficulty=Iniciante"

# Criar nova montanha
curl -X POST http://localhost:3000/api/mountains \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pico do Jaraguá",
    "altitude": 1135,
    "country": "Brasil",
    "state": "São Paulo",
    "difficulty": "Iniciante"
  }'

# Visualizar montanha específica
curl -X GET http://localhost:3000/api/mountains/[ID]

# Atualizar montanha
curl -X PUT http://localhost:3000/api/mountains/[ID] \
  -H "Content-Type: application/json" \
  -d '{"altitude": 1140}'

# Deletar montanha
curl -X DELETE http://localhost:3000/api/mountains/[ID]
```
