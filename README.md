# PetShop React

Aplicação full-stack para gerenciamento de petshop, com backend em Node.js/Express e frontend em React/Vite.

## 📋 Visão Geral

O projeto é dividido em duas partes:

- **Backend**: API REST que gerencia dados de proprietários, pets, serviços e registros de atendimento
- **Frontend**: Interface web para interação com a API

## 🏗️ Estrutura do Projeto

```
petshop-react/
├── backend/          # API REST (Node.js + Express)
├── frontend/         # Interface web (React + Vite)
└── README.md         # Este arquivo
```

## 🔧 Pré-requisitos

- Node.js (v14+)
- npm ou yarn
- Docker (opcional, para rodar o banco de dados)

## 🚀 Como Rodar

### Backend

1. Navegue até a pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente (copie `.env.example` para `.env`)

4. Configure o banco de dados:
```bash
npm run db:create    # Cria o banco
npm run db:migrate   # Executa migrations
npm run db:seed      # Popula dados iniciais
```

5. Inicie o servidor:
```bash
npm run dev          # Modo desenvolvimento (com nodemon)
npm start            # Modo normal
```

O servidor rodará em `http://localhost:3000`

Acesse a documentação Swagger em `http://localhost:3000/docs`

### Frontend

1. Navegue até a pasta frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 📁 O que há em cada pasta

### Backend (`backend/`)
- `src/` - Código principal da API
  - `controllers/` - Controladores da aplicação
  - `services/` - Lógica de negócio
  - `repositories/` - Acesso aos dados
  - `models/` - Modelos do banco de dados
  - `routes/` - Definição de rotas
  - `middlewares/` - Middlewares (autenticação, validação, etc)
  - `validators/` - Validações de entrada
  - `utils/` - Utilitários gerais
- `database/` - Migrações e seeders do banco de dados
- `config/` - Configurações da aplicação

### Frontend (`frontend/`)
- `src/` - Código React
  - `components/` - Componentes reutilizáveis
  - `pages/` - Páginas da aplicação
  - `routes/` - Configuração de rotas
  - `contexts/` - Context API para estado global
  - `services/` - Chamadas à API
  - `layouts/` - Layouts da aplicação

## 🛠️ Tecnologias

**Backend:**
- Express.js
- Sequelize (ORM)
- Docker Compose (banco de dados)

**Frontend:**
- React
- Vite
- ESLint

## 📝 Notas

Consulte os arquivos README específicos em `backend/` e `frontend/` para mais detalhes sobre cada parte do projeto.
