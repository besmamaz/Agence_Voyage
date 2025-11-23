const express = require('express');
const router = express.Router();
const updateflightControllers = require('../Controller/updateflight');

// Handle the GET request to /updatehotel/adminupdatehotel/:idhotel
router.get('/', updateflightControllers.adminUpdateFlight);
router.post('/adminupdateflight', updateflightControllers.updateflightfunction);
module.exports = router;