const TypePersonnage = require("../typePersonnage/typePersonnage.model");
const { Inventaire, InventaireItem } = require('../inventaire/inventaire.model');
const Personnage = require("./personnage.model");
const {getSocket} = require('./personnage.socket');

const PERSONNAGE_INCLUDE = [
  {
    model: TypePersonnage,
    as: "type",
  },
  {
    model: Inventaire,
    as: "inventaire",
    include: [
      {
        model: InventaireItem,
        as: "items",
      },
    ],
  },
];

const emitSafely = (event, payload) => {
    try {
        const io = getSocket();
        io.emit(event, JSON.stringify(payload));
    } catch (e) {
        // socket non initialisé, ignorer
    }
};

const distributeLevelUps = (personnage) => {
    const pointsParNiveau = 5;
    let seuil = personnage.niveau * 1000;
    while (personnage.xp >= seuil) {
        personnage.niveau += 1;
        personnage.pointsDisponibles += pointsParNiveau;
        personnage.xp -= seuil;
        seuil = personnage.niveau * 1000;
    }
};

exports.getAll = async (req, res) => {
    try {
        let personnageList = await Personnage.findAll({
            where: {
                joueurId: req.token.id
            },
            include: PERSONNAGE_INCLUDE,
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
            include: PERSONNAGE_INCLUDE,
        });
        
        if (!personnage) {
            return res.status(404).json({error: "Ce personnage n'existe pas"});
        }
        
        if (personnage.joueurId !== req.token.id) {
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
            joueurId: req.token.id,
            typeId: req.body.typeId,
            hp: typePersonnage.bonusHP,
            att: typePersonnage.bonusAtt,
            def: typePersonnage.bonusDef,
            xp: 0,
            niveau: 1,
            pointsDisponibles: 0,
            positionX: req.body.positionX || 0,
            positionY: req.body.positionY || 0,

        });

        await Inventaire.findOrCreate({
        where: { personnageId: personnage.id },
        defaults: {
        personnageId: personnage.id,
        slotsMax: 5
        }
        });
        
        personnage = await Personnage.findOne({
        where: { id: personnage.id },
        include: PERSONNAGE_INCLUDE,
        });

        emitSafely('newPersonnage', personnage);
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
        
        if (personnage.joueurId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour ce personnage"});
        }
        
        const xpGain = Math.max(0, Number(req.body.xp) || 0);
        personnage.xp += xpGain;
        distributeLevelUps(personnage);
        if (xpGain > 0) {
            emitSafely('levelUp', {
                personnageId: personnage.id,
                nouveauNiveau: personnage.niveau,
                pointsDisponibles: personnage.pointsDisponibles
            });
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
        
        if (personnage.joueurId !== req.token.id) {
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
        
        if (personnage.joueurId !== req.token.id) {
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
        
        if (personnage.joueurId !== req.token.id) {
            return res.status(403).json({error: "Vous n'avez pas les droits pour supprimer ce personnage"});
        }
        
        await Personnage.destroy({
            where: {
                id: req.params.id
            }
        });
        
        emitSafely('personnageDeleted', { id: req.params.id });
        
        res.status(200).json({success: true});
    } catch (e) {
        res.status(400).json(e.message);
    }
}