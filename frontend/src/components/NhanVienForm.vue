<template>
  <Form @submit="submitNhanVien" :validation-schema="nhanvienFormSchema">
    <div class="form-group">
      <label for="MSNV">MSNV</label>
      <Field name="MSNV" type="text" class="form-control" v-model="nhanvienLocal.MSNV" />
      <ErrorMessage name="MSNV" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="HoTenNV">Họ tên nhân viên</label>
      <Field name="HoTenNV" type="text" class="form-control" v-model="nhanvienLocal.HoTenNV" />
      <ErrorMessage name="HoTenNV" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="Password">Mật khẩu</label>
      <Field name="Password" type="password" class="form-control" v-model="nhanvienLocal.Password" />
      <ErrorMessage name="Password" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="ChucVu">Chức vụ</label>
      <Field name="ChucVu" type="text" class="form-control" v-model="nhanvienLocal.ChucVu" />
      <ErrorMessage name="ChucVu" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="DiaChi">Địa chỉ</label>
      <Field name="DiaChi" type="text" class="form-control" v-model="nhanvienLocal.DiaChi" />
      <ErrorMessage name="DiaChi" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="SoDienThoai">Số điện thoại</label>
      <Field name="SoDienThoai" type="text" class="form-control" v-model="nhanvienLocal.SoDienThoai" />
      <ErrorMessage name="SoDienThoai" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <Field name="email" type="email" class="form-control" v-model="nhanvienLocal.email" />
      <ErrorMessage name="email" class="error-feedback" />
    </div>
    <div class="form-group mt-3">
      <button class="btn btn-primary"><i class="fas fa-save"></i> Lưu</button>
      <button v-if="nhanvienLocal._id" type="button" class="ml-2 btn btn-danger ms-2" @click="deleteNhanVien">
        <i class="fas fa-trash"></i> Xóa
      </button>
      <button type="button" class="ml-2 btn btn-secondary ms-2" @click="cancel">Thoát</button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

export default {
  components: { Form, Field, ErrorMessage },
  props: { nhanvien: { type: Object, required: true } },
  emits: ["submit:nhanvien", "delete:nhanvien"],
  data() {
    const nhanvienFormSchema = yup.object().shape({
      MSNV: yup.string().required("MSNV phải có giá trị."),
      HoTenNV: yup.string().required("Họ tên phải có giá trị."),
      Password: yup.string().required("Mật khẩu phải có giá trị.").min(6, "Mật khẩu ít nhất 6 ký tự"),
      SoDienThoai: yup.string().matches(/^[0-9]+$/, "Số điện thoại không hợp lệ"),
      email: yup.string().email("Email không hợp lệ").required("Email phải có giá trị."),
    });
    return { nhanvienLocal: { ...this.nhanvien }, nhanvienFormSchema };
  },
  methods: {
    submitNhanVien() { this.$emit("submit:nhanvien", this.nhanvienLocal); },
    deleteNhanVien() { this.$emit("delete:nhanvien", this.nhanvienLocal._id); },
    cancel() { this.$router.push({ name: "nhanvien.book" }); },
  },
};
</script>
