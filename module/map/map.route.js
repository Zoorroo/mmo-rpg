const express = require('express');
<<<<<<< Updated upstream
const mapController = require('./map.controller.js');
const hasRole = require('../role/hasRole.middleware.js');
const router = express.Router();

// Routes admin seulement pour les maps
router.get('/', mapController.getAll);
router.get('/:id', mapController.getById);
router.post('/', hasRole('ADM'), mapController.create);
router.put('/:id', hasRole('ADM'), mapController.update);
router.delete('/:id', hasRole('ADM'), mapController.delete);
=======
const mapController = require('./map.controller');
const log = require('../../middleware/log');
const admin = require('../../middleware/admin');
const auth = require('../auth/auth.middleware');

const router = express.Router();

router.use(auth, log);
router.get('/', mapController.getAll);
router.get('/:id', mapController.getById);
router.post('/', admin, mapController.create);
router.put('/:id', admin, mapController.update);
router.delete('/:id', admin, mapController.delete);
>>>>>>> Stashed changes

module.exports = router;