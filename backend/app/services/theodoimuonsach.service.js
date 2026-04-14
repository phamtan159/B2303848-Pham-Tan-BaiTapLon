const { ObjectId } = require("mongodb");

class TheoDoiMuonSachService {
    constructor(client) {
        this.TheoDoi = client.db().collection("theodoimuonsach");
    }

    extractTheoDoiData(payload) {
        const theoDoi = {
            MaDocGia: payload.MaDocGia,
            MaSach: payload.MaSach,
            NgayMuon: payload.NgayMuon,
            NgayTra: payload.NgayTra,
        };
        Object.keys(theoDoi).forEach(
            (key) => theoDoi[key] === undefined && delete theoDoi[key]
        );
        return theoDoi;
    }

    async create(payload) {
        const theoDoi = this.extractTheoDoiData(payload);
        // Usually we track each borrowing instance
        const result = await this.TheoDoi.insertOne(theoDoi);
        return result;
    }

    async find(filter) {
        const cursor = await this.TheoDoi.find(filter);
        return await cursor.toArray();
    }

    async findById(id) {
        return await this.TheoDoi.findOne({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
    }

    async update(id, payload) {
        const filter = {
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        };
        const update = this.extractTheoDoiData(payload);
        const result = await this.TheoDoi.findOneAndUpdate(
            filter,
            { $set: update },
            { returnDocument: "after" }
        );
        return result;
    }

    async delete(id) {
        const result = await this.TheoDoi.findOneAndDelete({
            _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
        });
        return result;
    }

    async deleteAll() {
        const result = await this.TheoDoi.deleteMany({});
        return result.deletedCount;
    }
}

module.exports = TheoDoiMuonSachService;
