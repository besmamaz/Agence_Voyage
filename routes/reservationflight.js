const express = require("express");
const reservationflightlControllers = require('../Controller/reservationflight');
const router = express.Router();
router.get('/', reservationflightlControllers.reservationflightfunction);
module.exports = router;