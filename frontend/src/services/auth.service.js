import createApiClient from "./api.service";

class AuthService {
    constructor(baseUrl = "/api/auth") {
        this.api = createApiClient(baseUrl);
    }

    async loginAdmin(data) {
        return (await this.api.post("/admin", data)).data;
    }

    async loginDocGia(data) {
        return (await this.api.post("/docgia", data)).data;
    }

    async sendOTP(email) {
        return (await this.api.post("/otp/send", { email })).data;
    }

    async verifyOTP(email, otp) {
        return (await this.api.post("/otp/verify", { email, otp })).data;
    }
}

export default new AuthService();
