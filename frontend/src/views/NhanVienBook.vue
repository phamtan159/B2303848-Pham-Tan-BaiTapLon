<template>
  <div class="row">
    <div class="mt-3 col-md-12">
      <h4>Nhân viên <i class="fas fa-user-tie"></i></h4>
      <div class="d-flex justify-content-between align-items-center mb-2">
        <button class="btn btn-sm btn-success" @click="goToAddNhanVien"><i class="fas fa-plus"></i> Thêm mới</button>
        <button class="btn btn-sm btn-outline-primary" @click="refreshList"><i class="fas fa-sync"></i> Làm mới</button>
      </div>
      
      <div class="table-responsive shadow-sm">
        <table class="table table-bordered table-hover bg-white">
          <thead class="table-dark">
            <tr>
              <th>MSNV</th>
              <th>Họ tên</th>
              <th>Chức vụ</th>
              <th>Địa chỉ</th>
              <th>SĐT</th>
              <th class="text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="nv in nhanviens" :key="nv._id">
              <td>{{ nv.MSNV }}</td>
              <td>{{ nv.HoTenNV }}</td>
              <td><span class="badge badge-info">{{ nv.ChucVu }}</span></td>
              <td>{{ nv.DiaChi }}</td>
              <td>{{ nv.SoDienThoai }}</td>
              <td class="text-center">
                <router-link :to="{ name: 'nhanvien.edit', params: { id: nv._id } }">
                  <button class="btn btn-sm btn-warning"><i class="fas fa-edit"></i> Sửa</button>
                </router-link>
              </td>
            </tr>
            <tr v-if="nhanviens.length === 0">
              <td colspan="6" class="text-center">Đang tải dữ liệu hoặc không có nhân viên nào...</td>
            </tr>
          </tbody>
        </table>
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
      limit: 5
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
        // Backend trả về { documents: [...], total: ... }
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
.table-responsive {
  max-height: calc(100vh - 300px);
}
</style>
