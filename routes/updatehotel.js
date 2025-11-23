const updatehotelControllers = require('../Controller/updatehotel');
const express = require('express');
const router = express.Router();
// Handle the GET request to /updatehotel/adminupdatehotel/:idhotel
router.get('/', updatehotelControllers.adminUpdateHotel);
router.post('/adminupdatehotel', updatehotelControllers.updatehotelfunction);
module.exports = router;