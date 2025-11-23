const express = require("express");
const addsejourController = require("../Controller/addsejour.js");
const router = express.Router();

router.post('/adminsejour', addsejourController.addsejourfunction);

module.exports = router;