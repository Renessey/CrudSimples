const express = require('express');
const router = express.Router();
const { authMiddleware, authorize } = require('../middleware/authMiddleware');
const resourceService = require('../services/resourceService');

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const roupas = await resourceService.readAllResources('RoupaModel');
    return res.json(roupas);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', authMiddleware, async (req, res, next) => {
  try {
    const roupa = await resourceService.readResourceById('RoupaModel', req.params.id);
    if (!roupa) return res.status(404).json({ message: 'Roupa não encontrada.' });
    return res.json(roupa);
  } catch (error) {
    next(error);
  }
});

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const novaRoupa = await resourceService.createResourceItem('RoupaModel', req.body);
    return res.status(201).json(novaRoupa);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authMiddleware, async (req, res, next) => {
  try {
    const updatedRoupa = await resourceService.updateResourceItem('RoupaModel', req.params.id, req.body);
    if (!updatedRoupa) return res.status(404).json({ message: 'Roupa não encontrada.' });
    return res.json(updatedRoupa);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authMiddleware, authorize(['admin']), async (req, res, next) => {
  try {
    const result = await resourceService.deleteResourceItem('RoupaModel', req.params.id);
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Roupa não encontrada.' });
    }
    return res.json({ message: 'Roupa removida com sucesso.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
