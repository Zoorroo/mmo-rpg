const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const {
    DB_HOST = 'localhost',
    DB_PORT = 3306,
    DB_NAME = 'mmorpg',
    DB_USER = 'root',
    DB_PASSWORD = ''
} = process.env;

const bdd = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    dialect: 'mysql',
    host: DB_HOST,
    port: Number(DB_PORT),
    logging: false
});

const connect = async () => {
    try {
        await bdd.authenticate();
<<<<<<< Updated upstream
        console.log('Connexion MySQL établie');
    } catch (e) {
        console.error('Impossible de se connecter à MySQL: ' + e.message);
=======
        console.log('✅ Connexion MySQL établie');
    } catch (e) {
        console.error('❌ Impossible de se connecter à MySQL: ' + e.message);
>>>>>>> Stashed changes
        throw e;
    }
};

module.exports = { connect, bdd };