const { ObjectId } = require("mongodb");

class ChinhSachService {
    constructor(client) {
        this.client = client;
        this.ChinhSach = client.db().collection("chinhsach");
    }

    extractChinhSachData(payload) {
        const chinhSach = {
            LoaiChinhSach: payload.LoaiChinhSach,
            TenChinhSach: payload.TenChinhSach,
            NoiDung: payload.NoiDung,
            MucPhat: payload.MucPhat, // Optional, can be a number or string
            GhiChu: payload.GhiChu
        };
        Object.keys(chinhSach).forEach(
            (key) => chinhSach[key] === undefined && delete chinhSach[key]
        );
        return chinhSach;
    }

    async create(payload) {
        const chinhSach = this.extractChinhSachData(payload);
        const result = await this.ChinhSach.insertOne(chinhSach);
        return result;
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const updateData = this.extractChinhSachData(payload);

        const result = await this.ChinhSach.findOneAndUpdate(
            filter,
            { $set: updateData },
            { returnDocument: "after" }
        );
        return result;
    }

    async find(filter, options = {}) {
        const { limit = 0, skip = 0 } = options;
        const cursor = this.ChinhSach.find(filter).limit(limit).skip(skip).sort({ _id: -1 });
        const documents = await cursor.toArray();
        const total = await this.ChinhSach.countDocuments(filter);
        return { documents, total };
    }

    async findById(id) {
        return await this.ChinhSach.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async findByType(type) {
        return await this.ChinhSach.findOne({ LoaiChinhSach: type });
    }

    async delete(id) {
        const result = await this.ChinhSach.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }
}

module.exports = ChinhSachService;
