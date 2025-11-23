const updatesejourControllers = require('../Controller/updatesejour');
const express = require('express');
const router = express.Router();

router.get('/', updatesejourControllers.adminUpdateSejour);
router.post('/adminupdatesejour', updatesejourControllers.updatesejourfunction);

module.exports = router;