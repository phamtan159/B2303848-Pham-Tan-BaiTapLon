<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center py-5">
    <div class="card login-card p-4 border-0 shadow-lg">
      <div class="text-center mb-5">
        <div class="login-icon bg-dark text-white rounded-circle mx-auto mb-3 shadow">
          <i class="fas fa-shield-alt fa-3x"></i>
        </div>
        <h3 class="fw-bold">Admin Portal</h3>
        <p class="text-muted">Hệ thống quản trị thư viện nội bộ</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label class="form-label fw-semibold">Mã số nhân viên (MSNV)</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="fas fa-user-tie text-muted"></i></span>
            <input type="text" class="form-control border-start-0 ps-0" v-model="credentials.MSNV" placeholder="Nhập MSNV..." required />
          </div>
        </div>

        <div class="mb-4">
          <label class="form-label fw-semibold">Mật khẩu</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="fas fa-key text-muted"></i></span>
            <input type="password" class="form-control border-start-0 ps-0" v-model="credentials.Password" placeholder="••••••••" required />
          </div>
        </div>

        <button class="btn btn-dark w-100 py-3 mb-4 rounded-4 shadow-sm" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Đang xác thực...' : 'Truy cập hệ thống' }}
        </button>

        <div class="text-center">
          <router-link to="/" class="text-secondary small text-decoration-none">
            <i class="fas fa-arrow-left me-1"></i> Quay lại trang chủ
          </router-link>
        </div>

        <transition name="fade">
          <div class="alert alert-danger mt-4 border-0 rounded-4 py-2 text-center" v-if="error">
            <i class="fas fa-shield-virus me-2"></i> {{ error }}
          </div>
        </transition>
      </form>
    </div>
  </div>
</template>

<script>
import NhanVienService from "@/services/nhanvien.service";

export default {
  data() {
    return {
      credentials: { MSNV: "", Password: "" },
      error: "",
      loading: false,
    };
  },
  methods: {
    async handleLogin() {
      this.loading = true;
      this.error = "";
      try {
        const response = await NhanVienService.login(this.credentials);
        localStorage.setItem("user", JSON.stringify({
          token: response.token,
          MSNV: response.user.MSNV,
          HoTenNV: response.user.HoTenNV,
          email: response.user.email,
          role: response.user.role || "admin"
        }));
        this.$router.push({ name: "home" });
      } catch (e) {
        this.error = "Mã nhân viên hoặc mật khẩu không đúng.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.login-wrapper {
  min-height: 80vh;
}

.login-card {
  width: 100%;
  max-width: 450px;
  border-radius: 1.5rem;
}

.login-icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-dark {
  background-color: var(--dark);
  border-color: var(--dark);
}

.btn-dark:hover {
  background-color: #000;
  transform: translateY(-1px);
}
</style>
