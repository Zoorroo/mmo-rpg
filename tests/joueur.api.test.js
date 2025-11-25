const request = require('supertest');
const app = require('../app');

jest.mock('../module/joueur/joueur.model', () => ({
    findOne: jest.fn(),
    create: jest.fn()
}));

const Joueur = require('../module/joueur/joueur.model');

describe('API Joueurs - POST /api/joueurs/register', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('crée un joueur quand les données sont valides', async () => {
        const payload = {
            username: 'nouveauJoueur',
            email: 'player@example.com',
            password: 'Password123!',
            avatar: 'https://cdn.example.com/avatar.png',
            bio: 'Pret pour l aventure'
        };

        const joueurCree = {
            id: 1,
            username: payload.username,
            email: payload.email,
            dateInscription: '2024-01-01T00:00:00.000Z',
            role: 'player',
            avatar: payload.avatar,
            bio: payload.bio
        };

        Joueur.findOne.mockResolvedValue(null);
        Joueur.create.mockResolvedValue(joueurCree);

        const response = await request(app).post('/api/joueurs/register').send(payload);

        expect(response.status).toBe(201);
        expect(response.body).toEqual(joueurCree);
        expect(Joueur.findOne).toHaveBeenCalledWith(
            expect.objectContaining({
                where: expect.any(Object)
            })
        );
        expect(Joueur.create).toHaveBeenCalledWith(
            expect.objectContaining({
                username: payload.username,
                email: payload.email,
                role: 'player'
            })
        );
    });

    it('retourne 400 si des champs obligatoires manquent', async () => {
        const response = await request(app).post('/api/joueurs/register').send({
            username: 'incomplet'
        });

        expect(response.status).toBe(400);
        expect(response.body).toEqual({
            error: 'username, email et mot de passe sont requis'
        });
        expect(Joueur.findOne).not.toHaveBeenCalled();
        expect(Joueur.create).not.toHaveBeenCalled();
    });
});
