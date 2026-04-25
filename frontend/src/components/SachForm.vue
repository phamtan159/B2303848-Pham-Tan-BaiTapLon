<template>
  <div class="form-container">
    <Form @submit="submitSach" :validation-schema="sachFormSchema" class="modern-form">
      <div class="row g-4">
        <!-- Main Info -->
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Mã sách <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-barcode text-muted"></i></span>
              <Field name="MaSach" type="text" class="form-control border-start-0 ps-0" v-model="sachLocal.MaSach" placeholder="VD: MS001" />
            </div>
            <ErrorMessage name="MaSach" class="error-feedback" />
          </div>
        </div>

        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Năm xuất bản <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-calendar-alt text-muted"></i></span>
              <Field name="NamXuatBan" type="number" class="form-control border-start-0 ps-0" v-model="sachLocal.NamXuatBan" placeholder="2024" />
            </div>
            <ErrorMessage name="NamXuatBan" class="error-feedback" />
          </div>
        </div>

        <div class="col-12">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Tên sách <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-book text-muted"></i></span>
              <Field name="TenSach" type="text" class="form-control border-start-0 ps-0" v-model="sachLocal.TenSach" placeholder="Nhập tên sách..." />
            </div>
            <ErrorMessage name="TenSach" class="error-feedback" />
          </div>
        </div>

        <div class="col-12">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Link hình ảnh</label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-image text-muted"></i></span>
              <Field name="HinhAnh" type="text" class="form-control border-start-0 ps-0" v-model="sachLocal.HinhAnh" placeholder="Dán link hình ảnh tại đây..." />
            </div>
            <div v-if="sachLocal.HinhAnh" class="mt-2 text-center p-2 border rounded-3 bg-light">
              <img :src="sachLocal.HinhAnh" alt="Preview" class="img-fluid rounded-2" style="max-height: 150px;" @error="sachLocal.HinhAnh = ''" />
              <p class="small text-muted mt-1 mb-0">Xem trước hình ảnh</p>
            </div>
          </div>
        </div>

        <div class="col-12">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Tác giả</label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-user-edit text-muted"></i></span>
              <Field name="NguonGoc" type="text" class="form-control border-start-0 ps-0" v-model="sachLocal.NguonGoc" placeholder="Nhập tên tác giả..." />
            </div>
            <ErrorMessage name="NguonGoc" class="error-feedback" />
          </div>
        </div>

        <div class="col-12">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Nhà xuất bản <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-building text-muted"></i></span>
              <Field name="MaNXB" as="select" class="form-select border-start-0 ps-0" v-model="sachLocal.MaNXB">
                <option value="" disabled>-- Chọn nhà xuất bản --</option>
                <option v-for="nxb in nxbs" :key="nxb.MaNXB" :value="nxb.MaNXB">
                  {{ nxb.TenNXB }} ({{ nxb.MaNXB }})
                </option>
              </Field>
            </div>
            <ErrorMessage name="MaNXB" class="error-feedback" />
          </div>
        </div>

        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Đơn giá (VNĐ) <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-tag text-muted"></i></span>
              <Field name="DonGia" type="number" class="form-control border-start-0 ps-0" v-model="sachLocal.DonGia" placeholder="0" />
            </div>
            <ErrorMessage name="DonGia" class="error-feedback" />
          </div>
        </div>

        <div class="col-md-6">
          <div class="form-group mb-4">
            <label class="form-label fw-bold small text-muted">Số quyển hiện có <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-layer-group text-muted"></i></span>
              <Field name="SoQuyen" type="number" class="form-control border-start-0 ps-0" v-model="sachLocal.SoQuyen" placeholder="0" />
            </div>
            <ErrorMessage name="SoQuyen" class="error-feedback" />
          </div>
        </div>
      </div>

      <div class="d-flex gap-2 justify-content-end mt-4 pt-4 border-top">
        <button type="button" class="btn btn-light px-4 py-2 rounded-3" @click="cancel">
          Hủy bỏ
        </button>
        <button v-if="sachLocal._id" type="button" class="btn btn-outline-danger px-4 py-2 rounded-3" @click="deleteSach">
          <i class="fas fa-trash me-2"></i> Xóa sách
        </button>
        <button class="btn btn-primary px-5 py-2 rounded-3 shadow-sm">
          <i class="fas fa-save me-2"></i> Lưu thông tin
        </button>
      </div>
    </Form>
  </div>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import NhaXuatBanService from "@/services/nhaxuatban.service";

export default {
  components: { Form, Field, ErrorMessage },
  props: { sach: { type: Object, required: true } },
  emits: ["submit:sach", "delete:sach"],
  data() {
    const sachFormSchema = yup.object().shape({
      MaSach: yup.string().required("Mã sách phải có giá trị."),
      TenSach: yup.string().required("Tên sách phải có giá trị."),
      DonGia: yup.number().required("Đơn giá phải có giá trị.").min(0, "Giá không thể âm."),
      SoQuyen: yup.number().required("Số quyển phải có giá trị.").min(0, "Số lượng không thể âm."),
      NamXuatBan: yup.number().required("Năm XB phải có giá trị.").min(1000, "Năm không hợp lệ.").max(new Date().getFullYear(), "Năm không hợp lệ."),
      MaNXB: yup.string().required("Nhà xuất bản phải được chọn."),
    });
    return {
      sachLocal: { ...this.sach },
      nxbs: [],
      sachFormSchema,
    };
  },
  methods: {
    submitSach() { this.$emit("submit:sach", this.sachLocal); },
    deleteSach() { this.$emit("delete:sach", this.sachLocal._id); },
    cancel() { this.$router.push({ name: "sach.book" }); },
    async retrieveNXBs() {
      try {
        const response = await NhaXuatBanService.getAll();
        this.nxbs = response.documents || response;
      } catch (error) {
        console.log(error);
      }
    },
  },
  created() {
    this.retrieveNXBs();
  },
};
</script>

<style scoped>
.form-container {
  max-width: 800px;
}

.error-feedback {
  color: #dc3545;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  display: block;
}

.form-control:focus {
  border-color: var(--primary);
  box-shadow: none;
}

.input-group-text {
  font-size: 0.9rem;
}
</style>
