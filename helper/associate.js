<<<<<<< Updated upstream
const User = require("../module/user/user.model");
const Sort = require("../module/sort/sort.model");
const Case = require("../module/case/case.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");
const Joueur = require("../module/joueur/joueur.model");
const Personnage = require("../module/personnage/personnage.model");
const TypePersonnage = require("../module/typePersonnage/typePersonnage.model");
 
const associate = async () => {
    await User.belongsToMany(Role, { through: "user_has_role" });
    await RefreshToken.belongsTo(User, { foreignKey: "userId" });
    await Personnage.belongsTo(Joueur, { foreignKey: "playerId", onDelete: "CASCADE" });
    await Joueur.hasMany(Personnage, { foreignKey: "playerId", onDelete: "CASCADE" });
    await Personnage.belongsTo(TypePersonnage, { foreignKey: "typePersonnageId" });
    await TypePersonnage.hasMany(Personnage, { foreignKey: "typePersonnageId" });
};
 
=======
const { bdd } = require('./connexion');
const Joueur = require('../module/joueur/joueur.modele');
const Personnage = require('../module/personnage/personnage.model');
const TypePersonnage = require('../module/typePersonnage/typePersonnage.modele');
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

    // Table de liaison facultative: sorts appris par un personnage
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

>>>>>>> Stashed changes
module.exports = associate;
