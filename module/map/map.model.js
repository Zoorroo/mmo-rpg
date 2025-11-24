const {DataTypes} = require('sequelize');
const {bdd} = require('../../helper/connexion.js');

const Map = bdd.define('Map',{
    nom: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    largeur: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    hauteur: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    }
})

module.exports = Map;