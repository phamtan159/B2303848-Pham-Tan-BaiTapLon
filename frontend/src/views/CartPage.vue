<template>
  <div class="container mt-4">
    <div class="row justify-content-center">
      <div class="col-md-10">
        <h3 class="mb-4"><i class="fas fa-shopping-cart"></i> Giỏ mượn sách</h3>

        <!-- Giỏ trống -->
        <div v-if="cartItems.length === 0" class="text-center py-5">
          <i class="fas fa-cart-arrow-down fa-3x text-muted mb-3 d-block"></i>
          <h5 class="text-muted">Giỏ mượn đang trống</h5>
          <p class="text-muted">Hãy thêm sách vào giỏ từ trang danh mục sách.</p>
          <router-link :to="{ name: 'sach.book' }" class="btn btn-primary">
            <i class="fas fa-book"></i> Đi đến danh mục sách
          </router-link>
        </div>

        <!-- Danh sách sách trong giỏ -->
        <div v-else>
          <div class="table-responsive">
            <table class="table table-bordered align-middle">
              <thead class="table-dark">
                <tr>
                  <th style="width: 40px;">#</th>
                  <th>Mã sách</th>
                  <th>Tên sách</th>
                  <th>Tác giả</th>
                  <th>NXB</th>
                  <th>Giá</th>
                  <th style="width: 80px;">Xóa</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in cartItems" :key="item.MaSach">
                  <td>{{ index + 1 }}</td>
                  <td>{{ item.MaSach }}</td>
                  <td><strong>{{ item.TenSach }}</strong></td>
                  <td>{{ item.NguonGoc }}</td>
                  <td>{{ item.MaNXB }}</td>
                  <td>{{ item.DonGia }}</td>
                  <td class="text-center">
                    <button class="btn btn-sm btn-outline-danger" @click="removeItem(item.MaSach)">
                      <i class="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="text-muted">Tổng: <strong>{{ cartItems.length }}</strong> cuốn sách</span>
            <button class="btn btn-outline-danger btn-sm" @click="clearAll">
              <i class="fas fa-trash-alt"></i> Xóa tất cả
            </button>
          </div>

          <hr />

          <!-- Bước xác nhận mượn -->
          <div v-if="!loggedInUser" class="alert alert-warning text-center">
            <h5>Bạn cần đăng nhập để mượn sách</h5>
            <p>Vui lòng đăng nhập bằng tài khoản độc giả để tiếp tục.</p>
            <router-link :to="{ name: 'docgia.login' }" class="btn btn-primary">
              Đi đến trang Đăng nhập
            </router-link>
          </div>

          <div v-else-if="!borrowSuccess">
            <div class="card p-3 bg-light mb-3">
              <h5><i class="fas fa-user"></i> Thông tin người mượn</h5>
              <p>Chào <b>{{ loggedInUser.HoLot }} {{ loggedInUser.Ten }}</b> ({{ loggedInUser.email }})</p>
              <p>Ngày mượn: <b>{{ new Date().toLocaleDateString('vi-VN') }}</b></p>

              <div class="mb-3">
                <label class="form-label text-primary fw-bold">Ngày bạn sẽ trả sách <span class="text-danger">*</span></label>
                <input type="date" v-model="ngayTra" class="form-control" :min="minDate" required @change="validateNgayTra" />
                <small v-if="ngayTraError" class="text-danger">{{ ngayTraError }}</small>
                <small v-else class="text-muted">Ngày trả áp dụng cho tất cả sách trong giỏ (phải sau ngày hôm nay).</small>
              </div>
            </div>

            <div class="text-center">
              <button
                @click="confirmBorrowAll"
                class="btn btn-success btn-lg"
                :disabled="loading || !ngayTra || !!ngayTraError"
              >
                <i class="fas fa-check-circle"></i>
                Mượn tất cả ({{ cartItems.length }} cuốn)
              </button>
            </div>

            <!-- Progress khi đang xử lý -->
            <div v-if="loading" class="mt-3">
              <div class="progress" style="height: 24px;">
                <div
                  class="progress-bar progress-bar-striped progress-bar-animated bg-success"
                  role="progressbar"
                  :style="{ width: progressPercent + '%' }"
                >
                  {{ borrowedCount }} / {{ cartItems.length }}
                </div>
              </div>
            </div>
          </div>

          <!-- Kết quả -->
          <div v-if="borrowSuccess" class="text-center mt-3">
            <div class="alert alert-success">
              <h4><i class="fas fa-check-circle"></i> Đăng ký mượn thành công!</h4>
              <p>Đã tạo <b>{{ borrowedCount }}</b> đơn mượn sách. Trạng thái: <b>Chờ xác nhận</b>.</p>
              <p>Vui lòng kiểm tra email thường xuyên để nhận thông báo.</p>
            </div>
            <router-link to="/sach" class="btn btn-primary">
              <i class="fas fa-book"></i> Quay về danh mục sách
            </router-link>
          </div>

          <!-- Lỗi -->
          <div v-if="errorMessages.length > 0" class="mt-3">
            <div class="alert alert-danger" v-for="(err, i) in errorMessages" :key="i">
              <i class="fas fa-exclamation-triangle"></i> {{ err }}
            </div>
          </div>

          <div v-if="message" class="alert mt-3" :class="isError ? 'alert-danger' : 'alert-info'">
            {{ message }}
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
      // Validate ngày trả
      this.validateNgayTra();
      if (this.ngayTraError) {
        this.message = this.ngayTraError;
        this.isError = true;
        return;
      }

      this.loading = true;
      this.errorMessages = [];
      this.borrowedCount = 0;
      this.message = "";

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
        // Xóa giỏ sau khi mượn thành công
        CartService.clearCart();
      }
    }
  },
  mounted() {
    this.loadCart();

    // Kiểm tra đăng nhập
    const loginResponse = JSON.parse(localStorage.getItem("user"));
    if (loginResponse && loginResponse.user && (loginResponse.role === "reader" || loginResponse.user.role === "DocGia")) {
      this.loggedInUser = loginResponse.user;
    }

    // Lắng nghe thay đổi giỏ hàng
    window.addEventListener("cart-updated", this.loadCart);
  },
  beforeUnmount() {
    window.removeEventListener("cart-updated", this.loadCart);
  }
};
</script>
