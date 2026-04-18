<template>
  <div class="page shadow p-4 mt-5 bg-white rounded">
    <h4 class="text-center mb-4">Đăng nhập Độc giả <i class="fas fa-user"></i></h4>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label for="MaDocGia">Mã độc giả</label>
        <input type="text" class="form-control" v-model="credentials.MaDocGia" required />
      </div>
      <div class="form-group">
        <label for="Password">Mật khẩu</label>
        <input type="password" class="form-control" v-model="credentials.Password" required />
      </div>
      <button class="btn btn-success btn-block">Đăng nhập</button>
      <div class="mt-3 text-center">
        Chưa có tài khoản? <router-link :to="{ name: 'docgia.register' }">Đăng ký ngay</router-link>
      </div>
      <p class="mt-3 text-danger text-center" v-if="error">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import DocGiaService from "@/services/docgia.service";

export default {
  data() {
    return {
      credentials: { MaDocGia: "", Password: "" },
      error: "",
    };
  },
  methods: {
    async handleLogin() {
      try {
        const response = await DocGiaService.login(this.credentials);
        // response = { token: "...", user: { MaDocGia, DienThoai, HoLot, Ten, email, role } }
        localStorage.setItem("user", JSON.stringify({
          token: response.token,
          MaDocGia: response.user.MaDocGia,
          DienThoai: response.user.DienThoai,
          HoLot: response.user.HoLot,
          Ten: response.user.Ten,
          email: response.user.email,
          role: response.user.role || "DocGia"
        }));
        this.$router.push({ name: "home" });
        alert("Đăng nhập Độc giả thành công!");
      } catch (e) {
        this.error = "Mã độc giả hoặc mật khẩu không đúng.";
      }
    },
  },
};
</script>

<style scoped>
.page { max-width: 400px; }
</style>
