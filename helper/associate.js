const User = require("../module/user/user.model");
const Sort = require("../module/sort/sort.model");
const Case = require("../module/case/case.model");
const Role = require("../module/role/role.model");
const RefreshToken = require("../module/refreshToken/refreshToken.model");


const associate = async () => {
    await User.hasMany(Post, {foreignKey: "userId"});
    await User.belongsToMany(Role,{through: "user_has_role"});
    // TODO add relation case belongsTO Map fk mapId
    await RefreshToken.belongsTo(User, {foreignKey: "userId"});
}

module.exports = associate;