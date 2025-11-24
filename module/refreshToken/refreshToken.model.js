const {DataTypes} = require('sequelize');
const {bdd} = require('./../../helper/connexion.js');

const RefreshToken = bdd.define('RefreshToken',{
    expire: {
        type: DataTypes.DATE
    },
    state: {
        type: DataTypes.STRING
    },
    token: {
        type: DataTypes.STRING,
        unique: true
    },
    browser: {
        type: DataTypes.STRING
    },
    deviceId: {
        type: DataTypes.STRING
    }
})

module.exports = RefreshToken;