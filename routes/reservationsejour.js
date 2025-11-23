const express = require("express");
const reservationsejourControllers = require('../Controller/reservationsejour');
const router = express.Router();
router.get('/', reservationsejourControllers.reservationsejourfunction);
module.exports = router;