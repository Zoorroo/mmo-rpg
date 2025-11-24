const express = require('express');
const mapController = require('./map.controller.js');
const log = require('../../middleware/log.js');
const admin = require('../../middleware/admin.js');
const router = express.Router();

// Routes admin seulement pour les maps
router.get('/', log, mapController.getAll);
router.get('/:id', log, mapController.getById);
router.post('/', log, admin, mapController.create);
router.put('/:id', log, admin, mapController.update);
router.delete('/:id', log, admin, mapController.delete);

module.exports = router;