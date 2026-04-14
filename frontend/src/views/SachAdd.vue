<template>
  <div class="page">
    <h4>Thêm mới Sách</h4>
    <SachForm :sach="sach" @submit:sach="createSach" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>

<script>
import SachForm from "@/components/SachForm.vue";
import SachService from "@/services/sach.service";

export default {
  components: { SachForm },
  data() {
    return {
      sach: { MaSach: "", TenSach: "", DonGia: 0, SoQuyen: 0, NamXuatBan: 2024, MaNXB: "", NguonGoc: "" },
      message: "",
    };
  },
  methods: {
    async createSach(data) {
      try {
        await SachService.create(data);
        this.message = "Sách được thêm mới thành công.";
        setTimeout(() => { this.$router.push({ name: "sach.book" }); }, 1000);
      } catch (e) { console.log(e); this.message = "Có lỗi xảy ra."; }
    },
  },
};
</script>
