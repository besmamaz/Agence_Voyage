const express = require("express");
const dashpackageControllers = require('../Controller/barchartpackage');
const router = express.Router();

router.get('/admindashboardpackage', dashpackageControllers.dashboardpackage);

module.exports = router;