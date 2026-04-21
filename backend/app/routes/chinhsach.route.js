const express = require("express");
const chinhsach = require("../controllers/chinhsach.controller");

const router = express.Router();

router.route("/")
    .get(chinhsach.findAll)
    .post(chinhsach.create);

router.route("/type/:type")
    .get(chinhsach.findByType);

router.route("/:id")
    .get(chinhsach.findOne)
    .put(chinhsach.update)
    .delete(chinhsach.delete);

module.exports = router;
