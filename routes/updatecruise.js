const express = require('express');
const router = express.Router();
const updatecruiseControllers = require('../Controller/updatecruise');

// Handle the GET request to /updatehotel/adminupdatehotel/:idhotel
router.get('/', updatecruiseControllers.adminUpdateCruise);
router.post('/adminupdatecruise', updatecruiseControllers.updatecruisefunction);
module.exports = router;