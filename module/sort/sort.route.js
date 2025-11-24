const express = require('express');
const sortController = require('./sort.controller.js');
const hasRole = require('../role/hasRole.middleware.js');
const auth = require('../auth/auth.middleware.js'); 
const router = express.Router();

router.get('/', auth, sortController.getAll);
router.get('/:id', auth, sortController.getById);
router.post('/', auth, hasRole('ADM'), sortController.create);
router.put('/:id', auth, hasRole('ADM'), sortController.update);
router.delete('/:id', auth, hasRole('ADM'), sortController.delete);

module.exports = router;