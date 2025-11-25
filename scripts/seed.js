require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connect } = require('../helper/connexion');
const associate = require('../helper/associate');
<<<<<<< Updated upstream
const Joueur = require('../module/joueur/joueur.model');
=======
const Joueur = require('../module/joueur/joueur.modele');
>>>>>>> Stashed changes
const TypePersonnage = require('../module/typePersonnage/typePersonnage.modele');
const Map = require('../module/map/map.model');
const Case = require('../module/case/case.model');

const seed = async () => {
    await connect();
    await associate();

<<<<<<< Updated upstream
    const adminEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@exemple.com';
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'changemoi123!';
=======
    const adminEmail = process.env.ADMIN_DEFAULT_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'ChangeMe123!';
>>>>>>> Stashed changes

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

<<<<<<< Updated upstream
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
=======
    console.log('✅ Seed terminé');
};

seed()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error('❌ Seed échoué', err);
        process.exit(1);
    });

>>>>>>> Stashed changes
