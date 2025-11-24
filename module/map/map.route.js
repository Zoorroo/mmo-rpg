const express = require('express');
const mapController = require('./map.controller.js');
const hasRole = require('../role/hasRole.middleware.js');
const router = express.Router();

// Routes admin seulement pour les maps
router.get('/', mapController.getAll);
router.get('/:id', mapController.getById);
router.post('/', hasRole('ADM'), mapController.create);
router.put('/:id', hasRole('ADM'), mapController.update);
router.delete('/:id', hasRole('ADM'), mapController.delete);

module.exports = router;