const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion');

const TypePersonnage = bdd.define('TypePersonnage', {
    nom: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    bonusHP: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 100
    },
    bonusAtt: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 10
    },
    bonusDef: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 5
    }
});

module.exports = TypePersonnage;
