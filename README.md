# 🚗 Trabalhop2 - API Multi-Banco de Dados

Uma API REST robusta e escalável desenvolvida com **Node.js + Express**, integrando dois bancos de dados diferentes (**MongoDB** para dados de recursos e **PostgreSQL** para gerenciamento de usuários) com autenticação JWT e documentação automática via Swagger.

## 📋 Características Principais

- **🔐 Autenticação JWT**: Sistema seguro de login e registro com hash de senha
- **👤 Gestão de Usuários**: Administração de usuários com roles (admin/user) em PostgreSQL
- **📦 CRUDs Completos**: Operações Create, Read, Update, Delete para:
  - Carros
  - Motos
  - Roupas
- **💾 Multi-Banco de Dados**: 
  - **PostgreSQL**: Gerenciamento de usuários e autenticação
  - **MongoDB**: Armazenamento de recursos (carros, motos, roupas)
- **📚 Documentação Swagger**: API documentada automaticamente em `/api-docs`
- **🧪 Testes Automatizados**: Jest + Supertest para cobertura de integração
- **🐳 Docker**: Containerização completa com Docker Compose

## 🏗️ Estrutura do Projeto

```
src/
├── app.js                 # Configuração principal da aplicação Express
├── swagger.js             # Setup do Swagger/OpenAPI
├── swagger.json           # Documentação da API
├── config/
│   ├── db_mongo.js       # Configuração MongoDB
│   └── db_postgres.js    # Configuração PostgreSQL
├── middleware/
│   ├── authMiddleware.js # Validação JWT
│   └── errorHandler.js   # Tratamento de erros
├── models/
│   ├── CarModel.js       # Schema do Mongoose para Carros
│   ├── MotoModel.js      # Schema do Mongoose para Motos
│   ├── RoupaModel.js     # Schema do Mongoose para Roupas
│   └── index.js          # Inicialização dos modelos
├── routes/
│   ├── authRoutes.js     # Endpoints de autenticação
│   ├── carroRoutes.js    # CRUD de carros
│   ├── motoRoutes.js     # CRUD de motos
│   ├── roupaRoutes.js    # CRUD de roupas
│   ├── usersRoutes.js    # CRUD de usuários (admin)
│   └── index.js          # Centralização de rotas
└── services/
    ├── userService.js    # Lógica de autenticação e usuários
    └── resourceService.js # Lógica compartilhada de recursos
```

## 🚀 Como Começar

### Pré-requisitos

- **Docker** e **Docker Compose** instalados
- **Node.js** 14+ (opcional, se executar localmente)
- **npm** (opcional, se executar localmente)

### Instalação com Docker (Recomendado)

1. **Clone o repositório ou extraia os arquivos**

```bash
cd Trabalhop2
```

2. **Configure o arquivo `.env`** (já incluído com valores padrão):

```env
PORT=3000
JWT_SECRET="9fK$2mN!xR7#pQ8@vL3zA1sD6wE0tY4uB5cH9jN"
PGUSER=userdev
PGFIRST=postgres
PGPASSWORD=mypassword
PGHOST=db_sql
PGPORT=5432
MONGO_URI="mongodb://mongo:27017/api_multidb"
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

3. **Inicie os containers**:

```bash
docker-compose up -d
```

4. **Verifique se está rodando**:

```bash
docker-compose ps
```

### Instalação Local

1. **Instale as dependências**:

```bash
npm install
```

2. **Configure um banco de dados local** (MongoDB na porta 27017 e PostgreSQL na porta 5432)

3. **Inicie a aplicação**:

```bash
npm start
```

Ou em modo desenvolvimento:

```bash
npm run dev
```

## 📡 Endpoints da API

### 🔑 Autenticação (`/api/auth`)

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/auth/register` | Registrar novo usuário |
| POST | `/api/auth/login` | Fazer login e obter token JWT |

**Exemplo - Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

