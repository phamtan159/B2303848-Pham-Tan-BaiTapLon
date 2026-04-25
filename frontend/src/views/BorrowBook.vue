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
          <h5 class="fw-bold mb-4">Hoàn tất đơn mượn</h5>
          <div class="card p-4 mb-4 border-0 shadow-sm bg-white rounded-4">
            <div class="d-flex align-items-center gap-4">
              <div class="book-preview-wrapper shadow-sm rounded-3 overflow-hidden bg-light">
                <img v-if="sachImage" :src="sachImage" :alt="sachName" class="book-preview-img" />
                <div v-else class="h-100 d-flex align-items-center justify-content-center text-primary">
                  <i class="fas fa-book fa-2x"></i>
                </div>
              </div>
              <div>
                <span class="badge bg-primary-soft text-primary mb-2">Sách đang chọn</span>
                <h4 class="mb-1 fw-bold text-dark">{{ sachName || 'Đang tải...' }}</h4>
                <p class="mb-0 text-muted small"><i class="fas fa-calendar-alt me-1"></i> Ngày mượn: <b>{{ new Date().toLocaleDateString('vi-VN') }}</b></p>
              </div>
            </div>
            
            <hr class="my-4 opacity-10">

            <div class="mb-3">
              <label class="form-label fw-bold text-dark mb-3">Ngày bạn sẽ trả sách <span class="text-danger">*</span></label>
              <div class="input-group input-group-lg">
                <span class="input-group-text bg-white border-end-0 text-muted"><i class="fas fa-calendar-check"></i></span>
                <input type="date" v-model="form.NgayTra" class="form-control border-start-0 ps-0" :min="minDate" required @change="validateNgayTra" />
              </div>
              <div v-if="ngayTraError" class="mt-2 text-danger small d-flex align-items-center">
                <i class="fas fa-exclamation-circle me-1"></i> {{ ngayTraError }}
              </div>
              <div v-else class="mt-2 text-muted small">
                Chọn ngày bạn dự kiến sẽ trả sách (phải sau ngày hôm nay).
              </div>
            </div>
          </div>
          
          <div class="text-center mt-4">
            <button @click="confirmBorrow" class="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow-sm" :disabled="loading || !form.NgayTra || !!ngayTraError">
              <i class="fas fa-check-circle me-2"></i> Xác nhận mượn sách
            </button>
            <div class="mt-3">
              <button v-if="!loggedInUser" @click="step = 1" class="btn btn-link text-muted text-decoration-none">
                <i class="fas fa-arrow-left me-1"></i> Quay lại
              </button>
            </div>
          </div>
        </div>

        <div v-if="step === 4" class="text-center py-5">
          <div class="mb-4">
            <div class="success-icon bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-4">
              <i class="fas fa-check fa-3x"></i>
            </div>
            <h2 class="fw-bold">Đăng ký thành công!</h2>
            <p class="text-muted lead">Đơn mượn của bạn đang ở trạng thái <b>Chờ xác nhận</b>.</p>
          </div>
          
          <div class="card bg-light border-0 rounded-4 p-4 mb-4">
            <p class="mb-0 text-secondary">Chúng tôi đã nhận được yêu cầu mượn sách của bạn. Vui lòng kiểm tra email thường xuyên để nhận thông báo mới nhất từ thư viện.</p>
          </div>

          <router-link to="/sach" class="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow-sm">
            Quay về danh mục sách
          </router-link>
        </div>

        <div v-if="message" class="alert mt-4 border-0 rounded-3 shadow-sm" :class="isError ? 'alert-danger' : 'alert-info'">
          <i class="fas" :class="isError ? 'fa-exclamation-triangle' : 'fa-info-circle'"></i> {{ message }}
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
      sachImage: "",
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
          this.sachImage = response.documents[0].HinhAnh;
        }
      } catch (e) { console.log(e); }
    }
  },
  mounted() {
    // Kiểm tra đăng nhập
    const loginResponse = JSON.parse(localStorage.getItem("user"));
    if (loginResponse && loginResponse.MaDocGia) {
      this.loggedInUser = loginResponse;
      this.form = {
        ...this.form,
        MaDocGia: loginResponse.MaDocGia,
        email: loginResponse.email,
        HoLot: loginResponse.HoLot,
        Ten: loginResponse.Ten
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

<style scoped>
.book-preview-wrapper {
  width: 80px;
  height: 110px;
  flex-shrink: 0;
}

.book-preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-primary-soft {
  background-color: rgba(99, 102, 241, 0.1);
}

.success-icon {
  width: 100px;
  height: 100px;
  box-shadow: 0 10px 25px rgba(25, 135, 84, 0.3);
}

.opacity-10 {
  opacity: 0.1;
}

.shadow-lg-soft {
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
}

.form-control:focus {
  border-color: var(--primary);
  box-shadow: none;
}
</style>

