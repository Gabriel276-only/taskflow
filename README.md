# TaskFlow - Gerenciador de Rotinas, Tarefas e Usuários

TaskFlow é uma aplicação web que permite o controle completo de rotinas e tarefas, com gerenciamento de usuários integrado. Ideal para equipes ou uso pessoal, o sistema organiza atividades diárias de forma prática e eficiente.

## 🚀 Funcionalidades

- ✅ Cadastro e autenticação de usuários
- 📋 Criação e listagem de rotinas
- 🗂️ Adição, edição, exclusão e marcação de tarefas (como concluídas ou pendentes)
- 🔄 Atualização de status em tempo real
- 📊 Interface clara e responsiva (React + TailwindCSS)

## 🛠️ Tecnologias Utilizadas

- **Front-end**: React, React Router, TailwindCSS
- **Back-end**: Node.js, Express
- **Banco de dados**: MySQL
- **Integração**: Axios

## Como rodar o projeto localmente

### Pré-requisitos:
- Node.js
- MySQL
- Git

### Passos:

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/taskflow.git
   cd taskflow
   npm install
   ```

2. Configure o .env com suas credenciais do banco de dados:
      ```
      DB_HOST=localhost
      DB_USER=root
      DB_PASSWORD=sua_senha
      DB_NAME=taskflow_db
      ```
3. Rode as migrações (se houver) ou crie as tabelas no banco de dados.

4. Inicie o servidor:
```
   npm start
```
 5. Acesse o aplicativo em `http://localhost:3000`