### 🚗 Carros (`/api/carros`)

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/carros` | Listar todos os carros |
| POST | `/api/carros` | Criar novo carro |
| GET | `/api/carros/:id` | Obter detalhes de um carro |
| PUT | `/api/carros/:id` | Atualizar carro |
| DELETE | `/api/carros/:id` | Deletar carro |

### 🏍️ Motos (`/api/motos`)

Mesma estrutura de endpoints que carros.

### 👕 Roupas (`/api/roupas`)

Mesma estrutura de endpoints que carros.

### 👥 Usuários (`/api/users`) - Requer Admin

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/users` | Listar todos os usuários |
| POST | `/api/users` | Criar novo usuário (admin) |
| GET | `/api/users/:id` | Obter detalhes do usuário |
| PUT | `/api/users/:id` | Atualizar usuário |
| DELETE | `/api/users/:id` | Deletar usuário |

## 📚 Documentação Swagger

Após iniciar a aplicação, acesse a documentação interativa:

```
http://localhost:3000/api-docs
```

Lá você pode:
- Visualizar todos os endpoints
- Testar as requisições diretamente
- Ver exemplos de request/response

## 🧪 Testes

Execute os testes automatizados:

```bash
npm test
```

Os testes cobrem:
- ✅ Autenticação (login, registro)
- ✅ CRUDs de recursos (carros, motos, roupas)
- ✅ Gestão de usuários
- ✅ Validação de permissões
- ✅ Tratamento de erros

## 🔐 Autenticação

A API usa **JWT (JSON Web Tokens)** para autenticação. Para acessar endpoints protegidos:

1. Faça login em `/api/auth/login`
2. Copie o token retornado
3. Adicione o token no header `Authorization: Bearer {token}` nas requisições

**Exemplo:**
```bash
curl -X GET http://localhost:3000/api/carros \
  -H "Authorization: Bearer seu_token_aqui"
```

## 💾 Bancos de Dados

### PostgreSQL
- **Porta**: 5432
- **Banco**: postgres
- **Usuário**: userdev
- **Senha**: mypassword
- **Tabelas**: users (com campos id, email, password, role)

### MongoDB
- **URL**: mongodb://mongo:27017/api_multidb
- **Coleções**: cars, motos, roupas (criadas automaticamente)

## 🐛 Troubleshooting

### Erro de conexão na porta 3000

```bash
# Verifique se os containers estão rodando
docker-compose ps

# Se não estiverem, reinicie
docker-compose down
docker-compose up -d
```

### Erro de conexão com PostgreSQL

```bash
# Verifique os logs
docker-compose logs app

# Reinicie apenas o app
docker-compose restart app
```

### MongoDB não conecta

```bash
# Verifique a URL no .env
# Padrão: mongodb://mongo:27017/api_multidb

docker-compose logs mongo
```

## 📦 Dependências Principais

- **express** (5.2.1): Framework web
- **mongoose** (9.6.3): ODM para MongoDB
- **pg** (8.21.0): Driver PostgreSQL
- **jsonwebtoken** (9.0.3): Autenticação JWT
- **bcrypt** (6.0.0): Hash de senhas
- **swagger-ui-express** (5.0.1): Documentação Swagger
- **jest** (30.4.2): Framework de testes
- **supertest** (7.2.2): Testes HTTP

## 👨‍💻 Desenvolvimento

Para contribuir com melhorias:

1. Crie uma branch: `git checkout -b feature/sua-feature`
2. Faça suas alterações e teste: `npm test`
3. Envie um pull request

## 📝 Variáveis de Ambiente

Edite o arquivo `.env` para customizar:

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| PORT | Porta da aplicação | 3000 |
| JWT_SECRET | Chave secreta JWT | (configurada) |
| PGUSER | Usuário PostgreSQL | userdev |
| PGPASSWORD | Senha PostgreSQL | mypassword |
| PGHOST | Host PostgreSQL | db_sql |
| PGFIRST | Banco PostgreSQL | postgres |
| MONGO_URI | URL de conexão MongoDB | mongodb://mongo:27017/api_multidb |
| ADMIN_EMAIL | Email do admin padrão | admin@example.com |
| ADMIN_PASSWORD | Senha do admin padrão | admin123 |

## 📄 Licença

ISC

## 🤝 Suporte

Para problemas ou dúvidas, verifique:
- Logs dos containers: `docker-compose logs`
- Documentação Swagger: `http://localhost:3000/api-docs`
- Arquivo `.env` com configurações corretas
