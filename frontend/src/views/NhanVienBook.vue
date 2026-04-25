<template>
  <div class="nhanvien-page pb-5">
    <div class="d-flex justify-content-between align-items-center mb-5">
      <div>
        <h2 class="fw-bold mb-1"><span class="text-gradient">Quản lý Nhân viên</span></h2>
        <p class="text-muted">Danh sách và phân quyền đội ngũ vận hành thư viện</p>
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-light border shadow-sm" @click="refreshList">
          <i class="fas fa-sync-alt"></i>
        </button>
        <button class="btn btn-primary shadow-sm" @click="goToAddNhanVien">
          <i class="fas fa-plus me-2"></i> Thêm nhân viên
        </button>
      </div>
    </div>

    <!-- Stats Summary -->
    <div class="row g-4 mb-5">
      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-4 rounded-4 bg-white">
          <div class="d-flex align-items-center gap-3">
            <div class="icon-box bg-primary-soft text-primary rounded-3">
              <i class="fas fa-user-shield"></i>
            </div>
            <div>
              <p class="small text-muted mb-0">Tổng số nhân viên</p>
              <h4 class="fw-bold mb-0">{{ totalItems }}</h4>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="card border-0 shadow-sm overflow-hidden rounded-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th class="ps-4">Mã NV</th>
              <th>Họ tên</th>
              <th>Chức vụ</th>
              <th>Địa chỉ</th>
              <th>Số điện thoại</th>
              <th class="pe-4 text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="nv in nhanviens" :key="nv._id">
              <td class="ps-4">
                <span class="fw-bold text-primary">{{ nv.MSNV }}</span>
              </td>
              <td>
                <div class="fw-bold">{{ nv.HoTenNV }}</div>
              </td>
              <td>
                <span class="badge rounded-pill px-3 py-2 bg-info-soft text-info">
                  {{ nv.ChucVu }}
                </span>
              </td>
              <td class="small text-muted">{{ nv.DiaChi }}</td>
              <td class="small fw-bold">{{ nv.SoDienThoai }}</td>
              <td class="pe-4 text-end">
                <router-link :to="{ name: 'nhanvien.edit', params: { id: nv._id } }">
                  <button class="btn btn-sm btn-outline-primary rounded-3 px-3">
                    <i class="fas fa-edit me-1"></i> Sửa
                  </button>
                </router-link>
              </td>
            </tr>
            <tr v-if="nhanviens.length === 0">
              <td colspan="6" class="text-center py-5 text-muted">
                <div class="mb-3 opacity-20"><i class="fas fa-user-tie fa-3x"></i></div>
                <p>Đang tải dữ liệu hoặc không có nhân viên nào.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Pagination -->
    <div class="mt-4 d-flex justify-content-center align-items-center gap-3">
      <button class="btn btn-outline-primary btn-sm rounded-circle p-2" :disabled="currentPage <= 1" @click="changePage(currentPage - 1)">
        <i class="fas fa-chevron-left"></i>
      </button>
      <span class="fw-bold text-muted small">Trang {{ currentPage }} / {{ totalPages }}</span>
      <button class="btn btn-outline-primary btn-sm rounded-circle p-2" :disabled="currentPage >= totalPages" @click="changePage(currentPage + 1)">
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </div>
</template>

<script>
import NhanVienService from "@/services/nhanvien.service";

export default {
  data() { 
    return { 
      nhanviens: [],
      currentPage: 1,
      totalItems: 0,
      limit: 10
    }; 
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalItems / this.limit) || 1;
    }
  },
  methods: {
    async retrieveNhanViens() { 
      try { 
        const response = await NhanVienService.getAll({
          page: this.currentPage,
          limit: this.limit
        }); 
        this.nhanviens = response.documents || []; 
        this.totalItems = response.total || 0;
      } catch (e) { 
        console.error("Lỗi khi tải danh sách nhân viên:", e);
        this.nhanviens = [];
      } 
    },
    refreshList() {
      this.currentPage = 1;
      this.retrieveNhanViens();
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.retrieveNhanViens();
      }
    },
    goToAddNhanVien() { this.$router.push({ name: "nhanvien.add" }); },
  },
  mounted() { this.retrieveNhanViens(); },
};
</script>

<style scoped>
.bg-primary-soft { background-color: rgba(99, 102, 241, 0.1); }
.bg-info-soft { background-color: rgba(13, 202, 240, 0.1); }

.icon-box {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.table thead th {
  padding: 1rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 700;
}

.table tbody td {
  padding: 1.25rem 1rem;
}
</style>
