const {DataTypes} = require('sequelize');
const {bdd} = require('./../../helper/connexion.js');

const Sort = bdd.define('Sort',{
    nom: {
        type: DataTypes.STRING(255),
        unique: true
    },
    description: {
        type: DataTypes.TEXT
    },
    puissance: {
        type: DataTypes.NUMBER
    },
    type: {
        type: DataTypes.STRING(255)
    },
    niveauMinimum: {
        type: DataTypes.NUMBER
    }
})

module.exports = Sort;