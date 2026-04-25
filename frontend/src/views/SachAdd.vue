<template>
  <div class="page">
    <h4>Thêm mới Sách</h4>
    <SachForm :sach="sach" @submit:sach="createSach" />
    <p v-if="message" class="mt-3" :class="isError ? 'text-danger' : 'text-success'">{{ message }}</p>
  </div>
</template>

<script>
import SachForm from "@/components/SachForm.vue";
import SachService from "@/services/sach.service";

export default {
  components: { SachForm },
  data() {
    return {
      sach: { MaSach: "", TenSach: "", DonGia: 0, SoQuyen: 0, NamXuatBan: 2024, MaNXB: "", NguonGoc: "", HinhAnh: "" },
      message: "",
      isError: false,
    };
  },
  methods: {
    async createSach(data) {
      try {
        await SachService.create(data);
        this.message = "Sách được thêm mới thành công.";
        this.isError = false;
        setTimeout(() => { this.$router.push({ name: "sach.book" }); }, 1000);
      } catch (e) { 
        console.log(e); 
        this.message = "Có lỗi xảy ra: " + (e.response?.data?.message || e.message); 
        this.isError = true;
      }
    },
  },
};
</script>
