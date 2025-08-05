const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models'); // Ajuste aqui conforme seu index.js CommonJS
const auth = require('../middlewares/authenticate'); // Importe seu middleware de autenticação

const router = express.Router();

// Rota de Registro
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Verificar se o email já existe para evitar duplicatas
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Email já registrado.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      userId: user.id,
      name: user.name,
      email: user.email
    });
  } catch (error) {
    console.error('Erro ao registrar usuário:', error); // Log para depuração
    res.status(500).json({ error: 'Erro ao registrar usuário' });
  }
});

// Rota de Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    // ATENÇÃO: Substitua 'seuSegredoAqui' por uma variável de ambiente segura!
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'seuSegredoAqui', // Use variável de ambiente
      { expiresIn: '1h' }
    );

    res.json({
      userId: user.id,
      name: user.name,
      email: user.email,
      token: token,
      isLoggedIn: true,
    });

  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro ao processar login' });
  }
});

// ====================================================================
// NOVA ROTA: Obter usuário por ID
// ====================================================================
router.get('/:id', auth, async (req, res) => {
  try {
    const userId = req.params.id; // Pega o ID do usuário da URL

    // Busca o usuário no banco de dados
    const user = await User.findByPk(userId);

    // Se o usuário não for encontrado, retorna 404
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    // Opcional: Se quiser garantir que apenas o próprio usuário possa ver seus dados
    if (req.user.id.toString() !== userId.toString()) {
      return res.status(403).json({ error: 'Acesso negado: Você não tem permissão para ver este perfil.' });
     }

    // Retorna os dados do usuário (apenas os dados seguros e necessários)
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      // Não inclua a senha ou dados sensíveis aqui!
    });

  } catch (error) {
    console.error('Erro ao buscar usuário por ID:', error);
    res.status(500).json({ error: 'Erro interno do servidor ao buscar usuário.' });
  }
});

module.exports = router;