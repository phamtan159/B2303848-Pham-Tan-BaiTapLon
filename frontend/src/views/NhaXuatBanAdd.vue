<template>
  <div class="page-container p-4">
    <div class="mb-4">
      <h2 class="fw-bold"><i class="fas fa-plus-circle text-primary me-2"></i>Thêm Nhà Xuất Bản Mới</h2>
      <p class="text-muted small">Cung cấp thông tin nhà xuất bản để lưu vào hệ thống</p>
    </div>

    <div class="glass p-4 rounded-4 border">
      <NhaXuatBanForm :nxb="nxb" @submit:nxb="createNXB" />
      <p class="mt-3 text-success">{{ message }}</p>
    </div>
  </div>
</template>

<script>
import NhaXuatBanForm from "@/components/NhaXuatBanForm.vue";
import NhaXuatBanService from "@/services/nhaxuatban.service";

export default {
  components: { NhaXuatBanForm },
  data() {
    return {
      nxb: {
        MaNXB: "",
        TenNXB: "",
        DiaChi: "",
      },
      message: "",
    };
  },
  methods: {
    async createNXB(data) {
      try {
        await NhaXuatBanService.create(data);
        this.message = "Nhà xuất bản được thêm thành công.";
        setTimeout(() => {
          this.$router.push({ name: "nhaxuatban.book" });
        }, 1500);
      } catch (error) {
        console.log(error);
        this.message = "Đã có lỗi xảy ra khi thêm nhà xuất bản.";
      }
    },
  },
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
}
</style>
