<template>
  <div class="card p-3 shadow-sm position-relative">
    <button class="btn btn-sm btn-outline-secondary position-absolute" style="top: 10px; right: 10px;" @click="$emit('close')">
      <i class="fas fa-times"></i>
    </button>
    <div><strong>Mã sách:</strong> {{ sach.MaSach }}</div>
    <div><strong>Tên sách:</strong> {{ sach.TenSach }}</div>
    <div><strong>Tác giả:</strong> {{ sach.NguonGoc }}</div>
    <div><strong>NXB:</strong> {{ sach.MaNXB }}</div>
    <div><strong>Năm xuất bản:</strong> {{ sach.NamXuatBan }}</div>
    <div><strong>Giá tiền:</strong> {{ sach.DonGia }}</div>
    <div><strong>Số lượng:</strong> {{ sach.SoQuyen }}</div>
    <div class="mt-3 text-center" v-if="!isAdmin">
      <button class="btn btn-primary w-100 mb-2" @click="$emit('borrow', sach)">
        <i class="fas fa-hand-holding"></i> Đăng ký mượn sách
      </button>
      <button class="btn w-100" :class="isInCart ? 'btn-secondary' : 'btn-outline-success'" @click="handleAddToCart" :disabled="isInCart">
        <i class="fas" :class="isInCart ? 'fa-check' : 'fa-cart-plus'"></i>
        {{ isInCart ? 'Đã có trong giỏ' : 'Thêm vào giỏ mượn' }}
      </button>
      <div v-if="cartMessage" class="mt-2 small" :class="cartMessageSuccess ? 'text-success' : 'text-warning'">
        {{ cartMessage }}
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
      return user && user.role === "admin";
    }
  },
  methods: {
    handleAddToCart() {
      const result = CartService.addToCart(this.sach);
      this.cartMessage = result.message;
      this.cartMessageSuccess = result.success;
      this.checkInCart();
      // Tự động ẩn thông báo sau 3s
      setTimeout(() => { this.cartMessage = ""; }, 3000);
    },
    checkInCart() {
      const cart = CartService.getCart();
      this.isInCart = cart.some(item => item.MaSach === this.sach.MaSach);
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
