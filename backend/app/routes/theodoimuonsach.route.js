const express = require("express");
const theodoimuonsach = require("../controllers/theodoimuonsach.controller");
const auth = require("../controllers/auth.controller");

const router = express.Router();

const staffOnly = [auth.verifyToken, auth.authorize(["Admin", "NhanVien"])];

router.get("/stats", staffOnly, theodoimuonsach.getStatistics);
router.get("/overdue", staffOnly, theodoimuonsach.getOverdue);
router.post("/mark-overdue", staffOnly, theodoimuonsach.markOverdue);
router.get("/export", staffOnly, theodoimuonsach.exportToExcel);

// Endpoint riêng cho báo mất sách - cho phép độc giả báo mất sách của mình
router.post("/:id/report-lost", auth.verifyToken, theodoimuonsach.reportLost);

router.route("/")
    .get(auth.verifyToken, theodoimuonsach.findAll)
    .post(theodoimuonsach.create)
    .delete(staffOnly, theodoimuonsach.deleteAll);

router.route("/:id")
    .get(auth.verifyToken, theodoimuonsach.findOne)
    .put(staffOnly, theodoimuonsach.update)
    .delete(staffOnly, theodoimuonsach.delete);

module.exports = router;
