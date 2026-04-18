const { ObjectId } = require("mongodb");

class NhanVienService {
    constructor(client) {
        this.NhanVien = client.db().collection("nhanvien");
    }

    extractNVData(payload) {
        const nv = {
            MSNV: payload.MSNV,
            HoTenNV: payload.HoTenNV,
            Password: payload.Password,
            ChucVu: payload.ChucVu,
            DiaChi: payload.DiaChi,
            SoDienThoai: payload.SoDienThoai,
            email: payload.email,
        };
        Object.keys(nv).forEach(
            (key) => nv[key] === undefined && delete nv[key]
        );
        return nv;
    }

    async create(payload) {
        const nv = this.extractNVData(payload);
        const result = await this.NhanVien.findOneAndUpdate(
            { MSNV: nv.MSNV },
            { $set: nv },
            { returnDocument: "after", upsert: true }
        );
        return result.value || result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.NhanVien.find(filter).limit(limit).skip(skip);
        const documents = await cursor.toArray();
        const total = await this.NhanVien.countDocuments(filter);
        return { documents, total };
    }

    async findById(id) {
        return await this.NhanVien.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const update = this.extractNVData(payload);
        const result = await this.NhanVien.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const result = await this.NhanVien.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async deleteAll() {
        const result = await this.NhanVien.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = NhanVienService;
