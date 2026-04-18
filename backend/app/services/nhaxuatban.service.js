const { ObjectId } = require("mongodb");

class NhaXuatBanService {
    constructor(client) {
        this.NhaXuatBan = client.db().collection("nhaxuatban");
    }

    extractNXBData(payload) {
        const nxb = {
            MaNXB: payload.MaNXB,
            TenNXB: payload.TenNXB,
            DiaChi: payload.DiaChi,
        };
        Object.keys(nxb).forEach(
            (key) => nxb[key] === undefined && delete nxb[key]
        );
        return nxb;
    }

    async create(payload) {
        const nxb = this.extractNXBData(payload);
        const result = await this.NhaXuatBan.findOneAndUpdate(
            { MaNXB: nxb.MaNXB },
            { $set: nxb },
            { returnDocument: "after", upsert: true }
        );
        return result.value || result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.NhaXuatBan.find(filter).limit(limit).skip(skip);
        const documents = await cursor.toArray();
        const total = await this.NhaXuatBan.countDocuments(filter);
        return { documents, total };
    }

    async findByName(name, options = {}) {
        return await this.find({
            TenNXB: { $regex: new RegExp(name), $options: "i" },
        }, options);
    }

    async findById(id) {
        return await this.NhaXuatBan.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const update = this.extractNXBData(payload);
        const result = await this.NhaXuatBan.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const result = await this.NhaXuatBan.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async deleteAll() {
        const result = await this.NhaXuatBan.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = NhaXuatBanService;
