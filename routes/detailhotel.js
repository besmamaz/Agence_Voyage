const express = require("express");
const detailhotelControllers = require('../Controller/detailhotel');
const router = express.Router();
router.get('/:idhotel', detailhotelControllers.detailhotelfunction);
module.exports = router;