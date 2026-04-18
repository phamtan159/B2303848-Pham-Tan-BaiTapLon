<template>
  <div class="row">
    <div class="col-md-10">
      <div class="mb-3 input-group">
        <InputSearch v-model="searchText" placeholder="Tìm theo tên, địa chỉ, email, điện thoại..." />
        <div class="input-group-append">
          <button class="btn btn-outline-info" type="button" @click="showAdvancedSearch = !showAdvancedSearch">
            <i class="fas" :class="showAdvancedSearch ? 'fa-chevron-up' : 'fa-chevron-down'"></i> Tìm nâng cao
          </button>
        </div>
      </div>

      <!-- Advanced Search Form -->
      <div v-if="showAdvancedSearch" class="p-3 mb-3 border rounded bg-light">
        <div class="form-row">
          <div class="form-group col-md-2">
            <label>Mã độc giả</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.madocgia" @input="onFilterChange">
          </div>
          <div class="form-group col-md-3">
            <label>Họ tên</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.name" @input="onFilterChange">
          </div>
          <div class="form-group col-md-2">
            <label>Giới tính</label>
            <select class="form-control form-control-sm" v-model="filters.phai" @change="onFilterChange">
              <option value="">-- Tất cả --</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
            </select>
          </div>
          <div class="form-group col-md-2">
            <label>Số điện thoại</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.phone" @input="onFilterChange">
          </div>
          <div class="form-group col-md-3">
            <label>Quê quán/Địa chỉ</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.diachi" @input="onFilterChange">
          </div>
        </div>
      </div>
    </div>

    <div class="mt-3 col-md-6">
      <h4>Độc giả <i class="fas fa-users"></i></h4>
      <div class="docgia-list-wrapper">
        <DocGiaList v-if="filteredDocGiasCount > 0" :docgias="docgias" v-model:activeIndex="activeIndex" />
        <p v-else>Không có độc giả nào khớp với tìm kiếm.</p>
      </div>

      <!-- Pagination -->
      <div class="mt-3 d-flex justify-content-center align-items-center">
        <button class="btn btn-outline-secondary btn-sm" :disabled="currentPage <= 1" @click="changePage(currentPage - 1)">
          <i class="fas fa-chevron-left"></i> Trước
        </button>
        <span class="mx-3">Trang {{ currentPage }} / {{ totalPages }}</span>
        <button class="btn btn-outline-secondary btn-sm" :disabled="currentPage >= totalPages" @click="changePage(currentPage + 1)">
          Sau <i class="fas fa-chevron-right"></i>
        </button>
      </div>

      <div class="mt-3 row justify-content-around align-items-center">
        <button class="btn btn-sm btn-primary" @click="refreshList"><i class="fas fa-redo"></i> Làm mới</button>
        <button class="btn btn-sm btn-success" @click="goToAddDocGia"><i class="fas fa-plus"></i> Thêm mới</button>
        <button class="btn btn-sm btn-danger" @click="removeAllDocGias"><i class="fas fa-trash"></i> Xóa tất cả</button>
      </div>
    </div>
    <div class="mt-3 col-md-6">
      <div v-if="activeDocGia">
        <h4>Chi tiết Độc giả <i class="fas fa-user-circle"></i></h4>
        <DocGiaCard :docgia="activeDocGia" @close="closeDetail" />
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
  data() { 
    return { 
      docgias: [], 
      activeIndex: -1, 
      searchText: "",
      showAdvancedSearch: false,
      filters: {
        madocgia: "",
        name: "",
        email: "",
        phone: "",
        diachi: "",
        phai: ""
      },
      currentPage: 1,
      totalItems: 0,
      limit: 5
    }; 
  },
  watch: { 
    searchText() { 
      this.activeIndex = -1; 
      this.currentPage = 1;
      this.retrieveDocGias();
    } 
  },
  computed: {
    activeDocGia() { return this.activeIndex < 0 ? null : this.docgias[this.activeIndex]; },
    filteredDocGiasCount() { return this.docgias.length; },
    totalPages() { return Math.ceil(this.totalItems / this.limit) || 1; }
  },
  methods: {
    async retrieveDocGias() { 
      try { 
        const params = {
          searchText: this.searchText,
          page: this.currentPage,
          limit: this.limit,
          ...this.filters
        };
        const response = await DocGiaService.getAll(params); 
        this.docgias = response.documents;
        this.totalItems = response.total;
      } catch (e) { console.log(e); } 
    },
    onFilterChange() {
      this.activeIndex = -1;
      this.currentPage = 1;
      this.retrieveDocGias();
    },
    refreshList() { 
      this.searchText = "";
      this.filters = { madocgia: "", name: "", email: "", phone: "", diachi: "", phai: "" };
      this.retrieveDocGias(); 
      this.activeIndex = -1; 
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.retrieveDocGias();
      }
    },
    async removeAllDocGias() {
      if (confirm("Bạn muốn xóa tất cả Độc giả?")) {
        try { await DocGiaService.deleteAll(); this.refreshList(); } catch (e) { console.log(e); }
      }
    },
    goToAddDocGia() { this.$router.push({ name: "docgia.add" }); },
    closeDetail() { this.activeIndex = -1; },
  },
  mounted() { this.refreshList(); },
};
</script>

<style scoped>
.docgia-list-wrapper {
  max-height: calc(100vh - 280px);
  overflow-y: auto;
}
</style>
