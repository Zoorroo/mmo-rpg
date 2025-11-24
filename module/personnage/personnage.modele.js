const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion.js');

const Personnage = bdd.define('Personnage', {
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    class: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    level: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    }
});

module.exports = Personnage;