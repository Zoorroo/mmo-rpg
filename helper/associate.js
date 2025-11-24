const Comment = require("../module/comment/comment.model");
const Post = require("../module/post/post.model");
const User = require("../module/user/user.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");

const Joueur = require("../module/joueur/joueur.modele");
const Personnage = require("../module/personnage/personnage.modele");

const associate = async () => {
    await Post.belongsTo(User, {foreignKey: "userId"});
    await User.hasMany(Post, {foreignKey: "userId"});
    await Comment.belongsTo(User, {foreignKey: "userId"});
    await Post.hasMany(Comment, {foreignKey: "postId"});
    await User.belongsToMany(Role,{through: "user_has_role"});
    await RefreshToken.belongsTo(User, {foreignKey: "userId"});
}
    await Post.belongsTo(User, { foreignKey: "userId" });
    await User.hasMany(Post, { foreignKey: "userId" });
    await Comment.belongsTo(User, { foreignKey: "userId" });
    await Post.hasMany(Comment, { foreignKey: "postId" });
    await User.belongsToMany(Role, { through: "user_has_role" });
    await RefreshToken.belongsTo(User, { foreignKey: "userId" });
    await Personnage.belongsTo(Joueur, { foreignKey: "playerId", onDelete: "CASCADE" });
    await Joueur.hasMany(Personnage, { foreignKey: "playerId", onDelete: "CASCADE" });

    
module.exports = associate;
module.exports = associate;