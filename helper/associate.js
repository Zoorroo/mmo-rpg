const Personnage = require("../module/personnage/personnage.model");
const TypePersonnage = require("../module/typePersonnage/typePersonnage.model");
const Map = require("../module/map/map.model");
const User = require("../module/user/user.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");

 const Comment = require("../module/comment/comment.model");
 const Post = require("../module/post/post.model");
 const User = require("../module/user/user.model");
 const Role = require("../module/role/role.model");
 const RefreshToken = require("../module/refreshToken/refreshToken.model");

const associate = async () => {
    
    // Nouvelles associations pour Personnage
  await Personnage.belongsTo(User, {foreignKey: "joueurId"});
    await User.hasMany(Personnage, {foreignKey: "joueurId"});
    
    await Personnage.belongsTo(TypePersonnage, {foreignKey: "typeId"});
    await TypePersonnage.hasMany(Personnage, {foreignKey: "typeId"});
    // Nouvelles associations pour Map (séparées)
await User.belongsToMany(Role,{through: "user_has_role"});
    await RefreshToken.belongsTo(User, {foreignKey: "userId"});

    await User.hasMany(Post, {foreignKey: "userId"});

    await User.belongsToMany(Role,{through: "user_has_role"});
    await RefreshToken.belongsTo(User, {foreignKey: "userId"});
}

const Joueur = require("../module/joueur/joueur.modele");
const Personnage = require("../module/personnage/personnage.modele");
const TypePersonnage = require("../module/typePersonnage/typePersonnage.modele");
 
 const associate = async () => {


    await Post.belongsTo(User, { foreignKey: "userId" });
    await User.hasMany(Post, { foreignKey: "userId" });
    await Comment.belongsTo(User, { foreignKey: "userId" });
    await Post.hasMany(Comment, { foreignKey: "postId" });
    await User.belongsToMany(Role, { through: "user_has_role" });
    await RefreshToken.belongsTo(User, { foreignKey: "userId" });
    await Personnage.belongsTo(Joueur, { foreignKey: "playerId", onDelete: "CASCADE" });
    await Joueur.hasMany(Personnage, { foreignKey: "playerId", onDelete: "CASCADE" });
    await Personnage.belongsTo(TypePersonnage, { foreignKey: "typePersonnageId" });
    await TypePersonnage.hasMany(Personnage, { foreignKey: "typePersonnageId" });
};
 
module.exports = associate;
