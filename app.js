const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const joueurRouter = require('./module/joueur/joueur.route');
const personnageRouter = require('./module/personnage/personnage.route');
const typeRouter = require('./module/typePersonnage/typePersonnage.route');
const sortRouter = require('./module/sort/sort.route');
const mapRouter = require('./module/map/map.route');
const caseRouter = require('./module/case/case.route');
const swaggerSpec = require('./swagger');
const inventaireRouter = require('./module/inventaire/inventaire.route')

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/joueurs', joueurRouter);
app.use('/api/personnages', personnageRouter);
app.use('/api/types', typeRouter);
app.use('/api/sorts', sortRouter);
app.use('/api/maps', mapRouter);
app.use('/api/cases', caseRouter);
app.use('/api/inventaires', inventaireRouter);
app.use((req, res) => {
    res.status(404).json({ error: 'Route inconnue' });
});

module.exports = app;