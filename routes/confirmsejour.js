const express = require('express');
const router = express.Router();
const ReservationController = require('../Controller/confirmsejour');

router.get('/', ReservationController.adminConfirmationFlight);
router.post('/adminconfirmationsejour', ReservationController.sendConfirmationEmail);





module.exports = router;