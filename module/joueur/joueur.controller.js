const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
<<<<<<< Updated upstream:module/joueur/joueur.controller.js
const Joueur = require('./joueur.model');
const Personnage = require('../personnage/personnage.model');
=======
const Joueur = require('./joueur.modele');
const Personnage = require('../personnage/personnage.model');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';
>>>>>>> Stashed changes:module/joueur/joueur.controleur.js

const nettoyerJoueur = (joueur) => {
    if (!joueur) {
        return null;
    }
    const { id, username, email, dateInscription, role, avatar, bio } = joueur;
    return { id, username, email, dateInscription, role, avatar, bio };
};

exports.register = async (req, res) => {
    try {
        const { username, email, password, role, avatar, bio } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'username, email et mot de passe sont requis' });
        }

        const existing = await Joueur.findOne({
            where: {
                [Op.or]: [{ username }, { email }]
            }
        });

        if (existing) {
            return res.status(409).json({ error: 'Un utilisateur avec ce username ou cet email existe déjà' });
        }

        const passwordHash = bcrypt.hashSync(password, 10);

        const joueurCree = await Joueur.create({
            username,
            email,
            passwordHash,
            role: role === 'admin' ? 'admin' : 'player',
            avatar: avatar || null,
            bio: bio || null
        });

        return res.status(201).json(nettoyerJoueur(joueurCree));
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email et mot de passe sont requis' });
        }

        const joueur = await Joueur.findOne({ where: { email } });
        if (!joueur) {
            return res.status(404).json({ error: 'Utilisateur ou mot de passe invalide.' });
        }

        const passwordOk = bcrypt.compareSync(password, joueur.passwordHash);
        if (!passwordOk) {
            return res.status(404).json({ error: 'Utilisateur ou mot de passe invalide.' });
        }

        const token = jwt.sign({ id: joueur.id, role: joueur.role }, JWT_SECRET, {
            expiresIn: JWT_EXPIRES_IN
        });

        return res.status(200).json({ token, joueur: nettoyerJoueur(joueur) });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const joueur = await Joueur.findByPk(req.token.id, {
            attributes: { exclude: ['passwordHash'] },
            include: [{ model: Personnage, as: 'personnages' }]
        });

        if (!joueur) {
            return res.status(404).json({ error: 'Joueur introuvable' });
        }

        return res.status(200).json(joueur);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { username, email, password, role, avatar, bio } = req.body;
        const updates = {};

        if (username) updates.username = username;
        if (email) updates.email = email;
        if (role && req.token.role === 'admin') {
            updates.role = role;
        }
        if (avatar !== undefined) updates.avatar = avatar;
        if (bio !== undefined) updates.bio = bio;
        if (password) updates.passwordHash = bcrypt.hashSync(password, 10);

        await Joueur.update(updates, { where: { id: req.token.id } });
        const joueur = await Joueur.findByPk(req.token.id, {
            attributes: { exclude: ['passwordHash'] },
            include: [{ model: Personnage, as: 'personnages' }]
        });

        return res.status(200).json(joueur);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.deleteAccount = async (req, res) => {
    try {
        await Personnage.destroy({ where: { joueurId: req.token.id } });
        await Joueur.destroy({ where: { id: req.token.id } });
        return res.status(204).send();
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};