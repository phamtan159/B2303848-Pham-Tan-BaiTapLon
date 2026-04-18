<template>
  <div class="page shadow p-4 mt-5 bg-white rounded">
    <h4 class="text-center mb-4">Đăng nhập Quản trị viên <i class="fas fa-user-shield"></i></h4>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="MSNV">Mã số nhân viên (MSNV)</label>
        <input type="text" class="form-control" v-model="credentials.MSNV" required />
      </div>
      <div class="form-group">
        <label for="Password">Mật khẩu</label>
        <input type="password" class="form-control" v-model="credentials.Password" required />
      </div>
      <button class="btn btn-primary btn-block">Đăng nhập</button>
      <p class="mt-3 text-danger text-center" v-if="error">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import NhanVienService from "@/services/nhanvien.service";

export default {
  data() {
    return {
      credentials: { MSNV: "", Password: "" },
      error: "",
    };
  },
  methods: {
    async handleLogin() {
      try {
        const response = await NhanVienService.login(this.credentials);
        // response = { token: "...", user: { MSNV, HoTenNV, email, role } }
        localStorage.setItem("user", JSON.stringify({
          token: response.token,
          MSNV: response.user.MSNV,
          HoTenNV: response.user.HoTenNV,
          email: response.user.email,
          role: response.user.role || "admin"
        }));
        this.$router.push({ name: "home" });
        alert("Đăng nhập Admin thành công!");
      } catch (e) {
        this.error = "Mã nhân viên hoặc mật khẩu không đúng.";
      }
    },
  },
};
</script>

<style scoped>
.page { max-width: 400px; }
</style>
