# 🏔️ Frontend - Explorador de Montanhas

Uma aplicação React moderna e responsiva para explorar montanhas do mundo todo.

## ✨ Funcionalidades

### 🎯 Principais Features
- **Lista de Montanhas**: Visualização em grid responsivo com cards bonitos
- **Filtros Avançados**: Por país, dificuldade e busca textual
- **Estatísticas**: Dados agregados sobre as montanhas
- **Paginação**: Navegação suave entre páginas
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

### 🎨 Design System
- **TailwindCSS**: Styling moderno e consistente
- **Emojis**: Interface amigável e visual
- **Gradientes**: Efeitos visuais elegantes
- **Animações**: Transições suaves e loading states
- **Cores Semânticas**: Dificuldades com cores intuitivas

## 🏗️ Arquitetura

### 📁 Estrutura de Pastas
```
src/
├── components/          # Componentes reutilizáveis
│   ├── MountainCard.tsx        # Card individual da montanha
│   ├── MountainFilters.tsx     # Componente de filtros
│   ├── MountainStats.tsx       # Estatísticas das montanhas
│   └── LoadingStates.tsx       # Estados de loading e error
├── hooks/               # Custom hooks
│   └── useMountains.ts         # Hook para gerenciar dados das montanhas
├── pages/               # Páginas da aplicação
│   └── MountainsPage.tsx       # Página principal
├── providers/           # Context providers
│   └── QueryProvider.tsx       # React Query provider
├── services/            # Serviços de API
│   └── mountainService.ts      # Comunicação com backend
├── types/               # Definições TypeScript
│   └── mountain.ts             # Tipos das montanhas
└── App.tsx              # Componente raiz
```

### 🔧 Tecnologias Utilizadas

- **React 19**: Framework frontend
- **TypeScript**: Tipagem estática
- **TailwindCSS**: Styling utility-first
- **React Query**: Gerenciamento de estado e cache
- **Axios**: Cliente HTTP
- **Vite**: Build tool e dev server

## 🎯 Componentes Principais

### MountainCard
Card responsivo que exibe informações da montanha:
- Nome e localização
- Altitude formatada
- Badge de dificuldade com cores
- Gradiente visual atrativo

### MountainFilters
Sistema de filtros com:
- Busca textual em tempo real
- Seletor de país
- Seletor de dificuldade
- Botão para limpar filtros
- Layout responsivo (collapse em mobile)

### MountainStats
Painel de estatísticas mostrando:
- Total de montanhas
- Montanha mais alta
- Altitude média
- Número de países
- Distribuição por dificuldade

## 🎨 Sistema de Cores

### Dificuldades
- **🟢 Iniciante**: Verde (`green-100/800`)
- **🟡 Intermediária**: Amarelo (`yellow-100/800`)
- **🟠 Avançada**: Laranja (`orange-100/800`)
- **🔴 Extrema**: Vermelho (`red-100/800`)

### Paleta Principal
- **Primário**: Azul (`blue-500/600`)
- **Background**: Gradiente azul suave
- **Cards**: Branco com sombras
- **Texto**: Cinza escuro (`gray-900/600`)

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px (1 coluna)
- **Tablet**: 768px-1024px (2 colunas)
- **Desktop**: > 1024px (3 colunas)

### Adaptações Mobile
- Filtros colapsáveis
- Paginação otimizada
- Cards com toque otimizado
- Textos legíveis

## 🔄 Estados da Aplicação

### Loading States
- Spinner animado para carregamento inicial
- Skeleton cards durante fetch
- Indicadores visuais

### Error States
- Mensagens amigáveis
- Botão de retry
- Fallbacks graceful

### Empty States
- Mensagens quando não há dados
- Sugestões para o usuário
- Visual consistency

## 🚀 Como Usar

### 1. Navegação Básica
- A página carrega automaticamente as montanhas
- Use os filtros para refinar a busca
- Clique nos cards para mais detalhes (em desenvolvimento)

### 2. Filtros
```typescript
// Busca textual
"Everest" // Encontra Monte Everest

// Filtro por país
"Brasil" // Mostra montanhas do Brasil

// Filtro por dificuldade
"Extrema" // Mostra apenas montanhas extremas
```

### 3. Paginação
- 12 montanhas por página
- Navegação numérica
- Botões anterior/próximo
- Scroll automático ao trocar página

## 🎯 Próximas Features

- [ ] Página de detalhes da montanha
- [ ] Mapa interativo
- [ ] Favoritos
- [ ] Comparação de montanhas
- [ ] Modo escuro
- [ ] Filtros avançados (altitude, região)
- [ ] Compartilhamento
- [ ] PWA (Progressive Web App)

## 🔧 Comandos de Desenvolvimento

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

## 🌐 API Integration

A aplicação consome a API do backend em `http://localhost:3000/api/mountains`:

```typescript
// Listar montanhas
GET /api/mountains
GET /api/mountains?country=Brasil
GET /api/mountains?difficulty=Extrema

// Detalhes da montanha
GET /api/mountains/:id
```

## 📊 Performance

### Otimizações Implementadas
- **React Query**: Cache inteligente e refetch automático
- **Debounce**: Busca textual otimizada
- **Lazy Loading**: Componentes carregados sob demanda
- **Paginação**: Reduz carga inicial
- **Memoização**: useMemo para cálculos pesados

### Métricas
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Bundle size: Otimizado com tree-shaking

## 🎨 Customização

### Cores
Edite o `tailwind.config.js` para personalizar:
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
      }
    }
  }
}
```

### Componentes
Todos os componentes são modulares e podem ser facilmente customizados ou estendidos.
