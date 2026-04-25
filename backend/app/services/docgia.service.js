const { ObjectId } = require("mongodb");

class DocGiaService {
    constructor(client) {
        this.DocGia = client.db().collection("docgia");
    }

    extractDocGiaData(payload) {
        const docgia = {
            MaDocGia: payload.MaDocGia,
            HoLot: payload.HoLot,
            Ten: payload.Ten,
            NgaySinh: payload.NgaySinh,
            Phai: payload.Phai,
            DiaChi: payload.DiaChi,
            DienThoai: payload.DienThoai,
            email: payload.email || payload.Email, // Chấp nhận cả hai để tương thích ngược
            Password: payload.Password,
            TrangThai: payload.TrangThai || "Hoạt động", // 'Hoạt động' hoặc 'Bị chặn'
        };
        Object.keys(docgia).forEach(
            (key) => docgia[key] === undefined && delete docgia[key]
        );
        return docgia;
    }

    async create(payload) {
        const docgia = this.extractDocGiaData(payload);
        console.log("Dữ liệu sau khi extract:", docgia);
        const result = await this.DocGia.findOneAndUpdate(
            { MaDocGia: docgia.MaDocGia },
            { $set: docgia },
            { returnDocument: "after", upsert: true }
        );
        return result.value || result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.DocGia.find(filter, { projection: { Password: 0 } }).limit(limit).skip(skip);
        const documents = await cursor.toArray();
        const total = await this.DocGia.countDocuments(filter);
        return { documents, total };
    }

    async findByName(name, options = {}) {
        return await this.find({
            Ten: { $regex: new RegExp(name), $options: "i" },
        }, options);
    }

    async findById(id) {
        return await this.DocGia.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const update = this.extractDocGiaData(payload);
        const result = await this.DocGia.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const result = await this.DocGia.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async deleteAll() {
        const result = await this.DocGia.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = DocGiaService;
