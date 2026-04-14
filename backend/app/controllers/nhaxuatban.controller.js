const ApiError = require("../api-error");
const NhaXuatBanService = require("../services/nhaxuatban.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.TenNXB) {
        return next(new ApiError(400, "Ten NXB can not be empty"));
    }

    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while creating the publisher"));
    }
};

exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const { name } = req.query;
        if (name) {
            documents = await nxbService.findByName(name);
        } else {
            documents = await nxbService.find({});
        }
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving publishers"));
    }
    return res.send(documents);
};

exports.findOne = async (req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Publisher not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving publisher with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Publisher not found"));
        }
        return res.send({ message: "Publisher was updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating publisher with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const document = await nxbService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Publisher not found"));
        }
        return res.send({ message: "Publisher was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete publisher with id=${req.params.id}`));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const nxbService = new NhaXuatBanService(MongoDB.client);
        const deletedCount = await nxbService.deleteAll();
        return res.send({ message: `${deletedCount} publishers were deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "An error occurred while removing all publishers"));
    }
};
