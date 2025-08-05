const express = require('express');
const router = express.Router();
const { Posts, Users } = require('../models');

// Rota para criar um post
router.post('/', async (req, res) => {
  try {
    const post = req.body;
    const createdPost = await Posts.create(post);
    res.status(201).json(createdPost);
  } catch (error) {
    console.error('Erro ao criar post:', error);
    res.status(500).json({ error: error.message });
  }
});

// Rota para obter todos os posts
router.get('/', async (req, res) => {
  try {
    const posts = await Posts.findAll({
      include: [{
        model: Users,
        attributes: ['id', 'username', 'email'] // Campos do autor
      }],
      order: [['createdAt', 'DESC']] // Ordena do mais recente ao mais antigo
    });
    res.status(200).json(posts);
  } catch (error) {
    console.error('Erro ao obter posts:', error);
    res.status(500).json({ error: 'Erro ao obter posts' });
  }
});

module.exports = router;
