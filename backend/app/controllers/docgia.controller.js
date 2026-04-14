const ApiError = require("../api-error");
const DocGiaService = require("../services/docgia.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    console.log("Dữ liệu đăng ký nhận được:", req.body);
    if (!req.body?.Ten) {
        return next(new ApiError(400, "Ten doc gia can not be empty"));
    }

    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const document = await docGiaService.create(req.body);
        console.log("Đã tạo độc giả thành công:", document);
        return res.send(document);
    } catch (error) {
        console.error("Lỗi tạo độc giả:", error);
        return next(new ApiError(500, "An error occurred while creating the reader"));
    }
};

exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const { name } = req.query;
        if (name) {
            documents = await docGiaService.findByName(name);
        } else {
            documents = await docGiaService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving readers"));
    }
    return res.send(documents);
};

exports.findOne = async (req, res, next) => {
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const document = await docGiaService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Reader not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving reader with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const document = await docGiaService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Reader not found"));
        }
        return res.send({ message: "Reader was updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating reader with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const document = await docGiaService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Reader not found"));
        }
        return res.send({ message: "Reader was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete reader with id=${req.params.id}`));
    }
};

exports.login = async (req, res, next) => {
    const { MaDocGia, Password } = req.body;
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const user = await docGiaService.find({ MaDocGia, Password });
        if (user.length === 0) {
            return next(new ApiError(401, "Invalid ID or Password"));
        }
        return res.send(user[0]);
    } catch (error) {
        return next(new ApiError(500, "An error occurred during login"));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const deletedCount = await docGiaService.deleteAll();
        return res.send({ message: `${deletedCount} readers were deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "An error occurred while removing all readers"));
    }
};
