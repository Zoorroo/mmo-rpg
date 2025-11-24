const express = require('express');
const personnageController = require('./personnage.controller.js');
const log = require('../../middleware/log.js');
const router = express.Router();

router.get('/', personnageController.getAll);
router.get('/:id', personnageController.getById);
router.post('/', personnageController.create);
router.patch('/:id/xp', personnageController.gainXP);
router.patch('/:id/stats', personnageController.updateStats);
router.put('/:id', personnageController.update);
router.delete('/:id', personnageController.delete);

module.exports = router;