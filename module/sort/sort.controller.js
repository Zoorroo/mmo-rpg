const Sort = require('./sort.model');
const Personnage = require('../personnage/personnage.model');
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes

const applyLeveling = (personnage) => {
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
        let sortList = await Sort.findAll();
        res.status(200).json(sortList);
    } catch (e) {
        res.status(400).json(e.message);
    }
};

exports.getById = async (req, res) => {
    try {
        let sort = await Sort.findOne({
            where: {
                id: req.params.id
            }
        });
        if (!sort) {
            return res.status(404).json({ error: "Ce sort n'existe pas" });
        }
        res.status(200).json(sort);
    } catch (e) {
        res.status(400).json(e.message);
    }
};

exports.create = async (req, res) => {
    try {
        let sort = await Sort.create({
            nom: req.body.nom,
            description: req.body.description,
            puissance: req.body.puissance,
            type: req.body.type,
            niveauMinimum: req.body.niveauMinimum
        });
        res.status(201).json(sort);
    } catch (e) {
        res.status(400).json(e.message);
    }
};

exports.update = async (req, res) => {
    try {
        let sort = await Sort.findOne({
            where: {
                id: req.params.id
            }
        });
        if(!sort){
            return res.status(404).json({error: "Ce sort n'existe pas"});
        }
        if(req.body.nom !== undefined){
            sort.nom = req.body.nom;
        }
        if(req.body.description !== undefined){
            sort.description = req.body.description;
        }
        if(req.body.puissance !== undefined){
            sort.puissance = req.body.puissance;
        }
        if(req.body.type !== undefined){
            sort.type= req.body.type;
        }
        if(req.body.niveauMinimum !== undefined){
            sort.niveauMinimum = req.body.niveauMinimum;
        }
        await sort.save();
        res.status(201).json(sort);
    } catch (e) {
        res.status(400).json(e.message);
    }
};

exports.delete =  async (req, res) => {
    try {
        let deleted = await Sort.destroy({
            where: {
                id: req.params.id
            }
        });
        if (!deleted) {
            return res.status(404).json({ error: "Ce sort n'existe pas" });
        }
        res.status(204).send();
    } catch (e) {
        res.status(400).json(e.message);
    }
};

<<<<<<< Updated upstream
=======
exports.launchSpell = async (req, res) => {
    try {
        const sort = await Sort.findByPk(req.params.id);
        if (!sort) {
            return res.status(404).json({ error: "Ce sort n'existe pas" });
        }
        const personnage = await Personnage.findByPk(req.body.personnageId);
        if (!personnage || personnage.joueurId !== req.token.id) {
            return res.status(403).json({ error: "Personnage invalide" });
        }
        if (personnage.niveau < sort.niveauMinimum) {
            return res.status(400).json({ error: "Niveau insuffisant pour ce sort" });
        }
        const bonusAtt = Number(req.body.bonusAtt) || 0;
        const cibleDefense = Number(req.body.cibleDefense) || 0;
        const base = personnage.att + sort.puissance + bonusAtt;
        const degats = Math.max(0, base - cibleDefense);

        res.status(200).json({
            sort: sort.nom,
            type: sort.type,
            degats
        });
    } catch (e) {
        res.status(400).json(e.message);
    }
};

exports.resolveFight = async (req, res) => {
    try {
        const { personnageId, resultat, xpGagne = 0, hpPerdus = 0 } = req.body;
        const personnage = await Personnage.findByPk(personnageId);
        if (!personnage || personnage.joueurId !== req.token.id) {
            return res.status(403).json({ error: "Personnage invalide" });
        }

        if (!['victoire', 'defaite'].includes(resultat)) {
            return res.status(400).json({ error: "Résultat invalide" });
        }

        const xp = Math.max(0, Number(xpGagne) || 0);
        const pertes = Math.max(0, Number(hpPerdus) || 0);

        personnage.xp += xp;
        personnage.hp = Math.max(0, personnage.hp - pertes);
        applyLeveling(personnage);
        await personnage.save();

        res.status(200).json({
            resultat,
            personnage
        });
    } catch (e) {
        res.status(400).json(e.message);
    }
};
>>>>>>> Stashed changes
