<template>
  <div class="page shadow p-4 mt-5 bg-white rounded">
    <h4 class="text-center mb-4">Đăng ký Độc giả mới <i class="fas fa-user-plus"></i></h4>
    <DocGiaForm :docgia="docgia" @submit:docgia="registerDocGia" />
    <p class="mt-3 text-info text-center">{{ message }}</p>
  </div>
</template>

<script>
import DocGiaForm from "@/components/DocGiaForm.vue";
import DocGiaService from "@/services/docgia.service";

export default {
  components: { DocGiaForm },
  data() {
    return {
      docgia: {
        MaDocGia: "",
        HoLot: "",
        Ten: "",
        NgaySinh: "",
        Phai: "Nam",
        DiaChi: "",
        DienThoai: "",
        Password: "",
      },
      message: "",
    };
  },
  methods: {
    async registerDocGia(data) {
      try {
        await DocGiaService.create(data);
        this.message = "Đăng ký thành công! Đang chuyển hướng sang trang đăng nhập...";
        setTimeout(() => {
          this.$router.push({ name: "docgia.login" });
        }, 1500);
      } catch (e) {
        console.error("Lỗi đăng ký cụ thể:", e);
        this.message = "Có lỗi xảy ra khi đăng ký: " + (e.response?.data?.message || e.message);
      }
    },
  },
};
</script>

<style scoped>
.page { max-width: 500px; }
</style>
