<template>
  <div v-if="sach" class="page">
    <h4>Hiệu chỉnh Sách</h4>
    <SachForm :sach="sach" @submit:sach="updateSach" @delete:sach="deleteSach" />
    <p class="mt-3 text-info">{{ message }}</p>
  </div>
</template>

<script>
import SachForm from "@/components/SachForm.vue";
import SachService from "@/services/sach.service";

export default {
  components: { SachForm },
  props: { id: { type: String, required: true } },
  data() {
    return { sach: null, message: "" };
  },
  methods: {
    async getSach(id) {
      try { this.sach = await SachService.get(id); } catch (e) { 
        this.$router.push({ name: "notfound" });
      }
    },
    async updateSach(data) {
      try {
        await SachService.update(this.sach._id, data);
        this.message = "Sách được cập nhật thành công.";
        setTimeout(() => { this.$router.push({ name: "sach.book" }); }, 1000);
      } catch (e) { console.log(e); }
    },
    async deleteSach() {
      if (confirm("Bạn muốn xóa Sách này?")) {
        try {
          await SachService.delete(this.sach._id);
          this.$router.push({ name: "sach.book" });
        } catch (e) { console.log(e); }
      }
    },
  },
  created() { this.getSach(this.id); },
};
</script>
