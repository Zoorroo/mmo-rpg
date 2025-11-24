const express = require('express');
const sortController = require('./sort.controller.js');
const router = express.Router();

router.get('/',sortController.getAll);
router.get('/:id',sortController.getById);
router.post('/',sortController.create);
router.put('/:id',sortController.update);
router.delete('/:id',sortController.delete);

module.exports = router;