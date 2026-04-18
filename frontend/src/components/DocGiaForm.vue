<template>
  <Form @submit="submitDocGia" :validation-schema="docGiaFormSchema">
    <div class="form-group">
      <label for="MaDocGia">Mã độc giả</label>
      <Field name="MaDocGia" type="text" class="form-control" v-model="docGiaLocal.MaDocGia" />
      <ErrorMessage name="MaDocGia" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="HoLot">Họ lót</label>
      <Field name="HoLot" type="text" class="form-control" v-model="docGiaLocal.HoLot" />
      <ErrorMessage name="HoLot" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="Ten">Tên</label>
      <Field name="Ten" type="text" class="form-control" v-model="docGiaLocal.Ten" />
      <ErrorMessage name="Ten" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="NgaySinh">Ngày sinh</label>
      <Field name="NgaySinh" type="date" class="form-control" v-model="docGiaLocal.NgaySinh" />
      <ErrorMessage name="NgaySinh" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="Phai">Phái</label>
      <Field name="Phai" as="select" class="form-control" v-model="docGiaLocal.Phai">
        <option value="Nam">Nam</option>
        <option value="Nữ">Nữ</option>
      </Field>
      <ErrorMessage name="Phai" class="error-feedback" />
    </div>
     <div class="form-group">
      <label for="DiaChi">Địa chỉ</label>
      <Field name="DiaChi" type="text" class="form-control" v-model="docGiaLocal.DiaChi" />
      <ErrorMessage name="DiaChi" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="DienThoai">Điện thoại</label>
      <Field name="DienThoai" type="tel" class="form-control" v-model="docGiaLocal.DienThoai" />
      <ErrorMessage name="DienThoai" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="email">Email</label>
      <Field name="email" type="email" class="form-control" v-model="docGiaLocal.email" />
      <ErrorMessage name="email" class="error-feedback" />
    </div>

    <div class="form-group">
      <label for="Password">{{ isEditing ? 'Mật khẩu (để thay đổi)' : 'Mật khẩu (để đăng nhập)' }}</label>
      <Field name="Password" type="password" class="form-control" v-model="docGiaLocal.Password" />
      <ErrorMessage name="Password" class="error-feedback" />
    </div>

    <div class="form-group">
      <button class="btn btn-primary"><i class="fas fa-save"></i> Lưu</button>
      <button v-if="docGiaLocal._id" type="button" class="ml-2 btn btn-danger" @click="deleteDocGia">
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
  props: { docgia: { type: Object, required: true }, isEditing: { type: Boolean, default: false } },
  emits: ["submit:docgia", "delete:docgia"],
  data() {
    const docGiaFormSchema = yup.object().shape({
      MaDocGia: yup.string().required("Mã độc giả phải có giá trị."),
      HoLot: yup.string().required("Họ lót phải có giá trị."),
      Ten: yup.string().required("Tên phải có giá trị."),
      NgaySinh: yup.string().required("Ngày sinh phải có giá trị."),
      DienThoai: yup.string().matches(/((09|03|07|08|05)+([0-9]{8})\b)/g, "Số điện thoại không hợp lệ.").notRequired(),
      email: yup.string().email("Email không hợp lệ.").notRequired(),
      Password: this.isEditing ? yup.string().notRequired() : yup.string(),
    });
    const docGiaLocal = { ...this.docgia };
    if (!docGiaLocal.email && docGiaLocal.Email) {
      docGiaLocal.email = docGiaLocal.Email;
    }
    return { docGiaLocal, docGiaFormSchema };
  },
  methods: {
    submitDocGia() { this.$emit("submit:docgia", this.docGiaLocal); },
    deleteDocGia() { this.$emit("delete:docgia", this.docGiaLocal._id); },
    cancel() { this.$router.push({ name: "docgia.book" }); },
  },
};
</script>
