const express = require("express");
const reservationhouseControllers = require('../Controller/reservationhouse');
const router = express.Router();
router.get('/', reservationhouseControllers.reservationhousefunction);
module.exports = router;