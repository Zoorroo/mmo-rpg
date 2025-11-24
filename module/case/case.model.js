const { DataTypes } = require('sequelize');
const { bdd } = require('../../helper/connexion');

const Case = bdd.define('Case', {
    mapId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    x: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    y: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    typeTerrain: {
        type: DataTypes.STRING(100),
        allowNull: false,
        defaultValue: 'plaine'
    },
    bloquante: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    options: {
        type: DataTypes.JSON,
        allowNull: true
    }
}, {
    indexes: [
        {
            unique: true,
            fields: ['mapId', 'x', 'y']
        }
    ]
});

module.exports = Case;
