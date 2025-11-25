require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connect } = require('./helper/connexion');
const associate = require('./helper/associate');
const { connect: connectSocket } = require('./module/personnage/personnage.socket');

const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

const boot = async () => {
    try {
        await connect();
        await associate();
        connectSocket(server);
        server.listen(PORT, () => {
<<<<<<< Updated upstream
            console.log(`Serveur en écoute sur le port ${PORT}`);
=======
            console.log(`🚀 Serveur en écoute sur le port ${PORT}`);
>>>>>>> Stashed changes
        });
    } catch (error) {
        console.error('Impossible de démarrer le serveur', error);
        process.exit(1);
    }
};

<<<<<<< Updated upstream
boot();
=======
boot();
>>>>>>> Stashed changes
