jest.mock('../helper/connexion', () => ({
    connect: jest.fn().mockResolvedValue()
}));

const mockAssociate = jest.fn().mockResolvedValue();
jest.mock('../helper/associate', () => mockAssociate);

const mockJoueur = {
    findOrCreate: jest.fn().mockResolvedValue([{ id: 1 }])
};
jest.mock('../module/joueur/joueur.model', () => mockJoueur);

const mockType = {
    findOrCreate: jest.fn().mockResolvedValue([{ id: 1 }])
};
jest.mock('../module/typePersonnage/typePersonnage.modele', () => mockType);

const mockMap = {
    findOrCreate: jest.fn().mockResolvedValue([{ id: 42 }])
};
jest.mock('../module/map/map.model', () => mockMap);

const mockCase = {
    count: jest.fn().mockResolvedValue(0),
    bulkCreate: jest.fn().mockResolvedValue()
};
jest.mock('../module/case/case.model', () => mockCase);

const seed = require('../scripts/seed');
const { connect } = require('../helper/connexion');
const associate = require('../helper/associate');
const Joueur = require('../module/joueur/joueur.model');
const TypePersonnage = require('../module/typePersonnage/typePersonnage.modele');
const Map = require('../module/map/map.model');
const Case = require('../module/case/case.model');

describe('script de seed', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        Map.findOrCreate.mockResolvedValue([{ id: 123 }]);
        Case.count.mockResolvedValue(0);
    });

    it('initialise admin, types et carte avec cases', async () => {
        await seed();

        expect(connect).toHaveBeenCalled();
        expect(associate).toHaveBeenCalled();
        expect(Joueur.findOrCreate).toHaveBeenCalledWith(
            expect.objectContaining({
                where: { email: expect.any(String) },
                defaults: expect.objectContaining({ role: 'admin' })
            })
        );
        expect(TypePersonnage.findOrCreate).toHaveBeenCalledTimes(3);
        expect(Map.findOrCreate).toHaveBeenCalledWith(
            expect.objectContaining({
                where: { nom: 'Plaine Initiale' }
            })
        );
        expect(Case.count).toHaveBeenCalledWith({ where: { mapId: 123 } });
        expect(Case.bulkCreate).toHaveBeenCalledTimes(1);
        expect(Case.bulkCreate.mock.calls[0][0]).toHaveLength(25);
    });

    it('ne recrée pas les cases si elles existent déjà', async () => {
        Case.count.mockResolvedValue(10);

        await seed();

        expect(Case.bulkCreate).not.toHaveBeenCalled();
    });
});
