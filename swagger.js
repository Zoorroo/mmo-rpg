module.exports = {
    openapi: '3.0.0',
    info: {
        title: 'Mini MMORPG API',
        version: '1.0.0',
        description: 'Endpoints REST pour la gestion des joueurs, personnages, cartes, sorts et cases.'
    },
    servers: [
        {
            url: 'http://localhost:3000',
            description: 'Développement local'
        }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        }
    },
    security: [{ bearerAuth: [] }],
    paths: {
        '/api/joueurs/register': {
            post: {
                summary: 'Inscription',
                tags: ['Joueurs'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['username', 'email', 'password'],
                                properties: {
                                    username: { type: 'string' },
                                    email: { type: 'string', format: 'email' },
                                    password: { type: 'string', format: 'password' }
                                }
                            }
                        }
                    }
                },
                responses: {
                    201: { description: 'Joueur créé' },
                    409: { description: 'Conflit' }
                }
            }
        },
        '/api/joueurs/login': {
            post: {
                summary: 'Connexion',
                tags: ['Joueurs'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                required: ['email', 'password'],
                                properties: {
                                    email: { type: 'string', format: 'email' },
                                    password: { type: 'string', format: 'password' }
                                }
                            }
                        }
                    }
                },
                responses: {
                    200: { description: 'Token JWT' },
                    401: { description: 'Identifiants invalides' }
                }
            }
        },
        '/api/personnages': {
            get: {
                summary: 'Liste des personnages du joueur',
                tags: ['Personnages'],
                responses: { 200: { description: 'OK' } }
            },
            post: {
                summary: 'Créer un personnage',
                tags: ['Personnages'],
                responses: { 201: { description: 'Créé' } }
            }
        },
        '/api/personnages/{id}/xp': {
            patch: {
                summary: 'Ajouter de l’XP',
                tags: ['Personnages'],
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                responses: { 200: { description: 'MAJ' } }
            }
        },
        '/api/sorts/{id}/lancer': {
            post: {
                summary: 'Lancer un sort',
                tags: ['Combats'],
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                responses: { 200: { description: 'Dégâts calculés' } }
            }
        },
        '/api/sorts/combat/fin': {
            post: {
                summary: 'Fin de combat',
                tags: ['Combats'],
                responses: { 200: { description: 'Résultat' } }
            }
        }
    }
};

