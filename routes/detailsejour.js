const express = require("express");
const detailsejourControllers = require('../Controller/detailsejour');
const router = express.Router();

router.get('/:idsejour', detailsejourControllers.detailsejourfunction);

module.exports = router;