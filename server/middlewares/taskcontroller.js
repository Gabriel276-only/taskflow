const { RoutineTask, Routine } = require('../models'); // ajuste conforme sua estrutura

async function validateTaskOwnership(req, res, next) {
  console.log("req.user:", req.user);
  try {
    const taskId = req.params.id;
    const userId = req.user.id;

    const task = await RoutineTask.findByPk(taskId, {
      include: {
        model: Routine,
        as: 'routine',
      },
    });

    if (!task) {
      console.log('Tarefa não encontrada:', taskId);
      return res.status(404).json({ message: 'Tarefa não encontrada.' });
    }

    if (task.routine.userId.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'Acesso negado à tarefa.' });
    }

    req.task = task; // deixa disponível pro próximo controller
    next();
  } catch (err) {
    res.status(500).json({ message: 'Erro ao validar tarefa.' });
    console.error(err);
  }
}

module.exports = validateTaskOwnership;
