const express = require('express');
const router = express.Router();
const { Routine } = require('../models');
const authenticate = require('../middlewares/authenticate');

// Criar uma nova rotina
router.post('/', authenticate, async (req, res) => {
  console.log('Post recebido em /routine', req.body);
  try {
    const { title, description } = req.body;
    const userId = req.user.id; // Pega do token

    const routine = await Routine.create({ title, description, userId });
    res.status(201).json(routine);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar todas as rotinas
router.get('/', authenticate, async (req, res) => {
  try {
    const routines = await Routine.findAll({ where: { userId: req.user.id } });
    res.json(routines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Buscar rotina por ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const routine = await Routine.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada' });
    }
    res.json(routine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Atualizar rotina por ID
router.put('/:id', authenticate, async (req, res) => {
  try {
    const routine = await Routine.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada' });
    }
    await routine.update(req.body);
    res.json(routine);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// Deletar rotina por ID
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const routine = await Routine.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!routine) {
      return res.status(404).json({ error: 'Rotina não encontrada' });
    }
    await routine.destroy();
    res.json({ message: 'Rotina excluída com sucesso' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
