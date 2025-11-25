const Case = require("./case.model")

exports.getAll = async (req, res) => {
    try {
        let caseList = await Case.findAll();
        res.status(200).json(caseList);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.getById = async (req, res) => {
    try {
        let case_ = await Case.findOne({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json(case_);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.create = async (req, res) => {
    try {
        let case_ = await Case.create({
            mapId: req.body.mapId,
            x: req.body.x,
            y: req.body.y,
            typeTerrain: req.body.typeTerrain,
            bloquante: req.body.bloquante,
            options: req.body.options || null
        });
        res.status(201).json(case_);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.update = async (req, res) => {
    try {
        let case_ = await Case.findOne({
            where: {
                id: req.params.id
            }
        })
        if(!case_){
            return res.status(404).json({error: "Cette case n'existe pas"});
        }
        if(req.body.mapId !== undefined){
            case_.mapId = req.body.mapId;
        }
        if(req.body.x !== undefined){
            case_.x = req.body.x;
        }
        if(req.body.y !== undefined){
            case_.y = req.body.y;
        }
        if(req.body.typeTerrain !== undefined){
            case_.typeTerrain = req.body.typeTerrain;
        }
        if(req.body.bloquante !== undefined){
            case_.bloquante = req.body.bloquante;
        }
        if(req.body.options !== undefined){
            case_.options = req.body.options;
        }
        await case_.save();
        res.status(201).json(case_);
    } catch (e) {
        res.status(400).json(e.message);
    }
}

exports.delete =  async (req, res) => {
    try {
        let case_ = await Case.destroy({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json(case_);
    } catch (e) {
        res.status(400).json(e.message);
    }
}