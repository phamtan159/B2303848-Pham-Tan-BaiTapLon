<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark">
    <a href="/" class="navbar-brand">Quản lý Mượn Sách</a>

    <div class="navbar-nav">
      <li class="nav-item">
        <router-link :to="{ name: 'sach.book' }" class="nav-link">
          Sách <i class="fas fa-book"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="!isAdmin">
        <router-link :to="{ name: 'cart' }" class="nav-link position-relative">
          <i class="fas fa-shopping-cart"></i> Giỏ mượn
          <span v-if="cartCount > 0" class="badge bg-danger cart-badge">{{ cartCount }}</span>
        </router-link>
      </li>
      <li class="nav-item" v-if="!isAdmin && user">
        <router-link :to="{ name: 'muonsach.book' }" class="nav-link">
          Lịch sử mượn <i class="fas fa-history"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'docgia.book' }" class="nav-link">
          Độc giả <i class="fas fa-users"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'nhanvien.book' }" class="nav-link">
          Nhân viên <i class="fas fa-user-tie"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'muonsach.book' }" class="nav-link">
          Mượn trả <i class="fas fa-exchange-alt"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'statistics' }" class="nav-link text-warning">
          Thống kê <i class="fas fa-chart-bar"></i>
        </router-link>
      </li>
      <li class="nav-item" v-if="isAdmin">
        <router-link :to="{ name: 'chinhsach' }" class="nav-link text-info">
          Chính sách <i class="fas fa-file-contract"></i>
        </router-link>
      </li>
    </div>
    <div class="navbar-nav ml-auto login-actions">
      <li class="nav-item" v-if="!user">
        <router-link :to="{ name: 'docgia.login' }" class="nav-link">
          Đăng nhập Độc giả
        </router-link>
      </li>
      <li class="nav-item" v-if="!user">
        <router-link :to="{ name: 'admin.login' }" class="nav-link">
          Đăng nhập Admin
        </router-link>
      </li>
      <li class="nav-item" v-if="user">
        <a href="#" class="nav-link" @click.prevent="handleLogout">
          Đăng xuất ({{ user.role === 'admin' ? 'Admin' : (user.Ten || 'Độc giả') }})
        </a>
      </li>
    </div>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      user: null,
      cartCount: 0,
    };
  },
  computed: {
    isAdmin() {
      return this.user && (this.user.role === "admin" || this.user.role === "nhanvien");
    },
  },
  watch: {
    $route() {
      this.updateUser();
      this.updateCartCount();
    }
  },
  methods: {
    handleLogout() {
      localStorage.removeItem("user");
      this.user = null;
      this.$router.push({ name: "home" });
      alert("Đã đăng xuất.");
    },
    updateUser() {
      this.user = JSON.parse(localStorage.getItem("user"));
    },
    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("borrowCart") || "[]");
      this.cartCount = cart.length;
    }
  },
  mounted() {
    this.updateUser();
    this.updateCartCount();
    // Listen for login events
    window.addEventListener('storage', this.updateUser);
    window.addEventListener('cart-updated', this.updateCartCount);
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.updateUser);
    window.removeEventListener('cart-updated', this.updateCartCount);
  }
};
</script>

<style scoped>
.navbar-brand { font-weight: bold; }
.nav-link i { margin-left: 5px; }
.cart-badge {
  position: absolute;
  top: 2px;
  right: -4px;
  font-size: 0.65rem;
  padding: 2px 5px;
  border-radius: 50%;
}
.login-actions {
  border-left: 1px solid rgba(255,255,255,0.25);
  padding-left: 1rem;
}
.login-actions .nav-link {
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}
</style>
