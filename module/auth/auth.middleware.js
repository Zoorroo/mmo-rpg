const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Token manquant' });
    }

    const token = header.split(' ')[1];
    try {
        req.token = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
        next();
    } catch (e) {
        if (e.name === 'TokenExpiredError') {
            return res.status(401).json({ type: 'expired', error: 'Token expiré' });
        }
        return res.status(401).json({ type: 'other', error: 'Token invalide' });
    }
};

module.exports = auth;