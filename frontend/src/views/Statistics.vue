<template>
  <div class="statistics-page pb-5">
    <div class="d-flex justify-content-between align-items-center mb-5">
      <div>
        <h2 class="fw-bold mb-1"><span class="text-gradient">Báo cáo & Thống kê</span></h2>
        <p class="text-muted">Theo dõi hoạt động và hiệu suất của thư viện</p>
      </div>
      <button class="btn btn-primary shadow-sm" @click="handleExport">
        <i class="fas fa-file-excel me-2"></i> Xuất Excel
      </button>
    </div>

    <!-- Summary Cards -->
    <div class="row g-4 mb-5">
      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-4 bg-primary text-white rounded-4">
          <div class="d-flex justify-content-between">
            <div>
              <p class="small opacity-75 mb-1">Tổng lượt mượn</p>
              <h2 class="fw-bold mb-0">{{ totalBorrows }}</h2>
            </div>
            <div class="bg-white-20 rounded-3 p-3">
              <i class="fas fa-exchange-alt fa-2x"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-4 bg-danger text-white rounded-4">
          <div class="d-flex justify-content-between">
            <div>
              <p class="small opacity-75 mb-1">Độc giả vi phạm</p>
              <h2 class="fw-bold mb-0">{{ overdue.length }}</h2>
            </div>
            <div class="bg-white-20 rounded-3 p-3">
              <i class="fas fa-exclamation-triangle fa-2x"></i>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-4 bg-success text-white rounded-4">
          <div class="d-flex justify-content-between">
            <div>
              <p class="small opacity-75 mb-1">Tỷ lệ trả đúng hạn</p>
              <h2 class="fw-bold mb-0">94%</h2>
            </div>
            <div class="bg-white-20 rounded-3 p-3">
              <i class="fas fa-user-check fa-2x"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="row g-4">
      <!-- Top Books -->
      <div class="col-lg-6">
        <div class="card border-0 shadow-sm p-4 h-100 rounded-4">
          <h5 class="fw-bold mb-4"><i class="fas fa-trophy text-warning me-2"></i> Top 5 sách mượn nhiều nhất</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle">
              <thead class="bg-light">
                <tr>
                  <th class="border-0 rounded-start">Mã Sách</th>
                  <th class="border-0">Tên Sách</th>
                  <th class="border-0 rounded-end text-end">Lượt mượn</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in stats" :key="item.MaSach">
                  <td class="small fw-bold">{{ item.MaSach }}</td>
                  <td>{{ item.TenSach }}</td>
                  <td class="text-end">
                    <span class="badge bg-primary-soft text-primary rounded-pill px-3">{{ item.count }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Overdue & Lost Books Readers -->
      <div class="col-lg-6">
        <div class="card border-0 shadow-sm p-4 h-100 rounded-4">
          <h5 class="fw-bold mb-4 text-danger"><i class="fas fa-user-times me-2"></i> Độc giả vi phạm</h5>
          <div class="table-responsive">
            <table class="table table-hover align-middle">
              <thead class="bg-danger-soft">
                <tr>
                  <th class="border-0 rounded-start">Độc giả</th>
                  <th class="border-0">Mã Sách</th>
                  <th class="border-0">Lý do</th>
                  <th class="border-0 rounded-end text-end">Ngày mượn</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in overdue" :key="item._id">
                  <td>
                    <div class="fw-bold">{{ item.HoTen }}</div>
                    <small class="text-muted">{{ item.DienThoai }}</small>
                  </td>
                  <td class="small fw-bold">{{ item.MaSach }}</td>
                  <td>
                    <span :class="getStatusClass(item.TrangThai)">
                      {{ item.TrangThai || 'Quá hạn >14 ngày' }}
                    </span>
                  </td>
                  <td class="text-end small text-muted">{{ formatDate(item.NgayMuon) }}</td>
                </tr>
                <tr v-if="overdue.length === 0">
                  <td colspan="4" class="text-center py-5 text-muted italic">
                    <i class="fas fa-check-circle text-success mb-2 d-block fa-2x"></i>
                    Không có độc giả vi phạm hiện tại.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MuonSachService from "@/services/muonsach.service";

export default {
  data() {
    return {
      stats: [],
      overdue: [],
    };
  },
  computed: {
    totalBorrows() {
      return this.stats.reduce((acc, item) => acc + item.count, 0);
    }
  },
  methods: {
    async retrieveData() {
      try {
        this.stats = await MuonSachService.getStats();
        this.overdue = await MuonSachService.getOverdue();
      } catch (e) { 
        console.error("Error retrieving statistics:", e);
      }
    },
    async handleExport() {
      try {
        const response = await MuonSachService.exportExcel();
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'bao_cao_muon_sach.xlsx');
        document.body.appendChild(link);
        link.click();
      } catch (e) {
        alert("Lỗi khi xuất file Excel.");
      }
    },
    formatDate(dateStr) {
      if(!dateStr) return "";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    },
    getStatusClass(status) {
      if (status === "Mất sách" || status === "Báo mất") return "badge bg-danger rounded-pill px-3";
      return "badge bg-warning text-dark rounded-pill px-3";
    }
  },
  mounted() {
    this.retrieveData();
  }
};
</script>

<style scoped>
.bg-white-20 {
  background: rgba(255, 255, 255, 0.2);
}

.bg-primary-soft { background-color: rgba(99, 102, 241, 0.1); }
.bg-danger-soft { background-color: rgba(239, 68, 68, 0.1); }

.table thead th {
  padding: 1rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table tbody td {
  padding: 1.25rem 1rem;
}

.card {
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}
</style>

