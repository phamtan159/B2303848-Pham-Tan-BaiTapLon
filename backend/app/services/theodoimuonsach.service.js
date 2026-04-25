const { ObjectId } = require("mongodb");

class TheoDoiMuonSachService {
    constructor(client) {
        this.client = client;
        this.TheoDoi = client.db().collection("theodoimuonsach");
        this.Sach = client.db().collection("sach");
    }

    extractTheoDoiData(payload) {
        const theoDoi = {
            MaDocGia: payload.MaDocGia,
            MaSach: payload.MaSach,
            NgayMuon: payload.NgayMuon,
            NgayTra: payload.NgayTra,
            TrangThai: payload.TrangThai, // 'Chờ xác nhận', 'Đã mượn', 'Đã trả', 'Trễ hạn', 'Đã hủy', 'Báo mất', 'Mất sách'
        };
        Object.keys(theoDoi).forEach(
            (key) => theoDoi[key] === undefined && delete theoDoi[key]
        );
        return theoDoi;
    }

    async create(payload) {
        const theoDoi = this.extractTheoDoiData(payload);
        if (!theoDoi.TrangThai) {
            theoDoi.TrangThai = "Chờ xác nhận";
        }
        
        if (theoDoi.NgayTra && theoDoi.NgayMuon && new Date(theoDoi.NgayTra) < new Date(theoDoi.NgayMuon)) {
            throw new Error("Ngày trả không được trước ngày mượn");
        }
        
        let result;
        const session = this.client.startSession();
        try {
            await session.withTransaction(async () => {
                // Nếu trạng thái là 'Đã mượn', cần kiểm tra và giảm số quyển
                if (theoDoi.TrangThai === "Đã mượn") {
                    const sach = await this.Sach.findOne({ MaSach: theoDoi.MaSach }, { session });
                    if (!sach || sach.SoQuyen <= 0) {
                        throw new Error("Sách không tồn tại hoặc đã hết");
                    }
                    await this.Sach.updateOne(
                        { MaSach: theoDoi.MaSach },
                        { $inc: { SoQuyen: -1 } },
                        { session }
                    );
                }
                result = await this.TheoDoi.insertOne(theoDoi, { session });
            });
        } catch (error) {
            if (error.message === "Sách không tồn tại hoặc đã hết") throw error;
            
            // Fallback cho MongoDB standalone
            if (theoDoi.TrangThai === "Đã mượn") {
                const sach = await this.Sach.findOne({ MaSach: theoDoi.MaSach });
                if (!sach || sach.SoQuyen <= 0) {
                    throw new Error("Sách không tồn tại hoặc đã hết");
                }
                await this.Sach.updateOne(
                    { MaSach: theoDoi.MaSach },
                    { $inc: { SoQuyen: -1 } }
                );
            }
            result = await this.TheoDoi.insertOne(theoDoi);
        } finally {
            await session.endSession();
        }
        return result;
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const updateData = this.extractTheoDoiData(payload);

        let result;
        const session = this.client.startSession();
        try {
            await session.withTransaction(async () => {
                const currentRecord = await this.TheoDoi.findOne(filter, { session });
                if (!currentRecord) throw new Error("Bản ghi không tồn tại");

                // Validate dates
                const nMuon = updateData.NgayMuon || currentRecord.NgayMuon;
                const nTra = updateData.NgayTra || currentRecord.NgayTra;
                if (nMuon && nTra && new Date(nTra) < new Date(nMuon)) {
                    throw new Error("Ngày trả không được trước ngày mượn");
                }

                // Logic thay đổi số lượng sách dựa trên trạng thái
                // 1. Chờ xác nhận -> Đã mượn: Giảm số quyển
                if (currentRecord.TrangThai === "Chờ xác nhận" && updateData.TrangThai === "Đã mượn") {
                    const sach = await this.Sach.findOne({ MaSach: currentRecord.MaSach }, { session });
                    if (!sach || sach.SoQuyen <= 0) {
                        throw new Error("Sách đã hết, không thể cho mượn");
                    }
                    await this.Sach.updateOne(
                        { MaSach: currentRecord.MaSach },
                        { $inc: { SoQuyen: -1 } },
                        { session }
                    );
                }
                // 2. Đã mượn/Trễ hạn -> Đã trả: Tăng số quyển và tự động cập nhật ngày trả
                else if ((currentRecord.TrangThai === "Đã mượn" || currentRecord.TrangThai === "Trễ hạn") && updateData.TrangThai === "Đã trả") {
                    await this.Sach.updateOne(
                        { MaSach: currentRecord.MaSach },
                        { $inc: { SoQuyen: 1 } },
                        { session }
                    );
                    // Tự động cập nhật ngày trả nếu chưa có
                    if (!updateData.NgayTra) {
                        updateData.NgayTra = new Date().toISOString().split('T')[0];
                    }
                }

                result = await this.TheoDoi.findOneAndUpdate(
                    filter,
                    { $set: updateData },
                    { returnDocument: "after", session }
                );
            });
        } catch (error) {
            if (error.message === "Bản ghi không tồn tại" || error.message === "Sách đã hết, không thể cho mượn") throw error;

            // Fallback cho MongoDB standalone
            const currentRecord = await this.TheoDoi.findOne(filter);
            if (!currentRecord) throw new Error("Bản ghi không tồn tại");

            if (currentRecord.TrangThai === "Chờ xác nhận" && updateData.TrangThai === "Đã mượn") {
                const sach = await this.Sach.findOne({ MaSach: currentRecord.MaSach });
                if (!sach || sach.SoQuyen <= 0) {
                    throw new Error("Sách đã hết, không thể cho mượn");
                }
                await this.Sach.updateOne(
                    { MaSach: currentRecord.MaSach },
                    { $inc: { SoQuyen: -1 } }
                );
            }
            else if ((currentRecord.TrangThai === "Đã mượn" || currentRecord.TrangThai === "Trễ hạn") && updateData.TrangThai === "Đã trả") {
                await this.Sach.updateOne(
                    { MaSach: currentRecord.MaSach },
                    { $inc: { SoQuyen: 1 } }
                );
            }

            result = await this.TheoDoi.findOneAndUpdate(
                filter,
                { $set: updateData },
                { returnDocument: "after" }
            );
        } finally {
            await session.endSession();
        }
        return result;
    }

