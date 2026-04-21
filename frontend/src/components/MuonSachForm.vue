<template>
  <Form @submit="submitMuonSach" :validation-schema="muonsachFormSchema">
    <div class="form-group mb-2">
      <label for="MaDocGia">Mã Độc giả</label>
      <Field name="MaDocGia" type="text" class="form-control" v-model="muonsachLocal.MaDocGia" :readonly="isEdit" />
      <ErrorMessage name="MaDocGia" class="error-feedback text-danger" />
    </div>
    <div class="form-group mb-2">
      <label for="MaSach">Mã Sách</label>
      <Field name="MaSach" type="text" class="form-control" v-model="muonsachLocal.MaSach" :readonly="isEdit" />
      <ErrorMessage name="MaSach" class="error-feedback text-danger" />
    </div>
    <div class="form-group mb-2">
      <label for="NgayMuon">Ngày Mượn</label>
      <Field name="NgayMuon" type="date" class="form-control" v-model="muonsachLocal.NgayMuon" :readonly="isEdit" />
      <ErrorMessage name="NgayMuon" class="error-feedback text-danger" />
    </div>
    <div class="form-group mb-2" v-if="isEdit">
      <label for="NgayTra">Ngày Trả</label>
      <Field name="NgayTra" type="date" class="form-control" v-model="muonsachLocal.NgayTra" />
      <ErrorMessage name="NgayTra" class="error-feedback text-danger" />
    </div>
    <div class="form-group mb-2">
      <label for="TrangThai">Trạng thái</label>
      <Field name="TrangThai" as="select" class="form-control" v-model="muonsachLocal.TrangThai">
        <option value="Chờ xác nhận">Chờ xác nhận</option>
        <option value="Đã mượn">Đã mượn</option>
        <option value="Đã trả">Đã trả</option>
        <option value="Trễ hạn">Trễ hạn</option>
        <option value="Đã hủy">Đã hủy</option>
        <option value="Báo mất">Báo mất</option>
        <option value="Mất sách">Mất sách</option>
      </Field>
      <ErrorMessage name="TrangThai" class="error-feedback text-danger" />
    </div>
    <div class="form-group mt-3">
      <button class="btn btn-primary"><i class="fas fa-save"></i> Lưu</button>
      <button v-if="isEdit" type="button" class="ml-2 btn btn-danger ms-2" @click="deleteMuonSach">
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
  props: { muonsach: { type: Object, required: true }, isEdit: { type: Boolean, default: false } },
  emits: ["submit:muonsach", "delete:muonsach"],
  data() {
    const muonsachFormSchema = yup.object().shape({
      MaDocGia: yup.string().required("Vui lòng nhập Mã Độc Giả."),
      MaSach: yup.string().required("Vui lòng nhập Mã Sách."),
      NgayMuon: yup.date().required("Vui lòng chọn Ngày Mượn."),
      NgayTra: yup.date()
        .when('TrangThai', {
          is: 'Đã trả',
          then: yup.date().required("Vui lòng chọn Ngày Trả khi trạng thái là Đã trả.")
        })
        .min(yup.ref('NgayMuon'), "Ngày trả không được trước ngày mượn.")
        .nullable(),
      TrangThai: yup.string().required("Vui lòng chọn Trạng thái."),
    });
    return { muonsachLocal: { ...this.muonsach }, muonsachFormSchema };
  },
  methods: {
    submitMuonSach() { this.$emit("submit:muonsach", this.muonsachLocal); },
    deleteMuonSach() { this.$emit("delete:muonsach", this.muonsachLocal._id); },
    cancel() { this.$router.push({ name: "muonsach.book" }); },
  },
  mounted() {
    if(!this.isEdit && !this.muonsachLocal.NgayMuon) {
      this.muonsachLocal.NgayMuon = new Date().toISOString().slice(0, 10);
    }
  }
};
</script>
