const express = require('express');
const router = express.Router();
const ReservationController = require('../Controller/confirmflight');

router.get('/', ReservationController.adminConfirmationFlight);
router.post('/adminconfirmationflight', ReservationController.sendConfirmationEmail);





module.exports = router;