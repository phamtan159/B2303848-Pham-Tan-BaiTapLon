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
          </select>
        </div>
        <div class="col-md-3 text-end" v-if="isAdmin">
          <button class="btn btn-success" @click="goToAddMuonSach"><i class="fas fa-plus"></i> Tạo Phiếu</button>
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
              <th v-if="isAdmin">Hành động</th>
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
              <td v-if="isAdmin">
                <button v-if="ms.TrangThai === 'Chờ xác nhận'" class="btn btn-sm btn-success me-1" @click="approveMuonSach(ms)" :disabled="approvingId === ms._id">
                  <i class="fas fa-check"></i> Duyệt
                </button>
                <button v-if="ms.TrangThai === 'Đã mượn' || ms.TrangThai === 'Trễ hạn'" class="btn btn-sm btn-info me-1" @click="returnMuonSach(ms)" :disabled="returningId === ms._id">
                  <i class="fas fa-undo"></i> Trả sách
                </button>
                <router-link :to="{ name: 'muonsach.edit', params: { id: ms._id } }">
                  <button class="btn btn-sm btn-info"><i class="fas fa-edit"></i> Cập nhật</button>
                </router-link>
              </td>
            </tr>
            <tr v-if="muonsachs.length === 0">
              <td :colspan="isAdmin ? 6 : 4" class="text-center">Bạn chưa có đơn mượn nào.</td>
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

export default {
  data() { 
    const user = JSON.parse(localStorage.getItem("user"));
    return { 
      muonsachs: [],
      user: user,
      filterMaDocGia: (user && user.role !== "admin") ? user.MaDocGia : "",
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
        // Kiểm tra xem role có phải admin hay không (bao gồm cả các cấp quản lý)
        return this.user && this.user.role !== "DocGia"; 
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
        default: return 'bg-warning text-dark';
      }
    }
  },
  mounted() { this.retrieveMuonSachs(); },
};
</script>
