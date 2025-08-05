const express = require('express');
const cors = require('cors');
const app = express();

// Configurações básicas
app.use(cors());
app.use(express.json());

// Middleware para log de requisições
app.use((req, res, next) => {
  console.log(`Requisição recebida: ${req.method} ${req.url}`);
  next();
});

// Conexão com o banco de dados
const db = require('./models');


// Rotas
const routineRoutes = require('./routes/Routine');
const routineTaskRoutes = require('./routes/RoutineTask');
const taskCompletionRoutes = require('./routes/TaskCompletions');
const taskStatusRoutes = require('./routes/TaskStatusRoutes');

const authRoutes = require('./routes/auth');

// Rota pública (sem autenticação)
app.use('/auth', authRoutes);

// Rotas protegidas (com autenticação)
app.use('/routine',  routineRoutes);
app.use('/tasks',  routineTaskRoutes);
app.use('/taskCompletions',  taskCompletionRoutes);
app.use('/taskStatusRoutes', taskStatusRoutes);


// Inicialização do servidor
db.sequelize.sync()
  .then(() => {
    app.listen(5000, () => {
      console.log('Server running on http://localhost:5000');
    });
  })
  .catch(err => {
    console.error('Database sync error:', err);
  });