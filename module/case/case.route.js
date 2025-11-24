const express = require('express');
const hasRole = require('../role/hasRole.middleware.js') 
const caseController = require('./case.controller.js');
const router = express.Router();

router.get('/',caseController.getAll);
router.get('/:id',caseController.getById);
router.post('/', hasRole('ADM'), caseController.create);
router.put('/:id', hasRole('ADM'), caseController.update);
router.delete('/:id', hasRole('ADM'), caseController.delete);

module.exports = router;