<template>
  <div v-if="docgia" class="page">
    <h4>Hiệu chỉnh Độc giả</h4>
    <DocGiaForm :docgia="docgia" @submit:docgia="updateDocGia" @delete:docgia="deleteDocGia" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>

<script>
import DocGiaForm from "@/components/DocGiaForm.vue";
import DocGiaService from "@/services/docgia.service";

export default {
  components: { DocGiaForm },
  props: { id: { type: String, required: true } },
  data() { return { docgia: null, message: "" }; },
  methods: {
    async getDocGia(id) { try { this.docgia = await DocGiaService.get(id); } catch (e) { this.$router.push({ name: "notfound" }); } },
    async updateDocGia(data) {
      try { await DocGiaService.update(this.docgia._id, data); this.message = "Cập nhật thành công."; setTimeout(() => { this.$router.push({ name: "docgia.book" }); }, 1000); } catch (e) { console.log(e); }
    },
    async deleteDocGia() {
      if (confirm("Bạn muốn xóa Độc giả này?")) { try { await DocGiaService.delete(this.docgia._id); this.$router.push({ name: "docgia.book" }); } catch (e) { console.log(e); } }
    },
  },
  created() { this.getDocGia(this.id); },
};
</script>
