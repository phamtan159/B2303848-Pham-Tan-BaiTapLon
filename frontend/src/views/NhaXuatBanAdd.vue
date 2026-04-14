<template>
  <div class="page">
    <h4>Thêm mới Nhà xuất bản</h4>
    <NhaXuatBanForm :nxb="nxb" @submit:nxb="createNXB" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>
<script>
import NhaXuatBanForm from "@/components/NhaXuatBanForm.vue";
import NhaXuatBanService from "@/services/nhaxuatban.service";
export default {
  components: { NhaXuatBanForm },
  data() { return { nxb: { MaNXB: "", TenNXB: "", DiaChi: "" }, message: "" }; },
  methods: {
    async createNXB(data) { try { await NhaXuatBanService.create(data); this.message = "Thêm thành công."; setTimeout(() => { this.$router.push({ name: "nhaxuatban.book" }); }, 1000); } catch (e) { this.message = "Có lỗi xảy ra."; } },
  },
};
</script>
