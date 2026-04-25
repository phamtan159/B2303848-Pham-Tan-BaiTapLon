<template>
  <div class="page-container p-4">
    <div class="header-section d-flex justify-content-between align-items-center mb-4">
      <div>
        <h2 class="fw-bold mb-1"><i class="fas fa-building text-primary me-2"></i>Quản lý Nhà Xuất Bản</h2>
        <p class="text-muted small mb-0">Danh sách các nhà xuất bản trong hệ thống</p>
      </div>
      <div class="action-buttons d-flex gap-2">
        <button class="btn btn-light border" @click="refreshList">
          <i class="fas fa-sync-alt me-2"></i>Làm mới
        </button>
        <button class="btn btn-primary shadow-sm" @click="goToAddNXB">
          <i class="fas fa-plus me-2"></i>Thêm NXB
        </button>
      </div>
    </div>

    <div class="search-section glass p-3 rounded-4 mb-4 border">
      <div class="row align-items-center">
        <div class="col-md-8">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0"><i class="fas fa-search text-muted"></i></span>
            <input 
              type="text" 
              class="form-control border-start-0 ps-0" 
              v-model="searchText" 
              placeholder="Tìm theo mã, tên hoặc địa chỉ..."
              @keyup.enter="refreshList"
            />
          </div>
        </div>
        <div class="col-md-4">
          <div class="text-end text-muted small">
            Đang hiển thị {{ filteredNXBsCount }} nhà xuất bản
          </div>
        </div>
      </div>
    </div>

    <div class="table-responsive glass rounded-4 border overflow-hidden">
      <table class="table table-hover mb-0">
        <thead class="bg-light">
          <tr>
            <th class="ps-4 py-3 text-muted small fw-bold">STT</th>
            <th class="py-3 text-muted small fw-bold">MÃ NXB</th>
            <th class="py-3 text-muted small fw-bold">TÊN NHÀ XUẤT BẢN</th>
            <th class="py-3 text-muted small fw-bold">ĐỊA CHỈ</th>
            <th class="pe-4 py-3 text-muted small fw-bold text-end">THAO TÁC</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(nxb, index) in filteredNXBs" :key="nxb._id" class="align-middle">
            <td class="ps-4 py-3">{{ index + 1 }}</td>
            <td class="py-3"><span class="badge bg-light text-dark border">{{ nxb.MaNXB }}</span></td>
            <td class="py-3 fw-medium">{{ nxb.TenNXB }}</td>
            <td class="py-3">{{ nxb.DiaChi || '---' }}</td>
            <td class="pe-4 py-3 text-end">
              <button class="btn btn-sm btn-icon btn-light border me-2" @click="goToEditNXB(nxb._id)">
                <i class="fas fa-edit text-primary"></i>
              </button>
              <button class="btn btn-sm btn-icon btn-light border" @click="removeNXB(nxb._id)">
                <i class="fas fa-trash text-danger"></i>
              </button>
            </td>
          </tr>
          <tr v-if="filteredNXBsCount === 0">
            <td colspan="5" class="text-center py-5">
              <div class="empty-state">
                <i class="fas fa-folder-open fa-3x text-muted mb-3"></i>
                <p class="text-muted">Không tìm thấy nhà xuất bản nào.</p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import NhaXuatBanService from "@/services/nhaxuatban.service";

export default {
  data() {
    return {
      nxbs: [],
      searchText: "",
    };
  },
  computed: {
    nxbStrings() {
      return this.nxbs.map((nxb) => {
        const { MaNXB, TenNXB, DiaChi } = nxb;
        return [MaNXB, TenNXB, DiaChi].join(" ").toLowerCase();
      });
    },
    filteredNXBs() {
      if (!this.searchText) return this.nxbs;
      return this.nxbs.filter((_nxb, index) =>
        this.nxbStrings[index].includes(this.searchText.toLowerCase())
      );
    },
    filteredNXBsCount() {
      return this.filteredNXBs.length;
    },
  },
  methods: {
    async retrieveNXBs() {
      try {
        const response = await NhaXuatBanService.getAll();
        this.nxbs = response.documents || response;
      } catch (error) {
        console.log(error);
      }
    },
    refreshList() {
      this.retrieveNXBs();
    },
    goToAddNXB() {
      this.$router.push({ name: "nhaxuatban.add" });
    },
    goToEditNXB(id) {
      this.$router.push({ name: "nhaxuatban.edit", params: { id } });
    },
    async removeNXB(id) {
      if (confirm("Bạn có chắc chắn muốn xóa nhà xuất bản này?")) {
        try {
          await NhaXuatBanService.delete(id);
          this.refreshList();
        } catch (error) {
          console.log(error);
        }
      }
    },
  },
  mounted() {
    this.refreshList();
  },
};
</script>

<style scoped>
.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.table th {
  letter-spacing: 0.5px;
}

.table tbody tr {
  transition: all 0.2s;
}

.table tbody tr:hover {
  background-color: rgba(99, 102, 241, 0.03);
}
</style>
