const express = require('express');
const role = re 
const caseController = require('./case.controller.js');
const router = express.Router();

router.get('/',caseController.getAll);
router.get('/:id',caseController.getById);
router.post('/',caseController.create);
router.put('/:id',caseController.update);
router.delete('/:id',caseController.delete);

module.exports = router;