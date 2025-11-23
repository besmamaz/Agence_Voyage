const express = require("express");
const detailcruiseControllers = require('../Controller/detailcruise');
const router = express.Router();
router.get('/', detailcruiseControllers.detailcruisefunction);
module.exports = router;