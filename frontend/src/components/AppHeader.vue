<template>
  <header class="sticky-top">
    <nav class="navbar navbar-expand-lg glass border-bottom">
      <div class="container">
        <router-link to="/" class="navbar-brand d-flex align-items-center">
          <div class="brand-icon me-2">
            <i class="fas fa-book-reader"></i>
          </div>
          <span class="brand-text text-gradient">LIBRA</span>
        </router-link>

        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li class="nav-item">
              <router-link :to="{ name: 'sach.book' }" class="nav-link px-3" active-class="active">
                <i class="fas fa-layer-group me-1"></i> Khám phá
              </router-link>
            </li>
            
            <template v-if="!isAdmin">
              <li class="nav-item">
                <router-link :to="{ name: 'cart' }" class="nav-link px-3 position-relative" active-class="active">
                  <i class="fas fa-shopping-basket me-1"></i> Giỏ mượn
                  <span v-if="cartCount > 0" class="badge rounded-pill bg-danger cart-badge">{{ cartCount }}</span>
                </router-link>
              </li>
              <li class="nav-item" v-if="user">
                <router-link :to="{ name: 'muonsach.book' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-history me-1"></i> Lịch sử
                </router-link>
              </li>
            </template>

            <template v-if="isAdmin">
              <li class="nav-item">
                <router-link :to="{ name: 'docgia.book' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-users me-1"></i> Độc giả
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'nhanvien.book' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-user-shield me-1"></i> Nhân viên
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'nhaxuatban.book' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-building me-1"></i> Nhà xuất bản
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'muonsach.book' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-exchange-alt me-1"></i> Giao dịch
                </router-link>
              </li>
              <li class="nav-item">
                <router-link :to="{ name: 'statistics' }" class="nav-link px-3" active-class="active">
                  <i class="fas fa-chart-line me-1"></i> Báo cáo
                </router-link>
              </li>
            </template>
          </ul>

          <div class="d-flex align-items-center gap-3">
            <template v-if="!user">
              <router-link :to="{ name: 'docgia.login' }" class="btn btn-outline-primary btn-sm">
                Độc giả
              </router-link>
              <router-link :to="{ name: 'admin.login' }" class="btn btn-primary btn-sm">
                Admin
              </router-link>
            </template>
            <template v-else>
              <div class="dropdown" ref="userMenu">
                <button 
                  class="btn btn-light dropdown-toggle d-flex align-items-center gap-2" 
                  type="button"
                  @click.stop="showUserMenu = !showUserMenu"
                >
                  <div class="avatar-sm bg-primary text-white rounded-circle">
                    {{ (user.Ten || 'U').charAt(0).toUpperCase() }}
                  </div>
                  <span class="d-none d-md-inline">{{ user.Ten || (user.role === 'admin' ? 'Admin' : 'Người dùng') }}</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2" :class="{ show: showUserMenu }">
                  <li><h6 class="dropdown-header">Xin chào, {{ user.Ten || 'Người dùng' }}</h6></li>
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item text-danger" href="#" @click.prevent="handleLogout">
                    <i class="fas fa-sign-out-alt me-2"></i> Đăng xuất
                  </a></li>
                </ul>
              </div>
            </template>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  data() {
    return {
      user: null,
      cartCount: 0,
      showUserMenu: false,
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
      this.showUserMenu = false;
    }
  },
  methods: {
    handleLogout() {
      localStorage.removeItem("user");
      this.user = null;
      this.showUserMenu = false;
      this.$router.push({ name: "home" }).then(() => {
        window.dispatchEvent(new Event('storage'));
      });
    },
    updateUser() {
      this.user = JSON.parse(localStorage.getItem("user"));
    },
    updateCartCount() {
      const cart = JSON.parse(localStorage.getItem("borrowCart") || "[]");
      this.cartCount = cart.length;
    },
    handleOutsideClick(e) {
      if (this.showUserMenu && this.$refs.userMenu && !this.$refs.userMenu.contains(e.target)) {
        this.showUserMenu = false;
      }
    }
  },
  mounted() {
    this.updateUser();
    this.updateCartCount();
    window.addEventListener('storage', this.updateUser);
    window.addEventListener('cart-updated', this.updateCartCount);
    document.addEventListener('click', this.handleOutsideClick);
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.updateUser);
    window.removeEventListener('cart-updated', this.updateCartCount);
    document.removeEventListener('click', this.handleOutsideClick);
  }
};
</script>

<style scoped>
.navbar {
  padding: 0.75rem 0;
  transition: all 0.3s ease;
}

.navbar-brand {
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: -0.5px;
}

.brand-icon {
  background: var(--primary);
  color: white;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.nav-link {
  color: var(--secondary);
  font-weight: 500;
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
}

.nav-link:hover, .nav-link.active {
  color: var(--primary);
}

.cart-badge {
  font-size: 0.6rem;
  padding: 0.25rem 0.4rem;
}

.avatar-sm {
  width: 24px;
  height: 24px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dropdown-item {
  padding: 0.6rem 1.2rem;
  font-weight: 500;
  transition: all 0.2s;
}

.dropdown-item:hover {
  background-color: var(--light);
  color: var(--primary);
}

.glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
</style>
