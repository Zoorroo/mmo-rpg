const express = require('express');
const personnageController = require('./personnage.controller.js');
const log = require('../../middleware/log.js');
const router = express.Router();

router.get('/', log, personnageController.getAll);
router.get('/:id', log, personnageController.getById);
router.post('/', log, personnageController.create);
router.patch('/:id/xp', log, personnageController.gainXP);
router.patch('/:id/stats', log, personnageController.updateStats);
router.put('/:id', log, personnageController.update);
router.delete('/:id', log, personnageController.delete);

module.exports = router;