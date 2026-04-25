<template>
  <div class="sach-book-page pb-5">
    <!-- Search & Header Section -->
    <div class="row align-items-center mb-5">
      <div class="col-lg-6">
        <h2 class="fw-bold mb-1"><span class="text-gradient">Danh mục Sách</span></h2>
        <p class="text-muted">Khám phá và quản lý kho tri thức của chúng tôi</p>
      </div>
      <div class="col-lg-6">
        <div class="d-flex gap-2 justify-content-lg-end align-items-center">
          <div class="flex-grow-1 max-width-400">
            <InputSearch
              v-model="searchText"
              :placeholder="'Tìm nhanh sách...'"
              @submit="onSearch"
            />
          </div>
          <button class="btn btn-light border shadow-sm" :class="{ 'active-btn': showAdvancedSearch }" @click="showAdvancedSearch = !showAdvancedSearch">
            <i class="fas fa-sliders-h"></i>
          </button>
          <button class="btn btn-primary shadow-sm" @click="goToAddSach" v-if="isAdmin">
            <i class="fas fa-plus"></i> <span class="d-none d-md-inline ms-2">Thêm sách</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Advanced Search Panel -->
    <transition name="slide-down">
      <div v-if="showAdvancedSearch" class="mb-5">
        <div class="card p-4 border-0 shadow-sm bg-white rounded-4">
          <div class="row g-3">
            <div class="col-md-2">
              <label class="form-label small fw-bold">Mã sách</label>
              <input type="text" class="form-control" v-model="filters.MaSach" placeholder="MS001..." @input="onFilterChange" />
            </div>
            <div class="col-md-3">
              <label class="form-label small fw-bold">Tên sách</label>
              <input type="text" class="form-control" v-model="filters.TenSach" placeholder="Nhập tên..." @input="onFilterChange" />
            </div>
            <div class="col-md-3">
              <label class="form-label small fw-bold">Tác giả</label>
              <input type="text" class="form-control" v-model="filters.NguonGoc" placeholder="Tên tác giả..." @input="onFilterChange" />
            </div>
            <div class="col-md-2">
              <label class="form-label small fw-bold">Năm XB</label>
              <input type="number" class="form-control" v-model="filters.NamXuatBan" placeholder="2024" @input="onFilterChange" />
            </div>
            <div class="col-md-2 d-flex align-items-end">
              <button class="btn btn-outline-secondary w-100" @click="refreshList">
                <i class="fas fa-undo me-2"></i> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Main Content Layout -->
    <div class="row g-4">
      <!-- Book List Column -->
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm p-4 h-100">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-bold mb-0">Kết quả tìm kiếm</h5>
            <span class="badge bg-light text-primary px-3 py-2 rounded-pill border">{{ totalItems }} sách</span>
          </div>

          <div v-if="filteredSachsCount > 0" class="flex-grow-1">
            <SachList :sachs="sachs" v-model:activeIndex="activeIndex" />
          </div>
          <div v-else class="text-center py-5">
            <div class="mb-3 text-muted"><i class="fas fa-search fa-3x opacity-20"></i></div>
            <p class="text-muted">Không tìm thấy sách phù hợp.</p>
          </div>
          
          <!-- Pagination -->
          <div class="mt-4 pt-4 border-top d-flex justify-content-center align-items-center gap-3">
            <button class="btn btn-outline-primary btn-sm rounded-circle p-2" :disabled="currentPage <= 1" @click="changePage(currentPage - 1)">
              <i class="fas fa-chevron-left"></i>
            </button>
            <span class="fw-bold text-muted small">Trang {{ currentPage }} / {{ totalPages }}</span>
            <button class="btn btn-outline-primary btn-sm rounded-circle p-2" :disabled="currentPage >= totalPages" @click="changePage(currentPage + 1)">
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Book Detail Column -->
      <div class="col-lg-5">
        <div class="sticky-top" style="top: 100px;">
          <div v-if="activeSach">
            <SachCard :sach="activeSach" @borrow="initiateBorrow" @close="closeDetail" />
            
            <div class="mt-3 d-flex gap-2" v-if="isAdmin">
              <router-link :to="{ name: 'sach.edit', params: { id: activeSach._id } }" class="flex-grow-1">
                <button class="btn btn-warning w-100 py-3 rounded-4 shadow-sm">
                  <i class="fas fa-edit me-2"></i> Hiệu chỉnh thông tin
                </button>
              </router-link>
            </div>
          </div>
          <div v-else class="detail-placeholder h-100 border rounded-5 d-flex align-items-center justify-content-center p-5 text-center text-muted border-dashed">
            <div>
              <i class="fas fa-mouse-pointer fa-3x mb-3 opacity-20"></i>
              <p>Chọn một cuốn sách <br/>để xem chi tiết</p>
            </div>
          </div>
        </div>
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
      limit: 6,
      user: JSON.parse(localStorage.getItem("user")),
    };
  },
  watch: {
    searchText() {
      this.resetState();
    },
  },
  computed: {
    isAdmin() { return this.user && (this.user.role === "admin" || this.user.role === "nhanvien"); },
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

<style scoped>
.max-width-400 { max-width: 400px; }

.active-btn {
  background-color: var(--primary) !important;
  color: white !important;
  border-color: var(--primary) !important;
}

.detail-placeholder {
  min-height: 400px;
}

.border-dashed {
  border-style: dashed !important;
  border-width: 2px !important;
}

.opacity-20 { opacity: 0.2; }

/* Transitions */
.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.3s ease-out;
  max-height: 500px;
  overflow: hidden;
}
.slide-down-enter-from, .slide-down-leave-to {
  max-height: 0;
  opacity: 0;
  margin-bottom: 0 !important;
}
</style>

