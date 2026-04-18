<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-8 shadow p-4 rounded bg-white">
        <h3 class="text-center mb-4">Đăng ký Mượn Sách <i class="fas fa-book-reader"></i></h3>
        
        <!-- Bước 1: Yêu cầu đăng nhập nếu chưa có -->
        <div v-if="step === 1" class="text-center">
          <div v-if="!loggedInUser">
            <div class="alert alert-warning">
              <h5>Bạn cần đăng nhập để mượn sách</h5>
              <p>Vui lòng đăng nhập bằng tài khoản độc giả để tiếp tục.</p>
            </div>
            <router-link :to="{ name: 'docgia.login' }" class="btn btn-primary">
              Đi đến trang Đăng nhập
            </router-link>
          </div>
          <div v-else>
            <h5>Xác nhận thông tin người mượn</h5>
            <p>Chào <b>{{ loggedInUser.HoLot }} {{ loggedInUser.Ten }}</b> ({{ loggedInUser.email }})</p>
            <button @click="step = 3" class="btn btn-primary mt-3">Tiếp tục bước mượn sách</button>
          </div>
        </div>

        <div v-if="step === 2">
          <h5>Bước 2: Xác thực OTP</h5>
          <p>Mã OTP đã được gửi đến email: <b>{{ form.email }}</b></p>
          <div class="mb-3">
            <label class="form-label">Mã OTP (6 chữ số)</label>
            <input type="text" v-model="otp" class="form-control text-center fs-4" maxlength="6" required />
          </div>
          <div class="text-center">
            <button @click="verifyOTP" class="btn btn-success" :disabled="loading">Xác nhận</button>
            <button @click="step = 1" class="btn btn-link text-secondary">Quay lại</button>
          </div>
        </div>

        <div v-if="step === 3">
          <h5>Hoàn tất đơn mượn</h5>
          <div class="card p-3 mb-3 bg-light">
            <p>Sách đang chọn: <b>{{ sachName || 'Đang tải...' }}</b></p>
            <p>Ngày mượn: <b>{{ new Date().toLocaleDateString('vi-VN') }}</b></p>
            
            <div class="mb-3">
              <label class="form-label text-primary font-weight-bold">Ngày bạn sẽ trả sách <span class="text-danger">*</span></label>
              <input type="date" v-model="form.NgayTra" class="form-control" :min="minDate" required @change="validateNgayTra" />
              <small v-if="ngayTraError" class="text-danger">{{ ngayTraError }}</small>
              <small v-else class="text-muted">Vui lòng nêu rõ ngày bạn dự kiến sẽ trả sách (phải sau ngày hôm nay).</small>
            </div>
          </div>
          
          <div class="text-center">
            <button @click="confirmBorrow" class="btn btn-success btn-lg" :disabled="loading || !form.NgayTra || !!ngayTraError">
              Xác nhận mượn sách
            </button>
            <button v-if="!loggedInUser" @click="step = 1" class="btn btn-link">Quay lại</button>
          </div>
        </div>

        <div v-if="step === 4" class="text-center">
          <div class="alert alert-success">
            <h4>Đăng ký thành công! <i class="fas fa-check-circle"></i></h4>
            <p>Đơn mượn của bạn đang ở trạng thái <b>Chờ xác nhận</b>.</p>
            <p>Vui lòng kiểm tra email thường xuyên để nhận thông báo.</p>
          </div>
          <router-link to="/sach" class="btn btn-primary">Quay về danh mục sách</router-link>
        </div>

        <div v-if="message" class="alert mt-3" :class="isError ? 'alert-danger' : 'alert-info'">
          {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DocGiaService from "@/services/docgia.service";
import AuthService from "@/services/auth.service";
import MuonSachService from "@/services/muonsach.service";
import SachService from "@/services/sach.service";

export default {
  data() {
    // minDate = ngày mai (ngày trả phải sau ngày hôm nay)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDateStr = tomorrow.toISOString().slice(0, 10);

    return {
      step: 1,
      isNewUser: false,
      form: {
        email: "",
        HoLot: "",
        Ten: "",
        DienThoai: "",
        MaDocGia: "",
        NgayTra: "",
      },
      loggedInUser: null,
      minDate: minDateStr,
      ngayTraError: "",
      otp: "",
      sachId: this.$route.query.MaSach,
      sachName: "",
      loading: false,
      message: "",
      isError: false,
    };
  },
  methods: {
    async checkDocGia() {
      this.loading = true;
      this.message = "";
      try {
        // Kiểm tra xem độc giả đã tồn tại chưa qua email
        const response = await DocGiaService.getAll({ email: this.form.email });
        if (response.documents.length > 0) {
          const user = response.documents[0];
          // Đảm bảo mapping đúng các trường từ DB
          this.form = { 
            ...user,
            email: user.email || user.Email 
          };
          this.isNewUser = false;
          this.step = 3; // Chuyển thẳng tới bước 3 nếu đã có tài khoản
        } else {
          this.isNewUser = true;
          // Gửi OTP cho người dùng mới
          await AuthService.sendOTP(this.form.email);
          this.step = 2;
          this.message = "Vui lòng kiểm tra email để lấy mã OTP.";
          this.isError = false;
        }
      } catch (e) {
        this.message = "Có lỗi xảy ra khi kiểm tra thông tin.";
        this.isError = true;
      } finally {
        this.loading = false;
      }
    },
    async verifyOTP() {
      this.loading = true;
      try {
        await AuthService.verifyOTP(this.form.email, this.otp);
        // Tạo độc giả mới sau khi verify thành công
        this.form.MaDocGia = "DG" + Math.random().toString(36).substr(2, 6).toUpperCase();
        console.log("Creating new reader:", this.form);
        const readerResult = await DocGiaService.create(this.form);
        console.log("Reader created successfully:", readerResult);
        this.step = 3;
        this.message = "Xác thực thành công!";
        this.isError = false;
      } catch (e) {
        console.log("Error creating reader:", e);
        this.message = "Mã OTP không chính xác hoặc đã hết hạn.";
        this.isError = true;
      } finally {
        this.loading = false;
      }
    },
    validateNgayTra() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(this.form.NgayTra);
      if (!this.form.NgayTra || selectedDate <= today) {
        this.ngayTraError = "Ngày trả sách phải sau ngày hôm nay!";
      } else {
        this.ngayTraError = "";
      }
    },
    async confirmBorrow() {
      // Validate ngày trả trước khi gửi
      this.validateNgayTra();
      if (this.ngayTraError) {
        this.message = this.ngayTraError;
        this.isError = true;
        return;
      }

      this.loading = true;
      try {
        // Kiểm tra sách có tồn tại không
        if (!this.sachId || !this.sachName) {
          throw new Error("Thông tin sách không hợp lệ. Vui lòng quay lại trang sách và thử lại.");
        }

        const data = {
          MaDocGia: this.form.MaDocGia,
          MaSach: this.sachId,
          NgayMuon: new Date().toISOString().slice(0, 10),
          NgayTra: this.form.NgayTra,
          TrangThai: "Chờ xác nhận"
        };
        console.log("Creating borrow record:", data);
        const result = await MuonSachService.create(data);
        console.log("Borrow record created successfully:", result);
        this.step = 4;
      } catch (e) {
        console.log("Error creating borrow record:", e);
        this.message = "Không thể tạo đơn mượn. " + (e.response?.data?.message || e.message);
        this.isError = true;
      } finally {
        this.loading = false;
      }
    },
    async getSachInfo() {
      try {
        const response = await SachService.getAll({ MaSach: this.sachId });
        if (response.documents.length > 0) {
          this.sachName = response.documents[0].TenSach;
        }
      } catch (e) { console.log(e); }
    }
  },
  mounted() {
    // Kiểm tra đăng nhập
    const loginResponse = JSON.parse(localStorage.getItem("user"));
    if (loginResponse && loginResponse.user && (loginResponse.role === "reader" || loginResponse.user.role === "DocGia")) {
      const user = loginResponse.user;
      this.loggedInUser = user;
      this.form = {
        ...this.form,
        MaDocGia: user.MaDocGia,
        email: user.email || user.Email,
        HoLot: user.HoLot,
        Ten: user.Ten
      };
      this.step = 3; // Nhảy thẳng đến bước xác nhận mượn
    }

    if (!this.sachId) {
      this.$router.push("/sach");
    } else {
      this.getSachInfo();
    }
  }
};
</script>
