<template>
  <div class="docgia-book-page pb-5">
    <!-- Search & Header Section -->
    <div class="row align-items-center mb-5">
      <div class="col-lg-6">
        <h2 class="fw-bold mb-1"><span class="text-gradient">Quản lý Độc giả</span></h2>
        <p class="text-muted">Danh sách và thông tin chi tiết người mượn sách</p>
      </div>
      <div class="col-lg-6">
        <div class="d-flex gap-2 justify-content-lg-end align-items-center">
          <div class="flex-grow-1 max-width-400">
            <InputSearch v-model="searchText" placeholder="Tìm theo tên, email, sđt..." />
          </div>
          <button class="btn btn-light border shadow-sm" :class="{ 'active-btn': showAdvancedSearch }" @click="showAdvancedSearch = !showAdvancedSearch">
            <i class="fas fa-sliders-h"></i>
          </button>
          <button class="btn btn-primary shadow-sm" @click="goToAddDocGia">
            <i class="fas fa-plus"></i> <span class="d-none d-md-inline ms-2">Thêm độc giả</span>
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
              <label class="form-label small fw-bold">Mã độc giả</label>
              <input type="text" class="form-control" v-model="filters.madocgia" placeholder="DG001..." @input="onFilterChange" />
            </div>
            <div class="col-md-3">
              <label class="form-label small fw-bold">Họ tên</label>
              <input type="text" class="form-control" v-model="filters.name" placeholder="Nhập tên..." @input="onFilterChange" />
            </div>
            <div class="col-md-2">
              <label class="form-label small fw-bold">Giới tính</label>
              <select class="form-select" v-model="filters.phai" @change="onFilterChange">
                <option value="">Tất cả</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
            <div class="col-md-3">
              <label class="form-label small fw-bold">Địa chỉ</label>
              <input type="text" class="form-control" v-model="filters.diachi" placeholder="Quê quán..." @input="onFilterChange" />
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
      <!-- Reader List Column -->
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm p-4 h-100 rounded-4">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-bold mb-0">Danh sách Độc giả</h5>
            <span class="badge bg-light text-primary px-3 py-2 rounded-pill border">{{ totalItems }} độc giả</span>
          </div>

          <div v-if="filteredDocGiasCount > 0" class="docgia-list-wrapper flex-grow-1">
            <DocGiaList :docgias="docgias" v-model:activeIndex="activeIndex" />
          </div>
          <div v-else class="text-center py-5">
            <div class="mb-3 text-muted"><i class="fas fa-search fa-3x opacity-20"></i></div>
            <p class="text-muted">Không tìm thấy độc giả phù hợp.</p>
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

      <!-- Reader Detail Column -->
      <div class="col-lg-5">
        <div class="sticky-top" style="top: 100px;">
          <div v-if="activeDocGia">
            <DocGiaCard 
              :docgia="activeDocGia" 
              @close="closeDetail" 
              @block="blockDocGia" 
              @unblock="unblockDocGia"
            />
            
            <div class="mt-3 d-flex gap-2">
              <router-link :to="{ name: 'docgia.edit', params: { id: activeDocGia._id } }" class="flex-grow-1">
                <button class="btn btn-warning w-100 py-3 rounded-4 shadow-sm fw-bold">
                  <i class="fas fa-edit me-2"></i> Hiệu chỉnh
                </button>
              </router-link>
              <button class="btn btn-danger px-4 py-3 rounded-4 shadow-sm" @click="deleteDocGia(activeDocGia)">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
          <div v-else class="detail-placeholder h-100 border rounded-5 d-flex align-items-center justify-content-center p-5 text-center text-muted border-dashed">
            <div>
              <i class="fas fa-user-tag fa-3x mb-3 opacity-20"></i>
              <p>Chọn một độc giả <br/>để xem chi tiết</p>
            </div>
          </div>
        </div>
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
        phai: "",
        trangthai: ""
      },
      currentPage: 1,
      totalItems: 0,
      limit: 6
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
      this.filters = { madocgia: "", name: "", email: "", phone: "", diachi: "", phai: "", trangthai: "" };
      this.retrieveDocGias(); 
      this.activeIndex = -1; 
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.retrieveDocGias();
      }
    },
    async deleteDocGia(docgia) {
      if (confirm(`Bạn có chắc chắn muốn xóa độc giả ${docgia.Ten}?`)) {
        try {
          await DocGiaService.delete(docgia._id);
          this.refreshList();
        } catch (e) {
          alert("Lỗi khi xóa độc giả.");
        }
      }
    },
    async blockDocGia(docgia) {
      if (confirm(`Chặn độc giả ${docgia.Ten} mượn sách?`)) {
        try {
          await DocGiaService.update(docgia._id, { TrangThai: "Bị chặn" });
          this.retrieveDocGias();
        } catch (e) {
          alert("Lỗi khi chặn độc giả.");
        }
      }
    },
    async unblockDocGia(docgia) {
      if (confirm(`Mở chặn cho độc giả ${docgia.Ten}?`)) {
        try {
          await DocGiaService.update(docgia._id, { TrangThai: "Hoạt động" });
          this.retrieveDocGias();
        } catch (e) {
          alert("Lỗi khi mở chặn độc giả.");
        }
      }
    },
    goToAddDocGia() { this.$router.push({ name: "docgia.add" }); },
    closeDetail() { this.activeIndex = -1; },
  },
  mounted() { this.refreshList(); },
};
</script>

<style scoped>
.max-width-400 { max-width: 400px; }

.active-btn {
  background-color: var(--primary) !important;
  color: white !important;
  border-color: var(--primary) !important;
}

.docgia-list-wrapper {
  max-height: calc(100vh - 350px);
  overflow-y: auto;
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
