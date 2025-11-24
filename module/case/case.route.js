const express = require('express');
const hasRole = require('../role/hasRole.middleware.js');
const auth = require('../auth/auth.middleware.js'); 
const caseController = require('./case.controller.js');
const router = express.Router();

router.get('/', auth, caseController.getAll);
router.get('/:id', auth, caseController.getById);
router.post('/', auth, hasRole('ADM'), caseController.create);
router.put('/:id', auth, hasRole('ADM'), caseController.update);
router.delete('/:id', auth, hasRole('ADM'), caseController.delete);

module.exports = router;