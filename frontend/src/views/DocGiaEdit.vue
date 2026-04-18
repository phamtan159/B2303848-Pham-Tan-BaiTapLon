<template>
  <div v-if="docgia" class="page">
    <h4>Hiệu chỉnh Độc giả</h4>
    <DocGiaForm :docgia="docgia" :isEditing="true" @submit:docgia="updateDocGia" @delete:docgia="deleteDocGia" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
  <div v-else class="page">
    <p class="text-danger">{{ errorMessage || 'Đang tải dữ liệu...' }}</p>
  </div>
</template>

<script>
import DocGiaForm from "@/components/DocGiaForm.vue";
import DocGiaService from "@/services/docgia.service";

export default {
  components: { DocGiaForm },
  props: { id: { type: String, required: true } },
  data() { return { docgia: null, message: "", errorMessage: "" }; },
  methods: {
    async getDocGia(id) { 
      try { 
        console.log("Fetching docgia with id:", id);
        this.docgia = await DocGiaService.get(id); 
        console.log("Docgia loaded:", this.docgia);
      } catch (e) { 
        console.error("Error fetching docgia:", e);
        this.errorMessage = "Không thể tải thông tin độc giả. " + (e.response?.data?.message || e.message);
        setTimeout(() => { this.$router.push({ name: "docgia.book" }); }, 2000); 
      } 
    },
    async updateDocGia(data) {
      try { 
        await DocGiaService.update(this.docgia._id, data); 
        this.message = "Cập nhật thành công."; 
        setTimeout(() => { this.$router.push({ name: "docgia.book" }); }, 1000); 
      } catch (e) { 
        console.error("Error updating docgia:", e);
        this.message = "Cập nhật thất bại: " + (e.response?.data?.message || e.message);
      } 
    },
    async deleteDocGia() {
      if (confirm("Bạn muốn xóa Độc giả này?")) { 
        try { 
          await DocGiaService.delete(this.docgia._id); 
          this.$router.push({ name: "docgia.book" }); 
        } catch (e) { 
          console.error("Error deleting docgia:", e);
          this.message = "Xóa thất bại: " + (e.response?.data?.message || e.message);
        } 
      }
    },
  },
  created() { this.getDocGia(this.id); },
};
</script>
