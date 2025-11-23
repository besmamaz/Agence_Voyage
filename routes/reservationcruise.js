const express = require("express");
const reservationcruiseControllers = require('../Controller/reservationcruise');
const router = express.Router();
router.get('/', reservationcruiseControllers.reservationcruisefunction);
module.exports = router;