    async delete(id) {
        const result = await this.TheoDoi.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.TheoDoi.find(filter).limit(limit).skip(skip).sort({ _id: -1 });
        const documents = await cursor.toArray();
        const total = await this.TheoDoi.countDocuments(filter);
        return { documents, total };
    }

    async findById(id) {
        return await this.TheoDoi.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async deleteAll() {
        const result = await this.TheoDoi.deleteMany({});
        return result.deletedCount;
    }

    async getMostBorrowedBooks(limitNum = 5) {
        return await this.TheoDoi.aggregate([
            { $group: { _id: "$MaSach", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: parseInt(limitNum) },
            {
                $lookup: {
                    from: "sach",
                    localField: "_id",
                    foreignField: "MaSach",
                    as: "bookInfo"
                }
            },
            { $unwind: "$bookInfo" },
            { 
               $project: {
                   _id: 0,
                   MaSach: "$_id",
                   TenSach: "$bookInfo.TenSach",
                   count: 1
               }
            }
        ]).toArray();
    }

    async getViolatingReaders() {
        const fourteenDaysAgo = new Date();
        fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);
        const fourteenDaysAgoStr = fourteenDaysAgo.toISOString().split('T')[0];

        return await this.TheoDoi.aggregate([
            {
                $match: {
                    $or: [
                        {
                            $and: [
                                {
                                    $or: [
                                        { NgayTra: { $exists: false } },
                                        { NgayTra: "" },
                                        { NgayTra: null }
                                    ]
                                },
                                { NgayMuon: { $lt: fourteenDaysAgoStr } }
                            ]
                        },
                        { TrangThai: "Mất sách" },
                        { TrangThai: "Báo mất" }
                    ]
                }
            },
            {
                $lookup: {
                    from: "docgia",
                    localField: "MaDocGia",
                    foreignField: "MaDocGia",
                    as: "readerInfo"
                }
            },
            { $unwind: "$readerInfo" },
            {
                $project: {
                    _id: 1,
                    MaDocGia: 1,
                    MaSach: 1,
                    NgayMuon: 1,
                    TrangThai: 1,
                    HoTen: { $concat: ["$readerInfo.HoLot", " ", "$readerInfo.Ten"] },
                    DienThoai: "$readerInfo.DienThoai"
                }
            }
        ]).toArray();
    }

    async updateOverdueBooks() {
        const today = new Date().toISOString().split('T')[0];
        
        const result = await this.TheoDoi.updateMany(
            {
                $and: [
                    {
                        $or: [
                            { NgayTra: { $exists: false } },
                            { NgayTra: "" },
                            { NgayTra: null }
                        ]
                    },
                    { NgayMuon: { $lt: today } },
                    { TrangThai: "Đã mượn" }
                ]
            },
            { $set: { TrangThai: "Trễ hạn" } }
        );
        
        return result;
    }
}

module.exports = TheoDoiMuonSachService;
