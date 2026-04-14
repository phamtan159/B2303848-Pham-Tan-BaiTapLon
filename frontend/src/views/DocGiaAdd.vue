<template>
  <div class="page">
    <h4>Thêm mới Độc giả</h4>
    <DocGiaForm :docgia="docgia" @submit:docgia="createDocGia" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>

<script>
import DocGiaForm from "@/components/DocGiaForm.vue";
import DocGiaService from "@/services/docgia.service";

export default {
  components: { DocGiaForm },
  data() { return { docgia: { MaDocGia: "", HoLot: "", Ten: "", NgaySinh: "", Phai: "Nam", DiaChi: "", DienThoai: "" }, message: "" }; },
  methods: {
    async createDocGia(data) {
      try { await DocGiaService.create(data); this.message = "Độc giả được thêm mới thành công."; setTimeout(() => { this.$router.push({ name: "docgia.book" }); }, 1000); } catch (e) { console.log(e); this.message = "Có lỗi xảy ra."; }
    },
  },
};
</script>
