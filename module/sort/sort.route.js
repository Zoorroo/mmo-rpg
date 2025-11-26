const express = require('express');
const sortController = require('./sort.controller');
const auth = require('../auth/auth.middleware');
const hasRole = require('../role/hasRole.middleware');
const router = express.Router();

router.get('/', auth, hasRole('ADM'), sortController.getAll);
router.get('/:id', auth, hasRole('ADM'), sortController.getById);
router.post('/', auth, hasRole('ADM'), sortController.create);
router.put('/:id', auth, hasRole('ADM'), sortController.update);
router.delete('/:id', auth, hasRole('ADM'), sortController.delete);

// Routes de combat (accessibles aux joueurs authentifiés)
router.post('/lancer', auth, sortController.lancerSort);
//router.post('/finCombat', auth, sortController.finCombat);

module.exports = router;