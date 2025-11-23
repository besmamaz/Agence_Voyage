const express = require("express");
const authController = require("../Controller/auth.js");
const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);
router.get('/isLoggedInn', authController.isLoggedInn);

module.exports = router;