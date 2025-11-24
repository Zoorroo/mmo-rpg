const express = require('express');
const personnageController = require('./personnage.controller');
const log = require('../../middleware/log');
const auth = require('../auth/auth.middleware');

const router = express.Router();

<<<<<<< Updated upstream
=======
router.use(auth, log);
>>>>>>> Stashed changes
router.get('/', personnageController.getAll);
router.get('/:id', personnageController.getById);
router.post('/', personnageController.create);
router.patch('/:id/xp', personnageController.gainXP);
router.patch('/:id/stats', personnageController.updateStats);
router.put('/:id', personnageController.update);
router.delete('/:id', personnageController.delete);

module.exports = router;