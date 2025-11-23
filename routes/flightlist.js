const express = require("express");
const flightlistlControllers = require('../Controller/flightlist');
const router = express.Router();
router.get('/', flightlistlControllers.flightlistfunction);
module.exports = router;