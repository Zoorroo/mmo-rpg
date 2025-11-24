const express = require('express');
const sortController = require('./sort.controller.js');
const hasRole = require('../role/hasRole.middleware.js') 
const router = express.Router();

router.get('/',sortController.getAll);
router.get('/:id',sortController.getById);
router.post('/', hasRole('ADM'), sortController.create);
router.put('/:id', hasRole('ADM'), sortController.update);
router.delete('/:id', hasRole('ADM'), sortController.delete);

module.exports = router;