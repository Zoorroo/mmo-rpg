const Map = require("./map.model");
const Case = require("../case/case.model");

exports.getAll = async (req, res) => {
    try {
        let mapList = await Map.findAll();
        res.status(200).json(mapList);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.getById = async (req, res) => {
    try {
        let map = await Map.findOne({
            where: {
                id: req.params.id
            },
            include: [{
                model: Case,
                as: 'cases'
            }]
        });
        
        if (!map) {
            return res.status(404).json({error: "Cette map n'existe pas"});
        }
        
        res.status(200).json(map);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.create = async (req, res) => {
    try {
        let map = await Map.create({
            nom: req.body.nom,
            largeur: req.body.largeur,
            hauteur: req.body.hauteur,
            description: req.body.description
        });
        
        res.status(201).json(map);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.update = async (req, res) => {
    try {
        let map = await Map.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!map) {
            return res.status(404).json({error: "Cette map n'existe pas"});
        }
        
        map.nom = req.body.nom || map.nom;
        map.largeur = req.body.largeur || map.largeur;
        map.hauteur = req.body.hauteur || map.hauteur;
        map.description = req.body.description || map.description;
        
        await map.save();
        res.status(200).json(map);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.delete = async (req, res) => {
    try {
        let map = await Map.findOne({
            where: {
                id: req.params.id
            }
        });
        
        if (!map) {
            return res.status(404).json({error: "Cette map n'existe pas"});
        }
        
        await Map.destroy({
            where: {
                id: req.params.id
            }
        });
        
        res.status(200).json({success: true});
    } catch (e) {
        res.status(400).json(e.message);
    }
}