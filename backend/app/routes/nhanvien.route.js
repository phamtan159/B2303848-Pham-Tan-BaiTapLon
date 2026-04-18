const express = require("express");
const nhanvien = require("../controllers/nhanvien.controller");
const auth = require("../controllers/auth.controller");

const router = express.Router();

const adminOnly = [auth.verifyToken, auth.authorize(["Admin"])];

router.route("/login").post(auth.loginAdmin);

router.route("/")
    .get(adminOnly, nhanvien.findAll)
    .post(adminOnly, nhanvien.create)
    .delete(adminOnly, nhanvien.deleteAll);

router.route("/:id")
    .get(adminOnly, nhanvien.findOne)
    .put(adminOnly, nhanvien.update)
    .delete(adminOnly, nhanvien.delete);

module.exports = router;
