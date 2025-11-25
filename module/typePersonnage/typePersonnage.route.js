const express = require('express');
const auth = require('../auth/auth.middleware');
const admin = require('../../middleware/admin');
<<<<<<< Updated upstream
const controller = require('./typePersonnage.controller');
=======
const controller = require('./typePersonnage.controleur');
>>>>>>> Stashed changes

const router = express.Router();

router.use(auth, admin);
router.get('/', controller.lister);
router.post('/', controller.creer);
router.put('/:id', controller.mettreAJour);
router.delete('/:id', controller.supprimer);

module.exports = router;

