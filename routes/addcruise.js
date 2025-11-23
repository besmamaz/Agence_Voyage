const express = require("express");
const addcruiseControllers = require('../Controller/addcruise');
const router = express.Router();

router.get('/', addcruiseControllers.adminAddCruise);
router.post('/adminaddcruise', addcruiseControllers.addcruisefunction);
module.exports = router;