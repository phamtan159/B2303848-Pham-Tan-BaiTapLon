const ApiError = require("../api-error");
const ChinhSachService = require("../services/chinhsach.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.TenChinhSach || !req.body?.LoaiChinhSach) {
        return next(new ApiError(400, "TenChinhSach and LoaiChinhSach can not be empty"));
    }

    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        // Check if policy of this type already exists
        const existing = await chinhSachService.findByType(req.body.LoaiChinhSach);
        if (existing) {
            return next(new ApiError(400, "A policy of this type already exists. Please update it instead."));
        }

        const document = await chinhSachService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while creating the policy"));
    }
};

exports.findAll = async (req, res, next) => {
    let result = { documents: [], total: 0 };
    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        const { LoaiChinhSach } = req.query;
        const filter = {};
        if (LoaiChinhSach) {
            filter.LoaiChinhSach = LoaiChinhSach;
        }

        result = await chinhSachService.find(filter);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving policies"));
    }
    return res.send(result);
};

exports.findOne = async (req, res, next) => {
    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        const document = await chinhSachService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Policy not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving policy with id=${req.params.id}`));
    }
};

exports.findByType = async (req, res, next) => {
    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        const document = await chinhSachService.findByType(req.params.type);
        if (!document) {
            return next(new ApiError(404, "Policy not found for this type"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving policy with type=${req.params.type}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        const document = await chinhSachService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Policy not found"));
        }
        return res.send({ message: "Policy was updated successfully", document });
    } catch (error) {
        return next(new ApiError(500, `Error updating policy with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const chinhSachService = new ChinhSachService(MongoDB.client);
        const document = await chinhSachService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Policy not found"));
        }
        return res.send({ message: "Policy was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete policy with id=${req.params.id}`));
    }
};
