<template>
  <div v-if="muonsach" class="page">
    <h4>Cập nhật Phiếu Mượn (Trả sách)</h4>
    <MuonSachForm :muonsach="muonsach" :isEdit="true" @submit:muonsach="updateMuonSach" @delete:muonsach="deleteMuonSach" />
    <p v-if="message" class="alert mt-2" :class="isError ? 'alert-danger' : 'alert-success'">{{ message }}</p>
  </div>
</template>

<script>
import MuonSachForm from "@/components/MuonSachForm.vue";
import MuonSachService from "@/services/muonsach.service";

export default {
  components: { MuonSachForm },
  props: { id: { type: String, required: true } },
  data() { return { muonsach: null, message: "", isError: false }; },
  methods: {
    async getMuonSach(id) {
      try { 
        this.muonsach = await MuonSachService.get(id); 
      } catch (error) { 
        console.log(error); 
        this.$router.push({ name: "notfound", params: { pathMatch: this.$route.path.split("/").slice(1) }, query: this.$route.query, hash: this.$route.hash });
      }
    },
    async updateMuonSach(data) {
      try {
        await MuonSachService.update(this.muonsach._id, data);
        this.message = "Cập nhật thành công.";
        this.isError = false;
      } catch (error) { 
        console.log(error);
        this.message = error.response?.data?.message || "Lỗi khi cập nhật.";
        this.isError = true;
      }
    },
    async deleteMuonSach() {
      if (confirm("Bạn muốn xóa phiếu mượn này?")) {
        try {
          await MuonSachService.delete(this.muonsach._id);
          this.$router.push({ name: "muonsach.book" });
        } catch (error) { console.log(error); }
      }
    },
  },
  created() { this.getMuonSach(this.id); },
};
</script>
