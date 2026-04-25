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
    let result = { documents: [], total: 0 };
    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const { 
            searchText, 
            name, 
            diachi, 
            phone, 
            email,
            Email,
            madocgia,
            phai,
            page = 1, 
            limit = 10 
        } = req.query;

        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };

        // Xây dựng filter bằng mảng conditions để kết hợp đúng
        let conditions = [];

        // 1. Nếu có searchText (Tìm kiếm chung trên nhiều trường)
        if (searchText) {
            const escapedText = searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = { $regex: new RegExp(escapedText), $options: "i" };
            conditions.push({
                $or: [
                    { MaDocGia: regex },
                    { HoLot: regex },
                    { Ten: regex },
                    { DiaChi: regex },
                    { email: regex },
                    { Email: regex },
                    { DienThoai: regex }
                ]
            });
        } 
        
        // 2. Các filter riêng biệt (Tìm kiếm chi tiết)
        if (madocgia) {
            const escapedMa = madocgia.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            conditions.push({
                MaDocGia: { $regex: new RegExp(escapedMa), $options: "i" }
            });
        }
        
        if (name) {
            const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = { $regex: new RegExp(escapedName), $options: "i" };
            conditions.push({
                $or: [
                    { HoLot: regex },
                    { Ten: regex }
                ]
            });
        }
        
        if (diachi) {
            const escapedDiaChi = diachi.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            conditions.push({
                DiaChi: { $regex: new RegExp(escapedDiaChi), $options: "i" }
            });
        }
        
        if (email || Email) {
            const searchEmail = email || Email;
            const escapedEmail = searchEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = { $regex: new RegExp(escapedEmail), $options: "i" };
            conditions.push({
                $or: [
                    { email: regex },
                    { Email: regex }
                ]
            });
        }
        
        if (phone) {
            const escapedPhone = phone.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            conditions.push({
                DienThoai: { $regex: new RegExp(escapedPhone), $options: "i" }
            });
        }
        
        if (phai) {
            conditions.push({
                Phai: phai
            });
        }

        if (req.query.trangthai) {
            conditions.push({
                TrangThai: req.query.trangthai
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

        result = await docGiaService.find(filter, options);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving readers"));
    }
    return res.send(result);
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
        if (user.documents.length === 0) {
            return next(new ApiError(401, "Invalid ID or Password"));
        }
        return res.send(user.documents[0]);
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
