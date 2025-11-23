const express = require("express");
const dashclientControllers = require('../Controller/barchartclient');
const router = express.Router();

router.get('/admindashboardclient', dashclientControllers.dashboardclient);

module.exports = router;