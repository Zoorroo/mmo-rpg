const express = require('express');
const auth = require('../auth/auth.middleware');
const inventaireController = require('./inventaire.controller');

const router = express.Router();

// toutes les routes d’inventaire nécessitent un joueur connecté
// router.use(auth);

router.get('/:personnageId', inventaireController.getInventaire);
router.post('/:personnageId/items', inventaireController.addItem);
router.patch(
  '/:personnageId/items/:itemId',
  inventaireController.updateItemQuantity
);
router.delete(
  '/:personnageId/items/:itemId',
  inventaireController.removeItem
);
router.delete(
  '/:personnageId',
  inventaireController.clearInventaire
);

module.exports = router;
