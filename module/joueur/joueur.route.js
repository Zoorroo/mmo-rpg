const express = require('express');
<<<<<<< Updated upstream
const auth = require('../auth/auth.middleware.js');
const joueurController = require('./joueur.controller.js');
=======
const auth = require('../auth/auth.middleware');
const joueurController = require('./joueur.controleur');
>>>>>>> Stashed changes

const router = express.Router();

router.post('/register', joueurController.register);
router.post('/login', joueurController.login);
router.get('/me', auth, joueurController.getProfile);
router.put('/me', auth, joueurController.updateProfile);
router.delete('/me', auth, joueurController.deleteAccount);

module.exports = router;