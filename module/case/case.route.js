const express = require('express');
const auth = require('../auth/auth.middleware');
const admin = require('../../middleware/admin');
const caseController = require('./case.controller');

const router = express.Router();

router.use(auth);
router.get('/', caseController.getAll);
router.get('/:id', caseController.getById);
router.post('/', admin, caseController.create);
router.put('/:id', admin, caseController.update);
router.delete('/:id', admin, caseController.delete);

module.exports = router;