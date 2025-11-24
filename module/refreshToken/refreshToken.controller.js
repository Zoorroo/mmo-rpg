const Role = require("../role/role.model");
const User = require("../joueur/joueur.model");
const { generateRefreshToken } = require("./refreshToken.helper");
const RefreshToken = require("./refreshToken.model"); 
const jwt = require('jsonwebtoken');

exports.refresh = async (req, res) => {
    let refreshHash = req.body.token;
    if(!refreshHash){
        return res.status(401).json({type: "other", error : "Vous devez être authentifié pour réaliser cette action"});
    }
    let jwtToken = req.headers.authorization?.split(' ')[1];
    let payloadB64 = jwtToken.split('.')[1];
    let base64 = payloadB64.replace(/-/g, '+').replace(/_/g, '/');
    let jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    let payload = JSON.parse(jsonPayload);
    let refreshTokenList = await RefreshToken.findAll({
        where: {
            userId: payload.id,
            deviceId: req.headers['x-device-id']
        }
    });
    if(refreshTokenList.length === 0){
        return res.status(401).json({type: "other", error : "Vous devez être authentifié pour réaliser cette action"});
    }
    for(let refreshToken of refreshTokenList){
        refreshToken.status = "expire";
        refreshToken.save();
    }
    let currentRefreshToken = refreshTokenList.find(r => r.token === refreshHash);
    if(currentRefreshToken.browser !== req.headers['user-agent']){
        return res.status(401).json({type: "other", error : "Vous devez être authentifié pour réaliser cette action"});
    }
    let user = await User.findOne({
        where : {
            id : payload.id
        },
        include: [{
            model: Role,
            through: "user_has_role"
        }]
    });
    let token = jwt.sign({
        id: user.id,
        roles: user.roles
    },"vieuhrg65z4g3s1fr6e5gf416e56fe5g68er",{
        expiresIn: "10s"
    });
    let refreshToken = await generateRefreshToken(req, user.id);
    return res.status(200).json({token, refreshToken});

}   