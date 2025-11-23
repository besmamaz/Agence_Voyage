const express = require("express");
const cruiselistlControllers = require('../Controller/cruiselist');
const router = express.Router();
router.get('/', cruiselistlControllers.cruiselistfunction);
module.exports = router;