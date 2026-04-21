import createApiClient from "./api.service";

class ChinhSachService {
    constructor(baseUrl = "/api/chinhsach") {
        this.api = createApiClient(baseUrl);
    }
    async getAll(params) {
        return (await this.api.get("/", { params })).data;
    }
    async create(data) {
        return (await this.api.post("/", data)).data;
    }
    async update(id, data) {
        return (await this.api.put(`/${id}`, data)).data;
    }
    async delete(id) {
        return (await this.api.delete(`/${id}`)).data;
    }
    async get(id) {
        return (await this.api.get(`/${id}`)).data;
    }
    async getByType(type) {
        return (await this.api.get(`/type/${type}`)).data;
    }
}

export default new ChinhSachService();
