const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion.js');
const Personnage = require('../personnage/personnage.model');

const Inventaire = bdd.define(
  'Inventaire',
  {
    id: {                               
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    personnageId: {                    
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    slotsMax: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 5,
    },
  },
);

const InventaireItem = bdd.define(
  'InventaireItem',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    inventaireId: {                    
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    nom: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false, 
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    stackable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    rarete: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'commun', 
    },
  },
);

Personnage.hasOne(Inventaire, {
  foreignKey: 'personnageId',
  as: 'inventaire',
});

Inventaire.belongsTo(Personnage, {
  foreignKey: 'personnageId',
  as: 'personnage',
});

Inventaire.hasMany(InventaireItem, {
  foreignKey: 'inventaireId',
  as: 'items',
  onDelete: 'CASCADE',
});

InventaireItem.belongsTo(Inventaire, {
  foreignKey: 'inventaireId',
  as: 'inventaire',
});

module.exports = {
  Inventaire,
  InventaireItem,
};
