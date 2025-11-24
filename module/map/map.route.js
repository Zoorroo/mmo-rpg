const express = require('express');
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

module.exports = router;