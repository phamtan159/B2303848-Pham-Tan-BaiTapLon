const ApiError = require("../api-error");
const TheoDoiMuonSachService = require("../services/theodoimuonsach.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.MaDocGia || !req.body?.MaSach) {
        return next(new ApiError(400, "Ma doc gia and Ma sach can not be empty"));
    }

    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const result = await theoDoiService.create(req.body);
        return res.send(result);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while creating the borrowing record"));
    }
};

exports.findAll = async (req, res, next) => {
    let documents = [];
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        documents = await theoDoiService.find({});
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving borrowing records"));
    }
    return res.send(documents);
};

exports.findOne = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const document = await theoDoiService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Borrowing record not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving record with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const document = await theoDoiService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Borrowing record not found"));
        }
        return res.send({ message: "Record was updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating record with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const document = await theoDoiService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Record not found"));
        }
        return res.send({ message: "Record was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete record with id=${req.params.id}`));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const deletedCount = await theoDoiService.deleteAll();
        return res.send({ message: `${deletedCount} records were deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "An error occurred while removing all records"));
    }
};
