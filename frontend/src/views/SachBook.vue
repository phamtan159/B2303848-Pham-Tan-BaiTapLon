<template>
  <div class="row">
    <div class="col-md-6">
      <InputSearch
        v-model="searchText"
        :placeholder="'Tìm nhanh sách theo mã, tên hoặc nguồn gốc'"
        @submit="onSearch"
      />
    </div>
    <div class="col-md-6 text-end">
      <button class="btn btn-sm btn-outline-info" @click="showAdvancedSearch = !showAdvancedSearch">
        <i class="fas" :class="showAdvancedSearch ? 'fa-chevron-up' : 'fa-chevron-down'" />
        Tìm nâng cao
      </button>
    </div>
    <div v-if="showAdvancedSearch" class="col-md-12">
      <div class="p-3 mb-3 border rounded bg-light">
        <div class="row g-2">
          <div class="col-md-2">
            <label class="form-label">Mã sách</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.MaSach" @input="onFilterChange" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Tên sách</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.TenSach" @input="onFilterChange" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Tác giả</label>
            <input type="text" class="form-control form-control-sm" v-model="filters.NguonGoc" @input="onFilterChange" />
          </div>
          <div class="col-md-2">
            <label class="form-label">Năm XB</label>
            <input type="number" class="form-control form-control-sm" v-model="filters.NamXuatBan" @input="onFilterChange" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Giá từ</label>
            <input type="number" class="form-control form-control-sm" v-model="filters.DonGiaMin" @input="onFilterChange" />
          </div>
          <div class="col-md-3">
            <label class="form-label">Đến</label>
            <input type="number" class="form-control form-control-sm" v-model="filters.DonGiaMax" @input="onFilterChange" />
          </div>
        </div>
      </div>
    </div>
    <div class="mt-3 col-md-6">
      <h4>Danh mục Sách <i class="fas fa-book"></i></h4>
      <SachList v-if="filteredSachsCount > 0" :sachs="sachs" v-model:activeIndex="activeIndex" />
      <p v-else>Không có sách nào.</p>
      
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
        <button class="btn btn-sm btn-success" @click="goToAddSach" v-if="isAdmin"><i class="fas fa-plus"></i> Thêm mới</button>
        <button class="btn btn-sm btn-danger" @click="removeAllSachs" v-if="isAdmin"><i class="fas fa-trash"></i> Xóa tất cả</button>
      </div>
    </div>
    <div class="mt-3 col-md-6">
      <div v-if="activeSach">
        <h4>Chi tiết Sách <i class="fas fa-info-circle"></i></h4>
        <SachCard :sach="activeSach" @borrow="initiateBorrow" @close="closeDetail" />
        <router-link :to="{ name: 'sach.edit', params: { id: activeSach._id } }" v-if="isAdmin">
          <button class="mt-2 btn btn-sm btn-warning"><i class="fas fa-edit"></i> Hiệu chỉnh</button>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import SachCard from "@/components/SachCard.vue";
import InputSearch from "@/components/InputSearch.vue";
import SachList from "@/components/SachList.vue";
import SachService from "@/services/sach.service";

export default {
  components: { SachCard, InputSearch, SachList },
  data() {
    return {
      sachs: [],
      activeIndex: -1,
      searchText: "",
      showAdvancedSearch: false,
      filters: {
        MaSach: "",
        TenSach: "",
        NguonGoc: "",
        NamXuatBan: "",
        DonGiaMin: "",
        DonGiaMax: "",
      },
      currentPage: 1,
      totalItems: 0,
      limit: 5,
      user: JSON.parse(localStorage.getItem("user")),
    };
  },
  watch: {
    searchText() {
      this.resetState();
    },
  },
  computed: {
    isAdmin() { return this.user && this.user.role === "admin"; },
    activeSach() {
      if (this.activeIndex < 0) return null;
      return this.sachs[this.activeIndex];
    },
    filteredSachsCount() { return this.sachs.length; },
    totalPages() { return Math.ceil(this.totalItems / this.limit) || 1; }
  },
  methods: {
    async retrieveSachs() {
      try {
        const response = await SachService.getAll({
          searchText: this.searchText,
          ...this.filters,
          page: this.currentPage,
          limit: this.limit,
        });
        this.sachs = response.documents;
        this.totalItems = response.total;
      } catch (e) { console.log(e); }
    },
    resetState() {
      this.activeIndex = -1;
      this.currentPage = 1;
      this.retrieveSachs();
    },
    onSearch() {
      this.currentPage = 1;
      this.retrieveSachs();
    },
    onFilterChange() {
      this.currentPage = 1;
      this.retrieveSachs();
    },
    refreshList() { 
      this.searchText = ""; 
      this.filters = { 
        MaSach: "", 
        TenSach: "", 
        NguonGoc: "", 
        NamXuatBan: "",
        DonGiaMin: "",
        DonGiaMax: "",
      }; 
      this.retrieveSachs(); 
      this.activeIndex = -1; 
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.retrieveSachs();
      }
    },
    goToAddSach() { this.$router.push({ name: "sach.add" }); },
    closeDetail() { this.activeIndex = -1; },
    initiateBorrow(sach) {
      if (!this.user) {
        if (confirm("Bạn cần thông tin độc giả để mượn sách. Tiếp tục?")) {
          this.$router.push({ name: 'borrow.book', query: { MaSach: sach.MaSach } });
        }
      } else {
        this.$router.push({ name: 'borrow.book', query: { MaSach: sach.MaSach } });
      }
    }
  },
  mounted() { 
    this.retrieveSachs(); 
  },
};
</script>
