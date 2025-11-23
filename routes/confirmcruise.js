const express = require('express');
const router = express.Router();

const ReservationController = require('../Controller/confirmcruise');

router.get('/', ReservationController.adminConfirmationFlight);
router.post('/adminconfirmationcruise', ReservationController.sendConfirmationEmail);
module.exports = router;