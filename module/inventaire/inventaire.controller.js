const { Inventaire, InventaireItem } = require('./inventaire.model');

async function getInventaire(req, res) {
  try {
    const { personnageId } = req.params;

    const inv = await Inventaire.findOne({
      where: { personnageId },
      include: [
        {
          model: InventaireItem,
          as: 'items',
        },
      ],
    });

    if (!inv) {
      return res
        .status(404)
        .json({ message: "Inventaire non trouvé pour ce personnage" });
    }

    return res.json(inv);
  } catch (err) {
    console.error('Erreur getInventaire', err);
    return res.status(500).json({ message: "Erreur serveur" });
  }
}

const addItem = async (req, res) => {
  try {
    const { personnageId } = req.params;
    const {
      nom,
      type,
      quantite = 1,
      stackable = true,
      rarete = 'commun',
    } = req.body;

    const [inventaire] = await Inventaire.findOrCreate({
      where: { personnageId },
      defaults: {
        personnageId,
        slotsMax: 20,
      },
    });

    let existingItem = null;
    if (stackable) {
      existingItem = await InventaireItem.findOne({
        where: {
          inventaireId: inventaire.id,
          nom,
          type,
          stackable: true,
        },
      });
    }

    const nbSlotsOccupes = await InventaireItem.count({
      where: { inventaireId: inventaire.id },
    });

    if (!existingItem && nbSlotsOccupes >= inventaire.slotsMax) {
      return res.status(400).json({ message: "Inventaire plein" });
    }

    if (existingItem) {
      existingItem.quantite += quantite;
      await existingItem.save();
    } else {
      await InventaireItem.create({
        inventaireId: inventaire.id,
        nom,
        type,
        quantite,
        stackable,
        rarete,
      });
    }

    const inventaireComplet = await Inventaire.findByPk(inventaire.id, {
      include: [{ model: InventaireItem, as: 'items' }],
    });

    return res.status(201).json(inventaireComplet);
  } catch (err) {
    console.error('Erreur addItem', err);
    return res.status(500).json({ message: "Erreur serveur" });
  }
};

async function updateItemQuantity(req, res) {
  try {
    const { personnageId, itemId } = req.params;
    const { quantite } = req.body;

    const inventaire = await Inventaire.findOne({
      where: { personnageId },
    });

    if (!inventaire) {
      return res.status(404).json({ message: "Inventaire non trouvé" });
    }

    const item = await InventaireItem.findOne({
      where: {
        id: itemId,
        inventaireId: inventaire.id,
      },
    });

    if (!item) {
      return res.status(404).json({ message: "Item non trouvé" });
    }

    if (quantite <= 0) {
      await item.destroy();
    } else {
      item.quantite = quantite;
      await item.save();
    }

    const inventaireComplet = await Inventaire.findByPk(inventaire.id, {
      include: [{ model: InventaireItem, as: 'items' }],
    });

    return res.json(inventaireComplet);
  } catch (err) {
    console.error('Erreur updateItemQuantity', err);
    return res.status(500).json({ message: "Erreur serveur" });
  }
}

async function removeItem(req, res) {
  try {
    const { personnageId, itemId } = req.params;

    const inventaire = await Inventaire.findOne({
      where: { personnageId },
    });

    if (!inventaire) {
      return res.status(404).json({ message: "Inventaire non trouvé" });
    }

    const item = await InventaireItem.findOne({
      where: {
        id: itemId,
        inventaireId: inventaire.id,
      },
    });

    if (!item) {
      return res.status(404).json({ message: "Item non trouvé" });
    }

    await item.destroy();

    const inventaireComplet = await Inventaire.findByPk(inventaire.id, {
      include: [{ model: InventaireItem, as: 'items' }],
    });

    return res.json(inventaireComplet);
  } catch (err) {
    console.error('Erreur removeItem', err);
    return res.status(500).json({ message: "Erreur serveur" });
  }
}

async function clearInventaire(req, res) {
  try {
    const { personnageId } = req.params;

    const inventaire = await Inventaire.findOne({
      where: { personnageId },
    });

    if (!inventaire) {
      return res.status(404).json({ message: "Inventaire non trouvé" });
    }

    await InventaireItem.destroy({
      where: { inventaireId: inventaire.id },
    });

    const inventaireVide = await Inventaire.findByPk(inventaire.id, {
      include: [{ model: InventaireItem, as: 'items' }],
    });

    return res.json(inventaireVide);
  } catch (err) {
    console.error('Erreur clearInventaire', err);
    return res.status(500).json({ message: "Erreur serveur" });
  }
}

module.exports = {
  getInventaire,
  addItem,
  updateItemQuantity,
  removeItem,
  clearInventaire,
};
