const {DataTypes} = require('sequelize');
const {bdd} = require('../../helper/connexion.js');

const Case = bdd.define('case',{
    mapId: {
        type: DataTypes.NUMBER
    },
    x: {
        type: DataTypes.NUMBER,
        unique: true
    },
    y: {
        type: DataTypes.NUMBER,
        unique: true
    },
    typeTerrain: {
        type: DataTypes.STRING(255)
    },
    bloquante: {
        type: DataTypes.BOOLEAN
    }
})

module.exports = Case;