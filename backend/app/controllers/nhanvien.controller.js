const ApiError = require("../api-error");
const NhanVienService = require("../services/nhanvien.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.MSNV || !req.body?.Password) {
        return next(new ApiError(400, "MSNV and Password can not be empty"));
    }

    try {
        const nvService = new NhanVienService(MongoDB.client);
        const document = await nvService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while creating the staff member"));
    }
};

exports.findAll = async (req, res, next) => {
    let result = { documents: [], total: 0 };
    try {
        const nvService = new NhanVienService(MongoDB.client);
        const { page = 1, limit = 10 } = req.query;
        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };
        result = await nvService.find({}, options);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving staff"));
    }
    return res.send(result);
};

exports.findOne = async (req, res, next) => {
    try {
        const nvService = new NhanVienService(MongoDB.client);
        const document = await nvService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Staff not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving staff with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const nvService = new NhanVienService(MongoDB.client);
        const document = await nvService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Staff not found"));
        }
        return res.send({ message: "Staff was updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating staff with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const nvService = new NhanVienService(MongoDB.client);
        const document = await nvService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Staff not found"));
        }
        return res.send({ message: "Staff was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete staff with id=${req.params.id}`));
    }
};

exports.login = async (req, res, next) => {
    const { MSNV, Password } = req.body;
    if (!MSNV || !Password) {
        return next(new ApiError(400, "MSNV and Password are required"));
    }
    try {
        const nvService = new NhanVienService(MongoDB.client);
        const user = await nvService.find({ MSNV, Password });
        if (user.length === 0) {
            return next(new ApiError(401, "Invalid MSNV or Password"));
        }
        return res.send(user[0]);
    } catch (error) {
        return next(new ApiError(500, "An error occurred during login"));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const nvService = new NhanVienService(MongoDB.client);
        const deletedCount = await nvService.deleteAll();
        return res.send({ message: `${deletedCount} staff members were deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "An error occurred while removing all staff"));
    }
};
