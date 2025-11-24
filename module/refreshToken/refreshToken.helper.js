const RefreshToken = require('./refreshToken.model');
const bcrypt = require('bcryptjs');

const generateRefreshToken = async (req, userId) => {
    let refreshToken = {
        expire: Date.now() + 1000 * 60 * 60 * 24 * 30,
        state: 'valid',
        browser: req.headers['user-agent'],
        deviceId: req.headers['x-device-id'],
        userId: userId
    }
    let token = bcrypt.hashSync(JSON.stringify(refreshToken), 2);
    await RefreshToken.create({
        ...refreshToken,
        token
    });
    return token;
}

module.exports = {generateRefreshToken};