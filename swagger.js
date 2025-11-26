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
        },
        schemas: {
            Map: {
                type: 'object',
                properties: {
                    id: { type: 'integer' },
                    nom: { type: 'string', maxLength: 100 },
                    largeur: { type: 'integer' },
                    hauteur: { type: 'integer' },
                    description: { type: 'string' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' }
                }
            },
            MapInput: {
                type: 'object',
                required: ['nom', 'largeur', 'hauteur'],
                properties: {
                    nom: { type: 'string', maxLength: 100, example: 'Forest Map' },
                    largeur: { type: 'integer', minimum: 1, example: 20 },
                    hauteur: { type: 'integer', minimum: 1, example: 20 },
                    description: { type: 'string', example: 'A beautiful forest map' }
                }
            },
            MapUpdate: {
                type: 'object',
                properties: {
                    nom: { type: 'string', maxLength: 100, example: 'Updated Map' },
                    largeur: { type: 'integer', minimum: 1, example: 25 },
                    hauteur: { type: 'integer', minimum: 1, example: 25 },
                    description: { type: 'string', example: 'Updated description' }
                }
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
                summary: 'Ajouter de l XP',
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
        },
<<<<<<< Updated upstream
<<<<<<< Updated upstream
        // MAP CRUD 
        '/api/maps': {
            get: {
                summary: 'Liste des cartes',
                tags: ['Maps'],
                responses: { 200: { description: 'OK' } }
            },
=======
        '/api/maps': {
>>>>>>> Stashed changes
=======
        '/api/maps': {
>>>>>>> Stashed changes
            post: {
                summary: 'Créer une carte',
                tags: ['Maps'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
<<<<<<< Updated upstream
<<<<<<< Updated upstream
                            schema: { $ref: '#/components/schemas/MapInput' }
                        }
                    }
                },
                responses: { 201: { description: 'Créé' } }
            }
        },
        '/api/maps/{id}': {
            get: {
                summary: 'Récupérer une carte par ID',
                tags: ['Maps'],
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                responses: { 200: { description: 'OK' } }
            },
            put: {
                summary: 'Mettre à jour une carte',
                tags: ['Maps'],
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/MapUpdate' }
                        }
                    }
                },
                responses: { 200: { description: 'MAJ' } }
            },
            delete: {
                summary: 'Supprimer une carte',
                tags: ['Maps'],
                parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
                responses: { 200: { description: 'Supprimé' } }
=======
                            schema: {
                                type: 'object',
                                required: ['nom', 'largeur', 'hauteur'],
                                properties: {
                                    nom: { type: 'string' },
                                    largeur: { type: 'integer', minimum: 1 },
                                    hauteur: { type: 'integer', minimum: 1 },
                                    description: { type: 'string', nullable: true }
                                }
                            }
                        }
                    }
                },
                responses: {
                    201: { description: 'Carte créée' },
                    400: { description: 'Requête invalide' },
                    403: { description: 'Réservé aux administrateurs' }
                }
>>>>>>> Stashed changes
            }
        }
    }
};
<<<<<<< Updated upstream
=======
                            schema: {
                                type: 'object',
                                required: ['nom', 'largeur', 'hauteur'],
                                properties: {
                                    nom: { type: 'string' },
                                    largeur: { type: 'integer', minimum: 1 },
                                    hauteur: { type: 'integer', minimum: 1 },
                                    description: { type: 'string', nullable: true }
                                }
                            }
                        }
                    }
                },
                responses: {
                    201: { description: 'Carte créée' },
                    400: { description: 'Requête invalide' },
                    403: { description: 'Réservé aux administrateurs' }
                }
            }
        }
    }
};
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
