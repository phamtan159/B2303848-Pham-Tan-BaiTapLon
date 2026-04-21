const express = require("express");
const cors = require("cors");
const ApiError = require("./app/api-error");
const sachRouter = require("./app/routes/sach.route");
const docgiaRouter = require("./app/routes/docgia.route");
const nhaxuatbanRouter = require("./app/routes/nhaxuatban.route");
const theoDoiRouter = require("./app/routes/theodoimuonsach.route");
const nhanvienRouter = require("./app/routes/nhanvien.route");
const authRouter = require("./app/routes/auth.route");
const chinhSachRouter = require("./app/routes/chinhsach.route");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Welcome to library management application." });
});

app.use("/api/sach", sachRouter);
app.use("/api/docgia", docgiaRouter);
app.use("/api/nhaxuatban", nhaxuatbanRouter);
app.use("/api/muonsach", theoDoiRouter);
app.use("/api/nhanvien", nhanvienRouter);
app.use("/api/auth", authRouter);
app.use("/api/chinhsach", chinhSachRouter);

// handle 404 response
app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

// define error-handling middleware last
app.use((error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal Server Error",
    });
});

module.exports = app;
