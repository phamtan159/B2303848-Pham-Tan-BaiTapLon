<template>
  <div class="page">
    <h4>Tạo Phiếu Mượn Sách</h4>
    <MuonSachForm :muonsach="{}" @submit:muonsach="addMuonSach" />
    <p v-if="message" class="alert mt-2" :class="isError ? 'alert-danger' : 'alert-success'">{{ message }}</p>
  </div>
</template>

<script>
import MuonSachForm from "@/components/MuonSachForm.vue";
import MuonSachService from "@/services/muonsach.service";

export default {
  components: { MuonSachForm },
  data() { return { message: "", isError: false }; },
  methods: {
    async addMuonSach(data) {
      try {
        await MuonSachService.create(data);
        this.message = "Phiếu mượn được tạo thành công.";
        this.isError = false;
      } catch (error) { 
        console.log(error); 
        this.message = error.response?.data?.message || "Lỗi khi tạo phiếu mượn.";
        this.isError = true;
      }
    },
  },
};
</script>
