const ApiError = require("../api-error");
const TheoDoiMuonSachService = require("../services/theodoimuonsach.service");
const SachService = require("../services/sach.service");
const DocGiaService = require("../services/docgia.service");
const MongoDB = require("../utils/mongodb.util");
const mailer = require("../utils/mailer.util");
const { ObjectId } = require("mongodb");
const XLSX = require("xlsx");

exports.create = async (req, res, next) => {
    console.log("Creating borrow record with data:", req.body);
    if (!req.body?.MaDocGia || !req.body?.MaSach) {
        return next(new ApiError(400, "Ma doc gia and Ma sach can not be empty"));
    }

    try {
        const docGiaService = new DocGiaService(MongoDB.client);
        const docGia = await docGiaService.find({ MaDocGia: req.body.MaDocGia });
        
        if (docGia.documents.length > 0) {
            const reader = docGia.documents[0];
            if (reader.TrangThai === "Bị chặn") {
                return next(new ApiError(403, "Tài khoản của bạn đã bị chặn mượn sách do vi phạm chính sách (mất sách hoặc trễ hạn quá lâu)."));
            }

            // Kiểm tra xem có đơn mượn nào trễ quá 14 ngày không
            const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
            const fourteenDaysAgo = new Date();
            fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);
            const fourteenDaysAgoStr = fourteenDaysAgo.toISOString().split('T')[0];

            const overdueTooLong = await theoDoiService.find({
                MaDocGia: req.body.MaDocGia,
                TrangThai: "Trễ hạn",
                NgayMuon: { $lt: fourteenDaysAgoStr }
            });

            if (overdueTooLong.total > 0) {
                // Tự động chặn luôn nếu phát hiện
                await docGiaService.update(reader._id, { TrangThai: "Bị chặn" });
                return next(new ApiError(403, "Tài khoản của bạn đã bị chặn do có sách trễ hạn quá 14 ngày. Vui lòng hoàn trả sách và liên hệ thủ thư để mở lại tài khoản."));
            }
        }

        const result = await theoDoiService.create(req.body);
        console.log("Borrow record created successfully:", result);
        return res.send(result);
    } catch (error) {
        console.log("Error creating borrow record:", error);
        if (error.message === "Sách không tồn tại hoặc đã hết" || error.message === "Ngày trả không được trước ngày mượn") {
            return next(new ApiError(400, error.message));
        }
        return next(new ApiError(500, "An error occurred while creating the borrowing record"));
    }
};

exports.findAll = async (req, res, next) => {
    let result = { documents: [], total: 0 };
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const { MaDocGia, MaSach, TrangThai, page = 1, limit = 10 } = req.query;
        
        const filter = {};
        if (MaDocGia) filter.MaDocGia = { $regex: MaDocGia, $options: "i" };
        if (MaSach) filter.MaSach = { $regex: MaSach, $options: "i" };
        if (TrangThai) filter.TrangThai = TrangThai;

        const options = {
            limit: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit)
        };
        result = await theoDoiService.find(filter, options);
    } catch (error) {
        return next(new ApiError(500, "An error occurred while retrieving borrowing records"));
    }
    return res.send(result);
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
        const docGiaService = new DocGiaService(MongoDB.client);
        const sachService = new SachService(MongoDB.client);

        const currentRecord = await theoDoiService.findById(req.params.id);
        if (!currentRecord) {
            return next(new ApiError(404, "Borrowing record not found"));
        }

        const document = await theoDoiService.update(req.params.id, req.body);
        
        // Tự động chặn độc giả nếu trạng thái là 'Mất sách'
        if (req.body.TrangThai === "Mất sách") {
            const docGia = await docGiaService.find({ MaDocGia: currentRecord.MaDocGia });
            if (docGia.documents.length > 0) {
                await docGiaService.update(docGia.documents[0]._id, { TrangThai: "Bị chặn" });
                console.log(`Đã tự động chặn độc giả ${currentRecord.MaDocGia} do làm mất sách.`);
            }
        }

        // Gửi email nếu trạng thái chuyển từ 'Chờ xác nhận' sang 'Đã mượn'
        if (currentRecord.TrangThai === "Chờ xác nhận" && req.body.TrangThai === "Đã mượn") {
            const docGia = await docGiaService.find({ MaDocGia: currentRecord.MaDocGia });
            const sach = await sachService.find({ MaSach: currentRecord.MaSach });
            
            if (docGia.documents.length > 0 && sach.documents.length > 0) {
                const readerData = docGia.documents[0];
                const userEmail = readerData.email || readerData.Email;
                if (userEmail) {
                    await mailer.sendBorrowSuccess(userEmail, sach.documents[0].TenSach);
                }
            }
        }

        return res.send({ message: "Record was updated successfully" });
    } catch (error) {
        const errorMessages = [
            "Bản ghi không tồn tại",
            "Sách đã hết, không thể cho mượn",
            "Ngày trả không được trước ngày mượn"
        ];
        if (errorMessages.includes(error.message)) {
            return next(new ApiError(400, error.message));
        }
        return next(new ApiError(500, `Error updating record with id=${req.params.id}`));
    }
};

exports.reportLost = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        
        // Lấy phiếu mượn từ database
        const record = await theoDoiService.findById(req.params.id);
        if (!record) {
            return next(new ApiError(404, "Phiếu mượn không tồn tại"));
        }

        // Nếu là độc giả, kiểm tra xem phiếu mượn này có thuộc về họ không
        if (req.user.role === "docgia") {
            const docGiaService = new DocGiaService(MongoDB.client);
            // Tìm độc giả theo ObjectId từ JWT
            const docGia = await docGiaService.findById(req.user.id);
            
            // Kiểm tra nếu MaDocGia không khớp
            if (!docGia || docGia.MaDocGia !== record.MaDocGia) {
                return next(new ApiError(403, "Bạn chỉ có thể báo mất sách của chính mình"));
            }
        }

        // Update trạng thái thành "Báo mất"
        await theoDoiService.update(req.params.id, { TrangThai: "Báo mất" });
        
        return res.send({ message: "Đã báo mất sách thành công. Vui lòng chờ quản trị viên xử lý." });
    } catch (error) {
        console.error("Error in reportLost:", error);
        return next(new ApiError(500, "Lỗi khi báo mất sách: " + error.message));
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

exports.getStatistics = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const result = await theoDoiService.getMostBorrowedBooks(req.query.limit || 5);
        return res.send(result);
    } catch (error) {
        return next(new ApiError(500, "Error retrieving statistics"));
    }
};

exports.getOverdue = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const result = await theoDoiService.getViolatingReaders();
        return res.send(result);
    } catch (error) {
        return next(new ApiError(500, "Error retrieving overdue records"));
    }
};

exports.exportToExcel = async (req, res, next) => {
    try {
        const theoDoiService = new TheoDoiMuonSachService(MongoDB.client);
        const { documents } = await theoDoiService.find({});
        
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(documents);
        XLSX.utils.book_append_sheet(wb, ws, "MuonSach");
        
        const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
        res.setHeader("Content-Disposition", "attachment; filename=muonsach.xlsx");
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        return res.send(buf);
    } catch (error) {
        return next(new ApiError(500, "Error exporting data"));
    }
};

