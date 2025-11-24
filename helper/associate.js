const User = require("../module/user/user.model");
const Sort = require("../module/sort/sort.model");
const Case = require("../module/case/case.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");
const Joueur = require("../module/joueur/joueur.modele");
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
 
module.exports = associate;
