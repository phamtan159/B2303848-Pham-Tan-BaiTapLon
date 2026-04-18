<template>
  <div class="row">
    <div class="mt-3 col-md-12">
      <h4>Báo cáo & Thống kê <i class="fas fa-chart-line"></i></h4>
      
      <div class="mt-4">
        <h5>Top 5 sách mượn nhiều nhất</h5>
        <table class="table table-striped">
          <thead class="table-dark">
            <tr><th>Mã Sách</th><th>Tên Sách</th><th>Lượt mượn</th></tr>
          </thead>
          <tbody>
            <tr v-for="item in stats" :key="item.MaSach">
              <td>{{ item.MaSach }}</td>
              <td>{{ item.TenSach }}</td>
              <td><span class="badge bg-primary">{{ item.count }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-5">
        <h5>Danh sách độc giả vi phạm (Quá hạn >14 ngày)</h5>
        <table class="table table-hover">
          <thead class="table-danger">
            <tr><th>Mã Độc Giả</th><th>Họ Tên</th><th>SĐT</th><th>Mã Sách</th><th>Ngày mượn</th></tr>
          </thead>
          <tbody>
            <tr v-for="item in overdue" :key="item._id">
              <td>{{ item.MaDocGia }}</td>
              <td>{{ item.HoTen }}</td>
              <td>{{ item.DienThoai }}</td>
              <td>{{ item.MaSach }}</td>
              <td>{{ formatDate(item.NgayMuon) }}</td>
            </tr>
            <tr v-if="overdue.length === 0">
              <td colspan="5" class="text-center text-muted">Không có độc giả vi phạm.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-4">
        <button class="btn btn-outline-success" @click="handleExport">
          <i class="fas fa-file-excel"></i> Xuất dữ liệu Mượn trả ra Excel
        </button>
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
  methods: {
    async retrieveData() {
      try {
        this.stats = await MuonSachService.getStats();
        this.overdue = await MuonSachService.getOverdue();
      } catch (e) { 
        console.error("Error retrieving statistics:", e);
        alert("Lỗi khi tải thống kê: " + (e.response?.data?.message || e.message));
      }
    },
    async handleExport() {
        try {
            const response = await MuonSachService.exportExcel();
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'muonsach.xlsx');
            document.body.appendChild(link);
            link.click();
        } catch (e) {
            alert("Lỗi khi xuất file Excel.");
        }
    },
    formatDate(dateStr) {
      if(!dateStr) return "";
      return new Date(dateStr).toLocaleDateString("vi-VN");
    }
  },
  mounted() {
    this.retrieveData();
  }
};
</script>
