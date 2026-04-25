const { ObjectId } = require("mongodb");

class SachService {
    constructor(client) {
        this.Sach = client.db().collection("sach");
    }

    extractSachData(payload) {
        const sach = {
            MaSach: payload.MaSach,
            TenSach: payload.TenSach,
            DonGia: payload.DonGia,
            SoQuyen: payload.SoQuyen,
            NamXuatBan: payload.NamXuatBan,
            MaNXB: payload.MaNXB,
            NguonGoc: payload.NguonGoc,
            HinhAnh: payload.HinhAnh,
        };
        // Remove undefined fields
        Object.keys(sach).forEach(
            (key) => sach[key] === undefined && delete sach[key]
        );
        return sach;
    }

    async create(payload) {
        const sach = this.extractSachData(payload);
        const result = await this.Sach.findOneAndUpdate(
            { MaSach: sach.MaSach },
            { $set: sach },
            { returnDocument: "after", upsert: true }
        );
        return result.value || result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.Sach.find(filter).limit(limit).skip(skip);
        const documents = await cursor.toArray();
        const total = await this.Sach.countDocuments(filter);
        return { documents, total };
    }

    async findByName(name, options = {}) {
        return await this.find({
            TenSach: { $regex: new RegExp(name), $options: "i" },
        }, options);
    }

    async findById(id) {
        return await this.Sach.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const update = this.extractSachData(payload);
        const result = await this.Sach.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const result = await this.Sach.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async deleteAll() {
        const result = await this.Sach.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = SachService;
