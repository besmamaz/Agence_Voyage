const express = require("express");
const addflightControllers = require('../Controller/addflight');
const router = express.Router();

router.get('/', addflightControllers.adminAddFlight);
router.post('/adminaddflight', addflightControllers.addflightfunction);
module.exports = router;