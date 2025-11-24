const express = require('express');
//
const personnageRouter = require('./module/personnage/personnage.route.js');
const mapRouter = require('./module/map/map.route.js');
//
const userRouter = require('./module/user/user.route.js');
const postRouter = require('./module/post/post.route.js');
const commentRouter = require('./module/comment/comment.route.js');
const authRouter = require('./module/auth/auth.route.js');
const roleRouter = require('./module/role/role.route.js');
const refreshRouter = require('./module/refreshToken/refreshToken.route.js');
const app = express();
const { connect } = require('./helper/connexion.js');
const associate = require('./helper/associate.js');
const auth = require('./module/auth/auth.middleware.js');
const cors = require('cors');

const launchBdd = async () => {
    await connect();
    await associate();
}
launchBdd();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));

app.use(express.json());
app.use('/User', userRouter);
app.use('/Auth', authRouter);
app.use('/Role', roleRouter);
app.use('/Refresh', refreshRouter);
app.use('/Personnage', auth, personnageRouter);
app.use('/Map', mapRouter);
module.exports = app;