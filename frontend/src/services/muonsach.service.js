import createApiClient from "./api.service";

class MuonSachService {
    constructor(baseUrl = "/api/muonsach") {
        this.api = createApiClient(baseUrl);
    }
    async getAll(params = {}) { return (await this.api.get("/", { params })).data; }
    async create(data) { return (await this.api.post("/", data)).data; }
    async deleteAll() { return (await this.api.delete("/")).data; }
    async get(id) { return (await this.api.get(`/${id}`)).data; }
    async update(id, data) { return (await this.api.put(`/${id}`, data)).data; }
    async delete(id) { return (await this.api.delete(`/${id}`)).data; }
    async getStats() { return (await this.api.get("/stats")).data; }
    async getOverdue() { return (await this.api.get("/overdue")).data; }
    async markOverdue() { return (await this.api.post("/mark-overdue")).data; }
    async exportExcel() { return (await this.api.get("/export", { responseType: 'blob' })); }
    async reportLost(id) { return (await this.api.post(`/${id}/report-lost`)).data; }
}
export default new MuonSachService();
