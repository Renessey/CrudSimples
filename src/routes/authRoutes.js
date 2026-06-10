const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/authMiddleware');
const userService = require('../services/userService');

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    await userService.registerUser(email, password);
    return res.status(201).json({ message: 'Cadastro realizado com sucesso.' });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    const authResult = await userService.loginUser(email, password);
    return res.json(authResult);
  } catch (error) {
    next(error);
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  const user = req.user || {};
  return res.json({ id: user.id, email: user.email, roles: user.roles });
});

router.post('/register-admin', authMiddleware, authorize(['admin']), async (req, res, next) => {
  try {
    const { email, password, role = 'user' } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    await userService.registerUser(email, password, role);
    return res.status(201).json({ message: 'Usuário criado com sucesso.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
