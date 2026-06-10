const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/authMiddleware');
const resourceService = require('../services/resourceService');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const carros = await resourceService.readAllResources('CarModel');
    return res.json(carros);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const carro = await resourceService.readResourceById('CarModel', req.params.id);
    if (!carro) return res.status(404).json({ message: 'Carro não encontrado.' });
    return res.json(carro);
  } catch (error) {
    next(error);
  }
});

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const novoCarro = await resourceService.createResourceItem('CarModel', req.body);
    return res.status(201).json(novoCarro);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const updatedCarro = await resourceService.updateResourceItem('CarModel', req.params.id, req.body);
    if (!updatedCarro) return res.status(404).json({ message: 'Carro não encontrado.' });
    return res.json(updatedCarro);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authMiddleware, authorize(['admin']), async (req, res, next) => {
  try {
    const result = await resourceService.deleteResourceItem('CarModel', req.params.id);
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Carro não encontrado.' });
    }
    return res.json({ message: 'Carro removido com sucesso.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
