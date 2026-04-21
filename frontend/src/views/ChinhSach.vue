<template>
  <div class="row">
    <div class="mt-3 col-md-12">
      <h4>Quản lý Chính sách <i class="fas fa-file-contract"></i></h4>
      <p class="text-muted">Quản lý các chính sách của thư viện (ví dụ: Chính sách mất sách, trễ hạn...)</p>

      <div class="card p-3 mb-4 shadow-sm">
        <h5 v-if="editingId">Cập nhật chính sách: {{ form.TenChinhSach }}</h5>
        <h5 v-else>Thêm chính sách mới</h5>
        <form @submit.prevent="saveChinhSach">
          <div class="row">
            <div class="col-md-4 mb-3">
              <label>Loại chính sách *</label>
              <select v-model="form.LoaiChinhSach" class="form-control" required :disabled="!!editingId">
                <option value="mat-sach">Mất sách</option>
                <option value="tre-han">Trễ hạn</option>
                <option value="khac">Khác</option>
              </select>
            </div>
            <div class="col-md-8 mb-3">
              <label>Tên chính sách *</label>
              <input type="text" v-model="form.TenChinhSach" class="form-control" required />
            </div>
            <div class="col-md-12 mb-3">
              <label>Nội dung chi tiết *</label>
              <textarea v-model="form.NoiDung" class="form-control" rows="3" required></textarea>
            </div>
            <div class="col-md-6 mb-3">
              <label>Mức phạt (nếu có)</label>
              <input type="text" v-model="form.MucPhat" class="form-control" placeholder="VD: 200% giá trị sách" />
            </div>
            <div class="col-md-6 mb-3">
              <label>Ghi chú</label>
              <input type="text" v-model="form.GhiChu" class="form-control" />
            </div>
          </div>
          <div class="text-end">
            <button type="button" v-if="editingId" @click="resetForm" class="btn btn-secondary me-2">Hủy</button>
            <button type="submit" class="btn btn-success"><i class="fas fa-save"></i> Lưu chính sách</button>
          </div>
        </form>
      </div>

      <h5>Danh sách các chính sách</h5>
      <div class="table-responsive">
        <table class="table table-bordered table-hover bg-white shadow-sm">
          <thead class="table-dark">
            <tr>
              <th>Loại</th>
              <th>Tên chính sách</th>
              <th>Nội dung</th>
              <th>Mức phạt</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cs in chinhsachs" :key="cs._id">
              <td>
                <span class="badge bg-info text-dark">{{ getLoaiLabel(cs.LoaiChinhSach) }}</span>
              </td>
              <td class="font-weight-bold">{{ cs.TenChinhSach }}</td>
              <td style="white-space: pre-wrap;">{{ cs.NoiDung }}</td>
              <td class="text-danger">{{ cs.MucPhat || 'Không có' }}</td>
              <td>
                <button class="btn btn-sm btn-warning me-1" @click="editChinhSach(cs)">
                  <i class="fas fa-edit"></i> Sửa
                </button>
                <button class="btn btn-sm btn-danger" @click="deleteChinhSach(cs._id)">
                  <i class="fas fa-trash"></i> Xóa
                </button>
              </td>
            </tr>
            <tr v-if="chinhsachs.length === 0">
              <td colspan="5" class="text-center">Chưa có chính sách nào được thiết lập.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import ChinhSachService from "@/services/chinhsach.service";

export default {
  data() {
    return {
      chinhsachs: [],
      editingId: null,
      form: {
        LoaiChinhSach: "mat-sach",
        TenChinhSach: "Chính sách đền bù khi mất sách",
        NoiDung: "",
        MucPhat: "",
        GhiChu: ""
      }
    };
  },
  methods: {
    async retrieveChinhSachs() {
      try {
        const response = await ChinhSachService.getAll();
        this.chinhsachs = response.documents || response;
      } catch (error) {
        console.log(error);
        alert("Lỗi khi tải danh sách chính sách");
      }
    },
    getLoaiLabel(loai) {
      const map = {
        'mat-sach': 'Mất sách',
        'tre-han': 'Trễ hạn',
        'khac': 'Khác'
      };
      return map[loai] || loai;
    },
    editChinhSach(cs) {
      this.editingId = cs._id;
      this.form = { ...cs };
    },
    resetForm() {
      this.editingId = null;
      this.form = {
        LoaiChinhSach: "mat-sach",
        TenChinhSach: "Chính sách đền bù khi mất sách",
        NoiDung: "",
        MucPhat: "",
        GhiChu: ""
      };
    },
    async saveChinhSach() {
      try {
        if (this.editingId) {
          await ChinhSachService.update(this.editingId, this.form);
          alert("Cập nhật chính sách thành công!");
        } else {
          await ChinhSachService.create(this.form);
          alert("Thêm chính sách thành công!");
        }
        this.resetForm();
        this.retrieveChinhSachs();
      } catch (error) {
        console.log(error);
        alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
      }
    },
    async deleteChinhSach(id) {
      if (!confirm("Bạn có chắc muốn xóa chính sách này?")) return;
      try {
        await ChinhSachService.delete(id);
        this.retrieveChinhSachs();
        alert("Xóa thành công!");
      } catch (error) {
        console.log(error);
        alert("Lỗi khi xóa chính sách.");
      }
    }
  },
  mounted() {
    this.retrieveChinhSachs();
  }
};
</script>
