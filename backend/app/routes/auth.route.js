const express = require("express");
const auth = require("../controllers/auth.controller");

const router = express.Router();

router.post("/admin", auth.loginAdmin);
router.post("/docgia", auth.loginDocGia);
router.post("/otp/send", auth.sendOTP);
router.post("/otp/verify", auth.verifyOTP);

module.exports = router;
