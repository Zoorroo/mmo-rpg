module.exports = (req, res, next) => {
    if (!req.token || req.token.role !== 'admin') {
        return res.status(403).json({ error: 'Accès administrateur requis' });
    }
    next();
};

