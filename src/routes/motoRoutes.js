const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/authMiddleware');
const resourceService = require('../services/resourceService');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const motos = await resourceService.readAllResources('MotoModel');
    return res.json(motos);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const moto = await resourceService.readResourceById('MotoModel', req.params.id);
    if (!moto) return res.status(404).json({ message: 'Moto não encontrada.' });
    return res.json(moto);
  } catch (error) {
    next(error);
  }
});

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const novaMoto = await resourceService.createResourceItem('MotoModel', req.body);
    return res.status(201).json(novaMoto);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const updatedMoto = await resourceService.updateResourceItem('MotoModel', req.params.id, req.body);
    if (!updatedMoto) return res.status(404).json({ message: 'Moto não encontrada.' });
    return res.json(updatedMoto);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authMiddleware, authorize(['admin']), async (req, res, next) => {
  try {
    const result = await resourceService.deleteResourceItem('MotoModel', req.params.id);
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Moto não encontrada.' });
    }
    return res.json({ message: 'Moto removida com sucesso.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
