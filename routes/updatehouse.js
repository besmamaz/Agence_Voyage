const updatehouseControllers = require('../Controller/updatehouse');
const express = require('express');
const router = express.Router();

router.get('/', updatehouseControllers.adminUpdateHouse);
router.post('/adminupdatehouse', updatehouseControllers.updatehousefunction);

module.exports = router;