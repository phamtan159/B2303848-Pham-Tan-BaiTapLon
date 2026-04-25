<template>
  <div class="page-container p-4">
    <div v-if="nxb" class="mb-4">
      <h2 class="fw-bold"><i class="fas fa-edit text-primary me-2"></i>Hiệu chỉnh Nhà Xuất Bản</h2>
      <p class="text-muted small">Cập nhật thông tin chi tiết cho {{ nxb.TenNXB }}</p>
    </div>

    <div v-if="nxb" class="glass p-4 rounded-4 border">
      <NhaXuatBanForm :nxb="nxb" @submit:nxb="updateNXB" @delete:nxb="deleteNXB" />
      <p class="mt-3 text-success">{{ message }}</p>
    </div>
  </div>
</template>

<script>
import NhaXuatBanForm from "@/components/NhaXuatBanForm.vue";
import NhaXuatBanService from "@/services/nhaxuatban.service";

export default {
  components: { NhaXuatBanForm },
  props: {
    id: { type: String, required: true },
  },
  data() {
    return {
      nxb: null,
      message: "",
    };
  },
  methods: {
    async getNXB(id) {
      try {
        this.nxb = await NhaXuatBanService.get(id);
      } catch (error) {
        console.log(error);
        this.$router.push({
          name: "notfound",
          params: { pathMatch: this.$route.path.split("/").slice(1) },
        });
      }
    },
    async updateNXB(data) {
      try {
        await NhaXuatBanService.update(this.nxb._id, data);
        this.message = "Nhà xuất bản được cập nhật thành công.";
        setTimeout(() => {
          this.$router.push({ name: "nhaxuatban.book" });
        }, 1500);
      } catch (error) {
        console.log(error);
        this.message = "Đã có lỗi xảy ra khi cập nhật nhà xuất bản.";
      }
    },
    async deleteNXB() {
      if (confirm("Bạn muốn xóa Nhà xuất bản này?")) {
        try {
          await NhaXuatBanService.delete(this.nxb._id);
          this.$router.push({ name: "nhaxuatban.book" });
        } catch (error) {
          console.log(error);
        }
      }
    },
  },
  created() {
    this.getNXB(this.id);
    this.message = "";
  },
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
}
</style>
