const express = require('express');
const auth = require('../auth/auth.middleware.js');
const joueurController = require('./joueur.controller.js');

const router = express.Router();

router.post('/inscription', joueurController.register);
router.post('/connexion', joueurController.login);
router.get('/profil', auth, joueurController.getProfile);
router.put('/profil', auth, joueurController.updateProfile);
router.delete('/profil', auth, joueurController.deleteAccount);

module.exports = router;