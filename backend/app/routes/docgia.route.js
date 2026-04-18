const express = require("express");
const docgia = require("../controllers/docgia.controller");
const auth = require("../controllers/auth.controller");

const router = express.Router();

const staffOnly = [auth.verifyToken, auth.authorize(["Admin", "NhanVien"])];

router.route("/login").post(auth.loginDocGia);

router.route("/")
    .get(docgia.findAll)
    .post(docgia.create) // Public registration
    .delete(staffOnly, docgia.deleteAll);

router.route("/:id")
    .get(auth.verifyToken, docgia.findOne)
    .put(auth.verifyToken, docgia.update)
    .delete(staffOnly, docgia.delete);

module.exports = router;
