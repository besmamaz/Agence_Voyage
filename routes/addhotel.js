const express = require("express");
const addhotelControllers = require('../Controller/addhotel');
const router = express.Router();
router.post('/adminhotel', addhotelControllers.addhotelfunction);

module.exports = router;