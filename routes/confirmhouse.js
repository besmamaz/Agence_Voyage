const express = require('express');
const router = express.Router();

const ReservationController = require('../Controller/confirmhouse');

router.get('/', ReservationController.adminConfirmationFlight);
router.post('/adminconfirmationhouse', ReservationController.sendConfirmationEmail);
module.exports = router;