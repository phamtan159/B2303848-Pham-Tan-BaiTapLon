<template>
  <div class="form-container">
    <Form @submit="submitNXB" :validation-schema="nxbFormSchema" class="modern-form">
      <div class="row g-4">
        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Mã NXB <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-barcode text-muted"></i></span>
              <Field name="MaNXB" type="text" class="form-control border-start-0 ps-0" v-model="nxbLocal.MaNXB" placeholder="VD: NXB001" />
            </div>
            <ErrorMessage name="MaNXB" class="error-feedback" />
          </div>
        </div>

        <div class="col-md-6">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Tên nhà xuất bản <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-building text-muted"></i></span>
              <Field name="TenNXB" type="text" class="form-control border-start-0 ps-0" v-model="nxbLocal.TenNXB" placeholder="Nhập tên nhà xuất bản..." />
            </div>
            <ErrorMessage name="TenNXB" class="error-feedback" />
          </div>
        </div>

        <div class="col-12">
          <div class="form-group mb-3">
            <label class="form-label fw-bold small text-muted">Địa chỉ</label>
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0"><i class="fas fa-map-marker-alt text-muted"></i></span>
              <Field name="DiaChi" type="text" class="form-control border-start-0 ps-0" v-model="nxbLocal.DiaChi" placeholder="Nhập địa chỉ..." />
            </div>
            <ErrorMessage name="DiaChi" class="error-feedback" />
          </div>
        </div>
      </div>

      <div class="d-flex gap-2 justify-content-end mt-4 pt-4 border-top">
        <button type="button" class="btn btn-light px-4 py-2 rounded-3" @click="cancel">
          Hủy bỏ
        </button>
        <button v-if="nxbLocal._id" type="button" class="btn btn-outline-danger px-4 py-2 rounded-3" @click="deleteNXB">
          <i class="fas fa-trash me-2"></i> Xóa NXB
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

export default {
  components: { Form, Field, ErrorMessage },
  props: { nxb: { type: Object, required: true } },
  emits: ["submit:nxb", "delete:nxb"],
  data() {
    const nxbFormSchema = yup.object().shape({
      MaNXB: yup.string().required("Mã NXB phải có giá trị."),
      TenNXB: yup.string().required("Tên NXB phải có giá trị."),
      DiaChi: yup.string(),
    });
    return {
      nxbLocal: { ...this.nxb },
      nxbFormSchema,
    };
  },
  methods: {
    submitNXB() { this.$emit("submit:nxb", this.nxbLocal); },
    deleteNXB() { this.$emit("delete:nxb", this.nxbLocal._id); },
    cancel() { this.$router.push({ name: "nhaxuatban.book" }); },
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
