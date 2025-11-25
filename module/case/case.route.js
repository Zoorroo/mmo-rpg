const express = require('express');
const auth = require('../auth/auth.middleware');
const hasRole = require('../role/hasRole.middleware');
const admin = require('../../middleware/admin');
const caseController = require('./case.controller');

const router = express.Router();

router.get('/', auth, hasRole('ADM'), caseController.getAll);
router.get('/:id', auth, hasRole('ADM'), caseController.getById);
router.post('/', auth, hasRole('ADM'), admin, caseController.create);
router.put('/:id', auth, hasRole('ADM'), admin, caseController.update);
router.delete('/:id', auth, hasRole('ADM'), admin, caseController.delete);

module.exports = router;
