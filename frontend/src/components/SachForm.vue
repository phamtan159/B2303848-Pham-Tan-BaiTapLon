<template>
  <Form @submit="submitSach" :validation-schema="sachFormSchema">
    <div class="form-group">
      <label for="MaSach">Mã sách</label>
      <Field name="MaSach" type="text" class="form-control" v-model="sachLocal.MaSach" />
      <ErrorMessage name="MaSach" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="TenSach">Tên sách</label>
      <Field name="TenSach" type="text" class="form-control" v-model="sachLocal.TenSach" />
      <ErrorMessage name="TenSach" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="DonGia">Đơn giá</label>
      <Field name="DonGia" type="number" class="form-control" v-model="sachLocal.DonGia" />
      <ErrorMessage name="DonGia" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="SoQuyen">Số quyển</label>
      <Field name="SoQuyen" type="number" class="form-control" v-model="sachLocal.SoQuyen" />
      <ErrorMessage name="SoQuyen" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="NamXuatBan">Năm xuất bản</label>
      <Field name="NamXuatBan" type="number" class="form-control" v-model="sachLocal.NamXuatBan" />
      <ErrorMessage name="NamXuatBan" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="MaNXB">Mã NXB</label>
      <Field name="MaNXB" type="text" class="form-control" v-model="sachLocal.MaNXB" />
      <ErrorMessage name="MaNXB" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="NguonGoc">Tác giả</label>
      <Field name="NguonGoc" type="text" class="form-control" v-model="sachLocal.NguonGoc" />
      <ErrorMessage name="NguonGoc" class="error-feedback" />
    </div>

    <div class="form-group">
      <button class="btn btn-primary"><i class="fas fa-save"></i> Lưu</button>
      <button v-if="sachLocal._id" type="button" class="ml-2 btn btn-danger" @click="deleteSach">
        <i class="fas fa-trash"></i> Xóa
      </button>
      <button type="button" class="ml-2 btn btn-secondary" @click="cancel">Thoát</button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

export default {
  components: { Form, Field, ErrorMessage },
  props: { sach: { type: Object, required: true } },
  emits: ["submit:sach", "delete:sach"],
  data() {
    const sachFormSchema = yup.object().shape({
      MaSach: yup.string().required("Mã sách phải có giá trị."),
      TenSach: yup.string().required("Tên sách phải có giá trị."),
      DonGia: yup.number().required("Đơn giá phải có giá trị."),
      SoQuyen: yup.number().required("Số quyển phải có giá trị."),
      NamXuatBan: yup.number().required("Năm XB phải có giá trị."),
      MaNXB: yup.string().required("Mã NXB phải có giá trị."),
    });
    return {
      sachLocal: { ...this.sach },
      sachFormSchema,
    };
  },
  methods: {
    submitSach() { this.$emit("submit:sach", this.sachLocal); },
    deleteSach() { this.$emit("delete:sach", this.sachLocal._id); },
    cancel() { this.$router.push({ name: "sach.book" }); },
  },
};
</script>

<style scoped>
.error-feedback { color: #dc3545; }
</style>
