const Comment = require("../module/comment/comment.model");
const Post = require("../module/post/post.model");
const User = require("../module/user/user.model");
const Sort = require("../module/sort/sort.model");
const Case = require("../module/case/case.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");

 const Comment = require("../module/comment/comment.model");
 const Post = require("../module/post/post.model");
 const User = require("../module/user/user.model");
 const Role = require("../module/role/role.model");
 const RefreshToken = require("../module/refreshToken/refreshToken.model");

const associate = async () => {
    await Post.belongsTo(User, {foreignKey: "userId"});
    await User.hasMany(Post, {foreignKey: "userId"});
    await Comment.belongsTo(User, {foreignKey: "userId"});
    await Post.hasMany(Comment, {foreignKey: "postId"});
    await User.belongsToMany(Role,{through: "user_has_role"});
    // TODO add relation case belongsTO Map fk mapId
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
