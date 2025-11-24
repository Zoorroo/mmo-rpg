const TypePersonnage = require('./typePersonnage.modele');

const nettoyerEntier = (valeur) => {
    if (valeur === undefined) return undefined;
    const entier = Number(valeur);
    return Number.isNaN(entier) ? undefined : entier;
};

exports.lister = async (req, res) => {
    try {
        const types = await TypePersonnage.findAll();
        return res.status(200).json(types);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.creer = async (req, res) => {
    try {
        const { nom, description } = req.body;
        const bonusHP = nettoyerEntier(req.body.bonusHP);
        const bonusAtt = nettoyerEntier(req.body.bonusAtt);
        const bonusDef = nettoyerEntier(req.body.bonusDef);

        if (!nom) {
            return res.status(400).json({ error: 'nom est requis' });
        }

        const typeCree = await TypePersonnage.create({
            nom,
            description: description || null,
            bonusHP: bonusHP ?? 0,
            bonusAtt: bonusAtt ?? 0,
            bonusDef: bonusDef ?? 0
        });

        return res.status(201).json(typeCree);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.mettreAJour = async (req, res) => {
    try {
        const { id } = req.params;
        const type = await TypePersonnage.findByPk(id);
        if (!type) {
            return res.status(404).json({ error: 'Type de personnage introuvable' });
        }

        const updates = {};
        if (req.body.nom) updates.nom = req.body.nom;
        if (req.body.description !== undefined) updates.description = req.body.description;

        const bonusHP = nettoyerEntier(req.body.bonusHP);
        if (bonusHP !== undefined) updates.bonusHP = bonusHP;
        const bonusAtt = nettoyerEntier(req.body.bonusAtt);
        if (bonusAtt !== undefined) updates.bonusAtt = bonusAtt;
        const bonusDef = nettoyerEntier(req.body.bonusDef);
        if (bonusDef !== undefined) updates.bonusDef = bonusDef;

        await TypePersonnage.update(updates, { where: { id: type.id } });
        const typeMisAJour = await TypePersonnage.findByPk(type.id);
        return res.status(200).json(typeMisAJour);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

exports.supprimer = async (req, res) => {
    try {
        const { id } = req.params;
        const type = await TypePersonnage.findByPk(id);
        if (!type) {
            return res.status(404).json({ error: 'Type de personnage introuvable' });
        }

        await TypePersonnage.destroy({ where: { id: type.id } });
        return res.status(204).send();
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};