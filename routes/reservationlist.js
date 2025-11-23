const express = require("express");
const reservationlistlControllers = require('../Controller/reservationlist');
const router = express.Router();
router.get('/', reservationlistlControllers.reservationlistfunction);
module.exports = router;