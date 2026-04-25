<template>
  <div class="muon-sach-page pb-5">
    <div class="d-flex justify-content-between align-items-center mb-5">
      <div>
        <h2 class="fw-bold mb-1"><span class="text-gradient">{{ isAdmin ? 'Quản lý Mượn/Trả Sách' : 'Lịch sử Mượn Sách' }}</span></h2>
        <p class="text-muted">Theo dõi và quản lý các giao dịch mượn sách</p>
      </div>
      <button class="btn btn-primary shadow-sm" @click="goToAddMuonSach" v-if="isAdmin">
        <i class="fas fa-plus me-2"></i> Tạo phiếu mượn
      </button>
    </div>

    <!-- Filters Section -->
    <div class="card border-0 shadow-sm p-4 rounded-4 mb-5">
      <div class="row g-3">
        <div class="col-md-4" v-if="isAdmin">
          <label class="form-label small fw-bold">Mã Độc Giả</label>
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0"><i class="fas fa-user text-muted"></i></span>
            <input type="text" class="form-control border-start-0 ps-0" v-model="filterMaDocGia" placeholder="Tìm theo độc giả..." />
          </div>
        </div>
        <div class="col-md-4">
          <label class="form-label small fw-bold">Mã Sách</label>
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0"><i class="fas fa-book text-muted"></i></span>
            <input type="text" class="form-control border-start-0 ps-0" v-model="filterMaSach" placeholder="Tìm theo mã sách..." />
          </div>
        </div>
        <div :class="isAdmin ? 'col-md-4' : 'col-md-8'">
          <label class="form-label small fw-bold">Trạng thái</label>
          <select class="form-select border shadow-none" v-model="filterTrangThai">
            <option value="">-- Tất cả trạng thái --</option>
            <option value="Chờ xác nhận">Chờ xác nhận</option>
            <option value="Đã mượn">Đã mượn</option>
            <option value="Đã trả">Đã trả</option>
            <option value="Trễ hạn">Trễ hạn</option>
            <option value="Đã hủy">Đã hủy</option>
            <option value="Báo mất">Báo mất</option>
            <option value="Mất sách">Mất sách</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="card border-0 shadow-sm overflow-hidden rounded-4">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="bg-light">
            <tr>
              <th v-if="isAdmin" class="ps-4">Độc giả</th>
              <th :class="!isAdmin ? 'ps-4' : ''">Mã Sách</th>
              <th>Ngày Mượn</th>
              <th>Ngày Trả</th>
              <th>Trạng thái</th>
              <th class="pe-4 text-end">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ms in muonsachs" :key="ms._id">
              <td v-if="isAdmin" class="ps-4">
                <div class="fw-bold">{{ ms.MaDocGia }}</div>
              </td>
              <td :class="!isAdmin ? 'ps-4' : ''">
                <div class="fw-bold text-primary">{{ ms.MaSach }}</div>
              </td>
              <td>{{ formatDate(ms.NgayMuon) }}</td>
              <td>
                <span v-if="ms.NgayTra" class="text-muted">{{ formatDate(ms.NgayTra) }}</span>
                <span v-else class="badge bg-light text-muted fw-normal">Chưa trả</span>
              </td>
              <td>
                <span class="badge rounded-pill px-3 py-2" :class="getStatusClass(ms.TrangThai)">
                  {{ ms.TrangThai || 'Đang mượn' }}
                </span>
              </td>
              <td class="pe-4 text-end">
                <div class="d-flex gap-2 justify-content-end flex-wrap">
                  <button v-if="isAdmin && ms.TrangThai === 'Chờ xác nhận'" class="btn btn-sm btn-success rounded-3 px-3" @click="approveMuonSach(ms)" :disabled="approvingId === ms._id">
                    <i class="fas fa-check me-1"></i> Duyệt
                  </button>
                  <button v-if="isAdmin && (ms.TrangThai === 'Đã mượn' || ms.TrangThai === 'Trễ hạn')" class="btn btn-sm btn-info text-white rounded-3 px-3" @click="returnMuonSach(ms)" :disabled="returningId === ms._id">
                    <i class="fas fa-undo me-1"></i> Thu hồi
                  </button>
                  <button v-if="isAdmin && ms.TrangThai === 'Báo mất'" class="btn btn-sm btn-danger rounded-3 px-3" @click="confirmLost(ms)" :disabled="returningId === ms._id">
                    <i class="fas fa-exclamation-triangle me-1"></i> Xác nhận mất
                  </button>
                  <router-link v-if="isAdmin" :to="{ name: 'muonsach.edit', params: { id: ms._id } }">
                    <button class="btn btn-sm btn-outline-primary rounded-3 px-3"><i class="fas fa-edit me-1"></i> Sửa</button>
                  </router-link>
                  <button v-if="!isAdmin && (ms.TrangThai === 'Đã mượn' || ms.TrangThai === 'Trễ hạn')" class="btn btn-sm btn-warning text-white rounded-3 px-3" @click="reportLost(ms)">
                    <i class="fas fa-exclamation-circle me-1"></i> Báo mất
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="muonsachs.length === 0">
              <td :colspan="isAdmin ? 6 : 5" class="text-center py-5 text-muted">
                <div class="mb-3 opacity-20"><i class="fas fa-folder-open fa-3x"></i></div>
                <p>Không tìm thấy bản ghi nào phù hợp.</p>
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
import MuonSachService from "@/services/muonsach.service";

