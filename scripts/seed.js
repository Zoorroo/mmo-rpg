require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connect } = require('../helper/connexion');
const associate = require('../helper/associate');
const Joueur = require('../module/joueur/joueur.model');
const TypePersonnage = require('../module/typePersonnage/typePersonnage.model');
const Map = require('../module/map/map.model');
const Case = require('../module/case/case.model');
const Sort = require('../module/sort/sort.model');

const seed = async () => {
    await connect();
    await associate();

    const adminEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@exemple.com';
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'changemoi123!';

    await Joueur.findOrCreate({
        where: { email: adminEmail },
        defaults: {
            username: 'admin',
            email: adminEmail,
            passwordHash: bcrypt.hashSync(adminPassword, 10),
            role: 'admin'
        }
    });

    const baseTypes = [
        { nom: 'Guerrier', description: 'Tank polyvalent', bonusHP: 150, bonusAtt: 20, bonusDef: 15 },
        { nom: 'Mage', description: 'Spécialiste dégâts magiques', bonusHP: 90, bonusAtt: 30, bonusDef: 5 },
        { nom: 'Archer', description: 'Dégâts distance', bonusHP: 110, bonusAtt: 25, bonusDef: 10 }
    ];

    for (const type of baseTypes) {
        await TypePersonnage.findOrCreate({
            where: { nom: type.nom },
            defaults: type
        });
    }

    const [map] = await Map.findOrCreate({
        where: { nom: 'Plaine Initiale' },
        defaults: {
            largeur: 5,
            hauteur: 5,
            description: 'Zone de départ'
        }
    });

    const existingCases = await Case.count({ where: { mapId: map.id } });
    if (existingCases === 0) {
        const cases = [];
        for (let x = 0; x < 5; x++) {
            for (let y = 0; y < 5; y++) {
                cases.push({
                    mapId: map.id,
                    x,
                    y,
                    typeTerrain: x === 2 && y === 2 ? 'forêt' : 'plaine',
                    bloquante: false,
                    options: x === 0 && y === 0 ? { spawn: true } : null
                });
            }
        }
        await Case.bulkCreate(cases);
    }

    const baseSorts = [
        { nom: 'Coup d\'épée', description: 'Attaque de base au corps à corps', puissance: 25, type: 'physique', niveauMinimum: 1 },
        { nom: 'Boule de feu', description: 'Projectile enflammé', puissance: 35, type: 'feu', niveauMinimum: 2 },
        { nom: 'Trait de glace', description: 'Lance de glace perçante', puissance: 30, type: 'glace', niveauMinimum: 2 },
        { nom: 'Éclair', description: 'Décharge électrique rapide', puissance: 40, type: 'foudre', niveauMinimum: 3 },
        { nom: 'Tir à l\'arc', description: 'Flèche précise', puissance: 28, type: 'physique', niveauMinimum: 1 },
        { nom: 'Soin mineur', description: 'Restaure des points de vie', puissance: -20, type: 'soin', niveauMinimum: 1 },
        { nom: 'Frappe lourde', description: 'Coup puissant mais lent', puissance: 50, type: 'physique', niveauMinimum: 4 },
        { nom: 'Météore', description: 'Invoque une pluie de météores', puissance: 70, type: 'feu', niveauMinimum: 5 },
        { nom: 'Bouclier de terre', description: 'Protection temporaire', puissance: -30, type: 'terre', niveauMinimum: 3 },
        { nom: 'Rafale de vent', description: 'Attaque de zone', puissance: 45, type: 'air', niveauMinimum: 4 }
    ];

    for (const sort of baseSorts) {
        await Sort.findOrCreate({
            where: { nom: sort.nom },
            defaults: sort
        });
    }

    console.log('Seed terminé');
};

if (require.main === module) {
    seed()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error('Seed échoué', err);
            process.exit(1);
        });
}

module.exports = seed;
