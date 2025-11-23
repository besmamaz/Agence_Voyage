const updateclientControllers = require('../Controller/updateclient');
const express = require('express');
const router = express.Router();

router.get('/', updateclientControllers.adminUpdateclient);
router.post('/adminupdateclient', updateclientControllers.updateprofileclientfunction);

module.exports = router;