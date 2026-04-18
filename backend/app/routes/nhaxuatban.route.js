const express = require("express");
const nhaxuatban = require("../controllers/nhaxuatban.controller");
const auth = require("../controllers/auth.controller");

const router = express.Router();

const staffOnly = [auth.verifyToken, auth.authorize(["Admin", "NhanVien"])];

router.route("/")
    .get(nhaxuatban.findAll)
    .post(staffOnly, nhaxuatban.create)
    .delete(staffOnly, nhaxuatban.deleteAll);

router.route("/:id")
    .get(nhaxuatban.findOne)
    .put(staffOnly, nhaxuatban.update)
    .delete(staffOnly, nhaxuatban.delete);

module.exports = router;
