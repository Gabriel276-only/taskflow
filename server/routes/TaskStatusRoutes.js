const express = require('express');
const router = express.Router();
const { RoutineTask, TaskCompletion } = require('../models');
const { Op } = require('sequelize');

// GET /routineTasks/status/:routineId?date=YYYY-MM-DD
router.get('/status/:routineId', async (req, res) => {
  const { routineId } = req.params;
  const date = req.query.date || new Date().toISOString().slice(0, 10); // Default: hoje

  try {
    // 1. Busca as tarefas da rotina
    const tasks = await RoutineTask.findAll({
      where: { routineId }
    });

    // 2. Busca os status de conclusão dessas tarefas
    const completions = await TaskCompletion.findAll({
      where: {
        taskId: { [Op.in]: tasks.map(t => t.id) },
        date
      }
    });

    // 3. Mapeia status para facilitar comparação
    const completionMap = {};
    completions.forEach(c => {
      completionMap[c.taskId] = c.completed;
    });

    // 4. Responde com tarefas + completed
    const result = tasks.map(task => ({
      id: task.id,
      description: task.description,
      completed: completionMap[task.id] || false
    }));

    res.json(result);
  } catch (err) {
    console.error('Erro ao obter status das tarefas:', err);
    res.status(500).json({ error: 'Erro ao buscar status das tarefas' });
  }
});

module.exports = router;
