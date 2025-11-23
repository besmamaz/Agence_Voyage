const express = require('express');
const router = express.Router();

const ReservationController = require('../Controller/confirmroom');

router.get('/', ReservationController.adminConfirmationFlight);
router.post('/adminconfirmation', ReservationController.sendConfirmationEmail);
module.exports = router;