const express = require("express");
const dashvolControllers = require('../Controller/barchartvol');
const router = express.Router();

router.get('/admindashboardvol', dashvolControllers.dashboardvol);

module.exports = router;