<template>
  <div class="row">
    <div class="mt-3 col-md-12">
      <h4>{{ isAdmin ? 'Quản lý Mượn/Trả Sách' : 'Lịch sử Mượn Sách' }} <i class="fas fa-exchange-alt"></i></h4>
      
      <div class="row mb-3 mt-3">
        <div class="col-md-3" v-if="isAdmin">
          <input type="text" class="form-control" v-model="filterMaDocGia" placeholder="Tìm theo Mã Độc Giả..." />
        </div>
        <div class="col-md-3">
          <input type="text" class="form-control" v-model="filterMaSach" placeholder="Tìm theo Mã Sách..." />
        </div>
        <div class="col-md-3">
          <select class="form-control" v-model="filterTrangThai">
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
        <div class="col-md-3 text-end" v-if="isAdmin">
          <button class="btn btn-success" @click="goToAddMuonSach"><i class="fas fa-plus"></i> Tạo Phiếu</button>
          <button class="btn btn-warning ms-2" @click="markOverdueBooks" :disabled="markingOverdue">
            <i class="fas fa-clock"></i> {{ markingOverdue ? 'Đang cập nhật...' : 'Đánh dấu Trễ hạn' }}
          </button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-bordered table-hover bg-white">
          <thead class="table-dark">
            <tr>
              <th v-if="isAdmin">Mã Độc Giả</th>
              <th>Mã Sách</th>
              <th>Ngày Mượn</th>
              <th>Ngày Trả</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ms in muonsachs" :key="ms._id">
              <td v-if="isAdmin">{{ ms.MaDocGia }}</td>
              <td>{{ ms.MaSach }}</td>
              <td>{{ formatDate(ms.NgayMuon) }}</td>
              <td>{{ ms.NgayTra ? formatDate(ms.NgayTra) : '-' }}</td>
              <td>
                <span class="badge" :class="getStatusClass(ms.TrangThai)">{{ ms.TrangThai || 'Đang mượn' }}</span>
              </td>
              <td>
                <button v-if="isAdmin && ms.TrangThai === 'Chờ xác nhận'" class="btn btn-sm btn-success me-2 mb-2" @click="approveMuonSach(ms)" :disabled="approvingId === ms._id">
                  <i class="fas fa-check"></i> Duyệt
                </button>
                <button v-if="isAdmin && (ms.TrangThai === 'Đã mượn' || ms.TrangThai === 'Trễ hạn')" class="btn btn-sm btn-info me-2 mb-2" @click="returnMuonSach(ms)" :disabled="returningId === ms._id">
                  <i class="fas fa-undo"></i> Trả sách
                </button>
                <button v-if="isAdmin && ms.TrangThai === 'Báo mất'" class="btn btn-sm btn-danger me-2 mb-2" @click="confirmLost(ms)" :disabled="returningId === ms._id">
                  <i class="fas fa-exclamation-triangle"></i> Duyệt mất sách
                </button>
                <router-link v-if="isAdmin" :to="{ name: 'muonsach.edit', params: { id: ms._id } }">
                  <button class="btn btn-sm btn-primary me-2 mb-2"><i class="fas fa-edit"></i> Cập nhật</button>
                </router-link>
                <button v-if="!isAdmin && (ms.TrangThai === 'Đã mượn' || ms.TrangThai === 'Trễ hạn')" class="btn btn-sm btn-warning me-2 mb-2" @click="reportLost(ms)">
                  <i class="fas fa-exclamation-circle"></i> Báo mất sách
                </button>
              </td>
            </tr>
            <tr v-if="muonsachs.length === 0">
              <td :colspan="isAdmin ? 6 : 5" class="text-center">Bạn chưa có đơn mượn nào.</td>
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
import MuonSachService from "@/services/muonsach.service";
import ChinhSachService from "@/services/chinhsach.service";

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
      returningId: "",
      markingOverdue: false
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
        console.log("Fetching borrow records with params:", params);
        const response = await MuonSachService.getAll(params); 
        console.log("Borrow records response:", response);
        this.muonsachs = response.documents;
        this.totalItems = response.total;
      } catch (e) { 
        console.log("Error fetching borrow records:", e);
        this.muonsachs = [];
        this.totalItems = 0;
        // Có thể hiển thị lỗi cho user
        if (e.response?.status === 403) {
          alert("Bạn không có quyền truy cập danh sách mượn sách.");
        } else if (e.response?.status === 401) {
          alert("Vui lòng đăng nhập lại.");
        } else {
          alert("Lỗi khi tải danh sách mượn sách: " + (e.response?.data?.message || e.message));
        }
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
        console.log(e);
        alert("Không thể duyệt đơn mượn. Vui lòng thử lại.");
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
        console.log(e);
        alert("Không thể cập nhật trạng thái trả sách. Vui lòng thử lại.");
      } finally {
        this.returningId = "";
      }
    },
    async reportLost(muonsach) {
      try {
        let policyMsg = "Bạn đang báo mất sách. Bạn có chắc chắn muốn báo mất sách này không?";
        try {
          const policy = await ChinhSachService.getByType("mat-sach");
          if (policy) {
            policyMsg = `Chính sách thư viện:\n${policy.NoiDung}\n\nMức phạt: ${policy.MucPhat || 'Liên hệ quản trị viên'}\n\nBạn có đồng ý báo mất sách và chịu trách nhiệm theo chính sách này không?`;
          }
        } catch (e) {
          console.log("Could not fetch policy", e);
        }

        if (!confirm(policyMsg)) {
          return;
        }

        await MuonSachService.reportLost(muonsach._id);
        alert("Đã báo mất sách thành công. Vui lòng chờ quản trị viên xử lý.");
        this.retrieveMuonSachs();
      } catch (e) {
        console.log(e);
        alert("Lỗi khi báo mất sách: " + (e.response?.data?.message || e.message));
      }
    },
    async confirmLost(muonsach) {
      if (!confirm(`Xác nhận sách ${muonsach.MaSach} đã bị mất và hoàn tất xử lý?`)) {
        return;
      }
      try {
        this.returningId = muonsach._id;
        await MuonSachService.update(muonsach._id, { TrangThai: "Mất sách" });
        this.retrieveMuonSachs();
      } catch (e) {
        console.log(e);
        alert("Lỗi khi xử lý mất sách: " + (e.response?.data?.message || e.message));
      } finally {
        this.returningId = "";
      }
    },
    async markOverdueBooks() {
      if (!confirm("Bạn có chắc muốn cập nhật tất cả sách trễ hạn (quá ngày trả)?")) {
        return;
      }
      try {
        this.markingOverdue = true;
        const result = await MuonSachService.markOverdue();
        alert(`${result.message}`);
        this.retrieveMuonSachs();
      } catch (e) {
        console.log(e);
        alert("Lỗi khi cập nhật trễ hạn: " + (e.response?.data?.message || e.message));
      } finally {
        this.markingOverdue = false;
      }
    },
    goToAddMuonSach() { this.$router.push({ name: "muonsach.add" }); },
    formatDate(dateStr) {
      if(!dateStr) return "";
      const ds = new Date(dateStr);
      return ds.toLocaleDateString("vi-VN");
    },
    getStatusClass(status) {
      switch(status) {
        case 'Chờ xác nhận': return 'bg-info text-dark';
        case 'Đã mượn': return 'bg-primary';
        case 'Đã trả': return 'bg-success';
        case 'Trễ hạn': return 'bg-danger';
        case 'Đã hủy': return 'bg-secondary';
        case 'Báo mất': return 'bg-warning text-dark';
        case 'Mất sách': return 'bg-light';
        default: return 'bg-light text-dark';
      }
    }
  },
  mounted() { this.retrieveMuonSachs(); },
};
</script>

<style scoped>
.table-responsive .btn {
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.2;
  white-space: nowrap;
}

.table-responsive td {
  padding: 0.75rem;
  vertical-align: middle;
}
</style>
