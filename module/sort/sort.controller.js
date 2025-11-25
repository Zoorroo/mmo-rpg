const Sort = require('./sort.model');
const Personnage = require('../personnage/personnage.model');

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

