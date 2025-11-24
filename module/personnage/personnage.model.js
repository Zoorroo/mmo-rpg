const {DataTypes} = require('sequelize');
const {bdd} = require('../../helper/connexion.js');

const Personnage = bdd.define('Personnage',{
    nom: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    joueurId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
       typeId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    hp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 100
    },
    att: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10
    },
    def: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5
    },
    xp: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    niveau: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    pointsDisponibles: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    positionX: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    positionY: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    inventaire: {
        type: DataTypes.JSON,
        allowNull: true
    }
})

module.exports = Personnage;