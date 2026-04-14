<template>
  <Form @submit="submitNXB" :validation-schema="nxbFormSchema">
    <div class="form-group">
      <label for="MaNXB">Mã NXB</label>
      <Field name="MaNXB" type="text" class="form-control" v-model="nxbLocal.MaNXB" />
      <ErrorMessage name="MaNXB" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="TenNXB">Tên nhà xuất bản</label>
      <Field name="TenNXB" type="text" class="form-control" v-model="nxbLocal.TenNXB" />
      <ErrorMessage name="TenNXB" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="DiaChi">Địa chỉ</label>
      <Field name="DiaChi" type="text" class="form-control" v-model="nxbLocal.DiaChi" />
      <ErrorMessage name="DiaChi" class="error-feedback" />
    </div>
    <div class="form-group">
      <button class="btn btn-primary"><i class="fas fa-save"></i> Lưu</button>
      <button v-if="nxbLocal._id" type="button" class="ml-2 btn btn-danger" @click="deleteNXB">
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
  props: { nxb: { type: Object, required: true } },
  emits: ["submit:nxb", "delete:nxb"],
  data() {
    const nxbFormSchema = yup.object().shape({
      MaNXB: yup.string().required("Mã NXB phải có giá trị."),
      TenNXB: yup.string().required("Ten NXB phải có giá trị."),
    });
    return { nxbLocal: { ...this.nxb }, nxbFormSchema };
  },
  methods: {
    submitNXB() { this.$emit("submit:nxb", this.nxbLocal); },
    deleteNXB() { this.$emit("delete:nxb", this.nxbLocal._id); },
    cancel() { this.$router.push({ name: "nhaxuatban.book" }); },
  },
};
</script>
