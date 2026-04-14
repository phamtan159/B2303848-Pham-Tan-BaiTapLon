<template>
  <div class="row">
    <div class="col-md-10">
      <InputSearch v-model="searchText" />
    </div>
    <div class="mt-3 col-md-6">
      <h4>Độc giả <i class="fas fa-users"></i></h4>
      <DocGiaList v-if="filteredDocGiasCount > 0" :docgias="filteredDocGias" v-model:activeIndex="activeIndex" />
      <p v-else>Không có độc giả nào.</p>
      <div class="mt-3 row justify-content-around align-items-center">
        <button class="btn btn-sm btn-primary" @click="refreshList"><i class="fas fa-redo"></i> Làm mới</button>
        <button class="btn btn-sm btn-success" @click="goToAddDocGia"><i class="fas fa-plus"></i> Thêm mới</button>
        <button class="btn btn-sm btn-danger" @click="removeAllDocGias"><i class="fas fa-trash"></i> Xóa tất cả</button>
      </div>
    </div>
    <div class="mt-3 col-md-6">
      <div v-if="activeDocGia">
        <h4>Chi tiết Độc giả <i class="fas fa-user-circle"></i></h4>
        <DocGiaCard :docgia="activeDocGia" />
        <router-link :to="{ name: 'docgia.edit', params: { id: activeDocGia._id } }">
          <button class="mt-2 btn btn-sm btn-warning"><i class="fas fa-edit"></i> Hiệu chỉnh</button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import DocGiaCard from "@/components/DocGiaCard.vue";
import InputSearch from "@/components/InputSearch.vue";
import DocGiaList from "@/components/DocGiaList.vue";
import DocGiaService from "@/services/docgia.service";

export default {
  components: { DocGiaCard, InputSearch, DocGiaList },
  data() { return { docgias: [], activeIndex: -1, searchText: "" }; },
  watch: { searchText() { this.activeIndex = -1; } },
  computed: {
    filteredDocGias() {
      if (!this.searchText) return this.docgias;
      return this.docgias.filter(dg => dg.Ten.toLowerCase().includes(this.searchText.toLowerCase()));
    },
    activeDocGia() { return this.activeIndex < 0 ? null : this.filteredDocGias[this.activeIndex]; },
    filteredDocGiasCount() { return this.filteredDocGias.length; },
  },
  methods: {
    async retrieveDocGias() { try { this.docgias = await DocGiaService.getAll(); } catch (e) { console.log(e); } },
    refreshList() { this.retrieveDocGias(); this.activeIndex = -1; },
    async removeAllDocGias() {
      if (confirm("Bạn muốn xóa tất cả Độc giả?")) {
        try { await DocGiaService.deleteAll(); this.refreshList(); } catch (e) { console.log(e); }
      }
    },
    goToAddDocGia() { this.$router.push({ name: "docgia.add" }); },
  },
  mounted() { this.refreshList(); },
};
</script>
