const express = require("express");
const dashhouseControllers = require('../Controller/barcharthouse');
const router = express.Router();

router.get('/admindashboardhouse', dashhouseControllers.dashboardhouse);

module.exports = router;