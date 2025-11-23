const updateprofileadminControllers = require('../Controller/updateprofileadmin');
const express = require('express');
const router = express.Router();

router.get('/', updateprofileadminControllers.adminUpdateprofile);
router.post('/adminupdateprofile', updateprofileadminControllers.updateprofileadminfunction);

module.exports = router;