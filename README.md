# T3 SaaS Challenge

## Objetivo

Desenvolver uma aplicação full stack utilizando o **T3 Stack**, aplicando boas práticas de arquitetura, tipagem forte ponta a ponta e validação de dados.  
O desafio simula um cenário real de um produto SaaS com autenticação, dashboard e gerenciamento de tarefas.

---

## Stack Utilizada

A aplicação utiliza obrigatoriamente as seguintes tecnologias:

- **Next.js** (App Router)  
- **TypeScript**  
- **tRPC** para comunicação entre frontend e backend  
- **Drizzle ORM** para acesso ao banco de dados  
- **Better Auth** para autenticação  
- **Zod** para validação e tipagem de schemas  
- **Tailwind CSS** para estilização  
- **shadcn/ui** para componentes de interface  

---

## Funcionalidades

### 1. Autenticação

- Tela de **Sign Up** (Cadastro)  
- Tela de **Sign In** (Login)  
- Proteção de rotas autenticadas  
- Logout  
- Todos os dados de entrada validados com **Zod**

### 2. Dashboard

- Layout com **sidebar**  
- Área principal de conteúdo  
- Exibição das informações básicas do usuário autenticado  

### 3. Sidebar

- Link para **Dashboard**  
- Link para **Usuários** (listagem simples ou placeholder)  
- Link para **Tasks**  
- Botão de **Logout**  

### 4. CRUD de Tasks

- Criar task  
- Listar tasks  
- Editar task  
- Excluir task  

**Regras obrigatórias:**

- As tasks estão associadas ao usuário autenticado  
- Apenas o dono da task pode visualizar, editar ou excluir  
- Validação de todas as entradas com **Zod**, tanto no frontend quanto no backend (tRPC)  

---

## Infraestrutura

A infraestrutura do projeto foi mantida simples e alinhada ao escopo do desafio, utilizando **Docker** apenas para a aplicação e o banco de dados, com execução das migrações a partir do próprio container da aplicação.  

Foi implementado um pipeline de **Integração Contínua (CI)** para validar automaticamente lint, testes unitários e verificações básicas de segurança com `npm audit` e **Trivy**, garantindo qualidade e prevenção de regressões sem adicionar complexidade desnecessária.  

Um fluxo de **CD** não foi incluído por não haver ambiente de deploy previsto, e a configuração do CI foi realizada após a estabilização da base do projeto, evitando retrabalho comum em configurações prematuras.

---

## Banco de Dados

A modelagem foi mantida propositalmente simples, composta apenas pelas entidades **users** e **tasks**, refletindo o escopo do desafio e evitando **overengineering**.  

O vínculo obrigatório entre task e usuário é garantido no banco de dados, enquanto as regras de autorização (visualizar, editar e excluir) são aplicadas na camada de aplicação via **tRPC**, com base na sessão autenticada, mantendo separação clara de responsabilidades.  

O uso de **cache** não foi adotado, pois o sistema trabalha com dados fortemente associados ao usuário autenticado, com baixo volume e alta frequência de atualização (criação, edição e exclusão de tasks). Nesse contexto, o acesso direto ao banco é suficiente e mais confiável, evitando complexidade adicional relacionada à invalidação e consistência de dados.

---

## Backend / Frontend

A autenticação foi implementada com **Better Auth** utilizando credenciais (email e senha), conforme o escopo do desafio, sem inclusão de OAuth para evitar complexidade desnecessária.  

A interface utiliza componentes do **shadcn/ui**, priorizando consistência visual, acessibilidade e reutilização.  

Na **dashboard**, as chamadas são realizadas em batch para reduzir requisições e melhorar a performance inicial, enquanto os formulários utilizam **Server Actions** para simplificar a lógica no client e aumentar a segurança.  

Foram implementados apenas **testes unitários**, com foco na validação da lógica de negócio, por serem suficientes para o escopo do projeto.

---

## Rodando o Projeto

### Pré-requisitos

- Docker e Docker Compose  
- Node.js >= 20  

### Passos

1. Clone o repositório:

```bash
git clone <REPO_URL>
cd t3-saas-challenge

Configure as variáveis de ambiente em .env (ex.: banco de dados, porta, secret do Better Auth)

Inicie os containers:

docker compose -f docker-compose.dev.yml up --build

O comando irá instalar dependências, executar migrações com Drizzle e iniciar a aplicação em http://localhost:3000.

Acesse a aplicação e teste as funcionalidades de autenticação, dashboard e tasks.

Decisões Técnicas e Arquiteturais

- Tipagem forte ponta a ponta com TypeScript + Zod + tRPC

- Validação única de schemas, compartilhada entre frontend e backend

- Separação clara entre regras de negócio (backend) e apresentação (frontend)

- Docker utilizado para simplicidade, consistência e isolamento do ambiente

- CI para validação automática de lint, testes e segurança, garantindo qualidade

- Componentes reutilizáveis e acessíveis com shadcn/ui e TailwindCSS