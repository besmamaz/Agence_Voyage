const express = require("express");
const dashhotelControllers = require('../Controller/barcharthotel');
const router = express.Router();

router.get('/admindashboardhotel', dashhotelControllers.dashboardhotel);

module.exports = router;