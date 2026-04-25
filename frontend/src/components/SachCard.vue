<template>
  <div class="card detail-card p-0 overflow-hidden border-0 shadow-lg position-relative">
    <div class="card-header bg-primary text-white p-4 border-0 position-relative">
      <button class="btn-close-custom" @click="$emit('close')">
        <i class="fas fa-times"></i>
      </button>
      <div class="d-flex align-items-center gap-3">
        <div class="book-cover-wrapper rounded-3 overflow-hidden shadow-sm bg-white">
          <img v-if="sach.HinhAnh" :src="sach.HinhAnh" :alt="sach.TenSach" class="book-cover-img" />
          <div v-else class="book-cover-placeholder bg-white-20 h-100 d-flex align-items-center justify-content-center">
            <i class="fas fa-book-open fa-2x text-white"></i>
          </div>
        </div>
        <div>
          <span class="badge bg-white-20 text-white mb-2 px-2 py-1">{{ sach.MaSach }}</span>
          <h4 class="mb-0 fw-bold">{{ sach.TenSach }}</h4>
        </div>
      </div>
    </div>

    <div class="card-body p-4">
      <div class="row g-4">
        <div class="col-6">
          <div class="info-item">
            <label class="text-muted small d-block mb-1"><i class="fas fa-pen-nib me-2"></i> Tác giả</label>
            <span class="fw-semibold">{{ sach.NguonGoc || 'Đang cập nhật' }}</span>
          </div>
        </div>
        <div class="col-6">
          <div class="info-item">
            <label class="text-muted small d-block mb-1"><i class="fas fa-building me-2"></i> Nhà xuất bản</label>
            <span class="fw-semibold text-primary">{{ sach.MaNXB || 'Đang cập nhật' }}</span>
          </div>
        </div>
        <div class="col-6">
          <div class="info-item">
            <label class="text-muted small d-block mb-1"><i class="fas fa-calendar-check me-2"></i> Năm xuất bản</label>
            <span class="fw-semibold">{{ sach.NamXuatBan }}</span>
          </div>
        </div>
        <div class="col-6">
          <div class="info-item">
            <label class="text-muted small d-block mb-1"><i class="fas fa-tag me-2"></i> Giá tiền</label>
            <span class="fw-bold text-success">{{ formatCurrency(sach.DonGia) }}</span>
          </div>
        </div>
        <div class="col-12">
          <div class="info-item bg-light p-3 rounded-3 d-flex justify-content-between align-items-center">
            <span class="text-muted"><i class="fas fa-boxes me-2"></i> Số lượng còn lại</span>
            <span class="badge" :class="sach.SoQuyen > 0 ? 'bg-success' : 'bg-danger'">
              {{ sach.SoQuyen }} quyển
            </span>
          </div>
        </div>
      </div>

      <div class="mt-4" v-if="!isAdmin">
        <button class="btn btn-primary w-100 mb-3 py-3 shadow-sm rounded-4" @click="$emit('borrow', sach)" :disabled="sach.SoQuyen <= 0">
          <i class="fas fa-paper-plane me-2"></i> Đăng ký mượn ngay
        </button>
        <button class="btn w-100 py-3 rounded-4 transition-all" :class="isInCart ? 'btn-secondary shadow-none' : 'btn-outline-primary'" @click="handleAddToCart" :disabled="isInCart || sach.SoQuyen <= 0">
          <i class="fas" :class="isInCart ? 'fa-check-circle' : 'fa-cart-plus'"></i>
          <span class="ms-2">{{ isInCart ? 'Đã có trong giỏ' : (sach.SoQuyen > 0 ? 'Thêm vào giỏ mượn' : 'Hết sách') }}</span>
        </button>
        
        <transition name="slide-up">
          <div v-if="cartMessage" class="cart-toast position-absolute bottom-0 start-0 end-0 p-3 text-center text-white" :class="cartMessageSuccess ? 'bg-success' : 'bg-warning text-dark'">
            {{ cartMessage }}
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import CartService from "@/services/cart.service";

export default {
  props: {
    sach: { type: Object, required: true },
  },
  emits: ['borrow', 'close'],
  data() {
    return {
      cartMessage: "",
      cartMessageSuccess: false,
      isInCart: false,
    };
  },
  computed: {
    isAdmin() {
      const user = JSON.parse(localStorage.getItem("user"));
      return user && (user.role === "admin" || user.role === "nhanvien");
    }
  },
  methods: {
    handleAddToCart() {
      const result = CartService.addToCart(this.sach);
      this.cartMessage = result.message;
      this.cartMessageSuccess = result.success;
      this.checkInCart();
      setTimeout(() => { this.cartMessage = ""; }, 3000);
    },
    checkInCart() {
      const cart = CartService.getCart();
      this.isInCart = cart.some(item => item.MaSach === this.sach.MaSach);
    },
    formatCurrency(value) {
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
    }
  },
  watch: {
    sach: {
      handler() { this.checkInCart(); },
      immediate: true,
    }
  },
  mounted() {
    this.checkInCart();
  }
};
</script>

<style scoped>
.detail-card {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.bg-white-20 {
  background: rgba(255, 255, 255, 0.2);
}

.book-cover-wrapper {
  width: 70px;
  height: 90px;
  min-width: 70px;
}

.book-cover-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-cover-placeholder {
  width: 100%;
  height: 100%;
}

.btn-close-custom {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-close-custom:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: rotate(90deg);
}

.info-item {
  border-bottom: 1px solid #f1f5f9;
  padding-bottom: 0.5rem;
}

.cart-toast {
  z-index: 10;
  font-weight: 600;
}

.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.3s ease;
}
.slide-up-enter-from, .slide-up-leave-to {
  transform: translateY(100%);
}

.transition-all {
  transition: all 0.2s ease;
}
</style>

