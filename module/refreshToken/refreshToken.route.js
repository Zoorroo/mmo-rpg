const express = require('express');
const refreshController = require('./refreshToken.controller.js');
const router = express.Router();

router.post('/', refreshController.refresh);

module.exports = router;