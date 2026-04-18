const express = require("express");
const sach = require("../controllers/sach.controller");
const auth = require("../controllers/auth.controller");

const router = express.Router();

const staffOnly = [auth.verifyToken, auth.authorize(["Admin", "NhanVien"])];

router.route("/")
    .get(sach.findAll)
    .post(staffOnly, sach.create)
    .delete(staffOnly, sach.deleteAll);

router.route("/:id")
    .get(sach.findOne)
    .put(staffOnly, sach.update)
    .delete(staffOnly, sach.delete);

module.exports = router;
