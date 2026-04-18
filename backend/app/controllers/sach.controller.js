const ApiError = require("../api-error");
const SachService = require("../services/sach.service");
const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.TenSach) {
        return next(new ApiError(400, "Ten sach can not be empty"));
    }

    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.create(req.body);
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while creating the book"));
    }
};

exports.findAll = async (req, res, next) => {
    let result = { documents: [], total: 0 };
    try {
        const sachService = new SachService(MongoDB.client);
        const { searchText, MaSach, TenSach, NguonGoc, MaNXB, NamXuatBan, DonGiaMin, DonGiaMax, page = 1, limit = 10 } = req.query;
        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };
        
        // Xây dựng filter bằng mảng conditions để kết hợp đúng
        let conditions = [];
        
        if (searchText) {
            const escapedText = searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const regex = { $regex: new RegExp(escapedText), $options: "i" };
            conditions.push({
                $or: [
                    { MaSach: regex },
                    { TenSach: regex },
                    { NguonGoc: regex },
                    { MaNXB: regex },
                ]
            });
        }
        
        if (MaSach) {
            const escapedMaSach = MaSach.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            conditions.push({
                MaSach: { $regex: new RegExp(escapedMaSach, "i") }
            });
        }
        
        if (TenSach) {
            const escapedTenSach = TenSach.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            conditions.push({
                TenSach: { $regex: new RegExp(escapedTenSach, "i") }
            });
        }
        
        if (NguonGoc) {
            const escapedNguonGoc = NguonGoc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            conditions.push({
                NguonGoc: { $regex: new RegExp(escapedNguonGoc, "i") }
            });
        }
        
        if (MaNXB) {
            const escapedMaNXB = MaNXB.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            conditions.push({
                MaNXB: { $regex: new RegExp(escapedMaNXB, "i") }
            });
        }
        
        if (NamXuatBan) {
            conditions.push({
                NamXuatBan: parseInt(NamXuatBan)
            });
        }
        
        if (DonGiaMin || DonGiaMax) {
            let donGiaFilter = {};
            if (DonGiaMin) donGiaFilter.$gte = parseInt(DonGiaMin);
            if (DonGiaMax) donGiaFilter.$lte = parseInt(DonGiaMax);
            conditions.push({
                DonGia: donGiaFilter
            });
        }
        
        // Kết hợp tất cả conditions với $and
        let filter = {};
        if (conditions.length > 0) {
            if (conditions.length === 1) {
                filter = conditions[0];
            } else {
                filter = { $and: conditions };
            }
        }
        
        result = await sachService.find(filter, options);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving books"));
    }
    return res.send(result);
};

exports.findOne = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.findById(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Book not found"));
        }
        return res.send(document);
    } catch (error) {
        return next(new ApiError(500, `Error retrieving book with id=${req.params.id}`));
    }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Book not found"));
        }
        return res.send({ message: "Book was updated successfully" });
    } catch (error) {
        return next(new ApiError(500, `Error updating book with id=${req.params.id}`));
    }
};

exports.delete = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Book not found"));
        }
        return res.send({ message: "Book was deleted successfully" });
    } catch (error) {
        return next(new ApiError(500, `Could not delete book with id=${req.params.id}`));
    }
};

exports.deleteAll = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const deletedCount = await sachService.deleteAll();
        return res.send({ message: `${deletedCount} books were deleted successfully` });
    } catch (error) {
        return next(new ApiError(500, "An error occurred while removing all books"));
    }
};
