const User = require("../user/user.model");//user for now  BUT it WILL CHANGE TO JOUEUR
const TypePersonnage = require("../typePersonnage/typePersonnage.model");
const Personnage = require("./personnage.model");
const {getSocket} = require('./personnage.socket');

exports.getAll = async (req, res) => {
    try {
        let personnageList = await Personnage.findAll({
            where: {
                userId: req.token.id
            },
            include: [{
                model: TypePersonnage
            }]
        });
        res.status(200).json(personnageList);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.getById = async (req, res) => {
    try {
        let personnage = await Personnage.findOne({
            where: {
                id: req.params.id
            },
            include: [{
                model: User,
                attributes: {
                    exclude: ["password"]
                }
            }, {
                model: TypePersonnage
            }]
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.userId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas accès à ce personnage"});
        }
        
        res.status(200).json(personnage);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.create = async (req, res) => {
    try {
        const typePersonnage = await TypePersonnage.findOne({
            where: { id: req.body.typeId }
        });
        
        if (!typePersonnage) {
            return res.status(404).json({error: "Type de personnage non trouvé"});
        }
        
        let personnage = await Personnage.create({
            nom: req.body.nom,
            userId: req.token.id,
            typeId: req.body.typeId,
            hp: typePersonnage.bonusHP,
            att: typePersonnage.bonusAtt,
            def: typePersonnage.bonusDef,
            positionX: req.body.positionX || 0,
            positionY: req.body.positionY || 0
        });
        
        personnage = await Personnage.findOne({
            where: {
                id: personnage.id
            },
            include: [{
                model: TypePersonnage
            }]
        });
        
        let io = getSocket();
        io.emit('newPersonnage', JSON.stringify(personnage));
        res.status(201).json(personnage);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.gainXP = async (req, res) => {
    try {
        let personnage = await Personnage.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.userId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour ce personnage"});
        }
        
        const xpGain = req.body.xp || 0;
        personnage.xp += xpGain;
        
        // Système de niveau - 1000 XP par niveau pour l'exemple
        const xpPourNiveauSuivant = personnage.niveau * 1000;
        if (personnage.xp >= xpPourNiveauSuivant) {
            personnage.niveau += 1;
            personnage.pointsDisponibles += 5; // 5 points par niveau
            personnage.xp = personnage.xp - xpPourNiveauSuivant;
            
            let io = getSocket();
            io.emit('levelUp', JSON.stringify({
                personnageId: personnage.id,
                nouveauNiveau: personnage.niveau,
                pointsDisponibles: personnage.pointsDisponibles
            }));
        }
        
        await personnage.save();
        res.status(200).json(personnage);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.updateStats = async (req, res) => {
    try {
        let personnage = await Personnage.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.userId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour ce personnage"});
        }
        
        const { hp, att, def } = req.body;
        let pointsUtilises = 0;
        
        if (hp && hp > 0) {
            pointsUtilises += hp;
            personnage.hp += hp;
        }
        
        if (att && att > 0) {
            pointsUtilises += att;
            personnage.att += att;
        }
        
        if (def && def > 0) {
            pointsUtilises += def;
            personnage.def += def;
        }
        
        if (pointsUtilises > personnage.pointsDisponibles) {
            return res.status(400).json({error: "Points disponibles insuffisants"});
        }
        
        personnage.pointsDisponibles -= pointsUtilises;
        await personnage.save();
        
        res.status(200).json(personnage);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.update = async (req, res) => {
    try {
        let personnage = await Personnage.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.userId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour modifier ce personnage"});
        }
        
        personnage.nom = req.body.nom || personnage.nom;
        personnage.positionX = req.body.positionX !== undefined ? req.body.positionX : personnage.positionX;
        personnage.positionY = req.body.positionY !== undefined ? req.body.positionY : personnage.positionY;
        
        await personnage.save();
        res.status(200).json(personnage);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.delete = async (req, res) => {
    try {
        let personnage = await Personnage.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.userId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour supprimer ce personnage"});
        }
        
        await Personnage.destroy({
            where: {
                id: req.params.id
            }
        });
        
        let io = getSocket();
        io.emit('personnageDeleted', JSON.stringify({ id: req.params.id }));
        
        res.status(200).json({success: true});
    } catch (e) {
        res.status(400).json(e.message);
    }
}