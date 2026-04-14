<template>
  <div v-if="nxb" class="page">
    <h4>Hiệu chỉnh Nhà xuất bản</h4>
    <NhaXuatBanForm :nxb="nxb" @submit:nxb="updateNXB" @delete:nxb="deleteNXB" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>
<script>
import NhaXuatBanForm from "@/components/NhaXuatBanForm.vue";
import NhaXuatBanService from "@/services/nhaxuatban.service";
export default {
  components: { NhaXuatBanForm },
  props: { id: { type: String, required: true } },
  data() { return { nxb: null, message: "" }; },
  methods: {
    async getNXB(id) { try { this.nxb = await NhaXuatBanService.get(id); } catch (e) { this.$router.push({ name: "notfound" }); } },
    async updateNXB(data) { try { await NhaXuatBanService.update(this.nxb._id, data); this.message = "Cập nhật thành công."; setTimeout(() => { this.$router.push({ name: "nhaxuatban.book" }); }, 1000); } catch (e) { console.log(e); } },
    async deleteNXB() { if (confirm("Xóa NXB này?")) { await NhaXuatBanService.delete(this.nxb._id); this.$router.push({ name: "nhaxuatban.book" }); } },
  },
  created() { this.getNXB(this.id); },
};
</script>
