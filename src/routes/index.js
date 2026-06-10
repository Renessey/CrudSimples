const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const carroRoutes = require('./carroRoutes');
const motoRoutes = require('./motoRoutes');
const roupaRoutes = require('./roupaRoutes');
const usersRoutes = require('./usersRoutes');

router.use('/auth', authRoutes);
router.use('/carros', carroRoutes);
router.use('/motos', motoRoutes);
router.use('/roupas', roupaRoutes);
router.use('/users', usersRoutes);

module.exports = router;
