const express = require("express");
const router = express.Router();
const {
  signupController,
  loginController,
} = require("../controller/authController");

router.post("/signup", signupController);
router.post("/login", loginController);

module.exports = router;
