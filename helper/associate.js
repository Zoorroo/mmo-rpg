const { bdd } = require('./connexion');
<<<<<<< Updated upstream
const Joueur = require('../module/joueur/joueur.model');
const Personnage = require('../module/personnage/personnage.model');
const TypePersonnage = require('../module/typePersonnage/typePersonnage.model');
=======
const Joueur = require('../module/joueur/joueur.modele');
const Personnage = require('../module/personnage/personnage.model');
const TypePersonnage = require('../module/typePersonnage/typePersonnage.modele');
>>>>>>> Stashed changes
const Sort = require('../module/sort/sort.model');
const Map = require('../module/map/map.model');
const Case = require('../module/case/case.model');

const associate = async () => {
    Joueur.hasMany(Personnage, {
        foreignKey: 'joueurId',
        as: 'personnages',
        onDelete: 'CASCADE',
        hooks: true
    });
    Personnage.belongsTo(Joueur, {
        foreignKey: 'joueurId',
        as: 'joueur'
    });

    TypePersonnage.hasMany(Personnage, {
        foreignKey: 'typeId',
        as: 'personnages'
    });
    Personnage.belongsTo(TypePersonnage, {
        foreignKey: 'typeId',
        as: 'type'
    });

    Map.hasMany(Case, {
        foreignKey: 'mapId',
        as: 'cases',
        onDelete: 'CASCADE',
        hooks: true
    });
    Case.belongsTo(Map, {
        foreignKey: 'mapId',
        as: 'map'
    });

<<<<<<< Updated upstream
=======
    // Table de liaison facultative: sorts appris par un personnage
>>>>>>> Stashed changes
    Personnage.belongsToMany(Sort, {
        through: 'personnage_sort',
        as: 'sorts'
    });
    Sort.belongsToMany(Personnage, {
        through: 'personnage_sort',
        as: 'personnages'
    });

    await bdd.sync();
};

module.exports = associate;
