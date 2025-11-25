const express = require('express');
const sortController = require('./sort.controller');
const auth = require('../auth/auth.middleware');
<<<<<<< Updated upstream
const hasRole = require('../role/hasRole.middleware');
const router = express.Router();

router.get('/', auth, hasRole('ADM'), sortController.getAll);
router.get('/:id', auth, hasRole('ADM'), sortController.getById);
router.post('/', auth, hasRole('ADM'), sortController.create);
router.put('/:id', auth, hasRole('ADM'), sortController.update);
router.delete('/:id', auth, hasRole('ADM'), sortController.delete);
=======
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
>>>>>>> Stashed changes

router.get('/', auth);

module.exports = router;