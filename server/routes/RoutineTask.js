const express = require('express');
const db = require('../models'); // Ajuste o caminho conforme necessário
const router = express.Router();
const { RoutineTask, Routine, TaskCompletion } = db;
const auth = require('../middlewares/authenticate'); // Middleware de autenticação
const validateTaskOwnership = require('../middlewares/taskcontroller');

// =====================
// Middleware
// =====================

/**
 * Middleware para verificar se a rotina existe.
 */
async function checkRoutineExists(req, res, next) {
  const routineId = req.body.routineId || req.params.routineId;
  try {
    const routine = await Routine.findByPk(routineId);
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada' });
    }
    req.routine = routine;
    next();
  } catch (err) {
    console.error('Erro ao verificar rotina:', err);
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
}

// =====================
// Handlers
// =====================

/**
 * Cria ou atualiza a conclusão de uma tarefa em uma data específica.
 */
async function createOrUpdateTaskCompletion(req, res) {
  const { taskId, date, completed } = req.body;
  if (!taskId || !date || completed === undefined) {
    return res.status(400).json({ error: 'taskId, date e completed são obrigatórios' });
  }
  try {
    let record = await TaskCompletion.findOne({ where: { taskId, date } });
    if (record) {
      record.completed = completed;
      await record.save();
    } else {
      record = await TaskCompletion.create({ taskId, date, completed });
    }
    res.json(record);
  } catch (error) {
    console.error('Erro ao atualizar conclusão da tarefa:', error);
    res.status(500).json({ error: 'Erro ao atualizar conclusão da tarefa' });
  }
}

/**
 * Lista tarefas de uma rotina.
 */

async function listRoutineTasks(req, res) {
  const { routineId } = req.params;

  const today = new Date().toISOString().slice(0, 10); // Formato YYYY-MM-DD
  
  try {
    // Verifica se a rotina existe
    const routine = await Routine.findByPk(routineId);
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada.' });
    }

    // Busca as tarefas associadas à rotina
    const tasks = await RoutineTask.findAll({
      where: { routineId: req.params.routineId },
      include: [{
        model: TaskCompletion,
        where: { date: today },
        as: 'completions',
        required: false
      }] 
    });

    if (tasks.length === 0) {
      return res.status(404).json({ error: 'Nenhuma tarefa encontrada para esta rotina.' });
    }

    res.json(tasks);
  } catch (err) {
    console.error('Erro ao buscar tarefas:', err);
    res.status(500).json({ error: 'Erro ao buscar tarefas' });
  }
}
/**



// Rota para listar tarefas de uma rotina
router.get('/routine/:routineId/tasks', auth, listRoutineTasks);


 */
async function getTaskById(req, res) {
  try {
    const task = await RoutineTask.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    // Verifica se a tarefa pertence ao usuário autenticado
    if (task.routine.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: 'Acesso negado à tarefa' });
    }
    res.json(task);
  } catch (err) {
    console.error('Erro ao buscar tarefa:', err);
    res.status(500).json({ error: 'Erro ao buscar tarefa' });
  }
}

/**
 * Cria uma nova tarefa.
 */
async function createTask(req, res) {
  try {
    const { description, routineId } = req.body;
    const userId = req.user.id; // Obtém o ID do usuário autenticado

    if (!description || !routineId) {
      return res.status(400).json({ error: 'Descrição e routineId são obrigatórios' });
    }

    const routine = await Routine.findByPk(routineId);
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada para criar a tarefa.' });
    }

    if (routine.userId.toString() !== req.user.id.toString()) {
      return res.status(403).json({ error: 'Acesso negado: Você não tem permissão para adicionar tarefas a esta rotina.' });
    }

    const task = await RoutineTask.create({ description, routineId, userId });
    res.status(201).json(task);
  } catch (error) {
    console.error('Erro ao criar tarefa:', error);
    res.status(500).json({ error: 'Erro interno ao criar tarefa.' });
  }
}

/**
 * Atualiza uma tarefa.
 */
async function updateTask(req, res) {
  const { id } = req.params;
  const { description, done } = req.body;
  try {
    const task = await RoutineTask.findByPk(id);
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    if (description !== undefined) task.description = description;
    if (done !== undefined) task.done = done;
    await task.save();
    res.json(task);
  } catch (err) {
    console.error('Erro ao atualizar tarefa:', err);
    res.status(500).json({ error: 'Erro ao atualizar tarefa' });
  }
}

/**
 * Deleta uma tarefa.
 */
async function deleteTask(req, res) {
  try {
    const task = await RoutineTask.findByPk(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    await task.destroy();
    res.json({ message: 'Tarefa excluída com sucesso' });
  } catch (err) {
    console.error('Erro ao excluir tarefa:', err);
    res.status(500).json({ error: 'Erro ao excluir tarefa' });
  }
}

/**
 * Deleta a conclusão de uma tarefa para uma data específica.
 */
async function deleteTaskCompletion(req, res) {
  const { taskId, date } = req.query;
  if (!taskId || !date) {
    return res.status(400).json({ error: 'taskId e date são obrigatórios' });
  }
  try {
    const deleted = await TaskCompletion.destroy({ where: { taskId, date } });
    if (deleted) {
      res.json({ message: 'Conclusão removida com sucesso' });
    } else {
      res.status(404).json({ error: 'Registro de conclusão não encontrado' });
    }
  } catch (error) {
    console.error('Erro ao remover conclusão da tarefa:', error);
    res.status(500).json({ error: 'Erro ao remover conclusão da tarefa' });
  }
}

/**
 * Verifica status de conclusão das tarefas por data.
 */
async function getTasksStatusByDate(req, res) {
  const { routineId } = req.params;
  const date = req.query.date || new Date().toISOString().slice(0, 10);
  if (!date) {
    return res.status(400).json({ error: 'Data é obrigatória' });
  }
  try {
    const tasks = await RoutineTask.findAll({
      where: { routineId },
      include: [{
        model: TaskCompletion,
        as: 'completions',
        where: { date:today },
        required: false
      }]
    });
    const result = tasks.map(task => ({
      id: task.id,
      description: task.description,
      completed: Array.isArray(task.completions) && task.completions.length > 0
        ? task.completions[0].completed
        : false
    }));
    res.json(result);
  } catch (err) {
    console.error('Erro ao buscar status das tarefas:', err);
    res.status(500).json({ error: 'Erro ao buscar status das tarefas' });
  }
}



// =====================
// Routes
// =====================

router.post('/', auth, createTask);
router.post('/completion', auth, createOrUpdateTaskCompletion);
router.get('/routines/:routineId', auth, checkRoutineExists, listRoutineTasks);
router.get('/routines/:routineId/tasks', auth, listRoutineTasks);
router.get('/:id', auth, validateTaskOwnership, getTaskById);
router.patch('/:id', auth, validateTaskOwnership, updateTask);
router.delete('/:id', auth, validateTaskOwnership, deleteTask);
router.delete('/completion', auth, deleteTaskCompletion);
router.get('/status/:routineId', auth, checkRoutineExists, getTasksStatusByDate);


module.exports = router;
