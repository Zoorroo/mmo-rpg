const express = require('express');
const sortController = require('./sort.controller');
const auth = require('../auth/auth.middleware');
const admin = require('../../middleware/admin');

const router = express.Router();

router.use(auth);
router.get('/', admin, sortController.getAll);
router.get('/:id', admin, sortController.getById);
router.post('/', admin, sortController.create);
router.put('/:id', admin, sortController.update);
router.delete('/:id', admin, sortController.delete);

router.post('/:id/lancer', sortController.launchSpell);
router.post('/combat/fin', sortController.resolveFight);

module.exports = router;