const express = require("express");
const addroomControllers = require('../Controller/addroom');
const router = express.Router();
router.get('/', addroomControllers.adminAddRoom);
router.post('/adminaddroom', addroomControllers.addroomfunction);




module.exports = router;