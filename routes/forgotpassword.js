const express = require("express");
const forgotpasswordControllers = require('../Controller/forgotpassword');
const router = express.Router();

router.post('/sendValidationCode', forgotpasswordControllers.sendValidationCode);
router.post('/ValidationCode', forgotpasswordControllers.ValidationCode);
router.post('/setNewPassword', forgotpasswordControllers.setNewPassword);

module.exports = router;