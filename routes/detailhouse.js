const express = require("express");
const detailhouseControllers = require('../Controller/detailhouse');
const router = express.Router();

router.get('/:idhouse', detailhouseControllers.detailhousefunction);

module.exports = router;