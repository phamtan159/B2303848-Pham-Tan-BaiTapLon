<template>
  <div class="cart-page pb-5">
    <div class="row g-4">
      <!-- Left Column: Cart Items -->
      <div class="col-lg-8">
        <div class="card border-0 shadow-sm p-4 h-100">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h4 class="fw-bold mb-0"><i class="fas fa-shopping-basket text-primary me-2"></i> Giỏ mượn</h4>
            <span v-if="cartItems.length > 0" class="badge bg-light text-primary border rounded-pill px-3 py-2">
              {{ cartItems.length }} sách
            </span>
          </div>

          <!-- Empty State -->
          <div v-if="cartItems.length === 0" class="text-center py-5">
            <div class="empty-cart-icon mb-4 bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center">
              <i class="fas fa-cart-plus fa-3x text-muted opacity-50"></i>
            </div>
            <h5 class="fw-bold">Giỏ mượn đang trống</h5>
            <p class="text-muted mb-4">Bạn chưa chọn cuốn sách nào để mượn.</p>
            <router-link :to="{ name: 'sach.book' }" class="btn btn-primary px-5 py-3 rounded-4 shadow-sm">
              <i class="fas fa-search me-2"></i> Khám phá kho sách
            </router-link>
          </div>

          <!-- Cart Items List -->
          <div v-else class="cart-items-list">
            <transition-group name="list">
              <div v-for="item in cartItems" :key="item.MaSach" class="cart-item card border-0 mb-3 bg-light rounded-4 overflow-hidden">
                <div class="row g-0 align-items-center">
                  <div class="col-auto p-3">
                    <div class="item-icon overflow-hidden rounded-3 d-flex align-items-center justify-content-center bg-white shadow-sm">
                      <img v-if="item.HinhAnh" :src="item.HinhAnh" :alt="item.TenSach" class="cart-item-thumb" />
                      <i v-else class="fas fa-book text-primary"></i>
                    </div>
                  </div>
                  <div class="col p-3">
                    <h6 class="fw-bold mb-1">{{ item.TenSach }}</h6>
                    <div class="d-flex gap-3 small text-muted">
                      <span><i class="fas fa-pen-nib me-1"></i> {{ item.NguonGoc }}</span>
                      <span><i class="fas fa-building me-1"></i> {{ item.MaNXB }}</span>
                    </div>
                  </div>
                  <div class="col-auto p-3">
                    <button class="btn btn-outline-danger border-0 rounded-circle p-2" @click="removeItem(item.MaSach)" title="Xóa khỏi giỏ">
                      <i class="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
            </transition-group>

            <div class="d-flex justify-content-end mt-4 pt-4 border-top">
              <button class="btn btn-link text-danger text-decoration-none fw-bold" @click="clearAll">
                <i class="fas fa-trash me-2"></i> Xóa tất cả
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Summary & Confirmation -->
      <div class="col-lg-4">
        <div class="sticky-top" style="top: 100px;">
          <!-- Result / Success State -->
          <transition name="fade">
            <div v-if="borrowSuccess" class="card border-0 shadow-lg p-4 bg-success text-white rounded-5 mb-4 text-center">
              <i class="fas fa-check-circle fa-4x mb-3"></i>
              <h4 class="fw-bold">Thành công!</h4>
              <p class="mb-4 opacity-90">Đã gửi yêu cầu mượn cho {{ borrowedCount }} cuốn sách. Chờ quản trị viên phê duyệt.</p>
              <router-link to="/sach" class="btn btn-light text-success fw-bold w-100 py-3 rounded-4">
                Quay lại kho sách
              </router-link>
            </div>
          </transition>

          <div v-if="!borrowSuccess" class="card border-0 shadow-sm p-4 rounded-4">
            <h5 class="fw-bold mb-4">Xác nhận mượn</h5>

            <!-- User Info Section -->
            <div v-if="loggedInUser" class="user-summary p-3 bg-light rounded-4 mb-4 border">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="avatar-sm bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                  {{ loggedInUser.Ten.charAt(0) }}
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">{{ loggedInUser.HoLot }} {{ loggedInUser.Ten }}</h6>
                  <small class="text-muted">{{ loggedInUser.email }}</small>
                </div>
              </div>
              
              <div class="form-group mb-0">
                <label class="form-label small fw-bold text-primary">Ngày trả dự kiến <span class="text-danger">*</span></label>
                <div class="input-group">
                  <span class="input-group-text bg-white border-end-0"><i class="fas fa-calendar-day text-muted"></i></span>
                  <input type="date" v-model="ngayTra" class="form-control border-start-0 ps-0" :min="minDate" required @change="validateNgayTra" />
                </div>
                <small v-if="ngayTraError" class="text-danger mt-1 d-block">{{ ngayTraError }}</small>
              </div>
            </div>

            <!-- Summary Table -->
            <div class="mb-4">
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted">Tổng số lượng</span>
                <span class="fw-bold">{{ cartItems.length }} cuốn</span>
              </div>
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted">Phí mượn</span>
                <span class="fw-bold text-success">Miễn phí</span>
              </div>
              <hr/>
              <div class="d-flex justify-content-between">
                <span class="fw-bold">Tổng cộng</span>
                <span class="fw-bold text-primary">{{ cartItems.length }} sách</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div v-if="!loggedInUser" class="text-center p-3 border rounded-4 bg-light">
              <p class="small text-muted mb-3">Vui lòng đăng nhập tài khoản độc giả để mượn sách.</p>
              <router-link :to="{ name: 'docgia.login' }" class="btn btn-primary w-100 py-3 rounded-4 shadow-sm">
                Đăng nhập ngay
              </router-link>
            </div>

            <div v-else>
              <button
                @click="confirmBorrowAll"
                class="btn btn-primary btn-lg w-100 py-3 rounded-4 shadow mb-3"
                :disabled="loading || cartItems.length === 0 || !ngayTra || !!ngayTraError"
              >
                <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
                <i v-else class="fas fa-paper-plane me-2"></i>
                {{ loading ? 'Đang gửi...' : 'Gửi yêu cầu mượn' }}
              </button>
            </div>

            <!-- Progress Bar -->
            <div v-if="loading" class="mt-3">
              <div class="progress rounded-pill shadow-sm" style="height: 12px;">
                <div
                  class="progress-bar bg-primary progress-bar-striped progress-bar-animated"
                  role="progressbar"
                  :style="{ width: progressPercent + '%' }"
                ></div>
              </div>
              <p class="text-center small text-muted mt-2">Đang xử lý {{ borrowedCount }}/{{ cartItems.length }}...</p>
            </div>

            <!-- Messages -->
            <div v-if="errorMessages.length > 0" class="mt-4">
              <div class="alert alert-danger border-0 rounded-4 p-3 small mb-2" v-for="(err, i) in errorMessages" :key="i">
                <i class="fas fa-exclamation-triangle me-2"></i> {{ err }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CartService from "@/services/cart.service";
import MuonSachService from "@/services/muonsach.service";

export default {
  data() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDateStr = tomorrow.toISOString().slice(0, 10);

    return {
      cartItems: [],
      loggedInUser: null,
      ngayTra: "",
      minDate: minDateStr,
      ngayTraError: "",
      loading: false,
      borrowSuccess: false,
      borrowedCount: 0,
      errorMessages: [],
      message: "",
      isError: false,
    };
  },
  computed: {
    progressPercent() {
      if (this.cartItems.length === 0) return 0;
      return Math.round((this.borrowedCount / this.cartItems.length) * 100);
    }
  },
  methods: {
    loadCart() {
      this.cartItems = CartService.getCart();
    },
    removeItem(MaSach) {
      CartService.removeFromCart(MaSach);
      this.loadCart();
    },
    clearAll() {
      if (confirm("Bạn có chắc muốn xóa tất cả sách khỏi giỏ?")) {
        CartService.clearCart();
        this.loadCart();
      }
    },
    validateNgayTra() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(this.ngayTra);
      if (!this.ngayTra || selectedDate <= today) {
        this.ngayTraError = "Ngày trả sách phải sau ngày hôm nay!";
      } else {
        this.ngayTraError = "";
      }
    },
    async confirmBorrowAll() {
      this.validateNgayTra();
      if (this.ngayTraError) return;

      this.loading = true;
      this.errorMessages = [];
      this.borrowedCount = 0;
      const ngayMuon = new Date().toISOString().slice(0, 10);

      for (const item of this.cartItems) {
        try {
          const data = {
            MaDocGia: this.loggedInUser.MaDocGia,
            MaSach: item.MaSach,
            NgayMuon: ngayMuon,
            NgayTra: this.ngayTra,
            TrangThai: "Chờ xác nhận"
          };
          await MuonSachService.create(data);
          this.borrowedCount++;
        } catch (e) {
          this.errorMessages.push(
            `Lỗi mượn "${item.TenSach}": ${e.response?.data?.message || e.message}`
          );
        }
      }

      this.loading = false;
      if (this.borrowedCount > 0) {
        this.borrowSuccess = true;
        CartService.clearCart();
      }
    }
  },
  mounted() {
    this.loadCart();
    const loginResponse = JSON.parse(localStorage.getItem("user"));
    if (loginResponse && loginResponse.MaDocGia) {
      this.loggedInUser = loginResponse;
    }
    window.addEventListener("cart-updated", this.loadCart);
  },
  beforeUnmount() {
    window.removeEventListener("cart-updated", this.loadCart);
  }
};
</script>

<style scoped>
.empty-cart-icon {
  width: 120px;
  height: 120px;
}

.item-icon {
  width: 50px;
  height: 65px;
  min-width: 50px;
}

.cart-item-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-sm {
  width: 40px;
  height: 40px;
  font-weight: bold;
}

.user-summary {
  border-color: #e2e8f0 !important;
}

/* Animations */
.list-enter-active, .list-leave-active {
  transition: all 0.4s ease;
}
.list-enter-from, .list-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
