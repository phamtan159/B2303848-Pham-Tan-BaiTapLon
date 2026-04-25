<template>
  <div class="login-wrapper d-flex align-items-center justify-content-center py-5">
    <div class="card login-card p-4 border-0 shadow-lg">
      <div class="text-center mb-5">
        <div class="login-icon bg-primary text-white rounded-circle mx-auto mb-3 shadow">
          <i class="fas fa-user-circle fa-3x"></i>
        </div>
        <h3 class="fw-bold text-gradient">Chào mừng trở lại!</h3>
        <p class="text-muted">Đăng nhập để tiếp tục khám phá thư viện</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="mb-3">
          <label class="form-label fw-semibold">Mã độc giả</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="fas fa-id-card text-muted"></i></span>
            <input type="text" class="form-control border-start-0 ps-0" v-model="credentials.MaDocGia" placeholder="Nhập mã của bạn..." required />
          </div>
        </div>

        <div class="mb-4">
          <label class="form-label fw-semibold">Mật khẩu</label>
          <div class="input-group">
            <span class="input-group-text bg-light border-end-0"><i class="fas fa-lock text-muted"></i></span>
            <input type="password" class="form-control border-start-0 ps-0" v-model="credentials.Password" placeholder="••••••••" required />
          </div>
        </div>

        <button class="btn btn-primary w-100 py-3 mb-4 rounded-4 shadow-sm" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Đang xử lý...' : 'Đăng nhập' }}
        </button>

        <div class="text-center">
          <p class="mb-0 text-muted">Chưa có tài khoản? 
            <router-link :to="{ name: 'docgia.register' }" class="text-primary fw-bold text-decoration-none">
              Đăng ký ngay
            </router-link>
          </p>
        </div>

        <transition name="fade">
          <div class="alert alert-danger mt-4 border-0 rounded-4 py-2 text-center" v-if="error">
            <i class="fas fa-exclamation-circle me-2"></i> {{ error }}
          </div>
        </transition>
      </form>
    </div>
  </div>
</template>

<script>
import DocGiaService from "@/services/docgia.service";

export default {
  data() {
    return {
      credentials: { MaDocGia: "", Password: "" },
      error: "",
      loading: false,
    };
  },
  methods: {
    async handleLogin() {
      this.loading = true;
      this.error = "";
      try {
        const response = await DocGiaService.login(this.credentials);
        localStorage.setItem("user", JSON.stringify({
          token: response.token,
          MaDocGia: response.user.MaDocGia,
          DienThoai: response.user.DienThoai,
          HoLot: response.user.HoLot,
          Ten: response.user.Ten,
          email: response.user.email,
          role: response.user.role || "docgia"
        }));
        this.$router.push({ name: "home" });
      } catch (e) {
        this.error = "Mã độc giả hoặc mật khẩu không đúng.";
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

.input-group-text {
  border: 1px solid #e2e8f0;
}

.input-group .form-control:focus {
  z-index: 1;
}

.text-primary-hover:hover {
  color: var(--primary-hover);
}
</style>
