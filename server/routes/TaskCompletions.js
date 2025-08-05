const express = require('express');
const router = express.Router();
const { TaskCompletion } = require('../models');

// Marcar tarefa como concluída (sem autenticação)
router.post('/routineTask/:taskId/completion', async (req, res) => {
  const { completed } = req.body;
  const { taskId } = req.params;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'O campo "completed" deve ser booleano (true ou false).' });
  }

  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  try {
    const [record, created] = await TaskCompletion.findOrCreate({
      where: { taskId, date: today },
      defaults: { completed }
    });

    if (!created) {
      record.completed = completed;
      await record.save();
    }

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao salvar status de conclusão.' });
  }
});

// Obter status de conclusão por data (sem autenticação)
router.get('/tasks/:taskId/completion/:date', async (req, res) => {
  const { taskId, date } = req.params;

  try {
    const record = await TaskCompletion.findOne({
      where: { taskId, date }
    });

    res.json(record || { completed: false });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar status de conclusão.' });
  }
});

module.exports = router;