export default {
  data() { 
    const storedUser = JSON.parse(localStorage.getItem("user"));
    
    return { 
      muonsachs: [],
      user: storedUser,
      filterMaDocGia: (storedUser && (storedUser.role === "docgia" || storedUser.role === "reader")) ? storedUser.MaDocGia : "",
      filterMaSach: "",
      filterTrangThai: "",
      currentPage: 1,
      totalItems: 0,
      limit: 10,
      approvingId: "",
      returningId: ""
    }; 
  },
  watch: {
    filterMaDocGia() { this.currentPage = 1; this.retrieveMuonSachs(); },
    filterMaSach() { this.currentPage = 1; this.retrieveMuonSachs(); },
    filterTrangThai() { this.currentPage = 1; this.retrieveMuonSachs(); }
  },
  computed: {
    isAdmin() { 
        return this.user && (this.user.role === "admin" || this.user.role === "nhanvien"); 
    },
    totalPages() { return Math.ceil(this.totalItems / this.limit) || 1; }
  },
  methods: {
    async retrieveMuonSachs() { 
      try { 
        const params = {
          MaDocGia: this.filterMaDocGia,
          MaSach: this.filterMaSach,
          TrangThai: this.filterTrangThai,
          page: this.currentPage,
          limit: this.limit
        };
        const response = await MuonSachService.getAll(params); 
        this.muonsachs = response.documents;
        this.totalItems = response.total;
      } catch (e) { 
        console.log("Error fetching borrow records:", e);
        this.muonsachs = [];
        this.totalItems = 0;
      } 
    },
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.retrieveMuonSachs();
      }
    },
    async approveMuonSach(muonsach) {
      if (!confirm(`Duyệt đơn mượn ${muonsach.MaDocGia} - ${muonsach.MaSach}?`)) {
        return;
      }
      try {
        this.approvingId = muonsach._id;
        await MuonSachService.update(muonsach._id, { TrangThai: "Đã mượn" });
        this.retrieveMuonSachs();
      } catch (e) {
        alert("Không thể duyệt đơn mượn.");
      } finally {
        this.approvingId = "";
      }
    },
    async returnMuonSach(muonsach) {
      if (!confirm(`Xác nhận sách ${muonsach.MaSach} đã được trả?`)) {
        return;
      }
      try {
        this.returningId = muonsach._id;
        await MuonSachService.update(muonsach._id, { TrangThai: "Đã trả" });
        this.retrieveMuonSachs();
      } catch (e) {
        alert("Không thể cập nhật trạng thái trả sách.");
      } finally {
        this.returningId = "";
      }
    },
    async reportLost(muonsach) {
      if (!confirm("Bạn đang báo mất sách. Bạn có chắc chắn muốn báo mất sách này không?")) {
        return;
      }
      try {
        await MuonSachService.reportLost(muonsach._id);
        alert("Đã báo mất sách thành công.");
        this.retrieveMuonSachs();
      } catch (e) {
        alert("Lỗi khi báo mất sách.");
      }
    },
    async confirmLost(muonsach) {
      if (!confirm(`Xác nhận sách ${muonsach.MaSach} đã bị mất?`)) {
        return;
      }
      try {
        this.returningId = muonsach._id;
        await MuonSachService.update(muonsach._id, { TrangThai: "Mất sách" });
        this.retrieveMuonSachs();
      } catch (e) {
        alert("Lỗi khi xử lý mất sách.");
      } finally {
        this.returningId = "";
      }
    },

    goToAddMuonSach() { this.$router.push({ name: "muonsach.add" }); },
    formatDate(dateStr) {
      if(!dateStr) return "";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },
    getStatusClass(status) {
      switch(status) {
        case 'Chờ xác nhận': return 'bg-info-soft text-info';
        case 'Đã mượn': return 'bg-primary-soft text-primary';
        case 'Đã trả': return 'bg-success-soft text-success';
        case 'Trễ hạn': return 'bg-danger-soft text-danger';
        case 'Đã hủy': return 'bg-secondary-soft text-muted';
        case 'Báo mất': return 'bg-warning-soft text-warning';
        case 'Mất sách': return 'bg-dark-soft text-dark';
        default: return 'bg-light text-muted';
      }
    }
  },
  mounted() { this.retrieveMuonSachs(); },
};
</script>

<style scoped>
.bg-info-soft { background-color: rgba(13, 202, 240, 0.1); }
.bg-primary-soft { background-color: rgba(13, 110, 253, 0.1); }
.bg-success-soft { background-color: rgba(25, 135, 84, 0.1); }
.bg-danger-soft { background-color: rgba(220, 53, 69, 0.1); }
.bg-secondary-soft { background-color: rgba(108, 117, 125, 0.1); }
.bg-warning-soft { background-color: rgba(255, 193, 7, 0.1); }
.bg-dark-soft { background-color: rgba(33, 37, 41, 0.1); }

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

.badge {
  font-weight: 600;
  letter-spacing: 0.3px;
}
</style>
