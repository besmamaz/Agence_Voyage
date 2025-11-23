const express = require("express");
const dashcruiseControllers = require('../Controller/barchartcruise');
const router = express.Router();

router.get('/admindashboardcruise', dashcruiseControllers.dashboardcruise);

module.exports = router;