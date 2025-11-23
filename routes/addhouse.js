const express = require("express");
const addhouseController = require("../Controller/addhouse.js");
const router = express.Router();

router.post('/adminhouse', addhouseController.addhousefunction);

module.exports = router;