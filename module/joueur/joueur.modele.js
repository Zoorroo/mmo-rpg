const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion.js');
const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion');

const Joueur = bdd.define('Joueur', {
    username: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    dateInscription: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    role: {
        type: DataTypes.ENUM('player', 'admin'),
        allowNull: false,
        defaultValue: 'player'
    },
    avatar: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = Joueur;
const Joueur = bdd.define('Joueur', {
    username: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    dateInscription: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    role: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'player'
    },
    avatar: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = Joueur;