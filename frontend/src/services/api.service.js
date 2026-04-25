import axios from "axios";

export default (baseURL) => {
    const api = axios.create({
        baseURL,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
    });

    api.interceptors.request.use((config) => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (user && user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    });

    // Handle 401/403 errors - redirect to login
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response && error.response.status === 401) {
                // Chỉ logout khi token hết hạn hoặc không hợp lệ (401)
                localStorage.removeItem("user");
                if (window.location.pathname !== "/") {
                    window.location.href = "/";
                    alert("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
                }
            }
            // Với lỗi 403 (Forbidden/Bị chặn), ta để component tự xử lý và hiển thị thông báo lỗi cụ thể từ server
            return Promise.reject(error);
        }
    );

    return api;
};
